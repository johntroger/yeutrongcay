import React from 'react';

/*
 * Hình vẽ nhỏ cho từng dấu hiệu, dùng chung một bộ hình nền (lá, thân, chậu, đọt, quả) và màu.
 * Màu cố định cho cả nền sáng lẫn nền tối vì đây là hình minh họa, không phải biểu tượng.
 */
const G = { leaf: '#6f9f58', deep: '#4c7a3b', vein: '#3c6530', yellow: '#e4c24d', pale: '#cfd98b', brown: '#7b4a26', dark: '#3a2a20', white: '#ffffff', pot: '#b9694a', potDark: '#97523a', soil: '#5a4030', stem: '#5f8a48', red: '#b8432f' };

const LEAF_PATH = 'M48 7C80 22 85 60 48 90 11 60 16 22 48 7Z';
const Veins: React.FC<{ color?: string; width?: number }> = ({ color = G.vein, width = 1.8 }) => (
  <path d="M48 12V94M48 30 30 21M48 30 66 21M48 45 25 35M48 45 71 35M48 60 28 51M48 60 68 51M48 73 36 67M48 73 60 67" fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />
);
const Leaf: React.FC<{ fill?: string; vein?: string; children?: React.ReactNode }> = ({ fill = G.leaf, vein, children }) => (
  <>
    <path d={LEAF_PATH} fill={fill} />
    <Veins color={vein} />
    {children}
  </>
);
const dots = (list: number[][], fill: string, stroke?: string) => list.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={stroke ? 2 : undefined} />);

const Pot: React.FC<{ droop?: boolean; dry?: boolean; yellowLow?: boolean }> = ({ droop, dry, yellowLow }) => (
  <>
    {droop ? (
      <>
        <path d="M48 62C48 42 52 34 60 30" fill="none" stroke={G.stem} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M60 30c12 0 17 10 14 24-9-3-15-12-14-24Z" fill={dry ? '#a9a561' : G.leaf} />
        <path d="M50 42c-12-3-22 4-23 17 11 1 21-5 23-17Z" fill={dry ? '#b9a85c' : G.leaf} />
      </>
    ) : (
      <>
        <path d="M48 62V20" stroke={G.stem} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M48 28C48 16 57 9 68 10 68 21 60 28 48 28ZM48 34C48 22 39 15 28 16 28 27 36 34 48 34Z" fill={G.leaf} />
        <path d="M48 52C48 40 58 35 71 38 70 49 60 54 48 52ZM48 54C48 42 38 38 25 42 27 52 36 56 48 54Z" fill={yellowLow ? G.yellow : G.deep} />
      </>
    )}
    <path d="M26 62H70L65 90H31Z" fill={G.pot} />
    <path d="M24 60H72V67H24Z" fill={G.potDark} />
    <path d="M28 60C36 56 60 56 68 60Z" fill={dry ? '#b08a63' : G.soil} />
  </>
);
const Stem: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <>
    <path d="M48 92V10" stroke={G.stem} strokeWidth="9" strokeLinecap="round" />
    <path d="M50 34C60 18 76 16 86 22 82 36 66 42 50 34ZM46 54C36 38 20 36 10 42 14 56 30 62 46 54Z" fill={G.leaf} />
    {children}
  </>
);
const Shoot: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <>
    <path d="M48 92V34" stroke={G.stem} strokeWidth="4" strokeLinecap="round" />
    <path d="M48 66C62 54 78 56 88 66 76 78 60 78 48 66ZM48 72C34 60 18 62 8 72 20 84 36 84 48 72Z" fill={G.deep} />
    {children}
  </>
);
const Curl = (
  <>
    <path d="M48 40C62 40 74 30 68 20 64 13 54 16 56 23 57 28 62 26 62 24" fill="none" stroke={G.leaf} strokeWidth="8" strokeLinecap="round" />
    <path d="M48 40C34 40 22 31 27 21 31 14 41 16 40 23 39 28 34 27 34 25" fill="none" stroke={G.leaf} strokeWidth="8" strokeLinecap="round" />
    <path d="M48 42C46 30 50 18 46 9" fill="none" stroke={G.pale} strokeWidth="6" strokeLinecap="round" />
  </>
);
const Fruit: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <>
    <path d="M48 26C46 16 52 10 58 7" fill="none" stroke={G.stem} strokeWidth="4" strokeLinecap="round" />
    <circle cx="48" cy="56" r="32" fill={G.red} />
    <path d="M48 28 34 20 40 31 28 33 44 36 48 44 52 36 68 33 56 31 62 20Z" fill={G.deep} />
    {children}
  </>
);
const Fly: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} fill={G.white} stroke="#8d9a86" strokeWidth="1">
    <ellipse cx="-4" cy="-2" rx="5" ry="3" transform="rotate(30)" />
    <ellipse cx="4" cy="-2" rx="5" ry="3" transform="rotate(-30)" />
    <circle r="2" fill={G.yellow} stroke="none" />
  </g>
);
const Ant: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} fill={G.dark} stroke={G.dark} strokeWidth="1">
    <circle cx="-5" r="3" /><circle r="2" /><circle cx="4.5" r="2.4" />
    <path d="M-2-4 0 0 2-4M-2 4 0 0 2 4" fill="none" />
  </g>
);
const Tuft: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}>{dots([[-5, 0, 5], [3, -3, 6], [6, 4, 5], [-1, 5, 5]], G.white, '#dfe3da')}</g>;

