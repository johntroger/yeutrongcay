import React from 'react';
import { CalendarClock, Check, CloudRain, CloudSun, Cloud, CloudLightning, Download, MapPin, NotebookPen, Plus, Sun, Undo2, UserRound } from 'lucide-react';
import type { GardenCareLog, GardenPlant } from '../../types/index.ts';
import { careInterval, type CareTask, type DueType, type HarvestEstimate } from '../../engines/garden/gardenCareEngine.ts';
import type { GardenForecastDay } from '../../engines/garden/gardenStudioEngine.ts';
import { weatherKind, WEATHER_LIMITS, type GardenWeather, type WeatherKind, type WeatherTip } from '../../engines/garden/gardenWeatherEngine.ts';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, FOCUS, formatRange, MUTED } from '../calendar/shared.tsx';
import { keyToDate } from '../../utils/dayKey.ts';
import { tx } from '../../utils/localeUtils.ts';
import { CARE_UI, formatDay, logSummary, weekday } from './careUi.tsx';

export type WeatherState = { status: 'loading' | 'ready' | 'off' | 'no_place'; data?: GardenWeather; tips: WeatherTip[] };

interface Props {
  plantsCount: number;
  hasSamples: boolean;
  isGuest: boolean;
  city: string;
  tasks: CareTask[];
  doneToday: GardenCareLog[];
  forecast: GardenForecastDay[];
  weather: WeatherState;
  harvests: { plant: GardenPlant; estimate: HarvestEstimate }[];
  onDone: (tasks: CareTask[]) => void;
  onSnooze: (task: CareTask) => void;
  onUndo: (log: GardenCareLog) => void;
  onOpenPlant: (plant: GardenPlant) => void;
  onAddPlant: () => void;
  onClearSamples: () => void;
  onSignIn: () => void;
  onEditGarden: () => void;
  onOpenLog: (type: 'water' | 'harvest', plantId?: string) => void;
  onDownloadIcs: () => void;
}

const H2 = 'font-serif text-xl sm:text-2xl font-bold text-forest-950 dark:text-cream-50';

const WEATHER_ICON: Record<WeatherKind, typeof Sun> = { storm: CloudLightning, heavy_rain: CloudRain, rain: CloudRain, cloud: Cloud, sun: CloudSun };
const weatherLabel = (k: WeatherKind): string =>
  ({
    storm: tx({ vi: 'Có dông', en: 'Thunderstorms', zh: '雷雨' }),
    heavy_rain: tx({ vi: 'Mưa nhiều', en: 'Heavy rain', zh: '大雨' }),
    rain: tx({ vi: 'Có mưa', en: 'Rain', zh: '有雨' }),
    cloud: tx({ vi: 'Nhiều mây', en: 'Cloudy', zh: '多云' }),
    sun: tx({ vi: 'Nắng', en: 'Sunny', zh: '晴' }),
  })[k];

const tipText = (t: WeatherTip): string =>
  ({
    rain_check: tx({
      vi: 'Sắp có mưa. Chậu ngoài trời có thể đã đủ nước, hãy thử đất trước khi tưới.',
      en: 'Rain is on the way. Outdoor pots may already have enough water, so check the soil first.',
      zh: '即将下雨。露天花盆可能水分已足，浇水前请先摸一摸土。',
    }),
    heavy_rain: tx({
      vi: 'Dự báo mưa lớn. Kiểm tra lỗ thoát nước, kê chậu lên và dời cây non vào chỗ có mái.',
      en: 'Heavy rain expected. Check drainage holes, raise pots off the floor and move seedlings under cover.',
      zh: '预计有大雨。请检查排水孔，垫高花盆，把幼苗移到有遮挡处。',
    }),
    hot: tx({
      vi: `Hôm nay hoặc mai nóng từ ${WEATHER_LIMITS.hot}°C. Chậu nhỏ khô rất nhanh, chiều nên thử đất lại một lần.`,
      en: `${WEATHER_LIMITS.hot}°C or more today or tomorrow. Small pots dry out fast, so check the soil again in the afternoon.`,
      zh: `今明两天气温达${WEATHER_LIMITS.hot}°C以上。小盆干得很快，下午请再检查一次土壤。`,
    }),
    cold: tx({
      vi: `Hôm nay hoặc mai lạnh từ ${WEATHER_LIMITS.cold}°C trở xuống. Tưới ít lại, tưới lúc trời ấm và che cho cây ưa nóng.`,
      en: `${WEATHER_LIMITS.cold}°C or below today or tomorrow. Water less, water when it is warmer and cover heat-loving plants.`,
      zh: `今明两天气温降至${WEATHER_LIMITS.cold}°C以下。请少浇水，在较暖时浇，并为喜热植物保温。`,
    }),
  })[t];

