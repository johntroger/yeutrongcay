/**
 * Bản tiếng Anh của phần hướng dẫn từng miền trong SEASONAL_CALENDAR_DATA (dữ liệu gốc chỉ có tiếng Việt).
 * Thứ tự và số lượng `tasks` phải khớp bản gốc vì checklist lưu theo chỉ số.
 */
import type { MonthSeasonalData, RegionalGuide, RegionKey } from './seasonalCalendar.ts';
import { overlayZhMonthData } from '../services/zhContentService.ts';

type GuideText = Omit<RegionalGuide, 'recommended_plant_ids'>;

const g = (climate_tag: string, climate_desc: string, tasks: string[], pest_alert: string, pro_tip: string): GuideText => ({
  climate_tag,
  climate_desc,
  tasks,
  pest_alert,
  pro_tip,
});

export const REGIONAL_GUIDES_EN: Record<number, Record<RegionKey, GuideText>> = {
  1: {
    north: g('Cold, frosty some nights', 'Averages of 14-20°C with sharp cold spells. Growth is slow, so avoid late watering that chills roots.',
      ['Water around 10 am once the sun is out', 'Mulch with rice husk charcoal or rotted straw to keep roots warm', 'Remove old branches and leaves before the pre-Tet flush'],
      'Aphids on kumquat and pomelo tips, powdery mildew', 'If frost settles overnight, rinse the leaves lightly with clean water before the sun hits them.'),
    central: g('End of the rains, cool', 'Rain fades and the air slowly warms. A good time to loosen soil and add nutrients.',
      ['Add worm castings and well-rotted compost as a base feed', 'Check pot drainage holes after the long rains', 'Sow herbs and aromatic greens'],
      'Small snails eating shoots, collar rot in wet soil', 'A thin ring of agricultural lime around the pot rim keeps snails from climbing in.'),
    south: g('Cool dry season, plenty of sun', '23-31°C with sun all day. Prime time for balcony fruit trees and flowers.',
      ['Water well twice a day, 6-7 am and about 5 pm', 'Feed organic NPK to push Tet flower buds', 'Air-layer roses, bougainvillea and Ming aralia'],
      'Thrips on rose tips, red spider mites in dry air', 'Spray ginger-garlic-chili solution or neem oil at dusk to keep spider mites down.'),
  },
  2: {
    north: g('Damp drizzle, warming up', 'Humidity passes 85% and soil stays soft. The best month of the year for cuttings and seed.',
      ['Root cuttings of Ming aralia, Indian borage and wild betel while the air is humid', 'Repot perennials into larger containers', 'Feed seaweed fertilizer to push new buds'],
      'White mold and root rot in very humid air', 'Keep pots in moving air and hold back water when humidity passes 90%.'),
    central: g('Warm sun, light wind', 'Stable, storm-free weather. Fruit trees begin to set fruit.',
      ['Sow bird-eye chili, cherry tomato and yardlong bean', 'Feed organic potassium to help fruit set', 'Put up trellises for passion fruit and luffa'],
      'Mealybugs, mosquito bugs piercing young fruit', 'Bag young fruit right after petals drop to stop fruit flies.'),
    south: g('Dry season, strong sun', 'Sun comes early and water evaporates fast. Mulch and water enough.',
      ['Mulch pots with coir or sawdust', 'Water twice a day without skipping', 'Prune weak and diseased twigs inside the canopy'],
      'Spider mites bleaching leaves, thrips curling tips', 'Hose the underside of leaves in the early morning to wash off mite eggs.'),
  },
  3: {
    north: g('Mild, scattered spring showers', '20-27°C, the most comfortable weather of the year for herbs and fruit trees.',
      ['Plant balcony fruit: dwarf guava, ambarella, everbearing lime', 'Shape herbs into open, rounded bushes', 'Feed diluted worm tea once a week'],
      'Diamondback moth on greens, thrips on young flower buds', 'Hang yellow sticky traps around the balcony to catch small flying insects.'),
    central: g('Sunny, turning dry', 'Midday sun starts to bite. Prepare 30% shade netting for seedlings.',
      ['Sow mini cucumber and balcony squash', 'Water early, before the sun is high', 'Loosen the mix and add rice husks and charcoal'],
      'Citrus leaf miner, sticky aphids', 'Remove and destroy badly mined leaves, then spray garlic-chili solution before the next flush.'),
    south: g('Peak of the hot dry season', '32-36°C with harsh afternoons. Water more and protect the roots.',
      ['Install timed drip irrigation', 'Move sun-sensitive pots into midday shade', 'Feed silicon and calcium to help plants cope with heat'],
      'Leaf edge burn from hot potting mix, mealybugs', 'Stand pots over a saucer of gravel and water: evaporation cools the root zone.'),
  },
  4: {
    north: g('Strong warm sun, early summer', '24-30°C. Plants jump after each early shower.',
      ['Harvest the first aromatic herbs and dry them', 'Increase microbial organic fertilizer', 'Protect trellises from afternoon thunderstorms'],
      'Leaf rollers, 28-spot ladybird on tomato leaves', 'Rinse leaves with clean water after the first heavy rains of the season.'),
    central: g('Hot dry southwest wind begins', 'Dry wind strips water quickly and leaves wilt in the early afternoon.',
      ['Cover the soil surface with straw or soybean hulls', 'Soak both the soil and the walls of clay pots', 'Use 50% black shade netting against harsh sun'],
      'Thrips, scorched young tips', 'Avoid chemical nitrogen on hot windy days, roots are already under heat stress.'),
    south: g('End of dry season, first storms', 'Sudden thunderstorms follow long sunny spells.',
      ['Check the ties on fruit trellises against gusts', 'Clean saucers so mosquitoes cannot breed', 'Thin dense foliage for airflow'],
      'Anthracnose after storms, local waterlogging', 'Loosen the crusted topsoil after storms so roots can breathe.'),
  },
  5: {
    north: g('Summer heat, 31-37°C', 'Long hours of direct sun. West-facing balconies absorb heat from concrete walls.',
      ['Use foam boxes or white plastic pots to insulate roots', 'Water twice a day, early morning and evening', 'Pick aralia, Indian borage and mint leaves and dry them in shade'],
      'Spider mites and aphids on young tips', 'Water before 8 am or after 5 pm. Midday watering is wasted to evaporation, and hot water left in hoses hurts roots.'),
    central: g('Harsh sun, strong Lao wind', 'A long dry spell. Honeysuckle, bougainvillea and cacti cope best.',
      ['Water leafy greens and new cuttings first', 'Harvest ripe fruit before it sunburns', 'Mist the air in the late afternoon'],
      'Burnt leaf tips, flea beetles', 'Put sun-hardy plants on the outer edge as a screen for tender herbs inside.'),
    south: g('Rainy season begins, evening showers', 'Rain most days and high humidity. Lush growth, but waterlogging risk rises.',
      ['Raise pots 3-5 cm off the floor', 'Apply Trichoderma against root rot', 'Add slow-release organic granules'],
      'Root rot from waterlogging, snails at night', 'Mix about 30% perlite or treated coal cinders into the soil for fast drainage.'),
  },
  6: {
    north: g('Peak heat', 'Balcony floors can pass 42°C. Protect the root zone.',
      ['Shade with 50% netting', 'Cool the balcony with water after 6 pm', 'Feed diluted fermented fish fertilizer regularly'],
      'Leaf beetles, mealybugs', 'Keep a tray of cool water near the pots: evaporation lowers the temperature around the canopy.'),
    central: g('Dry coastal sun', 'Sea wind carries light salt on top of strong sun. Rinse leaves regularly.',
      ['Rinse leaves with fresh water in the morning', 'Cut fertilizer to half strength', 'Keep moisture in with straw mulch'],
      'Bacterial wilt and yellowing', 'Use composite or terracotta pots, thin metal and plastic pots overheat roots.'),
    south: g('Full rainy season with sunny breaks', 'Vigorous green growth. Good for layering and grafting.',
      ['Air-layer balcony fruit trees', 'Pinch herbs so they branch', 'Harvest summer ambarella, lime and chili'],
      'Bacterial leaf spot, caterpillars', 'Remove leaves within 10 cm of the soil so rain splash does not spread fungal spores.'),
  },
  7: {
    north: g('Sun and heavy downpours', 'Hot, humid tropical weather. Pests build up fast after rain.',
      ['Check for pests every morning', 'Reinforce trellises ahead of tropical storms', 'Lime the soil against fungi'],
      'Frogeye spot, anthracnose, stink bugs', 'Paint the trunk base of woody fruit trees with 1% lime wash against fungi and egg-laying insects.'),
    central: g('Long heat, first coastal lows', 'The end of the drought, with cooling showers beginning.',
      ['Start preparing soil for autumn flowers and seedlings', 'Feed organic potassium to fruit trees', 'Clear dry and broken branches'],
      'Black sticky aphids, scale insects', 'Wipe scale off stems with a cotton bud dipped in 70% alcohol.'),
    south: g('Persistent rain, saturated air', 'Many days of rain in a row. Pot drainage comes first.',
      ['Tilt pots slightly if water sits in the base', 'Add lime where the mix has turned acidic', 'Stop quick-release fertilizer during continuous rain'],
      'Collar rot, millipedes on young roots', 'Scatter pomelo or orange peel around pots to discourage slugs and millipedes.'),
  },
  8: {
    north: g('Turning to a mild autumn', 'The second-best time of year to renew the whole balcony garden.',
      ['Sow for autumn and winter: perilla, mugwort, cherry tomato', 'Refresh the mix with worm castings', 'Pinch herbs for side shoots'],
      'Green caterpillars, butterflies laying eggs on young leaves', 'Steep garlic, chili and ginger in alcohol for a week, dilute and spray to deter egg-laying butterflies.'),
    central: g('Storm season begins', 'Strong wind and sudden heavy rain. Secure everything on the balcony.',
      ['Bring tall pots down to floor level', 'Tie pots and trellises to a solid railing', 'Clear balcony drains'],
      'Torn leaves, flooded roots, stem rot', 'Use netting or a tarpaulin as temporary cover when gusts of force 6 or more are forecast.'),
    south: g('Steady rain, warm', '26-30°C on most days. Trees push shoots and flowers ahead of the fruit season.',
      ['Add phosphorus and potassium for flower buds', 'Remove unproductive water shoots', 'Sow more coriander and basil under cover'],
      'Stink bugs on young tips, anthracnose', 'Rice husk ash or finely crushed eggshell around the base adds slow calcium.'),
  },
  9: {
    north: g('Golden autumn, soft sun', '25-31°C, cooler late in the month, moderate humidity. Herbs are at their most fragrant.',
      ['Harvest herbs for tea', 'Feed plants that flower in the cool season', 'Sow chamomile, purple lettuce and herbs'],
      'Woolly aphids, green loopers', 'Dry herbs in airy shade during the mild autumn sun to keep their aroma.'),
    central: g('The flood season arrives', 'Da Nang averages about 350 mm and October is wetter still. Focus on drainage and root rot.',
      ['Stop all root feeding', 'Raise pots above runoff on the floor', 'Remove damaged leaves so fungi do not spread'],
      'Phytophthora root rot spreading in runoff', 'Drench the root ball with Trichoderma every 10 days to protect fine roots.'),
    south: g('Afternoon showers, sunny days', 'Warm and convenient for preparing balcony fruit for Tet.',
      ['Lightly girdle or withhold water to trigger flowering in ambarella and guava', 'Feed phosphorus-rich bat guano or fermented fish', 'Sow dwarf cherry tomatoes for new year fruit'],
      'Fruit flies, thrips', 'Hang protein-bait fruit fly traps 1.5 m away from the plants to draw flies off.'),
  },
  10: {
    north: g('Cool autumn, gradually drier', '22-29°C and less rain. Pot surfaces dry quickly on dry days. The main sowing month for winter vegetables.',
      ['Sow or transplant winter crops: kohlrabi, cabbage, carrot, lettuce, garland chrysanthemum', 'Plant potatoes from 25 October and garlic during the month', 'Mulch with coir or rice husk charcoal to hold moisture on dry days'],
      'Whitefly, dry leaf edges', 'Push a finger 2 cm into the soil and water only if it is dry. A dry surface does not mean dry roots.'),
    central: g('Peak of the flood season', 'The wettest month of the year, about 630 mm on average in Da Nang. Too early to sow outdoors.',
      ['Raise pots and check drains after every heavy rain', 'Raise seedlings under cover, ready to plant when rain eases', 'Secure trellises and take down hanging pots before storms'],
      'Root rot, damping-off in seedlings, snails', 'Stop feeding during continuous rain: nutrients wash out and waterlogged roots cannot take them up.'),
    south: g('End of the rains', 'Rain thins to short showers and sunny hours lengthen. Good for composting and pre-flowering feed.',
      ['Sow cool-season crops as rain eases: tomato, cabbage, lettuce', 'Stop nitrogen on yellow Mai and switch to phosphorus and potassium', 'Tidy fruit tree canopies'],
      'Bud borers, thrips on young petals', 'Hold back water for 3 to 5 days to help flower buds form, then water deeply again with organic phosphorus.'),
  },
  11: {
    north: g('Cool and dry', '19-25°C with little rain. Good weather for most winter vegetables.',
      ['Plant potatoes before 15 November', 'Sow the next round of lettuce, garland chrysanthemum, coriander and daikon', 'Water in the morning after the sun is out', 'Look after winter cherry tomatoes that are setting fruit'],
      'Diamondback moth and aphids on brassicas, thrips, gray mold', 'Cover warm-season plants with clear plastic at night below 13°C and open it in the morning.'),
    central: g('Still rainy, getting cooler', 'Da Nang still averages about 450 mm. Prepare soil and seedlings for the winter-spring season.',
      ['Replace washed-out topsoil and mix in rotted compost', 'Raise cabbage, kohlrabi and tomato seedlings under cover', 'Cut broken branches and diseased leaves after storms'],
      'Root rot, anthracnose, snails', 'Stagger sowings 7 to 10 days apart so one storm cannot take every seedling.'),
    south: g('Dry season, warm sun', '23-31°C and rain drops off fast. The easiest vegetable season of the year in the South.',
      ['Care for mini pomelo and lime fruit for Tet', 'Water twice a day, early morning and late afternoon', 'Feed microbial organic fertilizer every 10 days', 'Propagate herbs from cuttings'],
      'Thrips on Mai and ornamentals, spider mites', 'Thrips like dry heat: mist the underside of leaves in the morning and hang sticky traps to monitor them.'),
  },
  12: {
    north: g('Cold and dry, sharp cold spells', '16-22°C on average, with cold surges below 10°C. Cool-season greens keep growing while warm-season plants nearly stop.',
      ['Sow the next round of mustard greens, lettuce, garland chrysanthemum and coriander for Tet', 'Water lightly in the morning and leave nothing standing overnight', 'Move warm-season plants out of the wind', 'Harvest ripe cherry tomatoes'],
      'Yellow leaves from cold roots, gray mold, aphids', 'On nights below 13°C, cover warm-season plants with film or plastic bags and uncover them in the sun.'),
    central: g('Rain easing, cool', '20-25°C with about 220 mm of rain left in Da Nang. The winter-spring vegetable season opens.',
      ['Sow winter-spring vegetables on dry days: mustard greens, lettuce, green bean, daikon', 'Move tomato, cabbage and kohlrabi seedlings into large pots', 'Keep beds and pots free-draining, showers still come'],
      'Woolly aphids on fruit stalks, petal-eating caterpillars', 'Keep the pot base clean and clear fallen leaves where insects shelter.'),
    south: g('Dry warm sun, cooler nights', '21-31°C. Time to harvest sweet fruit and prepare Tet flowers.',
      ['Schedule leaf stripping for yellow Mai, usually around the 15th of the last lunar month depending on bud size', 'Care for kumquat and ornamental chili in fruit', 'Set up wick watering or a timer before a long trip home'],
      'Thrips on petals, ants carrying mealybugs to the tips', 'Wrap double-sided tape around the base to stop ants carrying mealybugs upward.'),
  },
};

/** Dữ liệu tháng theo ngôn ngữ. Bản zh thiếu gói dịch thì rơi về tiếng Anh, không rơi về tiếng Việt */
export function localizeMonthData(month: MonthSeasonalData, lang: string): MonthSeasonalData {
  if (lang === 'vi') return month;
  const en = REGIONAL_GUIDES_EN[month.month];
  const base: MonthSeasonalData = {
    ...month,
    regions: {
      north: { ...month.regions.north, ...en.north },
      central: { ...month.regions.central, ...en.central },
      south: { ...month.regions.south, ...en.south },
    },
  };
  return overlayZhMonthData(base, lang);
}
