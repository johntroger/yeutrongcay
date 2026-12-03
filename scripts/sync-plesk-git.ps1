<#
.SYNOPSIS
  Tự động kiểm định, biên dịch và đồng bộ trực tiếp lên nhánh 'production' trên GitHub để Plesk Git Extension cập nhật.
#>
param(
  [switch]$SkipLiveVerify
)

$ErrorActionPreference = "Stop"

function Invoke-StepCommand {
  param(
    [Parameter(Mandatory = $true)][string]$Label,
    [Parameter(Mandatory = $true)][scriptblock]$Command
  )
  & $Command
  if ($LASTEXITCODE -ne 0) {
    throw "Step failed ($Label) with exit code $LASTEXITCODE"
  }
}

Write-Host "===> 1. Kiem dinh noi dung, kieu du lieu & Unit Tests..." -ForegroundColor Cyan
Invoke-StepCommand -Label "validate:content" -Command { npm run validate:content }
Invoke-StepCommand -Label "typecheck" -Command { npm run typecheck }
Invoke-StepCommand -Label "test" -Command { npm test }

Write-Host "===> 2. Sinh metadata & Bien dich bundle production (Vite Build)..." -ForegroundColor Cyan
Invoke-StepCommand -Label "build" -Command { npm run build }

Write-Host "===> 3. Dong goi backend PHP & cau hinh bao mat vao dist/..." -ForegroundColor Cyan
$deployDir = "dist"
if (-not (Test-Path "$deployDir/api")) { New-Item -ItemType Directory -Path "$deployDir/api" -Force | Out-Null }
if (-not (Test-Path "$deployDir/uploads")) { New-Item -ItemType Directory -Path "$deployDir/uploads" -Force | Out-Null }
if (-not (Test-Path "$deployDir/migrations")) { New-Item -ItemType Directory -Path "$deployDir/migrations" -Force | Out-Null }

Copy-Item -Path "api/*" -Destination "$deployDir/api" -Recurse -Force
if (Test-Path "uploads/.htaccess") { Copy-Item -Path "uploads/.htaccess" -Destination "$deployDir/uploads/.htaccess" -Force }
if (Test-Path "public/.htaccess") { Copy-Item -Path "public/.htaccess" -Destination "$deployDir/.htaccess" -Force }
Copy-Item -Path "migrations/*" -Destination "$deployDir/migrations" -Recurse -Force

"<?php header('HTTP/1.0 403 Forbidden'); exit; ?>" | Set-Content -Path "$deployDir/uploads/index.php" -Encoding UTF8
$buildDate = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
"yeutrongcay.com production build - $buildDate" | Set-Content -Path "$deployDir/build-info.txt" -Encoding UTF8

Write-Host "===> 4. Tao goi ZIP du phong yeutrongcay-production.zip..." -ForegroundColor Cyan
if (Test-Path "yeutrongcay-production.zip") { Remove-Item "yeutrongcay-production.zip" -Force }
Invoke-StepCommand -Label "tar zip" -Command { tar -a -c -f "yeutrongcay-production.zip" -C $deployDir . }

Write-Host "===> 5. Day truc tiep sang nhanh 'production' de Plesk Git tu dong cap nhat..." -ForegroundColor Cyan
Push-Location $deployDir
try {
  Invoke-StepCommand -Label "git init" -Command { git init -b production }
  Invoke-StepCommand -Label "git config name" -Command { git config user.name "Yeu Trong Cay Deployer" }
  Invoke-StepCommand -Label "git config email" -Command { git config user.email "deploy@yeutrongcay.com" }
  Invoke-StepCommand -Label "git add" -Command { git add -A }
  Invoke-StepCommand -Label "git commit" -Command { git commit -m "deploy: sync production build to Plesk ($buildDate)" }
  Invoke-StepCommand -Label "git remote" -Command { git remote add origin https://github.com/johntroger/yeutrongcay.git }
  Invoke-StepCommand -Label "git push" -Command { git push --force origin HEAD:refs/heads/production }
}
finally {
  Pop-Location
  if (Test-Path $deployDir) {
    Remove-Item -Recurse -Force $deployDir
  }
}

if (-not $SkipLiveVerify) {
  Write-Host "===> 6. Xac minh website thuc te sau trien khai..." -ForegroundColor Cyan
  $verifyUrls = @(
    "https://yeutrongcay.com/",
    "https://yeutrongcay.com/bds-da-dung",
    "https://yeutrongcay.com/kiem-tien-tu-vuon",
    "https://yeutrongcay.com/sitemap.xml"
  )
  foreach ($url in $verifyUrls) {
    try {
      $resp = Invoke-WebRequest -Uri $url -Method Head -TimeoutSec 15 -UseBasicParsing
      Write-Host "  [OK $($resp.StatusCode)] $url" -ForegroundColor Green
    }
    catch {
      throw "Live verification failed for $url : $($_.Exception.Message)"
    }
  }
}

Write-Host "===> HOAN TAT DONG BO PLESK QUA GIT!" -ForegroundColor Green