const Notice: React.FC<{ text: string; children: React.ReactNode }> = ({ text, children }) => (
  <div className="flex flex-col gap-3 rounded-2xl border border-herbal-600/30 bg-herbal-50 px-4 py-3 dark:border-herbal-500/30 dark:bg-herbal-500/10 sm:flex-row sm:items-center sm:justify-between">
    <p className="text-sm leading-relaxed text-forest-950 dark:text-cream-50">{text}</p>
    <div className="flex shrink-0 flex-wrap gap-2">{children}</div>
  </div>
);

function taskDetail(t: CareTask): string {
  const every = careInterval(t.plant, t.type);
  const cycle = tx({ vi: `${every} ngày một lần`, en: every === 1 ? 'every day' : `every ${every} days`, zh: `每${every}天一次` });
  if (t.neverLogged && t.overdueDays > 0) return tx({ vi: `Chưa ghi lần nào · ${cycle}`, en: `Not logged yet · ${cycle}`, zh: `尚无记录 · ${cycle}` });
  if (t.overdueDays === 0) return tx({ vi: `Đến hạn hôm nay · ${cycle}`, en: `Due today · ${cycle}`, zh: `今天到期 · ${cycle}` });
  return tx({ vi: `Trễ ${t.overdueDays} ngày · ${cycle}`, en: `${t.overdueDays} ${t.overdueDays === 1 ? 'day' : 'days'} late · ${cycle}`, zh: `已晚${t.overdueDays}天 · ${cycle}` });
}