const ART: Record<string, React.ReactNode> = {
  white_cotton: <Stem><Tuft x={54} y={36} /><Tuft x={42} y={56} /><Tuft x={49} y={76} /></Stem>,
  white_powder: <Leaf><g opacity=".9">{dots([[38, 28, 9], [62, 40, 11], [34, 52, 10], [56, 64, 9], [46, 42, 6]], '#f4f4ee')}</g></Leaf>,
  brown_spots_halo: <Leaf>{dots([[35, 32, 6], [62, 44, 8], [38, 60, 7], [55, 24, 4]], G.brown, G.yellow)}</Leaf>,
  rust_pustules: <Leaf fill="#a9bf8b">{dots([[34, 28, 3.5], [60, 28, 3], [30, 44, 4], [57, 41, 4], [67, 50, 3.5], [40, 55, 3.5], [55, 62, 4], [43, 72, 3], [39, 40, 2.5]], '#dc7a22')}</Leaf>,
  stippled_yellow: <Leaf>{dots(Array.from({ length: 52 }, (_, i) => [28 + ((i * 23.7) % 41), 21 + ((i * 37.3) % 50), 1 + (i % 3) * 0.45]), '#f3e08a')}</Leaf>,
  fine_webbing: <Leaf fill="#a9bf8b"><path d="M22 26 74 66M28 62 76 30M20 44H78M36 16 60 82M62 18 36 78" stroke={G.white} strokeWidth="1.1" />{dots([[40, 40, 2.2], [58, 50, 2.2], [47, 62, 2.2]], G.red)}</Leaf>,
  curled_shoot: <Shoot>{Curl}</Shoot>,
  silvery_scars: <Leaf><path d="M31 27 38 45M61 24 55 41M66 45 58 62M33 53 41 68" stroke="#e8ebe6" strokeWidth="6" strokeLinecap="round" />{dots([[36, 36, 1.3], [59, 33, 1.3], [61, 55, 1.3], [38, 61, 1.3]], G.dark)}</Leaf>,
  sticky_ants: <Leaf><path d="M28 34C36 24 50 24 58 30 50 38 36 42 28 34Z" fill="#dff0c9" opacity=".8" /><path d="M60 72c0 5 6 5 6 0 0-3-3-7-3-7s-3 4-3 7Z" fill="#d9ecbf" /><Ant x={38} y={50} /><Ant x={60} y={44} /><Ant x={48} y={66} /></Leaf>,
  black_soot: <Leaf><path d="M48 9C78 24 82 56 58 80 46 66 26 60 22 44 34 40 40 22 48 9Z" fill="#2f2d2a" opacity=".82" /></Leaf>,
  small_bugs: <Leaf><Fly x={30} y={26} /><Fly x={66} y={38} /><Fly x={42} y={50} /><Fly x={76} y={16} /><Fly x={58} y={66} /></Leaf>,
  crusty_bumps: <Stem>{[24, 44, 60, 74].map((y, i) => <ellipse key={y} cx={i % 2 ? 45 : 51} cy={y} rx="6" ry="7" fill={G.brown} stroke="#a97348" strokeWidth="2" />)}</Stem>,
  leaf_tunnels: <Leaf><path d="M34 74C26 60 40 58 36 46 32 36 44 34 42 24M56 70C68 64 56 54 64 46 70 38 58 34 62 24" fill="none" stroke="#f1f2dc" strokeWidth="4" strokeLinecap="round" /></Leaf>,
  chewed_holes: <Leaf><circle cx="36" cy="36" r="7" className="fill-cream-50 dark:fill-charcoal-900" /><circle cx="60" cy="58" r="9" className="fill-cream-50 dark:fill-charcoal-900" /><path d="M84 30C70 28 66 38 74 46 76 50 82 50 86 46Z" className="fill-cream-50 dark:fill-charcoal-900" /></Leaf>,
  yellow_spots: <Leaf><g fill={G.yellow}><path d="M30 26c8-4 14 2 12 9s-13 5-14 0 0-8 2-9Z" /><path d="M58 34c9-4 16 4 12 12s-15 3-15-3 1-8 3-9Z" /><path d="M31 53c7-3 13 3 10 9s-12 2-12-3Z" /><path d="M52 62c6-3 10 2 8 7s-9 2-9-2Z" /></g></Leaf>,
  blotchy_asymmetric: <Leaf><path d="M48 7C80 22 85 60 48 90Z" fill={G.yellow} /><path d="M56 26c8-1 10 8 4 12s-9-11-4-12Z" fill={G.leaf} /><path d="M27 48c8-5 14 2 11 8s-12 1-11-8Z" fill={G.yellow} /><Veins /></Leaf>,
  green_veins_yellow_leaf: <><path d={LEAF_PATH} fill="#ecd36a" /><Veins color={G.deep} width={4.5} /></>,
  yellow_lower_leaves: <Pot yellowLow />,
  leaf_scorch_margin: <Leaf><path d={LEAF_PATH} fill="none" stroke={G.brown} strokeWidth="6" /><path d="M48 7C56 11 61 16 65 21L48 25 31 21C35 16 40 11 48 7Z" fill={G.brown} /></Leaf>,
  bleached_patches: <Leaf><path d="M56 16C72 24 78 40 72 54 60 56 52 40 56 16Z" fill="#f6efd6" stroke="#d9c79a" strokeWidth="2" /></Leaf>,
  wilted_wet: <><Pot droop /><path d="M84 40c0 7-10 7-10 0 0-4 5-11 5-11s5 7 5 11Z" fill="#5a9bc4" /></>,
  dry_light_pot: <><Pot droop dry /><path d="M34 62 38 69M47 60 44 69M58 61 62 68" stroke="#4e3524" strokeWidth="1.8" /></>,
  stem_black_rot: <><Stem><path d="M42 58H54L56 94H40Z" fill={G.dark} /></Stem></>,
  root_galls: (
    <>
      <path d="M48 26V6M48 12C58 4 70 6 76 12 66 20 56 20 48 12Z" stroke={G.stem} strokeWidth="4" fill={G.leaf} />
      <path d="M8 27H88" stroke={G.soil} strokeWidth="5" strokeLinecap="round" />
      <path d="M48 28V88M48 38C36 48 26 52 18 72M48 38C60 48 70 52 78 72M48 56C40 64 36 74 34 86M48 56C56 64 60 74 62 86" fill="none" stroke="#c9a46b" strokeWidth="4" strokeLinecap="round" />
      {dots([[30, 54, 6], [20, 68, 5], [65, 53, 7], [76, 67, 5], [38, 70, 6], [58, 70, 5.5], [48, 46, 5.5], [48, 80, 5]], '#b98b50')}
    </>
  ),
  leggy_weak: <><path d="M48 66C44 48 56 34 46 6" fill="none" stroke={G.pale} strokeWidth="3" strokeLinecap="round" /><path d="M47 10c7-5 13-3 16 2-6 5-12 4-16-2ZM49 30c-7-5-13-3-16 2 6 5 12 4 16-2ZM50 48c7-5 13-3 16 2-6 5-12 4-16-2Z" fill={G.pale} /><path d="M26 66H70L65 90H31Z" fill={G.pot} /><path d="M24 64H72V70H24Z" fill={G.potDark} /></>,
  flower_drop: <><path d="M20 10C40 12 56 14 80 10M48 13V28" fill="none" stroke={G.stem} strokeWidth="4" strokeLinecap="round" /><g fill="#e58aa0">{[[30, 64], [62, 78], [66, 50]].map(([x, y]) => <g key={x}>{dots([[x - 6, y, 5], [x + 6, y, 5], [x, y - 6, 5], [x, y + 6, 5]], '#e58aa0')}{dots([[x, y, 3.5]], G.yellow)}</g>)}</g><path d="M48 34V42M48 48V54" stroke="#9aa58f" strokeWidth="2" strokeLinecap="round" /></>,
  blossom_end_rot: <Fruit><path d="M28 72C36 64 60 64 68 72 62 84 56 88 48 88S34 84 28 72Z" fill={G.dark} /></Fruit>,
  fruit_rot_puncture: <Fruit><circle cx="60" cy="58" r="11" fill="#7a2c1d" />{dots([[60, 58, 3], [38, 62, 2.4]], G.dark)}<path d="M56 74c4-4 8 2 12-2" fill="none" stroke="#f6edcf" strokeWidth="4" strokeLinecap="round" /></Fruit>,
};

export const SYMPTOM_ART_IDS = Object.keys(ART);

export const SymptomArt: React.FC<{ id: string; className?: string }> = ({ id, className }) =>
  ART[id] ? (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true" focusable="false">
      {ART[id]}
    </svg>
  ) : null;