const TaskGroup: React.FC<{ type: DueType; tasks: CareTask[] } & Pick<Props, 'onDone' | 'onSnooze' | 'onOpenPlant'>> = ({ type, tasks, onDone, onSnooze, onOpenPlant }) => {
  const ui = CARE_UI[type];
  const Icon = ui.icon;
  return (
    <section aria-label={ui.label()} className="space-y-1">
      <div className="flex min-h-[44px] flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-base font-bold text-forest-950 dark:text-cream-50">
          <Icon className={`h-5 w-5 ${ui.tone}`} aria-hidden />
          {type === 'water'
            ? tx({ vi: `Cần tưới: ${tasks.length} chậu`, en: `To water: ${tasks.length}`, zh: `待浇水：${tasks.length}盆` })
            : tx({ vi: `Cần bón phân: ${tasks.length} chậu`, en: `To feed: ${tasks.length}`, zh: `待施肥：${tasks.length}盆` })}
        </h3>
        {tasks.length > 1 && (
          <button type="button" onClick={() => onDone(tasks)} className={BTN_SECONDARY}>
            {type === 'water' ? tx({ vi: 'Đã tưới hết', en: 'All watered', zh: '全部已浇' }) : tx({ vi: 'Đã bón hết', en: 'All fed', zh: '全部已施肥' })}
          </button>
        )}
      </div>
      <ul className="divide-y divide-forest-100 dark:divide-white/10">
        {tasks.map((t) => (
          <li key={t.plant.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3">
            <button type="button" onClick={() => onOpenPlant(t.plant)} className={`flex min-w-0 flex-1 basis-48 items-center gap-3 rounded-xl text-left ${FOCUS}`}>
              <img src={t.plant.cover_image_url || '/logo.jpg'} alt="" loading="lazy" className="h-12 w-12 shrink-0 rounded-xl bg-forest-50 object-cover" />
              <span className="min-w-0">
                <span className="block truncate text-base font-bold text-forest-950 dark:text-cream-50">{t.plant.custom_name}</span>
                <span className={`block text-sm ${t.overdueDays > 2 && !t.neverLogged ? 'font-bold text-terracotta-700 dark:text-terracotta-500' : MUTED}`}>{taskDetail(t)}</span>
              </span>
            </button>
            <div className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={() => onSnooze(t)}
                aria-label={tx({ vi: `Để mai: ${t.plant.custom_name}`, en: `Tomorrow: ${t.plant.custom_name}`, zh: `明天再说：${t.plant.custom_name}` })}
                className={`min-h-[44px] rounded-xl px-3 text-sm font-bold text-forest-800 hover:bg-forest-50 dark:text-cream-100 dark:hover:bg-white/10 ${FOCUS}`}
              >
                {tx({ vi: 'Để mai', en: 'Tomorrow', zh: '明天' })}
              </button>
              <button type="button" onClick={() => onDone([t])} aria-label={`${ui.done()}: ${t.plant.custom_name}`} className={BTN_PRIMARY}>
                <Check className="h-4 w-4" aria-hidden />
                {ui.done()}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export const GardenTodayTab: React.FC<Props> = (props) => {
  const { tasks, doneToday, forecast, weather, harvests, plantsCount } = props;
  const water = tasks.filter((t) => t.type === 'water');
  const feed = tasks.filter((t) => t.type === 'fertilize');
  const next = forecast.slice(1).find((d) => d.totalTasks > 0);

  if (plantsCount === 0) {
    return (
      <div className={`${CARD} space-y-4 p-6 sm:p-10 text-center`}>
        <h2 className={H2}>{tx({ vi: 'Thêm chậu cây đầu tiên', en: 'Add your first plant', zh: '添加第一盆植物' })}</h2>
        <p className={`mx-auto max-w-xl text-base leading-relaxed ${MUTED}`}>
          {tx({
            vi: 'Mỗi sáng trang này sẽ cho bạn biết chậu nào cần tưới, chậu nào cần bón, thời tiết nơi bạn ở và khi nào hái được.',
            en: 'Each morning this page shows which pots need water or feed, the weather where you live and when you can harvest.',
            zh: '每天早上，这里会告诉您哪些盆要浇水、施肥，当地天气如何，以及什么时候可以采收。',
          })}
        </p>
        <button type="button" onClick={props.onAddPlant} className={BTN_PRIMARY}>
          <Plus className="h-4 w-4" aria-hidden />
          {tx({ vi: 'Thêm cây', en: 'Add a plant', zh: '添加植物' })}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {props.hasSamples ? (
        <Notice text={tx({ vi: 'Đây là vườn mẫu để bạn xem thử. Hãy thêm cây của bạn rồi xóa cây mẫu.', en: 'This is a sample garden to try out. Add your own plants, then remove the samples.', zh: '这是供您体验的示例花园。请添加自己的植物，然后删除示例。' })}>
          <button type="button" onClick={props.onAddPlant} className={BTN_PRIMARY}>{tx({ vi: 'Thêm cây của tôi', en: 'Add my plant', zh: '添加我的植物' })}</button>
          <button type="button" onClick={props.onClearSamples} className={BTN_SECONDARY}>{tx({ vi: 'Xóa cây mẫu', en: 'Remove samples', zh: '删除示例' })}</button>
        </Notice>
      ) : (
        props.isGuest && (
          <Notice text={tx({ vi: 'Vườn đang lưu trên máy này. Đăng nhập để không mất dữ liệu và xem được trên điện thoại khác.', en: 'Your garden is saved on this device only. Sign in to keep it safe and open it on other devices.', zh: '花园数据仅保存在此设备。登录后可防丢失，并在其他设备查看。' })}>
            <button type="button" onClick={props.onSignIn} className={BTN_SECONDARY}>
              <UserRound className="h-4 w-4" aria-hidden />
              {tx({ vi: 'Đăng nhập', en: 'Sign in', zh: '登录' })}
            </button>
          </Notice>
        )
      )}

      <div className="grid items-start gap-5 lg:grid-cols-3">
        <section aria-labelledby="today-title" className={`${CARD} space-y-5 p-4 sm:p-6 lg:col-span-2 lg:row-span-2`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="today-title" className={H2}>
              {tasks.length > 0
                ? tx({ vi: `Hôm nay có ${tasks.length} việc`, en: `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'} today`, zh: `今天有${tasks.length}件事` })
                : tx({ vi: 'Hôm nay đã xong việc', en: 'All done for today', zh: '今天的事都做完了' })}
            </h2>
            <button type="button" onClick={() => props.onOpenLog('water')} className={BTN_SECONDARY}>
              <NotebookPen className="h-4 w-4" aria-hidden />
              {tx({ vi: 'Ghi việc khác', en: 'Log something else', zh: '记录其他' })}
            </button>
          </div>

          {tasks.length === 0 && (
            <p className={`text-base leading-relaxed ${MUTED}`}>
              {next
                ? tx({
                    vi: `Việc kế tiếp vào ${formatDay(next.dateIso).toLowerCase()}: ${next.waterPlants.length} chậu cần tưới, ${next.fertilizePlants.length} chậu cần bón.`,
                    en: `Next up ${/^\d/.test(formatDay(next.dateIso)) ? `on ${formatDay(next.dateIso)}` : formatDay(next.dateIso).toLowerCase()}: ${next.waterPlants.length} to water, ${next.fertilizePlants.length} to feed.`,
                    zh: `下一次：${formatDay(next.dateIso)}，${next.waterPlants.length}盆浇水，${next.fertilizePlants.length}盆施肥。`,
                  })
                : tx({ vi: 'Bảy ngày tới chưa có việc nào đến hạn.', en: 'Nothing is due in the next seven days.', zh: '未来七天没有到期事项。' })}
            </p>
          )}
          {water.length > 0 && <TaskGroup type="water" tasks={water} onDone={props.onDone} onSnooze={props.onSnooze} onOpenPlant={props.onOpenPlant} />}
          {feed.length > 0 && <TaskGroup type="fertilize" tasks={feed} onDone={props.onDone} onSnooze={props.onSnooze} onOpenPlant={props.onOpenPlant} />}

          {water.length > 0 && (
            <p className="rounded-2xl bg-forest-50 px-4 py-3 text-sm leading-relaxed text-forest-950 dark:bg-white/5 dark:text-cream-100">
              <strong>{tx({ vi: 'Thử đất trước khi tưới: ', en: 'Check the soil first: ', zh: '浇水前先摸土：' })}</strong>
              {tx({
                vi: 'cắm ngón tay sâu khoảng 5 cm, thấy khô mới tưới, tưới tới khi nước chảy ra lỗ đáy. Chu kỳ ngày chỉ là lời nhắc.',
                en: 'push a finger about 5 cm (2 inches) in and water only if it feels dry, until water drains from the bottom. The schedule is only a reminder.',
                zh: '手指插入约5厘米，感觉干了再浇，浇到底孔出水为止。周期天数仅作提醒。',
              })}{' '}
              <a href="https://extension.illinois.edu/container-gardens/watering-container-garden" target="_blank" rel="noopener noreferrer" className={`font-bold underline underline-offset-2 ${FOCUS}`}>
                {tx({ vi: 'Nguồn: Đại học Illinois', en: 'Source: Illinois Extension', zh: '来源：伊利诺伊大学推广站' })}
              </a>
            </p>
          )}

          {doneToday.length > 0 && (
            <section aria-label={tx({ vi: 'Đã làm hôm nay', en: 'Done today', zh: '今天已完成' })} className="border-t border-forest-100 pt-4 dark:border-white/10">
              <h3 className="text-base font-bold text-forest-950 dark:text-cream-50">{tx({ vi: `Đã làm hôm nay: ${doneToday.length}`, en: `Done today: ${doneToday.length}`, zh: `今天已完成：${doneToday.length}` })}</h3>
              <ul className="mt-1">
                {doneToday.slice(0, 12).map((l) => (
                  <li key={l.id} className="flex items-center justify-between gap-3">
                    <span className={`min-w-0 truncate text-sm ${MUTED}`}>
                      <Check className="mr-1.5 inline h-4 w-4 text-herbal-600" aria-hidden />
                      {l.plant_name}: {logSummary(l)}
                    </span>
                    <button type="button" onClick={() => props.onUndo(l)} aria-label={tx({ vi: `Hoàn tác: ${l.plant_name}`, en: `Undo: ${l.plant_name}`, zh: `撤销：${l.plant_name}` })} className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl px-3 text-sm font-bold text-forest-800 hover:bg-forest-50 dark:text-cream-100 dark:hover:bg-white/10 ${FOCUS}`}>
                      <Undo2 className="h-4 w-4" aria-hidden />
                      {tx({ vi: 'Hoàn tác', en: 'Undo', zh: '撤销' })}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </section>

        <WeatherCard city={props.city} weather={weather} onEditGarden={props.onEditGarden} />

        <section aria-labelledby="harvest-title" className={`${CARD} space-y-3 p-4 sm:p-6`}>
          <h2 id="harvest-title" className="font-serif text-xl font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Sắp thu hoạch', en: 'Harvest soon', zh: '即将收获' })}</h2>
          {harvests.length === 0 ? (
            <p className={`text-sm leading-relaxed ${MUTED}`}>
              {tx({
                vi: 'Chỉ tính cho rau, củ, quả ngắn ngày có trong lịch gieo trồng. Vườn chưa có cây nào thuộc nhóm này.',
                en: 'Shown only for short-season crops in our planting calendar. None of your plants match yet.',
                zh: '仅计算种植历中的短季蔬果。您的花园暂无此类植物。',
              })}
            </p>
          ) : (
            <>
              <ul className="space-y-4">
                {harvests.slice(0, 5).map(({ plant, estimate }) => (
                  <li key={plant.id}>
                    <button type="button" onClick={() => props.onOpenPlant(plant)} className={`w-full rounded-xl text-left ${FOCUS}`}>
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="min-w-0 truncate text-base font-bold text-forest-950 dark:text-cream-50">{plant.custom_name}</span>
                        <span className="shrink-0 text-sm font-bold text-forest-800 dark:text-herbal-500">
                          {estimate.daysLeft > 0
                            ? tx({ vi: `còn ${estimate.daysLeft} ngày`, en: `in ${estimate.daysLeft} ${estimate.daysLeft === 1 ? 'day' : 'days'}`, zh: `还有${estimate.daysLeft}天` })
                            : tx({ vi: 'có thể hái', en: 'may be ready', zh: '可以采收' })}
                        </span>
                      </span>
                      <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-forest-100 dark:bg-white/10">
                        <span className="block h-full rounded-full bg-herbal-600" style={{ width: `${estimate.progress}%` }} />
                      </span>
                      <span className={`mt-1 block text-sm ${MUTED}`}>{formatRange(keyToDate(estimate.fromKey), keyToDate(estimate.toKey))}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className={`text-sm ${MUTED}`}>{tx({ vi: 'Ước tính từ ngày trồng, thời tiết có thể làm sớm hoặc muộn hơn.', en: 'Estimated from the planting date. Weather can shift it.', zh: '按种植日期估算，天气可能使其提前或推迟。' })}</p>
            </>
          )}
        </section>
      </div>

      <section aria-labelledby="week-title" className={`${CARD} space-y-4 p-4 sm:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="week-title" className="flex items-center gap-2 font-serif text-xl font-bold text-forest-950 dark:text-cream-50">
            <CalendarClock className="h-5 w-5 text-herbal-700 dark:text-herbal-500" aria-hidden />
            {tx({ vi: 'Bảy ngày tới', en: 'Next seven days', zh: '未来七天' })}
          </h2>
          <button type="button" onClick={props.onDownloadIcs} className={BTN_SECONDARY}>
            <Download className="h-4 w-4" aria-hidden />
            {tx({ vi: 'Thêm vào lịch điện thoại', en: 'Add to phone calendar', zh: '加入手机日历' })}
          </button>
        </div>
        <ol className="grid gap-2 sm:grid-cols-4 xl:grid-cols-7">
          {forecast.map((d) => (
            <li key={d.dateIso} className={`flex gap-3 rounded-2xl px-3.5 py-3 sm:block ${d.dayOffset === 0 ? 'bg-forest-900 text-white dark:bg-herbal-700' : 'bg-forest-50 text-forest-950 dark:bg-white/5 dark:text-cream-50'}`}>
              <p className="w-24 shrink-0 text-sm font-bold sm:w-auto">
                {weekday(d.dateIso)} · {formatDay(d.dateIso)}
              </p>
              <div className="min-w-0 flex-1 space-y-0.5 text-sm sm:mt-1.5">
                {d.totalTasks === 0 && <p className="opacity-75">{tx({ vi: 'Không có việc', en: 'Nothing due', zh: '无事项' })}</p>}
                {(['water', 'fertilize'] as const).map((type) => {
                  const list = type === 'water' ? d.waterPlants : d.fertilizePlants;
                  return list.length > 0 ? (
                    <p key={type} title={list.map((p) => p.plantName).join(', ')}>
                      <strong>{CARE_UI[type].label()} {list.length}: </strong>
                      {list.slice(0, 2).map((p) => p.plantName).join(', ')}
                      {list.length > 2 && ` +${list.length - 2}`}
                    </p>
                  ) : null;
                })}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};

const WeatherCard: React.FC<{ city: string; weather: WeatherState; onEditGarden: () => void }> = ({ city, weather, onEditGarden }) => {
  const days = weather.data?.days || [];
  const [today, ...rest] = days;
  const Icon = today ? WEATHER_ICON[weatherKind(today)] : CloudSun;
  return (
    <section aria-labelledby="weather-title" className={`${CARD} space-y-4 p-4 sm:p-6`}>
      <div className="flex items-center justify-between gap-2">
        <h2 id="weather-title" className="font-serif text-xl font-bold text-forest-950 dark:text-cream-50">{tx({ vi: 'Thời tiết', en: 'Weather', zh: '天气' })}</h2>
        <button type="button" onClick={onEditGarden} className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2 text-sm font-bold text-forest-800 underline-offset-2 hover:underline dark:text-cream-100 ${FOCUS}`}>
          <MapPin className="h-4 w-4" aria-hidden />
          {city}
        </button>
      </div>
      {weather.status === 'loading' && <div className="h-24 animate-pulse rounded-2xl bg-forest-50 dark:bg-white/5" />}
      {weather.status === 'off' && <p className={`text-sm ${MUTED}`}>{tx({ vi: 'Chưa lấy được dự báo. Danh sách việc vẫn dùng bình thường.', en: 'The forecast is not available right now. Your task list still works.', zh: '暂时无法获取预报，事项清单仍可正常使用。' })}</p>}
      {weather.status === 'no_place' && <p className={`text-sm ${MUTED}`}>{tx({ vi: 'Chưa nhận ra tên tỉnh. Bấm vào tên nơi ở phía trên để chọn lại.', en: 'We could not recognise this place. Tap its name above to choose again.', zh: '无法识别该地点。请点击上方地名重新选择。' })}</p>}
      {today && (
        <>
          <div className="flex items-center gap-4">
            <Icon className="h-12 w-12 shrink-0 text-amber-600 dark:text-amber-300" strokeWidth={1.5} aria-hidden />
            <div>
              <p className="text-2xl font-bold text-forest-950 dark:text-cream-50">{Math.round(today.tmin)} – {Math.round(today.tmax)}°C</p>
              <p className={`text-sm ${MUTED}`}>
                {weatherLabel(weatherKind(today))}
                {today.rain_mm > 0 && ` · ${tx({ vi: `mưa ${formatMm(today.rain_mm)}`, en: `${formatMm(today.rain_mm)} rain`, zh: `降雨${formatMm(today.rain_mm)}` })}`}
              </p>
            </div>
          </div>
          {weather.tips.map((t) => (
            <p key={t} className="rounded-xl bg-amber-50 px-3.5 py-2.5 text-sm leading-relaxed text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">{tipText(t)}</p>
          ))}
          {rest.length > 0 && (
            <ul className="grid grid-cols-4 gap-1 text-center">
              {rest.slice(0, 4).map((d) => {
                const kind = weatherKind(d);
                const DayIcon = WEATHER_ICON[kind];
                return (
                  <li key={d.date} className="space-y-1 text-sm text-forest-950 dark:text-cream-50">
                    <p className={MUTED}>{weekday(d.date)}</p>
                    <DayIcon className="mx-auto h-5 w-5" aria-label={weatherLabel(kind)} />
                    <p className="font-bold">{Math.round(d.tmax)}°</p>
                    <p className={MUTED}>{d.rain_mm > 0 ? formatMm(d.rain_mm) : '–'}</p>
                  </li>
                );
              })}
            </ul>
          )}
          <p className={`text-sm ${MUTED}`}>
            {tx({ vi: 'Dự báo: ', en: 'Forecast: ', zh: '预报：' })}
            <a href="https://api.met.no/" target="_blank" rel="noopener noreferrer" className={`underline underline-offset-2 ${FOCUS}`}>MET Norway</a>
            {', '}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" className={`underline underline-offset-2 ${FOCUS}`}>CC BY 4.0</a>
            {tx({ vi: '. Đã gom theo ngày.', en: '. Summarised by day.', zh: '，已按天汇总。' })}
          </p>
        </>
      )}
    </section>
  );
};

const formatMm = (mm: number): string => `${mm < 1 ? '<1' : Math.round(mm)} mm`;
