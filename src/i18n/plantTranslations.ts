import { Plant } from '../types/index.ts';
import { getZhPlant } from '../services/zhContentService.ts';

export interface LocalizedPlantData {
  common_name: string;
  aliases: string[];
  description: string;
  quick_answer?: string;
  growth_time: string;
  seasonality?: {
    north: string;
    central: string;
    south: string;
    best_months: number[];
    warning?: string;
  };
  medical_info?: {
    uses: string[];
    folk_remedies?: string[];
    preparation?: string[];
    toxicity_warning?: string;
    contraindications?: string[];
    drug_interactions?: string[];
    disclaimer: string;
    confusion_risk?: {
      confused_with: string;
      distinguishing_features: string;
    };
  };
  botanical_details?: {
    family?: string;
    native_range?: string;
    active_compounds?: string[];
    ecological_features?: string[];
    soil_ph?: string;
    ideal_temp?: string;
    pot_size?: string;
  };
  how_to_grow_steps?: {
    step: number;
    title: string;
    instruction: string;
  }[];
  faqs?: {
    question: string;
    answer: string;
  }[];
  monetization_tips?: string[];
  tags: string[];
}

export const PLANT_ENGLISH_MAP: Record<string, LocalizedPlantData> = {
  'herb-01': {
    common_name: 'Indian Borage (Cuban Oregano)',
    aliases: ['Mexican Mint', 'Spanish Thyme', 'Broadleaf Thyme'],
    description: 'A prized medicinal succulent herb and natural throat remedy for coughs and colds. Rich in thymol and carvacrol essential oils, exhibiting potent antimicrobial properties.',
    quick_answer: 'Indian Borage (Plectranthus amboinicus) is a fast-growing succulent herb prized in traditional medicine. It flourishes in partial shade, requires moderate watering every 2-3 days, and roots effortlessly from stem cuttings in balcony pots.',
    growth_time: 'Harvest leaves in 20 days; entire bush matures in 45 days',
    seasonality: {
      north: 'Thrives from March to September; protect from cold northern winds in winter',
      central: 'Year-round cultivation; ensure free-draining substrate during monsoons',
      south: 'Grows vigorously year-round under filtered bright sunlight',
      best_months: [2, 3, 4, 8, 9],
      warning: 'Avoid root waterlogging during extended rainfall',
    },
    medical_info: {
      uses: ['Relieves phlegm, hoarseness, and sore throat', 'Reduces fever safely in children', 'Culinary aromatic for sour soups'],
      folk_remedies: [
        'Steam 5 fresh leaves with 2 green kumquats and 20g rock sugar for 20 minutes; sip syrup warm to soothe coughs.',
        'Crush fresh leaves with sea salt and apply directly to mosquito bites for immediate itch relief.'
      ],
      preparation: ['Prepare bottled herbal cough syrup with rock sugar', 'Brew fresh leaves as morning herbal tea'],
      toxicity_warning: 'Safe and non-toxic. For infants under 6 months old, use natural rock sugar instead of honey.',
      contraindications: [
        'Individuals with a history of sensitivity or allergy to essential oils from the mint family (Lamiaceae).',
        'Infants under 6 months old should not ingest concentrated pure essential oil without medical supervision.'
      ],
      drug_interactions: [
        'High natural carvacrol/thymol content may slightly enhance the effects of antifungal or blood-thinning medications when used in large medicinal doses over prolonged periods.'
      ],
      disclaimer: 'This information is for cultural and traditional reference only and is not a substitute for medical advice.',
      confusion_risk: {
        confused_with: 'Thai sweet basil or wild pond-side nettles',
        distinguishing_features: 'Leaves are exceptionally thick, succulent, covered in fine downy hair, releasing an aroma of citrus and oregano.'
      }
    },
    botanical_details: {
      family: 'Lamiaceae (Mint Family)',
      native_range: 'Tropical Africa, South Asia, and Southeast Asia',
      active_compounds: ['Thymol', 'Carvacrol', 'Flavonoids', 'Caryophyllene'],
      soil_ph: '6.0 - 7.5 (Well-drained sandy loam)',
      ideal_temp: '22°C - 35°C (Warm tropical climate)',
      pot_size: '20cm - 30cm pot diameter'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Take stem cutting', instruction: 'Cut a healthy 10-15cm stem tip with 3-4 leaf nodes using clean shears.' },
      { step: 2, title: 'Callus cut end', instruction: 'Let cutting air-dry in shade for 2-4 hours to prevent rot.' },
      { step: 3, title: 'Plant into porous mix', instruction: 'Insert into soil mixed with rice husk and perlite, watering lightly.' },
      { step: 4, title: 'Rooting and care', instruction: 'Keep in bright filtered light; vigorous roots establish within 7 days.' }
    ],
    faqs: [
      { question: 'Why are leaves turning pale or rotting at the base?', answer: 'This indicates overwatering or compacted soil. Reduce watering and improve drainage.' },
      { question: 'Can I harvest leaves continuously?', answer: 'Yes, pinch outer leaves regularly to encourage bushy side shoots.' }
    ],
    monetization_tips: [
      'Propagate rooted cuttings in starter pots for urban balcony gardeners.',
      'Produce artisanal organic cough syrup infused with kumquat and rock sugar.'
    ],
    tags: ['Cough Relief', 'Natural Antibiotic', 'Balcony Friendly', 'Family Safe']
  },

  'herb-02': {
    common_name: 'Purple Perilla (Shiso)',
    aliases: ['Red Shiso', 'Beefsteak Plant', 'Chinese Basil'],
    description: 'An aromatic culinary and therapeutic herb packed with anthocyanins and rosmarinic acid. Widely used for reducing chills, respiratory relief, and gout support.',
    quick_answer: 'Purple Perilla (Perilla frutescens) is an antioxidant-rich aromatic herb. It prefers full sun, balanced moisture, and loose fertile soil, providing continuous leaf harvests throughout the season.',
    growth_time: '35 days from seed; continuous leaf picking for 6 months',
    seasonality: {
      north: 'Spring to autumn; sow seeds from February to May',
      central: 'Grows well year-round outside heavy flood periods',
      south: 'Thrives year-round in well-aerated pots',
      best_months: [2, 3, 4, 5, 8],
      warning: 'Pinch flower buds early to prolong vegetative leaf harvesting',
    },
    medical_info: {
      uses: ['Eases respiratory congestion and colds', 'Alleviates allergic reactions', 'Supports uric acid elimination in gout sufferers'],
      folk_remedies: [
        'Boil a handful of fresh perilla leaves with sliced ginger; drink warm and cover with a blanket to induce therapeutic sweating for colds.',
        'Drink strained perilla leaf infusion daily to support healthy uric acid excretion.'
      ],
      preparation: ['Dehydrate leaves for loose herbal tea', 'Fresh garnish for ginger soups and broths'],
      toxicity_warning: 'Generally safe. Excessive consumption of concentrated oil should be avoided during pregnancy.',
      disclaimer: 'For educational reference only; consult a physician for medical conditions.',
      confusion_risk: {
        confused_with: 'Green perilla or wild coleus',
        distinguishing_features: 'Distinctive deep purple leaf undersides and signature spicy aroma.'
      }
    },
    botanical_details: {
      family: 'Lamiaceae (Mint Family)',
      native_range: 'East and Southeast Asia',
      active_compounds: ['Rosmarinic Acid', 'Perillaldehyde', 'Luteolin', 'Anthocyanins'],
      soil_ph: '6.0 - 7.0 (Humus-rich soil)',
      ideal_temp: '20°C - 32°C',
      pot_size: '25cm - 35cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Seed germination', instruction: 'Sow seeds on surface of moist seedling mix; light aids germination.' },
      { step: 2, title: 'Thinning', instruction: 'Thin seedlings to 20cm apart once they develop 4 true leaves.' },
      { step: 3, title: 'Pruning tips', instruction: 'Pinch top shoots when plant reaches 30cm to create a dense canopy.' }
    ],
    faqs: [
      { question: 'Why did my perilla flower quickly and stop producing leaves?', answer: 'Short day lengths trigger flowering. Prune flowers and harvest tops regularly.' }
    ],
    monetization_tips: [
      'Dehydrate clean leaves for artisanal herbal tea pouches.',
      'Supply pesticide-free fresh bunches to specialty health-food markets.'
    ],
    tags: ['Respiratory Care', 'Antioxidant', 'Gout Support', 'Culinary Herb']
  },

  'herb-03': {
    common_name: 'Fish Mint (Chameleon Plant)',
    aliases: ['Fish Herb', 'Heartleaf Houttuynia', 'Lizard Tail'],
    description: 'A cooling perennial wetland herb celebrated in Southeast Asian folk healing. Known for powerful diuretic, anti-inflammatory, and hemorrhoid relief qualities.',
    quick_answer: 'Fish Mint (Houttuynia cordata) is a moisture-loving perennial with heart-shaped leaves. It thrives in partial shade and wet soil, spreading quickly through rhizomes.',
    growth_time: '25 days from rhizome planting to first leaf harvest',
    seasonality: {
      north: 'Perennial foliage dies back in cold winters and re-sprouts in spring',
      central: 'Thrives year-round near water features and moist containers',
      south: 'Prolific growth all year with continuous harvest',
      best_months: [2, 3, 4, 8, 9, 10],
      warning: 'Never allow soil to dry out completely',
    },
    medical_info: {
      uses: ['Soothes hemorrhoids and inflammatory swelling', 'Clears heat toxins and promotes urination', 'Treats conjunctivitis and acne'],
      folk_remedies: [
        'Blend 50g fresh washed fish mint leaves with warm water, strain and drink daily for natural hemorrhoid support.',
        'Crush fresh leaves and apply topically to soothe inflamed acne bumps.'
      ],
      preparation: ['Juiced raw with coconut water', 'Consumed fresh alongside meals'],
      toxicity_warning: 'Very cooling property; individuals with cold digestive constitution should consume in moderation.',
      disclaimer: 'Consult medical specialists for advanced therapeutic management.',
      confusion_risk: {
        confused_with: 'Wild ground creepers or decorative chameleon ivy',
        distinguishing_features: 'Heart-shaped leaves that emit a pungent fish-like aroma when crushed.'
      }
    },
    botanical_details: {
      family: 'Saururaceae (Lizard\'s-tail Family)',
      native_range: 'Southeast Asia, East Asia, and Himalayas',
      active_compounds: ['Quercetin', 'Rutin', 'Hyperoside', 'Houttuynin'],
      soil_ph: '5.5 - 7.0 (Moist clay-loam)',
      ideal_temp: '18°C - 30°C',
      pot_size: 'Wide shallow tray (30-40cm width)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Select runners', instruction: 'Take root runners with 2-3 nodes.' },
      { step: 2, title: 'Plant shallowly', instruction: 'Bury runners 2cm deep in rich, damp soil.' },
      { step: 3, title: 'Keep moist', instruction: 'Water daily and maintain damp conditions.' }
    ],
    faqs: [
      { question: 'Can it grow in water basins?', answer: 'Yes, fish mint excels in semi-aquatic containers or wicking beds.' }
    ],
    monetization_tips: [
      'Sell starter trays with rooted stolons for home detox gardens.'
    ],
    tags: ['Detoxification', 'Anti-inflammatory', 'Moisture Loving', 'Easy Care']
  },

  'herb-04': {
    common_name: 'Ming Aralia (Folk Ginseng)',
    aliases: ['Polyscias Fruticosa', 'Vietnamese Ginseng of the Poor'],
    description: 'Renowned as the poor man\'s ginseng in Vietnamese herbalism. Rich in therapeutic saponins and amino acids, boosting stamina and nourishing blood circulation.',
    quick_answer: 'Ming Aralia (Polyscias fruticosa) is an evergreen medicinal shrub. It prefers partial shade, well-draining soil, and modest watering, serving both as an ornamental bonsai and blood tonic.',
    growth_time: 'Harvest young tender leaves after 3 months; root harvest after 3-5 years',
    seasonality: {
      north: 'Spring propagation (Feb-April) yields highest rooting success',
      central: 'Grows smoothly; keep protected during monsoon stagnation',
      south: 'Evergreen year-round growth under dappled canopy',
      best_months: [2, 3, 4, 9, 10],
      warning: 'Extremely sensitive to standing water; root rot occurs quickly if soil stays muddy',
    },
    medical_info: {
      uses: ['Restores vitality and relieves physical exhaustion', 'Improves sleep and memory retention', 'Relieves rheumatic joint soreness'],
      folk_remedies: [
        'Brew 10-15g dried roots into medicinal tonic tea for energy and mental clarity.',
        'Cook young leaves with carp or chicken broth for postpartum mothers to stimulate milk production.'
      ],
      preparation: ['Sun-dry sliced aged roots for medicinal infusions', 'Cook young leafy shoots in nourishing broths'],
      toxicity_warning: 'Contains saponins; avoid excessive dosages as it may cause hemolysis.',
      disclaimer: 'Traditional herbal reference; not intended to replace formal prescriptions.',
      confusion_risk: {
        confused_with: 'Broadleaf aralia or round-leaf decorative ming aralia',
        distinguishing_features: 'Fine, deeply serrated feathery leaves with an invigorating ginseng-like scent.'
      }
    },
    botanical_details: {
      family: 'Araliaceae (Ginseng Family)',
      native_range: 'Southeast Asia and Pacific Islands',
      active_compounds: ['Polysciasides (Saponins)', 'Essential Oils', 'B-complex Vitamins', 'Polysaccharides'],
      soil_ph: '6.0 - 6.8 (Free-draining organic mix)',
      ideal_temp: '22°C - 32°C',
      pot_size: '30cm - 50cm deep pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Woody cutting', instruction: 'Select semi-hardwood stems about finger thickness.' },
      { step: 2, title: 'Rooting medium', instruction: 'Plant in coarse river sand mixed with coco coir.' },
      { step: 3, title: 'Shaded location', instruction: 'Place under 60% shade cloth until new leaves sprout.' }
    ],
    faqs: [
      { question: 'How old should the roots be for medicinal use?', answer: 'Roots should be at least 3 years old, with optimal potency reached after 5 years.' }
    ],
    monetization_tips: [
      'Sculpt older rooted specimens into high-value medicinal indoor bonsai.',
      'Package dried sliced roots for wellness tea gift sets.'
    ],
    tags: ['Ginseng Alternative', 'Vitality Tonic', 'Bonsai Art', 'Deep Rooted']
  },

  'herb-05': {
    common_name: 'Common Mugwort',
    aliases: ['Wormwood', 'Felon Herb', 'Wild Artemisia'],
    description: 'A classic healing herb renowned for warming the meridians, halting bleeding, easing menstrual pain, and dispelling cold dampness in the body.',
    quick_answer: 'Common Mugwort (Artemisia vulgaris) is a resilient perennial herb that thrives in full sun and well-drained soil. It produces fragrant silver-undersided leaves year-round.',
    growth_time: '30 days for initial harvest; perennial rootstock lasts years',
    seasonality: {
      north: 'Spring is the most vigorous vegetative season',
      central: 'Perennial in pots; protect from torrential rains',
      south: 'Grows continuously with moderate shade in hot summer',
      best_months: [1, 2, 3, 8, 9, 10],
      warning: 'Provide good airflow to avoid fungal leaf rust',
    },
    medical_info: {
      uses: ['Harmonizes menstruation and eases cramps', 'Stops wound bleeding and relieves headaches', 'Used in traditional moxibustion therapy'],
      folk_remedies: [
        'Fry fresh mugwort with eggs in sesame oil to relieve postpartum fatigue and headache.',
        'Crush clean leaves with salt and bind over minor cuts to quickly stem bleeding.'
      ],
      preparation: ['Dehydrated for moxa sticks', 'Herbal steam baths for cold relief'],
      toxicity_warning: 'Avoid high medicinal doses during early pregnancy due to uterine stimulating properties.',
      disclaimer: 'For educational purposes; seek medical guidance for obstetrical matters.',
      confusion_risk: {
        confused_with: 'Wild ragweed or chrysanthemum greens',
        distinguishing_features: 'Deeply lobed dark green leaves with silvery-white woolly down underneath.'
      }
    },
    botanical_details: {
      family: 'Asteraceae (Daisy Family)',
      native_range: 'Eurasia and North Africa; naturalized worldwide',
      active_compounds: ['Cineole', 'Thujone', 'Sesquiterpene Lactones', 'Flavonoids'],
      soil_ph: '6.0 - 7.5',
      ideal_temp: '15°C - 28°C',
      pot_size: '25cm - 35cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Division', instruction: 'Divide root clumps with active shoots.' },
      { step: 2, title: 'Planting', instruction: 'Set root clumps in moist, well-aerated potting soil.' }
    ],
    faqs: [
      { question: 'Why are lower leaves drying out?', answer: 'Ensure adequate sunlight and check if the pot has become root-bound.' }
    ],
    monetization_tips: ['Handcraft aromatic moxa herbal bath bags.'],
    tags: ['Womens Wellness', 'Circulation', 'Moxibustion', 'Cold Relief']
  },

  'herb-06': {
    common_name: 'Wild Betel Leaf (Piper Sarmentosum)',
    aliases: ['Lol-lot Pepper', 'Wild Pepper', 'Cha-phlu'],
    description: 'An indispensable culinary and therapeutic vine. Excellent for warming the joints, dispelling bone aches, relieving bloating, and soothing cold abdominal pain.',
    quick_answer: 'Wild Betel Leaf (Piper sarmentosum) is a shade-loving creeping herb with glossy heart-shaped leaves. It roots readily from stem runners in damp, shaded corners.',
    growth_time: '30-40 days for abundant leaf picking',
    seasonality: {
      north: 'Grows well spring through autumn; keep warm in winter',
      central: 'Evergreen under tree canopies and shaded balconies',
      south: 'Extremely vigorous all year round',
      best_months: [2, 3, 4, 5, 8, 9],
      warning: 'Avoid harsh scorching midday sun which bleaches leaves',
    },
    medical_info: {
      uses: ['Relieves joint soreness, osteoarthritis, and rheumatism', 'Eases bloating and dyspepsia', 'Soothes sweaty hands and feet'],
      folk_remedies: [
        'Boil a large bundle of leaves and stems; soak feet in warm liquid before bed for joint comfort.',
        'Stir-fry beef wrapped in betel leaves for warming digestive nutrition.'
      ],
      preparation: ['Fresh leaf wraps for grilling', 'Decoctions for herbal foot baths'],
      toxicity_warning: 'Warm nature; consume in moderation if experiencing stomach heat or mouth ulcers.',
      disclaimer: 'Folk medicine reference; consult doctors for chronic joint disease.',
      confusion_risk: {
        confused_with: 'Betel vine (Piper betle) or piper chaba',
        distinguishing_features: 'Thinner leaves with distinct veins and mild pleasant peppery fragrance.'
      }
    },
    botanical_details: {
      family: 'Piperaceae (Pepper Family)',
      native_range: 'Tropical Southeast Asia',
      active_compounds: ['Piperine', 'Alkaloids', 'Beta-caryophyllene', 'Essential Oils'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '22°C - 32°C',
      pot_size: 'Wide shallow hanging basket or planter box'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Cuttings', instruction: 'Cut 20cm runners with adventitious roots.' },
      { step: 2, title: 'Bedding', instruction: 'Bury nodes 3cm in rich compost and water well.' }
    ],
    faqs: [
      { question: 'Can it grow under full sun?', answer: 'Full sun will scorch the leaves; it must have dappled shade or indirect light.' }
    ],
    monetization_tips: ['Harvest organic fresh bundles for culinary specialty restaurants.'],
    tags: ['Joint Support', 'Culinary Star', 'Shade Loving', 'Easy Groundcover']
  },

  'herb-07': {
    common_name: 'Bitter Ginger (Shampoo Ginger)',
    aliases: ['Awapuhi', 'Pinecone Ginger', 'Zingiber Zerumbet'],
    description: 'A prized tropical rhizome celebrated for cooling digestive heat, supporting liver detoxification, and conditioning hair with aromatic pinecone nectar.',
    quick_answer: 'Bitter Ginger (Zingiber zerumbet) is an exotic tropical perennial producing fragrant pinecone bracts. It prefers fertile, loose soil and partial sun on balconies.',
    growth_time: '6-8 months for mature rhizome harvest',
    seasonality: {
      north: 'Plant rhizomes in March; harvest in autumn before frost',
      central: 'Grows smoothly during wet warm seasons',
      south: 'Perennial with lush green foliage year-round',
      best_months: [2, 3, 4],
      warning: 'Ensure deep pots with ample drainage holes',
    },
    medical_info: {
      uses: ['Digestive bitter stimulating bile production', 'Supports liver function and detoxification', 'Natural botanical hair conditioner'],
      folk_remedies: [
        'Slice rhizomes, steep in pure honey, and take 1 teaspoon before meals for digestive well-being.',
        'Squeeze natural clear nectar from mature red pinecone cones to rinse and soften hair.'
      ],
      preparation: ['Steeped in raw honey', 'Extracted for organic hair rinses'],
      toxicity_warning: 'Use in moderation; avoid high doses during acute gastric ulcers.',
      disclaimer: 'Traditional botanical reference only.',
      confusion_risk: {
        confused_with: 'Standard culinary ginger (Zingiber officinale)',
        distinguishing_features: 'Taller cane-like stems and dramatic pinecone-shaped crimson flower heads.'
      }
    },
    botanical_details: {
      family: 'Zingiberaceae (Ginger Family)',
      native_range: 'Tropical Asia and Polynesia',
      active_compounds: ['Zerumbone', 'Humulene', 'Camphene', 'Curcumene'],
      soil_ph: '6.0 - 6.8',
      ideal_temp: '24°C - 35°C',
      pot_size: '35cm - 50cm deep container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Rhizome pieces', instruction: 'Select plump rhizomes with 2-3 live eye buds.' },
      { step: 2, title: 'Planting depth', instruction: 'Plant eyes facing upwards, 5cm under loose potting soil.' }
    ],
    faqs: [
      { question: 'When do pinecone flowers appear?', answer: 'Flowering typically occurs in late summer into early autumn.' }
    ],
    monetization_tips: ['Produce natural shampoo and hair serum from flower cones.'],
    tags: ['Hair Care', 'Digestive Bitter', 'Exotic Bloom', 'Honey Infusion']
  },

  'herb-08': {
    common_name: 'Red Turmeric (High Curcumin)',
    aliases: ['Crimson Turmeric', 'Curcuma Longa'],
    description: 'A prized native heirloom turmeric variety boasting exceptionally high curcumin levels. Celebrated for gastric ulcer repair, wound healing, and cellular antioxidant defense.',
    quick_answer: 'Red Turmeric (Curcuma longa) produces deep orange-red medicinal rhizomes. It thrives in warm, humid conditions with loose organic compost.',
    growth_time: '8-9 months from rhizome planting to harvest',
    seasonality: {
      north: 'Plant in early spring (Feb-April); harvest when foliage yellows in winter',
      central: 'Ideal for sandy loam garden beds',
      south: 'Prolific growth all year',
      best_months: [2, 3, 4],
      warning: 'Protect from heavy prolonged winter cold in northern mountains',
    },
    medical_info: {
      uses: ['Accelerates stomach ulcer and gastritis healing', 'Powerful antioxidant and anti-inflammatory', 'Brightens skin and speeds wound healing'],
      folk_remedies: [
        'Mix 1 teaspoon red turmeric powder with raw wild honey in warm water every morning for stomach comfort.',
        'Apply fresh turmeric juice to minor scratches to prevent keloid scarring.'
      ],
      preparation: ['Grind into pure nano-curcumin powder', 'Steep thin slices in honey'],
      toxicity_warning: 'Do not use large doses during pregnancy or alongside blood-thinning medication.',
      disclaimer: 'Consult gastroenterology physicians for ulcer management.',
      confusion_risk: {
        confused_with: 'Yellow turmeric or white zedoary',
        distinguishing_features: 'Rhizome core has an intense, brilliant deep-orange to crimson color.'
      }
    },
    botanical_details: {
      family: 'Zingiberaceae (Ginger Family)',
      native_range: 'South Asia and Southeast Asia',
      active_compounds: ['Curcuminoids (Curcumin, Demethoxycurcumin)', 'Turmerone', 'Zingiberene'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '22°C - 35°C',
      pot_size: '30cm - 45cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Sprout buds', instruction: 'Keep mother rhizomes in a moist burlap bag until eye buds sprout.' },
      { step: 2, title: 'Potting', instruction: 'Plant in potting soil enriched with vermicompost.' }
    ],
    faqs: [
      { question: 'When is turmeric ready to harvest?', answer: 'Harvest when leaves turn yellow and stems collapse naturally.' }
    ],
    monetization_tips: ['Process into premium organic turmeric starch and honey paste.'],
    tags: ['Stomach Health', 'Anti-inflammatory', 'Curcumin Gold', 'Wound Healing']
  },

  'herb-09': {
    common_name: 'Thorny Nightshade (Solanum Procumbens)',
    aliases: ['Solanum Hainanense', 'Liver Herb', 'Thorny Solanum'],
    description: 'Vietnam\'s premier indigenous medicinal vine for liver support. Clinically demonstrated to reduce elevated liver enzymes, calm viral hepatitis, and alleviate alcohol distress.',
    quick_answer: 'Thorny Nightshade is an indigenous creeping herb covered in tiny sharp prickles and violet flowers. It thrives in full sun and well-aerated sandy loam.',
    growth_time: '60 days for vine pruning; 6-8 months for roots',
    seasonality: {
      north: 'March to October is the peak growth window',
      central: 'Naturally adapted to arid sunny sandy soil',
      south: 'Grows smoothly year-round',
      best_months: [2, 3, 4, 8, 9],
      warning: 'Extremely intolerant of standing muddy water; roots rot easily',
    },
    medical_info: {
      uses: ['Protects liver hepatocytes and lowers elevated ALT/AST enzymes', 'Supports management of chronic hepatitis B', 'Relieves hangover and alcohol discomfort'],
      folk_remedies: [
        'Boil 30g dried vines in 1 liter of water; drink throughout the day to cleanse liver heat and protect liver health.'
      ],
      preparation: ['Sun-dry stems and leaves for decoctions', 'Processed into standardized extracts'],
      toxicity_warning: 'Avoid using during pregnancy or in children under 5 years old.',
      disclaimer: 'Botanical support only; patients with viral hepatitis should remain under specialist medical care.',
      confusion_risk: {
        confused_with: 'Wild eggplant or thorny solanum torvum',
        distinguishing_features: 'Creeping herbaceous vine, prominent yellow spines on both leaf surfaces and small orange berries.'
      }
    },
    botanical_details: {
      family: 'Solanaceae (Nightshade Family)',
      native_range: 'Endemic to Vietnam and Southern China',
      active_compounds: ['Glycoalkaloids (Solamargine, Solasonine)', 'Flavonoids', 'Diosgenin'],
      soil_ph: '6.0 - 7.5 (Sandy loam)',
      ideal_temp: '25°C - 38°C (Heat loving)',
      pot_size: '30cm pot with climbing trellis'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Stem cuttings', instruction: 'Take semi-hardwood cuttings with mature nodes.' },
      { step: 2, title: 'Provide trellis', instruction: 'Install a vertical wire support for creeping vines.' }
    ],
    faqs: [
      { question: 'Does it need full sun?', answer: 'Yes, full sunlight increases the concentration of medicinal glycoalkaloids.' }
    ],
    monetization_tips: ['Dry and package certified single-origin herbal tea bags.'],
    tags: ['Liver Care', 'Detox', 'Indigenous Herb', 'Sun Loving']
  },

  'herb-10': {
    common_name: 'Moringa (Drumstick Tree)',
    aliases: ['Miracle Tree', 'Horseradish Tree', 'Tree of Life'],
    description: 'A nutritional powerhouse tree packed with vitamins, bio-available calcium, and complete plant protein. Boosts immunity, cleanses blood, and enriches mother\'s milk.',
    quick_answer: 'Moringa (Moringa oleifera) is a rapid-growing drought-tolerant tree. It provides abundant vitamin-rich leaves for daily soups and shakes within 45 days.',
    growth_time: 'Harvest leaves in 45 days; prune regularly to maintain bush shape',
    seasonality: {
      north: 'Spring through autumn; protect young trees from cold winters',
      central: 'Thrives in coastal sandy soil',
      south: 'Continuous rapid growth throughout the year',
      best_months: [2, 3, 4, 5, 8],
      warning: 'Susceptible to root rot if pots lack drainage holes',
    },
    medical_info: {
      uses: ['Combats malnutrition and fatigue', 'Stabilizes blood sugar and lipid profiles', 'Promotes healthy breast milk production'],
      folk_remedies: [
        'Cook fresh leaves with minced shrimp for a cooling, nutrient-dense everyday family soup.'
      ],
      preparation: ['Dehydrated into green superfood powder', 'Cooked as leafy greens'],
      toxicity_warning: 'Do not consume roots or bark during pregnancy as they may stimulate uterine contractions.',
      disclaimer: 'Nutritional reference; not a medication.',
      confusion_risk: {
        confused_with: 'Sauropus androgynus or sesbania grandiflora',
        distinguishing_features: 'Tripinnate feathery leaves and winged seeds in long pods.'
      }
    },
    botanical_details: {
      family: 'Moringaceae (Moringa Family)',
      native_range: 'Indian Subcontinent; cultivated across tropics',
      active_compounds: ['Quercetin', 'Chlorogenic Acid', 'Isothiocyanates', 'Complete Amino Acids'],
      soil_ph: '6.0 - 7.5',
      ideal_temp: '25°C - 35°C',
      pot_size: '40cm - 60cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Seed soaking', instruction: 'Soak seeds in warm water for 12 hours.' },
      { step: 2, title: 'Prune canopy', instruction: 'Pinch leader shoot at 1 meter height to create low bushy branches.' }
    ],
    faqs: [
      { question: 'Can it be kept small on a balcony?', answer: 'Yes, heavy pruning keeps it manageable as a compact leafy bush.' }
    ],
    monetization_tips: ['Mill clean dehydrated leaves into premium green superfood powder.'],
    tags: ['Superfood', 'Vitamin Rich', 'Fast Growing', 'Immunity Boost']
  },

  'herb-11': {
    common_name: 'Green Chiretta (King of Bitters)',
    aliases: ['Andrographis Paniculata', 'Creat', 'Mahatita'],
    description: 'Renowned as nature\'s potent antibiotic bitter. Widely applied in Eastern medicine for clearing respiratory infections, sore throats, flu, and bacterial fevers.',
    quick_answer: 'Green Chiretta is a therapeutic bitter herb containing andrographolides. It loves warm sunshine, moderate moisture, and flowers with tiny white-violet blossoms.',
    growth_time: '60 days to harvest leaves before flowering',
    seasonality: {
      north: 'Grow in spring and summer; harvest before autumn flowering',
      central: 'Year-round cultivation in sunny pots',
      south: 'Prolific self-seeding in tropical gardens',
      best_months: [2, 3, 4, 5],
      warning: 'Harvest medicinal foliage before flower seeds set to preserve active potency',
    },
    medical_info: {
      uses: ['Relieves acute tonsillitis, pharyngitis, and bronchitis', 'Natural broad-spectrum antimicrobial action', 'Reduces fever and viral flu symptoms'],
      folk_remedies: [
        'Brew 5-10g dried leaves into bitter tea; drink warm over 3-5 days for severe throat inflammation.'
      ],
      preparation: ['Powdered into capsules to avoid intense bitterness', 'Decocted into bitter tonics'],
      toxicity_warning: 'Avoid during pregnancy and breastfeeding; do not take continuously for longer than 2 weeks.',
      disclaimer: 'Use under herbal practitioner guidance; discontinue if digestive upset occurs.',
      confusion_risk: {
        confused_with: 'Wild grass weeds or false chiretta',
        distinguishing_features: 'Square quadrangular stems and intense, unmistakable bitter taste.'
      }
    },
    botanical_details: {
      family: 'Acanthaceae (Acanthus Family)',
      native_range: 'India and Sri Lanka; naturalized in Southeast Asia',
      active_compounds: ['Andrographolide', 'Neoandrographolide', 'Deoxyandrographolide'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '22°C - 35°C',
      pot_size: '25cm - 30cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Seed sowing', instruction: 'Sow fine seeds on moist soil surface and mist gently.' }
    ],
    faqs: [
      { question: 'Why is it so bitter?', answer: 'The high concentration of andrographolides is responsible for its intense bitterness and healing properties.' }
    ],
    monetization_tips: ['Encapsulate pure organic leaf powder for winter wellness kits.'],
    tags: ['Natural Antibiotic', 'Fever Reducer', 'Respiratory Care', 'Bitter Tonic']
  },

  'herb-12': {
    common_name: 'False Daisy (Eclipta Prostrata)',
    aliases: ['Yerba de Tago', 'Bhringraj', 'Ink Plant'],
    description: 'An esteemed Ayurvedic and Vietnamese hair and blood revitalizer. Clinically renowned for arresting hemorrhage, nourishing liver and kidneys, and darkening hair.',
    quick_answer: 'False Daisy (Eclipta prostrata) is a moisture-loving herb with small white daisy-like flowers. Crushed foliage turns ink-black upon oxidation.',
    growth_time: '35 days from seed to harvest',
    seasonality: {
      north: 'Spring through late autumn',
      central: 'Evergreen in damp garden borders',
      south: 'Grows continuously year-round',
      best_months: [2, 3, 4, 8, 9],
      warning: 'Prefers moist soil; do not let root zone dehydrate',
    },
    medical_info: {
      uses: ['Stops nosebleeds, bloody stool, and external wounds', 'Strengthens hair follicles and prevents premature graying', 'Soothes viral rashes and hives'],
      folk_remedies: [
        'Simmer fresh herb with black sesame seeds and honey as a restorative tonic for lustrous black hair.',
        'Apply fresh crushed black juice to stop bleeding from minor lacerations immediately.'
      ],
      preparation: ['Cooked into hair oils with coconut oil', 'Fresh squeezed juice'],
      toxicity_warning: 'Gentle and safe; those with loose stools should combine with fresh ginger.',
      disclaimer: 'Traditional folk reference.',
      confusion_risk: {
        confused_with: 'Wild bidens or tridax daisy',
        distinguishing_features: 'Sap oxidizes rapidly to an indelible bluish-black ink stain.'
      }
    },
    botanical_details: {
      family: 'Asteraceae (Daisy Family)',
      native_range: 'Widespread across tropical and subtropical regions',
      active_compounds: ['Wedelolactone', 'Demethylwedelolactone', 'Ecliptine', 'Tannins'],
      soil_ph: '5.5 - 7.5',
      ideal_temp: '20°C - 32°C',
      pot_size: '20cm - 30cm wide pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Sow seeds', instruction: 'Scatter seed heads onto moist compost.' }
    ],
    faqs: [
      { question: 'Why does the plant turn black when crushed?', answer: 'Oxidation of wedelolactone and phenolic compounds causes the characteristic black ink.' }
    ],
    monetization_tips: ['Infuse with virgin coconut oil for premium botanical hair growth oils.'],
    tags: ['Hair Health', 'Hemostatic', 'Ayurvedic Star', 'Natural Ink']
  },

  'herb-13': {
    common_name: 'Gotu Kola (Asiatic Pennywort)',
    aliases: ['Centella Asiatica', 'Brahmi of Southeast Asia', 'Spadeleaf'],
    description: 'A celebrated memory enhancer, circulatory tonic, and longevity herb. Renowned for stimulating collagen synthesis, healing skin, and soothing nervous fatigue.',
    quick_answer: 'Gotu Kola (Centella asiatica) is a creeping perennial with fan-shaped scalloped leaves. It thrives in damp soil, partial sun, and self-propagates easily via runners.',
    growth_time: '25-30 days for harvestable leaf carpets',
    seasonality: {
      north: 'Spring through autumn; shelter during harsh winter',
      central: 'Year-round growth in moist garden soil',
      south: 'Prolific year-round in balcony trays',
      best_months: [2, 3, 4, 8, 9, 10],
      warning: 'Maintain steady moisture; leaves turn bitter and tough if underwatered',
    },
    medical_info: {
      uses: ['Enhances cognitive memory and mental clarity', 'Stimulates collagen production and heals skin wounds', 'Acts as a cooling diuretic and clears bodily heat'],
      folk_remedies: [
        'Blend 100g fresh leaves with cold water and a touch of rock sugar for a refreshing detox smoothie.'
      ],
      preparation: ['Juiced fresh', 'Dehydrated into longevity herbal tea'],
      toxicity_warning: 'Avoid excessive intake during pregnancy; rotate usage rather than consuming heavily every single day.',
      disclaimer: 'General herbal health reference.',
      confusion_risk: {
        confused_with: 'Dichondra micrantha or hydrocotyle vulgaris',
        distinguishing_features: 'Gotu kola leaves are kidney-shaped with crenate margins and distinct palmate veins.'
      }
    },
    botanical_details: {
      family: 'Apiaceae (Carrot Family)',
      native_range: 'Tropical and subtropical wetlands worldwide',
      active_compounds: ['Asiaticoside', 'Madecassoside', 'Asiatic Acid', 'Madecassic Acid'],
      soil_ph: '6.0 - 7.2',
      ideal_temp: '20°C - 30°C',
      pot_size: 'Wide shallow tray (30cm - 50cm diameter)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Pin runners', instruction: 'Pin rooting stolons onto rich moist potting soil.' }
    ],
    faqs: [
      { question: 'Can I grow it indoors?', answer: 'Yes, provided it receives bright indirect window light and continuous moisture.' }
    ],
    monetization_tips: ['Supply organic fresh-cut bundles for premium health juice bars.'],
    tags: ['Brain Health', 'Collagen Booster', 'Cooling Detox', 'Moisture Lover']
  },

  'herb-14': {
    common_name: 'Japanese Honeysuckle',
    aliases: ['Lonicera Japonica', 'Golden-and-Silver Flower', 'Jin Yin Hua'],
    description: 'An elegant medicinal climbing vine with sweet-scented blooms that transition from pure white to golden yellow. A classic anti-pathogenic remedy for respiratory and skin fevers.',
    quick_answer: 'Japanese Honeysuckle (Lonicera japonica) is a vigorous flowering vine that thrives on sunny trellises, producing aromatic medicinal flowers spring through summer.',
    growth_time: 'First flower bud harvest after 4-6 months',
    seasonality: {
      north: 'Buds appear vigorously from March to July',
      central: 'Flowering can occur year-round with sunny exposure',
      south: 'Grows smoothly; prune after flowering',
      best_months: [2, 3, 4, 8],
      warning: 'Pick unopened flower buds early in the morning for peak medicinal potency',
    },
    medical_info: {
      uses: ['Clears pathogenic heat and resolves toxic fever', 'Relieves acute tonsillitis, measles, and skin boils', 'Relieves viral respiratory flu symptoms'],
      folk_remedies: [
        'Brew 10g dried flower buds with hot water for a fragrant, cooling sore-throat tea.'
      ],
      preparation: ['Dry unopened buds in shade', 'Brew as floral infusion'],
      toxicity_warning: 'Cool nature; those with cold digestive deficiency should not consume in large quantities.',
      disclaimer: 'Traditional pharmacopeia reference.',
      confusion_risk: {
        confused_with: 'Wild jasmine or toxic gelsemium',
        distinguishing_features: 'Paired tubular flowers that open white and turn golden yellow as they mature.'
      }
    },
    botanical_details: {
      family: 'Caprifoliaceae (Honeysuckle Family)',
      native_range: 'East Asia',
      active_compounds: ['Chlorogenic Acid', 'Lonicerin', 'Luteolin', 'Inositol'],
      soil_ph: '6.0 - 7.5',
      ideal_temp: '18°C - 32°C',
      pot_size: '35cm pot with sturdy vertical trellis'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Trellis setup', instruction: 'Install a balcony trellis for climbing tendrils.' }
    ],
    faqs: [
      { question: 'When is the best time to harvest honeysuckle?', answer: 'Pick flower buds right before they open in the early morning.' }
    ],
    monetization_tips: ['Package whole dried floral buds as luxury calming herbal tea.'],
    tags: ['Floral Medicine', 'Viral Relief', 'Sweet Aroma', 'Trellis Vine']
  },

  'herb-15': {
    common_name: 'Jewels of Opar (Earth Ginseng)',
    aliases: ['Talinum Paniculatum', 'Fameflower', 'Pink Baby\'s Breath'],
    description: 'A resilient ornamental and medicinal succulent producing edible glossy green leaves and panicles of sparkling pink jewel flowers. Tonifies lung qi and soothes coughs.',
    quick_answer: 'Jewels of Opar (Talinum paniculatum) is a self-seeding, drought-tolerant edible succulent. Its roots and mucilaginous leaves provide gentle restorative nutrition.',
    growth_time: 'Harvest leaves in 25 days; roots after 1 year',
    seasonality: {
      north: 'Perennial; grows luxuriantly from April to November',
      central: 'Thrives in rocky arid balcony planters',
      south: 'Blooms and self-seeds continuously year-round',
      best_months: [2, 3, 4, 5, 8],
      warning: 'Self-seeds freely; remove spent seed pods if you do not want it spreading',
    },
    medical_info: {
      uses: ['Tonifies lung yin, nourishes qi, and relieves chronic cough', 'Gentle restorative soup green for physical weakness', 'Relieves night sweats and fatigue'],
      folk_remedies: [
        'Simmer fresh earth ginseng leaves with lean pork for an invigorating dinner soup.'
      ],
      preparation: ['Cooked like spinach in broths', 'Dried tuberous roots steeped in rice wine'],
      toxicity_warning: 'Mild and safe; contains mild oxalates so cook thoroughly if prone to kidney stones.',
      disclaimer: 'Nutritional and herbal reference.',
      confusion_risk: {
        confused_with: 'Portulaca oleracea (common purslane)',
        distinguishing_features: 'Taller upright growth habit with airy panicles of delicate ruby-pink flowers.'
      }
    },
    botanical_details: {
      family: 'Talinaceae',
      native_range: 'Tropical Americas; widely naturalized in Vietnam',
      active_compounds: ['Steroids', 'Saponins', 'Polysaccharides', 'Flavonoids'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '22°C - 35°C',
      pot_size: '20cm - 30cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Scatter seeds', instruction: 'Scatter tiny black seeds lightly on top of warm soil.' }
    ],
    faqs: [
      { question: 'Are the flowers edible?', answer: 'Yes, both the leaves, stems, and flower buds are edible.' }
    ],
    monetization_tips: ['Marketed as decorative wellness culinary greens.'],
    tags: ['Tonic Greens', 'Ornamental Bloom', 'Drought Resilient', 'Easy Seeding']
  },

  'herb-16': {
    common_name: 'West Indian Lemongrass',
    aliases: ['Cymbopogon Citratus', 'Oil Grass', 'Citronella Grass'],
    description: 'A fragrant perennial clump-forming grass prized for culinary zest and therapeutic aromatherapy. Natural mosquito repellent, digestive carminative, and cold relief remedy.',
    quick_answer: 'Lemongrass is a fast-growing aromatic grass that thrives in full sun and well-drained soil. It naturally repels garden insects and provides stalks for tea and cooking.',
    growth_time: 'Harvest outer stalks after 60-80 days',
    seasonality: {
      north: 'Plant in spring; thrives in summer heat',
      central: 'Flourishes in sandy, warm coastal conditions',
      south: 'Continuous harvest all year round',
      best_months: [2, 3, 4, 5, 8],
      warning: 'Needs at least 6 hours of direct sun daily to maintain rich essential oil content',
    },
    medical_info: {
      uses: ['Soothes digestive bloating and stomach cramps', 'Herbal steam for colds, flu, and muscle aches', 'Natural insect and mosquito repellent'],
      folk_remedies: [
        'Bruise 3 lemongrass stalks with fresh ginger; simmer with lime and honey for a cold-dispelling hot tea.'
      ],
      preparation: ['Crushed for herbal broths', 'Steam-distilled for essential oil'],
      toxicity_warning: 'Avoid therapeutic doses of concentrated oil internally during pregnancy.',
      disclaimer: 'Traditional culinary and wellness reference.',
      confusion_risk: {
        confused_with: 'Citronella grass (Cymbopogon nardus)',
        distinguishing_features: 'Culinary lemongrass has pale green-white bulb bases and a cleaner, sweeter citrus aroma.'
      }
    },
    botanical_details: {
      family: 'Poaceae (Grass Family)',
      native_range: 'Southeast Asia and South Asia',
      active_compounds: ['Citral (Geranial & Neral)', 'Myrcene', 'Geraniol', 'Limonene'],
      soil_ph: '6.0 - 7.5',
      ideal_temp: '24°C - 36°C (Full Sun)',
      pot_size: '30cm - 45cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Root stalks', instruction: 'Place base of fresh grocery stalks in water until roots emerge.' }
    ],
    faqs: [
      { question: 'Why are leaf tips turning brown?', answer: 'Check for insufficient water during hot summer days or pot-bound root clumps.' }
    ],
    monetization_tips: ['Bundle fresh organic stalks and distill natural anti-mosquito room sprays.'],
    tags: ['Aromatherapy', 'Bug Repellent', 'Full Sun', 'Culinary Staple']
  },

  'herb-17': {
    common_name: 'Basket Plant (Callisia Fragrans)',
    aliases: ['Spironema Fragrans', 'Chain Plant', 'False Bromeliad'],
    description: 'A prized folk remedy succulent producing trailing spider-plant-like runners. Revered in traditional household medicine for soothing sprains, burns, and inflammation.',
    quick_answer: 'Basket Plant (Callisia fragrans) is an adaptable trailing succulent that thrives in partial shade and well-aerated soil. It produces medicinal runners that root easily.',
    growth_time: '60 days for mature medicinal leaf and runner harvesting',
    seasonality: {
      north: 'Spring through autumn; shelter from freezing temperatures',
      central: 'Evergreen in shaded balcony courtyards',
      south: 'Perennial year-round growth',
      best_months: [2, 3, 4, 8, 9],
      warning: 'Avoid direct scorching sun which bleaches leaves purple-yellow',
    },
    medical_info: {
      uses: ['Reduces swelling from sprains, bruises, and contusions', 'Soothes throat inflammation and minor burns', 'Topical wash for itchy dermatological conditions'],
      folk_remedies: [
        'Macerate cleaned runners in 40-degree rice alcohol for 1 month; use as an external liniment for joint pain.'
      ],
      preparation: ['Tinctured in alcohol for external liniments', 'Crushed fresh as cooling poultice'],
      toxicity_warning: 'Avoid excessive internal consumption; predominantly recommended for external topical applications.',
      disclaimer: 'Traditional folk practice; use cautiously.',
      confusion_risk: {
        confused_with: 'Tradescantia or spider plant (Chlorophytum)',
        distinguishing_features: 'Stout stem with whorls of fleshy leaves and long horizontal purple-tinged runners.'
      }
    },
    botanical_details: {
      family: 'Commelinaceae (Spiderwort Family)',
      native_range: 'Tropical Americas (Mexico); widely cultivated in Vietnam',
      active_compounds: ['Quercetin', 'Kaempferol', 'Phytosterols', 'Flavonoid Glycosides'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '20°C - 30°C',
      pot_size: '25cm - 35cm pot or hanging basket'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Sever runner', instruction: 'Snip a plantlet from the tip of a runner and insert into potting soil.' }
    ],
    faqs: [
      { question: 'Can it be used internally?', answer: 'Internal use must be approached with caution; external liniments are significantly safer.' }
    ],
    monetization_tips: ['Sell rooted trailing plantlets in ornamental macrame hangers.'],
    tags: ['Bruise Liniment', 'Succulent', 'Shade Friendly', 'Joint Comfort']
  },

  'herb-18': {
    common_name: 'Miracle Leaf (Cathedral Bells)',
    aliases: ['Kalanchoe Pinnata', 'Life Plant', 'Air Plant', 'Goethe Plant'],
    description: 'Famous for its miraculous ability to generate new baby plantlets along leaf margins. Renowned in traditional medicine for cooling burns, soothing ulcers, and stopping bleeding.',
    quick_answer: 'Miracle Leaf (Kalanchoe pinnata) is a hardy medicinal succulent. It requires minimal watering, thrives on sunny windowsills, and reproduces vigorously from fallen leaves.',
    growth_time: '15 days for baby plantlets to emerge from leaf margins',
    seasonality: {
      north: 'Blooms with pendulous bell flowers in late winter to spring',
      central: 'Extremely resilient to coastal sea breezes and heat',
      south: 'Flourishes continuously all year round',
      best_months: [2, 3, 4, 8, 9, 10],
      warning: 'Do not allow soil to remain soggy; succulent stems rot under poor drainage',
    },
    medical_info: {
      uses: ['Accelerates recovery from thermal burns and scalds', 'Reduces swelling, minor hemorrhages, and boils', 'Soothes inflammation from insect stings'],
      folk_remedies: [
        'Wash 2-3 thick leaves, crush with a pinch of salt, and apply juice directly onto minor first-degree burns for rapid cooling relief.',
        'Chew 2 clean fresh leaves and slowly swallow the juice to alleviate acute throat irritation.'
      ],
      preparation: ['Crushed fresh as cooling poultice', 'Juiced with salt for gargling'],
      toxicity_warning: 'Generally safe; pets should not ingest large quantities of flowers due to cardiac glycosides.',
      disclaimer: 'Emergency first aid reference only; seek hospital care for severe second-degree or third-degree burns.',
      confusion_risk: {
        confused_with: 'Other ornamental Kalanchoe species',
        distinguishing_features: 'Pinnately compound crenate succulent leaves with dormant vegetative buds in leaf notches.'
      }
    },
    botanical_details: {
      family: 'Crassulaceae (Stonecrop Family)',
      native_range: 'Madagascar; naturalized throughout tropical Asia',
      active_compounds: ['Bryophyllin A and B', 'Flavonoids', 'Quercetin Glycosides', 'Phenolic Acids'],
      soil_ph: '6.0 - 7.5 (Cactus and succulent mix)',
      ideal_temp: '20°C - 35°C',
      pot_size: '20cm - 30cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Leaf propagation', instruction: 'Place a detached mature leaf flat on damp soil surface; tiny plantlets will sprout from every notch within days.' }
    ],
    faqs: [
      { question: 'Why does a detached leaf produce new plants without soil?', answer: 'Dormant meristem tissue in the leaf margins triggers root and shoot development when separated from the parent plant.' }
    ],
    monetization_tips: ['Sell starter potted specimens as living burn and first-aid plants for homes.'],
    tags: ['Burn Care', 'First Aid Herb', 'Easy Propagation', 'Succulent Magic']
  },

  'herb-19': {
    common_name: 'Peppermint',
    aliases: ['Mentha Piperita', 'True Peppermint', 'Brandy Mint'],
    description: 'A world-famous cooling hybrid mint loaded with natural menthol. Invaluable for easing digestive cramps, relieving tension headaches, and clearing nasal passages.',
    quick_answer: 'Peppermint (Mentha piperita) is a vigorous aromatic perennial. It prefers rich, moist soil and partial shade, spreading rapidly through underground stolons.',
    growth_time: '25-30 days to initial aromatic leaf cutting',
    seasonality: {
      north: 'Spring and autumn are peak aromatic periods',
      central: 'Needs shaded protection during intense summer midday heat',
      south: 'Grows smoothly with daily moisture and morning sunlight',
      best_months: [2, 3, 4, 8, 9],
      warning: 'Keep contained in a designated pot so it does not crowd out adjacent herbs',
    },
    medical_info: {
      uses: ['Relieves irritable bowel symptoms and indigestion', 'Eases tension headaches and mental fatigue', 'Clears sinus congestion and freshens breath'],
      folk_remedies: [
        'Brew fresh peppermint leaves with green tea and a slice of lemon for an invigorating digestive cooler.'
      ],
      preparation: ['Fresh herbal tea infusions', 'Steam inhalation for blocked sinuses'],
      toxicity_warning: 'Do not apply pure menthol or strong essential oil near the nostrils of infants under 2 years old.',
      disclaimer: 'Aromatic and digestive support reference.',
      confusion_risk: {
        confused_with: 'Spearmint (Mentha spicata) or Vietnamese mint',
        distinguishing_features: 'Dark green leaves with purple-tinged square stems and an intense crisp menthol kick.'
      }
    },
    botanical_details: {
      family: 'Lamiaceae (Mint Family)',
      native_range: 'Europe and Middle East; naturalized worldwide',
      active_compounds: ['Menthol', 'Menthone', 'Menthyl Acetate', 'Rosmarinic Acid'],
      soil_ph: '6.0 - 7.0 (Moist organic soil)',
      ideal_temp: '18°C - 28°C',
      pot_size: '25cm - 35cm dedicated container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Plant runner', instruction: 'Plant a 10cm rooted runner 2cm under moist potting soil.' }
    ],
    faqs: [
      { question: 'Why are leaves becoming small and yellowing?', answer: 'Mint quickly exhausts nutrients and roots become crowded. Repot with fresh compost every 6 months.' }
    ],
    monetization_tips: ['Supply certified organic fresh mint bundles to mixology lounges and cafes.'],
    tags: ['Menthol Kick', 'Digestive Tea', 'Aromatic Herb', 'Cooling Freshness']
  },

  'herb-20': {
    common_name: 'Indian Chrysanthemum',
    aliases: ['Chrysanthemum Indicum', 'Wild Chrysanthemum', 'Golden Mum'],
    description: 'An ancient oriental medicinal blossom celebrated for clearing liver heat, calming eye strain, soothing hypertension, and promoting serene sleep.',
    quick_answer: 'Indian Chrysanthemum produces clusters of golden medicinal blossoms. It prefers sunny balconies, free-draining soil, and regular tip pruning.',
    growth_time: '90-120 days from planting to autumn flowering harvest',
    seasonality: {
      north: 'Peak flowering occurs from October to January',
      central: 'Flowers reliably in late autumn to early winter',
      south: 'Thrives in highland climates or breezy rooftop gardens',
      best_months: [5, 6, 7, 8],
      warning: 'Avoid wetting flowers when watering to prevent floral fungal rot',
    },
    medical_info: {
      uses: ['Clears liver heat and relieves dry, fatigued eyes', 'Soothes tension headaches and mild hypertension', 'Calms the nervous system and encourages deep sleep'],
      folk_remedies: [
        'Steep 5-7 dried golden chrysanthemum flowers with goji berries and rock sugar for a nourishing vision-brightening tea.'
      ],
      preparation: ['Dehydrated whole flowers for tea', 'Floral steam baths for eyes'],
      toxicity_warning: 'Cool nature; individuals with cold digestion and chronic diarrhea should use in moderation.',
      disclaimer: 'Herbal beverage reference; not a medical cure for acute hypertension.',
      confusion_risk: {
        confused_with: 'Florist large hybrid mums',
        distinguishing_features: 'Small daisy-like golden-yellow flower heads (1.5-2.5cm) with a pungent medicinal aroma.'
      }
    },
    botanical_details: {
      family: 'Asteraceae (Daisy Family)',
      native_range: 'East Asia',
      active_compounds: ['Luteolin', 'Apigenin', 'Chrysanthemin', 'Sesquiterpene Lactones'],
      soil_ph: '6.0 - 7.2',
      ideal_temp: '18°C - 26°C',
      pot_size: '25cm - 35cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Stem cuttings', instruction: 'Take softwood cuttings in early summer for fall blooms.' }
    ],
    faqs: [
      { question: 'How do I get more flowers?', answer: 'Pinch growing tips 2-3 times during the vegetative phase to double the number of flowering branches.' }
    ],
    monetization_tips: ['Craft premium dried flower tea jars paired with organic wild honey.'],
    tags: ['Floral Tea', 'Eye Care', 'Liver Heat', 'Autumn Blossom']
  },

  // FRUITS (fruit-01 to fruit-10)
  'fruit-01': {
    common_name: 'Taiwan Guava (Grafted Dwarf)',
    aliases: ['Psidium Guajava', 'Crisp Pear Guava'],
    description: 'A prolific dwarf variety producing crisp, sweet fruits rich in vitamin C. Ideal for balcony pots, fruiting continuously throughout the year.',
    quick_answer: 'Taiwan Guava is an ideal container fruit tree. It thrives in full sun, requires regular watering, and bears crisp vitamin C-packed fruit in 40-50L pots.',
    growth_time: 'First harvest 4-6 months after planting grafted tree',
    seasonality: {
      north: 'Fruits year-round; peak harvests in summer and autumn',
      central: 'Continuous fruiting across all seasons',
      south: 'Prolific year-round harvests',
      best_months: [2, 3, 4, 8, 9],
      warning: 'Bag young fruit when marble-sized to protect from fruit flies',
    },
    botanical_details: {
      family: 'Myrtaceae (Myrtle Family)',
      native_range: 'Tropical Americas; widely naturalized in Vietnam',
      active_compounds: ['Vitamin C', 'Lycopene', 'Dietary Fiber', 'Polyphenols'],
      soil_ph: '5.5 - 7.0',
      ideal_temp: '22°C - 35°C',
      pot_size: '40L - 60L heavy container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Container potting', instruction: 'Plant in 50L pot using organic soil mixed with vermicompost and perlite.' },
      { step: 2, title: 'Prune for fruiting', instruction: 'Prune branches back to 4-5 leaf pairs after each harvest to trigger new flowering shoots.' }
    ],
    faqs: [
      { question: 'Why do small fruits drop off?', answer: 'Inconsistent watering or nutrient deficiency causes fruit drop. Maintain even moisture.' }
    ],
    monetization_tips: ['Sell grafted dwarf container trees already bearing young fruit.'],
    tags: ['Balcony Fruit', 'Vitamin C', 'Year-Round Harvest', 'High Yield']
  },

  'fruit-02': {
    common_name: 'Dwarf Thai Ambarella',
    aliases: ['Spondias Dulcis', 'June Plum', 'Otaheite Apple'],
    description: 'An ultra-productive dwarf tropical fruit tree that sets fruit clusters early. The crunchy, tart-sweet fruits are beloved for fresh snacks and salads.',
    quick_answer: 'Dwarf Thai Ambarella flowers and fruits prolifically in compact balcony pots within 3 months, enjoying full sunlight and regular organic feeding.',
    growth_time: 'Flowers and fruits in 3-4 months from potted seedling',
    seasonality: {
      north: 'Fruits from April to November',
      central: 'Continuous flowering clusters throughout the year',
      south: 'Perennial non-stop fruiting',
      best_months: [2, 3, 4, 5, 8],
      warning: 'Support heavy fruit clusters with garden ties to prevent branch breakage',
    },
    botanical_details: {
      family: 'Anacardiaceae (Cashew Family)',
      native_range: 'Polynesia and Southeast Asia',
      active_compounds: ['Ascorbic Acid', 'Iron', 'Calcium', 'Pectin'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '24°C - 36°C',
      pot_size: '35L - 50L container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Full sun location', instruction: 'Place container where it receives at least 6 hours of direct sunlight daily.' }
    ],
    faqs: [
      { question: 'Can young leaves be eaten?', answer: 'Yes, the tender sour young leaves are delicious in Vietnamese sour fish soups.' }
    ],
    monetization_tips: ['Produce spicy salted fermented ambarella snacks.'],
    tags: ['Super Productive', 'Compact Tree', 'Crisp Snack', 'Balcony Star']
  },

  'fruit-03': {
    common_name: 'Persian Seedless Lime',
    aliases: ['Citrus Latifolia', 'Tahiti Lime', 'Four-Season Lime'],
    description: 'A thornless, seedless citrus variety producing juicy, aromatic limes continuously throughout all four seasons in compact patio pots.',
    quick_answer: 'Persian Seedless Lime is a thornless dwarf citrus that thrives on sunny balconies, providing heavy yields of juicy seedless limes year-round.',
    growth_time: 'Pick ripe juicy limes 3-4 months after flowering',
    seasonality: {
      north: 'Blooms and fruits continuously all 4 seasons',
      central: 'Thrives in sunny well-aerated pots',
      south: 'Perennial year-round harvests',
      best_months: [2, 3, 4, 8, 9],
      warning: 'Monitor for citrus leaf miners and spray neem oil preventatively',
    },
    botanical_details: {
      family: 'Rutaceae (Citrus Family)',
      native_range: 'Tropical and subtropical regions',
      active_compounds: ['Citric Acid', 'Hesperidin', 'Limonene', 'Vitamin C'],
      soil_ph: '5.8 - 6.8',
      ideal_temp: '20°C - 32°C',
      pot_size: '40L - 60L container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Prune water sprouts', instruction: 'Remove vertical non-fruiting water sprouts to channel energy into fruiting laterals.' }
    ],
    faqs: [
      { question: 'Why are leaves curling with silvery trails?', answer: 'This is caused by citrus leaf miners. Treat with organic neem oil spray.' }
    ],
    monetization_tips: ['Sell established potted patio lime trees laden with fruit.'],
    tags: ['Seedless', 'Thornless', 'Four Seasons', 'Citrus Delight']
  },

  'fruit-04': {
    common_name: 'Black Genoa Fig',
    aliases: ['Ficus Carica', 'Common Fig', 'Honey Fig'],
    description: 'An exceptional container fruit tree producing large, sweet purple-skinned figs with succulent strawberry-red honeyed pulp.',
    quick_answer: 'Black Genoa Fig is a premier container fruit variety. It loves dry warmth, full sun, and good drainage, producing delicious honeyed figs in 4-5 months.',
    growth_time: 'Fruits ripen 4-5 months from spring pruning',
    seasonality: {
      north: 'Major harvest window spans from June to November',
      central: 'Heavy yields during dry sunny months',
      south: 'Fruits almost year-round with controlled watering',
      best_months: [2, 3, 4, 8],
      warning: 'Protect ripening figs from birds and beetles using breathable mesh bags',
    },
    botanical_details: {
      family: 'Moraceae (Mulberry Family)',
      native_range: 'Mediterranean Basin and West Asia',
      active_compounds: ['Ficin (Enzyme)', 'Anthocyanins', 'Potassium', 'Soluble Fiber'],
      soil_ph: '6.5 - 7.5 (Prefers slightly alkaline soil)',
      ideal_temp: '22°C - 35°C',
      pot_size: '45L - 65L pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Add lime to soil', instruction: 'Incorporate agricultural dolomite lime to raise soil pH and calcium levels.' }
    ],
    faqs: [
      { question: 'Do figs require wasp pollination?', answer: 'No, self-fertile Black Genoa figs develop sweet fruit parthenocarpically without wasps.' }
    ],
    monetization_tips: ['Market fresh honey figs directly to gourmet bakeries and restaurants.'],
    tags: ['Honey Pulp', 'Gourmet Fruit', 'Mediterranean Vibe', 'Self Fertile']
  },

  'fruit-05': {
    common_name: 'Dwarf Indian Pomegranate',
    aliases: ['Punica Granatum Nana', 'Ruby Pomegranate'],
    description: 'A compact ornamental and fruiting shrub with fiery scarlet blooms and jewel-like ruby seeds rich in punicalagins and antioxidants.',
    quick_answer: 'Dwarf Pomegranate combines dazzling red flowers with nutritious ruby-seeded fruit in patio containers under full bright sun.',
    growth_time: 'Fruits mature 5-6 months after vibrant flowering',
    seasonality: {
      north: 'Flowers from April to July; fruits ripen in autumn',
      central: 'Thrives in dry, warm, sunny exposures',
      south: 'Evergreen with multiple flowering flushes',
      best_months: [2, 3, 4, 8],
      warning: 'Ensure container drains freely; waterlogged soil causes root rot',
    },
    botanical_details: {
      family: 'Lythraceae',
      native_range: 'Mediterranean to Northern India',
      active_compounds: ['Punicalagins', 'Ellagic Acid', 'Punicic Acid', 'Anthocyanins'],
      soil_ph: '6.0 - 7.2',
      ideal_temp: '22°C - 35°C',
      pot_size: '30L - 50L pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Sunlight requirement', instruction: 'Position in the sunniest balcony corner for rich fruit coloration.' }
    ],
    faqs: [
      { question: 'Why does the fruit split before ripening?', answer: 'Irregular watering causes sudden fruit expansion and splitting. Water evenly.' }
    ],
    monetization_tips: ['Shape mature fruiting shrubs into high-end feng shui bonsai.'],
    tags: ['Antioxidant Jewel', 'Feng Shui', 'Scarlet Bloom', 'Bonsai Ready']
  },

  'fruit-06': {
    common_name: 'Sweet Starfruit (Grafted Dwarf)',
    aliases: ['Averrhoa Carambola', 'Carambola', 'Five-Finger Fruit'],
    description: 'A prolific grafted dwarf starfruit tree displaying pink-violet floral clusters followed by succulent golden-yellow honeyed star-shaped fruits.',
    quick_answer: 'Sweet Starfruit produces abundant honey-sweet star-shaped fruits in 40L containers, thriving in warm sunshine with regular organic feeding.',
    growth_time: '4-5 months from flowering to golden ripe fruit',
    seasonality: {
      north: 'Flowers in spring and summer; fruits ripen late summer into winter',
      central: 'Continuous fruiting in coastal areas',
      south: 'Prolific year-round harvests',
      best_months: [2, 3, 4, 8, 9],
      warning: 'Individuals with severe chronic kidney disease should avoid consuming starfruit',
    },
    botanical_details: {
      family: 'Oxalidaceae (Wood Sorrel Family)',
      native_range: 'Tropical Southeast Asia',
      active_compounds: ['Caramboxin', 'Oxalic Acid', 'Vitamin C', 'Beta-Carotene'],
      soil_ph: '5.5 - 6.5',
      ideal_temp: '22°C - 34°C',
      pot_size: '40L - 60L container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Maintain humidity', instruction: 'Mist foliage lightly on dry windy afternoons.' }
    ],
    faqs: [
      { question: 'How do I know the starfruit is ripe?', answer: 'Harvest when ribs turn luminous yellow with subtle green tips.' }
    ],
    monetization_tips: ['Sell grafted dwarf container trees bearing star-shaped fruit.'],
    tags: ['Star Fruit', 'Juicy Sweet', 'Tropical Star', 'High Yield']
  },

  'fruit-07': {
    common_name: 'Heat-Tolerant Strawberry (Tochiotome)',
    aliases: ['Fragaria Ananassa', 'Tropical Strawberry', 'Patio Berry'],
    description: 'An acclimated Japanese strawberry cultivar adapted for warm Southeast Asian climates. Yields fragrant, sweet red berries in hanging baskets.',
    quick_answer: 'Heat-Tolerant Strawberry thrives in hanging pots and vertical planters, producing sweet red berries when protected from midday tropical scorch.',
    growth_time: 'Pick sweet red berries 60-75 days after planting runners',
    seasonality: {
      north: 'Peak production from October through April',
      central: 'Grow in airy shaded balconies',
      south: 'Provide morning sun and afternoon shade cloth',
      best_months: [9, 10, 11, 12, 1, 2],
      warning: 'Keep strawberry crown elevated above soil line to prevent fungal rot',
    },
    botanical_details: {
      family: 'Rosaceae (Rose Family)',
      native_range: 'Cultivated hybrid origin',
      active_compounds: ['Ellagic Acid', 'Pelargonidin (Anthocyanin)', 'Folate', 'Vitamin C'],
      soil_ph: '5.8 - 6.5',
      ideal_temp: '18°C - 28°C',
      pot_size: 'Hanging basket or vertical tiered planter'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Crown planting', instruction: 'Set root crown level with soil surface; never bury the growing heart.' }
    ],
    faqs: [
      { question: 'How do I pollinate indoor strawberry flowers?', answer: 'Gently tickle flower centers with a small soft watercolor paintbrush.' }
    ],
    monetization_tips: ['Design vertical DIY strawberry planter towers for urban families.'],
    tags: ['Sweet Berry', 'Hanging Basket', 'Kid Friendly', 'Heat Adapted']
  },

  'fruit-08': {
    common_name: 'Rangpur Lime (Red Lemon)',
    aliases: ['Citrus Limonia', 'Kona Lime', 'Mandarin Lime'],
    description: 'A stunning hybrid citrus bearing abundant orange-red fruits with deep tangerine pulp and an exquisite mandarin-lime fragrance. Superb for homemade syrups.',
    quick_answer: 'Rangpur Lime is a resilient ornamental and culinary citrus tree that bears striking reddish-orange fruits on sunny balconies throughout the year.',
    growth_time: 'Harvest juicy ripe fruit 4-5 months from flowering',
    seasonality: {
      north: 'Major crop ripens in autumn and winter for Lunar New Year',
      central: 'Continuous fruiting throughout the year',
      south: 'Evergreen with year-round harvest flushes',
      best_months: [2, 3, 4, 8, 9],
      warning: 'Protect tree from strong gale-force winds when laden with fruit',
    },
    botanical_details: {
      family: 'Rutaceae (Citrus Family)',
      native_range: 'Hybrid origin (Citrus reticulata x Citrus medica)',
      active_compounds: ['Citric Acid', 'Limonene', 'Flavonoids', 'Vitamin C'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '20°C - 34°C',
      pot_size: '40L - 60L container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Balanced fertilizer', instruction: 'Apply organic kelp and fish emulsion during fruit swelling.' }
    ],
    faqs: [
      { question: 'Is the skin orange or yellow?', answer: 'The fruit turns bright reddish-orange upon full ripeness, resembling a small mandarin.' }
    ],
    monetization_tips: ['Market handcrafted artisanal red lemon and rock sugar cough syrup.'],
    tags: ['Aromatic Citrus', 'Unique Color', 'Patio Specimen', 'Artisanal Syrup']
  },

  'fruit-09': {
    common_name: 'Ninh Thuan Table Grape',
    aliases: ['Vitis Vinifera', 'Tropical Table Grape', 'Red Cardinal Grape'],
    description: 'A heat-adapted tropical grape cultivar capable of fruiting on rooftop pergolas and balcony trellises, producing clusters of sweet ruby-red grapes.',
    quick_answer: 'Ninh Thuan Grape vine transforms rooftop trellises into cooling green canopies while producing sweet grape bunches with proper seasonal cane pruning.',
    growth_time: '90-100 days from winter spur pruning to ripe harvest',
    seasonality: {
      north: 'Prune in March for summer harvest; second prune in August',
      central: 'Ideal native climate with high sunny heat',
      south: 'Can yield up to 3 crops annually with scheduled pruning',
      best_months: [2, 3, 8, 9],
      warning: 'Strict pruning is required; unpruned vines will not flower',
    },
    botanical_details: {
      family: 'Vitaceae (Grape Family)',
      native_range: 'Adapted Mediterranean vine in Ninh Thuan, Vietnam',
      active_compounds: ['Resveratrol', 'Proanthocyanidins', 'Tartaric Acid', 'Quercetin'],
      soil_ph: '6.5 - 7.5',
      ideal_temp: '25°C - 38°C (High Sun)',
      pot_size: '80L - 100L heavy planter tub'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Hard cane pruning', instruction: 'Cut mature brown canes back to 2-3 healthy eye buds to trigger fruiting clusters.' }
    ],
    faqs: [
      { question: 'Why does my grapevine only grow leaves and no fruit?', answer: 'Grapes only fruit on new shoots arising from pruned mature canes. Pruning is essential.' }
    ],
    monetization_tips: ['Install customized balcony grape arbor setups for urban clients.'],
    tags: ['Rooftop Canopy', 'Grapevine', 'Ruby Clusters', 'Resveratrol']
  },

  'fruit-10': {
    common_name: 'Thai Green Jujube',
    aliases: ['Ziziphus Mauritiana', 'Indian Jujube', 'Apple Plum'],
    description: 'A remarkably drought-tolerant, high-yielding fruit tree bearing crisp, juicy green fruits that taste like sweet mini Granny Smith apples.',
    quick_answer: 'Thai Jujube is a heavy-yielding container fruit tree. It loves hot sun and minimal care, producing crisp apple-flavored fruits within 5 months.',
    growth_time: 'Harvest sweet crisp fruits 4-5 months after spring pruning',
    seasonality: {
      north: 'Major harvest window spans October to February',
      central: 'Exceptional drought tolerance in sunny courtyards',
      south: 'Fruits abundantly throughout the year',
      best_months: [2, 3, 4, 8],
      warning: 'Cut entire tree back severely after each harvest to stimulate vigorous new fruiting branches',
    },
    botanical_details: {
      family: 'Rhamnaceae (Buckthorn Family)',
      native_range: 'South and Southeast Asia',
      active_compounds: ['Ascorbic Acid', 'Betulinic Acid', 'Flavonoid Glycosides', 'Triterpenes'],
      soil_ph: '6.0 - 7.5',
      ideal_temp: '24°C - 38°C',
      pot_size: '50L - 70L container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Post-harvest stump cut', instruction: 'Saw the trunk back to 30cm above graft union each spring for explosive new fruiting.' }
    ],
    faqs: [
      { question: 'Does it taste sour or sweet?', answer: 'Thai jujube is crisp, exceptionally juicy, and refreshingly sweet.' }
    ],
    monetization_tips: ['Sell fresh crisp organic jujube fruit baskets by the kilogram.'],
    tags: ['Crisp Apple Taste', 'Heavy Bearer', 'Drought Hardy', 'Super Vigorous']
  },

  // ORNAMENTALS & BONSAI (orn-01 to orn-05)
  'orn-01': {
    common_name: 'Water Jasmine Bonsai',
    aliases: ['Wrightia Religiosa', 'Sacred Buddhist Jasmine', 'Mai Chieu Thuy'],
    description: 'A revered Southeast Asian sacred bonsai with pendulous, heavenly scented white blossoms. Symbolizes serenity, peace of mind, and harmonious fortune.',
    quick_answer: 'Water Jasmine (Wrightia religiosa) is a premier fragrant bonsai tree. It thrives in full sun, loves generous water, and flowers continuously with sweet jasmine perfume.',
    growth_time: 'Flowers emerge 20-30 days after leaf defoliation',
    seasonality: {
      north: 'Warm seasons bring continuous blooms; protect from freezing winters',
      central: 'Evergreen flowering year-round',
      south: 'Perennial non-stop white blossom flushes',
      best_months: [2, 3, 4, 5, 8, 9],
      warning: 'Defoliate old leaves completely 4 weeks before holidays to coordinate a massive synchronized bloom',
    },
    botanical_details: {
      family: 'Apocynaceae (Dogbane Family)',
      native_range: 'Southeast Asia (Vietnam, Thailand, Malaysia)',
      active_compounds: ['Essential Oils', 'Terpenoids', 'Alkaloids'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '22°C - 35°C',
      pot_size: 'Shallow ceramic bonsai tray (30cm - 60cm)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Wiring branches', instruction: 'Shape flexible young branches using anodized aluminum bonsai wire.' }
    ],
    faqs: [
      { question: 'How do I trigger synchronized flowering?', answer: 'Withhold water for 3 days until leaves droop, strip all leaves off, and water deeply with high-phosphorus organic fertilizer.' }
    ],
    monetization_tips: ['Create shaped specimen bonsai pieces for corporate offices and luxury homes.'],
    tags: ['Sacred Bonsai', 'Heavenly Fragrance', 'Zen Living', 'Flower Synchrony']
  },

  'orn-02': {
    common_name: 'Sapa Heirloom Rose',
    aliases: ['Rosa Chinensis Sapa', 'Ancient French Tea Rose', 'Heritage Rose'],
    description: 'A legendary heirloom tea rose acclimated in northern Vietnamese mountains. Prolific multi-petaled blush pink blooms exuding an intoxicating classical damask rose perfume.',
    quick_answer: 'Sapa Heirloom Rose is a vigorous heritage rose that flowers continuously in large containers, filling balconies with sweet damask perfume all year.',
    growth_time: 'Blooms every 35-45 days following seasonal branch pruning',
    seasonality: {
      north: 'Spectacular large multi-petaled blooms from autumn to spring',
      central: 'Provide breezy morning sun',
      south: 'Grow under airy balcony conditions with regular pruning',
      best_months: [9, 10, 11, 12, 1, 2, 3],
      warning: 'Treat black spot and spider mites promptly with organic copper fungicide and neem oil',
    },
    botanical_details: {
      family: 'Rosaceae (Rose Family)',
      native_range: 'Sapa Highlands, Vietnam (Historic French heirloom heritage)',
      active_compounds: ['Citronellol', 'Geraniol', 'Nerol', 'Anthocyanins'],
      soil_ph: '6.0 - 6.8 (Rich compost and earthworm castings)',
      ideal_temp: '18°C - 28°C',
      pot_size: '40L - 60L container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Deadhead spent flowers', instruction: 'Prune back 3 leaf nodes below faded blooms to encourage rapid new floral shoots.' }
    ],
    faqs: [
      { question: 'Why are flower buds balling and not opening?', answer: 'Prolonged damp rain or thrips can prevent buds from opening. Ensure good air circulation.' }
    ],
    monetization_tips: ['Distill pure organic rose hydrosol mist from freshly picked petals.'],
    tags: ['Damask Perfume', 'Heirloom Rose', 'Romantic Balcony', 'Year-Round Blooms']
  },

  'orn-03': {
    common_name: 'Dwarf Umbrella Tree',
    aliases: ['Schefflera Heptaphylla', 'Seven-Finger Ivy', 'Octopus Tree'],
    description: 'A prized native indoor botanical that naturally repels mosquitoes, purifies formaldehyde from urban air, and brings good fortune with its umbrella-like leaf whorls.',
    quick_answer: 'Dwarf Umbrella Tree (Schefflera heptaphylla) is an undemanding indoor houseplant that filters airborne toxins and naturally repels mosquitoes.',
    growth_time: 'Fast-growing; maintain desired height through spring pruning',
    seasonality: {
      north: 'Evergreen year-round; protect from cold dry winds',
      central: 'Resilient in shaded corridors and patios',
      south: 'Lush green foliage in all seasons',
      best_months: [2, 3, 4, 8, 9],
      warning: 'Keep away from domestic cats who may chew leaves, as oxalates can cause irritation',
    },
    botanical_details: {
      family: 'Araliaceae (Ginseng Family)',
      native_range: 'Vietnam and East Asia',
      active_compounds: ['Saponins', 'Volatile Terpenes', 'Flavonoids'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '20°C - 32°C (Indoor / Partial shade)',
      pot_size: '30cm - 45cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Indoor placement', instruction: 'Place in bright filtered light near living room or balcony windows.' }
    ],
    faqs: [
      { question: 'Does it really deter mosquitoes?', answer: 'Yes, the natural volatile terpenes emitted by its foliage naturally discourage mosquitoes.' }
    ],
    monetization_tips: ['Curate styled ceramic office desk planters for wellness corporate clients.'],
    tags: ['Mosquito Repellent', 'Air Purifier', 'Indoor Green', 'Feng Shui Luck']
  },

  'orn-04': {
    common_name: 'ZZ Plant (Fortune Aroid)',
    aliases: ['Zamioculcas Zamiifolia', 'Eternity Plant', 'Money Tree'],
    description: 'The ultimate indestructible architectural houseplant with lustrous emerald-green waxy leaves. Symbolizes wealth attraction and thrives even in low light.',
    quick_answer: 'ZZ Plant is the most forgiving indoor plant. It stores water in potato-like underground rhizomes, tolerating low light and needing water only once every 2 weeks.',
    growth_time: 'Slow, steady architectural growth lasting decades',
    seasonality: {
      north: 'Water minimally in winter; growth surges in spring and summer',
      central: 'Evergreen in offices and living rooms',
      south: 'Flourishes continuously with minimal care',
      best_months: [3, 4, 5, 8],
      warning: 'Never overwater; wet soggy soil will quickly rot the subterranean potato-like rhizomes',
    },
    botanical_details: {
      family: 'Araceae (Arum Family)',
      native_range: 'Eastern Africa',
      active_compounds: ['Calcium Oxalate Crystals', 'Phenolic Acids'],
      soil_ph: '6.0 - 7.0 (Fast draining succulent mix)',
      ideal_temp: '18°C - 32°C (Low to medium indirect light)',
      pot_size: '25cm - 35cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Let soil dry', instruction: 'Allow the top 75% of soil to dry completely between waterings.' }
    ],
    faqs: [
      { question: 'Why are stems turning mushy and yellow?', answer: 'Overwatering is rotting the tubers. Stop watering and move into brighter indirect light.' }
    ],
    monetization_tips: ['Offer commercial plant leasing and maintenance for tech startups.'],
    tags: ['Indestructible', 'Low Light', 'Wealth Symbol', 'Clean Air']
  },

  'orn-05': {
    common_name: 'Houseleek Succulent (Buddha Stone Lotus)',
    aliases: ['Sempervivum Calcareum', 'Hens and Chicks', 'Buddha Lotus'],
    description: 'A mesmerizing rosette succulent resembling a carved jade lotus flower. Symbolizes eternal resilience, peaceful meditation, and unwavering focus on balconies.',
    quick_answer: 'Houseleek Succulent forms tight geometric lotus-like rosettes. It requires bright sun, gritty mineral soil, and minimal watering, making it ideal for desk terrariums.',
    growth_time: 'Produces clustered baby chicks offsets every 2-3 months',
    seasonality: {
      north: 'Vibrant rosy leaf tips in cool, dry autumn and winter',
      central: 'Ensure coarse gritty pumice soil to withstand monsoon humidity',
      south: 'Provide breezy morning sun and shelter from tropical afternoon downpours',
      best_months: [9, 10, 11, 12, 1, 2, 3],
      warning: 'Never pour water into the center of the rosette; water around the soil edge to prevent crown rot',
    },
    botanical_details: {
      family: 'Crassulaceae (Stonecrop Family)',
      native_range: 'Alps and European mountain ranges; cultivated widely',
      active_compounds: ['Malic Acid', 'Mucilage', 'Flavonoids', 'Tannins'],
      soil_ph: '6.0 - 7.5 (Gritty pumice and perlite substrate)',
      ideal_temp: '15°C - 28°C',
      pot_size: '10cm - 20cm porous unglazed terracotta pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Separate offsets', instruction: 'Snip baby chicks on stolons and place gently on top of dry gritty pumice mix.' }
    ],
    faqs: [
      { question: 'Why are outer leaves turning translucent and mushy?', answer: 'Root rot from overwatering or lack of airflow. Remove damaged leaves immediately and let soil dry.' }
    ],
    monetization_tips: ['Create custom artisanal stone succulent bowls for mindfulness meditation gifts.'],
    tags: ['Meditation Lotus', 'Drought Champion', 'Terracotta Art', 'Geometric Beauty']
  },

  // ==========================================
  // BILINGUAL TRANSLATIONS FOR PRIZED VIETNAMESE HERBS (MS10)
  // ==========================================
  'herb-21': {
    common_name: 'Red Onion Ginseng (Sam Dai Hanh)',
    aliases: ['Eleutherine Bulb', 'Red Garlic Herb', 'Lao Garlic'],
    description: 'A prized Vietnamese medicinal bulb with ruby-red cloves. Rich in naphthoquinone derivatives (eleutherin, isoeleutherin) showing potent antimicrobial activity against Staphylococcus aureus, nourishing red blood cells, and healing respiratory infections.',
    quick_answer: 'Red Onion Ginseng (Eleutherine bulbosa) thrives in balcony pots from clove division. It prefers loose humus-rich soil and bright filtered morning sun. Harvest medicinal bulbs in 6-8 months when foliage naturally dies back.',
    growth_time: '6 - 8 months to harvest mature medicinal bulbs',
    seasonality: {
      north: 'Plant in spring (Feb-Apr); harvest bulbs in late autumn (Oct-Dec)',
      central: 'Year-round cultivation; maintain well-drained substrate during monsoon season',
      south: 'Thrives vigorously year-round under filtered canopy light',
      best_months: [2, 3, 4, 10, 11]
    },
    medical_info: {
      uses: ['Tonifies blood, remedies anemia and physical fatigue', 'Natural antibiotic for pharyngitis and bronchitis', 'Relieves boils, bruises, and promotes wound hemostasis'],
      folk_remedies: [
        'Decoct 12g dried red bulb with 12g Drynaria rhizome and 10g Angelica sinensis for rheumatic aches and anemia.',
        'Crush fresh cloves with a pinch of sea salt and apply as a poultice on inflamed carbuncles to rapidly draw pus.'
      ],
      preparation: ['Steep in rice wine as a blood-building tonic', 'Sun-dry and grind into fine daily medicinal powder'],
      toxicity_warning: 'Non-toxic and gentle. Individuals experiencing high fever or excessive internal heat should use in moderate doses.',
      contraindications: [
        'Pregnant women in the first trimester should avoid concentrated extracts or high-proof alcohol tinctures without medical guidance.',
        'Individuals with excess heat constitution or high blood pressure during acute flare-ups should consult a physician or qualified practitioner.'
      ],
      drug_interactions: [
        'Use caution when combining with anticoagulant medications (such as warfarin or aspirin) due to the blood-circulation-promoting activity of quinoid compounds.'
      ],
      disclaimer: 'Referenced from Pharmacopoeia of Vietnam V. Traditional folklore does not substitute professional medical diagnosis.'
    },
    botanical_details: {
      family: 'Iridaceae (Iris Family)',
      native_range: 'Tropical Americas, naturalized as a classical Vietnamese medicinal herb',
      active_compounds: ['Eleutherin', 'Isoeleutherin', 'Eleutherol', 'Flavonoids'],
      soil_ph: '6.0 - 6.8',
      ideal_temp: '20°C - 32°C',
      pot_size: '25cm - 35cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Separate Clove Bulbs', instruction: 'Gently split individual cloves from mother bulb clusters and let calluses dry for 24 hours.' },
      { step: 2, title: 'Plant Upright', instruction: 'Bury cloves 3cm deep in fluffy organic potting mix with the pointed tip facing upwards.' }
    ],
    faqs: [
      { question: 'Can I grow Red Onion Ginseng in shallow apartment planters?', answer: 'Yes, any container with 20cm depth and drainage holes will yield 8-12 new daughter bulbs per clove.' }
    ],
    monetization_tips: ['Sell organic heirloom bulb starters at $1.50 - $2.50 each to home herbalists.'],
    tags: ['Blood Tonic', 'Natural Antibiotic', 'Balcony Bulb', 'Precious Folk Herb']
  },

  'herb-22': {
    common_name: 'Indian Camphorweed (Cuc Tan)',
    aliases: ['Pluchea Indica', 'False Camphor', 'Southern Sai Ho'],
    description: 'A celebrated Southeast Asian restorative herb for breaking wind-cold fevers, relieving spinal osteoarthritis, and soothing hemorrhoids. Leaves exude an invigorating lemongrass-camphor aroma and tolerate scorching west-facing balconies effortlessly.',
    quick_answer: 'Indian Camphorweed roots 100% reliably from semi-hardwood stem cuttings in balcony pots. It loves intense direct sunlight and drought, creating a natural green acoustic and heat privacy hedge.',
    growth_time: 'Harvest fresh tender tips in 25 days continuously',
    seasonality: {
      north: 'Vigorous flush in spring and summer; leaves tint slightly golden in winter',
      central: 'Highly tolerant to coastal sea spray and windy balconies',
      south: 'Perennial evergreen lush growth all 12 months',
      best_months: [2, 3, 4, 5, 8, 9]
    },
    medical_info: {
      uses: ['Dispels wind-cold, lowers headache and acute fevers', 'Alleviates lower back pain, sciatica, and joint stiffness', 'Herbal steam wash for hemorrhoids and antiseptic skin rinse'],
      folk_remedies: [
        'Boil 20g fresh leaves with 10g lemongrass and 10g lime leaves into a restorative facial steam to induce cleansing sweat.',
        'Pan-roast fresh leaves with coarse sea salt and wrap in a cotton towel for a therapeutic hot back compress.'
      ],
      preparation: ['Herbal sweat steam therapy', 'Medicinal salt hot compress', 'Tender shoots raw culinary aromatic'],
      toxicity_warning: 'Safe and non-toxic. Do not use steam baths when the patient is excessively dehydrated or suffering from heat stroke.',
      disclaimer: 'Referenced from Pharmacopoeia of Vietnam IV. For traditional home therapy guidance.'
    },
    botanical_details: {
      family: 'Asteraceae (Daisy Family)',
      native_range: 'Indigenous to Vietnam and Southeast Asian wetlands and coasts',
      active_compounds: ['Sesquiterpenes', 'Cineol', 'Limonene', 'Flavonoids'],
      soil_ph: '6.0 - 7.5',
      ideal_temp: '22°C - 36°C',
      pot_size: '30cm - 45cm planter'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Take 15cm Cuttings', instruction: 'Strip bottom foliage and insert into damp coco peat; new roots appear in 10-14 days.' }
    ],
    faqs: [
      { question: 'Does Pluchea indica repel mosquitoes?', answer: 'Yes, crushing its essential-oil-rich leaves releases natural camphor that repels mosquitoes and gnats.' }
    ],
    monetization_tips: ['Sell rooted hedge starter pots and artisanal botanical foot soak salt pouches.'],
    tags: ['Fever Relief', 'Joint Therapy', 'West Balcony Champion', 'Living Green Wall']
  },

  'herb-23': {
    common_name: 'Purple Skunkvine (Mo Long Tia)',
    aliases: ['Paederia Foetida', 'Chinese Fever Vine', 'King of Gut Herbs'],
    description: 'The premier botanical remedy for amoebic dysentery, spastic colitis, and irritable bowel syndrome (IBS) in Vietnamese culinary medicine. Bi-colored velvety leaves (green top, purple underside) contain paederin which cleanses bacterial infections and regenerates gut lining.',
    quick_answer: 'Purple Skunkvine is an energetic balcony trellis vine that loves partial shade. Its hallmark culinary remedy—omelette steamed in banana leaf without cooking oil—is a clinical dietary staple for digestive recovery.',
    growth_time: '30 days to start picking climbing leaves',
    seasonality: {
      north: 'Plant Feb-May; dense green foliage wraps trellises all through summer and fall',
      central: 'Adapts wonderfully to high ambient humidity',
      south: 'Perennial vigorous vine with year-round leaf production',
      best_months: [2, 3, 4, 8, 9]
    },
    medical_info: {
      uses: ['Cures amoebic dysentery, bacterial diarrhea, and IBS spasms', 'Soothes chronic ulcerative colitis inflammation', 'Clears pinworms gently in pediatric health'],
      folk_remedies: [
        'Finely chop 30g fresh leaves with 1 organic egg, wrap in banana leaves and dry-pan roast without oil; consume warm daily for 5 days.',
        'Crush fresh leaves in warm water, strain, and sip on an empty morning stomach to expel pinworms.'
      ],
      preparation: ['Dry-pan egg omelette wrap', 'Fresh pressed therapeutic juice'],
      toxicity_warning: 'Completely safe, nutritious, and gentle as a daily culinary dish.',
      disclaimer: 'Traditional functional culinary guidance as recorded by Prof. Do Tat Loi.'
    },
    botanical_details: {
      family: 'Rubiaceae (Coffee Family)',
      native_range: 'Native to tropical Asia; cherished staple in Vietnamese herb gardens',
      active_compounds: ['Paederin', 'Methyl Mercaptan', 'Scandoside', 'Iridoids'],
      soil_ph: '5.5 - 6.5',
      ideal_temp: '20°C - 32°C',
      pot_size: '30cm - 40cm container with climbing trellis'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Trellis Setup', instruction: 'Provide vertical twine or a bamboo lattice; vines will climb up to 3 meters quickly.' }
    ],
    faqs: [
      { question: 'Why does the vine have a sulfur smell when crushed?', answer: 'The pungent aroma comes from natural methyl mercaptan, the very compound responsible for eradicating gut pathogens.' }
    ],
    monetization_tips: ['Supply fresh organic culinary leaves to neighborhood families suffering from chronic gut sensitivity.'],
    tags: ['Colitis Savior', 'Gut Health', 'Balcony Trellis', 'Superfood Omelette']
  },

  'herb-24': {
    common_name: 'Dwarf Lilyturf / Mondo Grass (Mach Mon Dong)',
    aliases: ['Ophiopogon Japonicus', 'Mondo Grass Tuber', 'Mai Men Dong'],
    description: 'A classical Asian lung and heart restorative herb. Nourishes Yin moisture, clears chronic dry hacking coughs, soothes hoarseness, relieves dry mouth, and eases heat-induced constipation. Its evergreen fountain-like grassy tufts make it a gorgeous balcony border plant.',
    quick_answer: 'Dwarf Lilyturf (Ophiopogon japonicus) is a hardy perennial clumping herb producing plump underground medicinal tubers. It loves partial shade, tolerates drought, and produces delicate pale lilac flowers.',
    growth_time: '12 - 18 months to harvest mature succulent medicinal tubers',
    seasonality: {
      north: 'Plant in spring (Feb-Apr); harvest tubers in late autumn and winter',
      central: 'Flourishes beneath shady canopies of larger potted fruit trees',
      south: 'Evergreen perennial thriving on morning-sun East or North balconies',
      best_months: [2, 3, 4, 10, 11]
    },
    medical_info: {
      uses: ['Moistens dry lungs, stops chronic hacking coughs and hoarse voice', 'Generates body fluids to relieve intense thirst and dry throat', 'Gently lubricates intestines for Yin-deficiency constipation'],
      folk_remedies: [
        'Simmer 12g Ophiopogon with 12g Asparagus cochinchinensis and 8g Platycodon for chronic dry bronchial coughs.',
        'Decoct 10g Ophiopogon with 12g Scrophularia and 12g Rehmannia to clear internal fever and nourish dry mucous membranes.'
      ],
      preparation: ['De-cored dried tuber herbal tea', 'Lung-nourishing sweet bird-nest tonic soup'],
      toxicity_warning: 'Non-toxic and gentle. Those with spleen-stomach deficiency diarrhea or cold phlegm should not use alone.',
      disclaimer: 'Pharmacopoeia of Vietnam V. For traditional oriental medicine reference.'
    },
    botanical_details: {
      family: 'Asparagaceae (Asparagus Family)',
      native_range: 'East Asia, naturalized and cultivated widely across Vietnam',
      active_compounds: ['Ophiopogonins A-D', 'Ruscogenin', 'Polysaccharides', 'Sterols'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '18°C - 30°C',
      pot_size: '20cm - 30cm shallow wide planter'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Separate Clump Divisions', instruction: 'Divide rooted clumps and plant 3-4 shoots per cluster into well-drained sandy loam.' }
    ],
    faqs: [
      { question: 'Why must the inner green core of the tuber be removed?', answer: 'Traditional pharmacopoeias recommend removing the fibrous central core before drying to avoid mild heat-vexation.' }
    ],
    monetization_tips: ['Sell aesthetic live grassy border pots and hand-prepared de-cored dried tubers for premium wellness teas.'],
    tags: ['Lung Moistener', 'Dry Cough Cure', 'Grassy Border', 'Yin Tonic']
  },

  'herb-25': {
    common_name: 'Stevia Sweetleaf (Co Ngot)',
    aliases: ['Stevia Rebaudiana', 'Sweet Daisy', 'Zero-Calorie Sugar Plant'],
    description: 'Nature’s miraculous zero-calorie sweetener. Leaves are up to 300 times sweeter than cane sugar without triggering blood glucose or insulin spikes, making it the supreme natural sweetener for diabetics, keto dieters, and healthy weight management.',
    quick_answer: 'Stevia thrives in balcony containers with gentle morning sunlight and consistently moist, well-aerated soil. Snip fresh or dried leaves to naturally sweeten tea blends without refined sugar.',
    growth_time: '35 days to begin picking intensely sweet leaves',
    seasonality: {
      north: 'Thrives from March to September; rests during chilly northern winter',
      central: 'Flourishes during mild spring and autumn months',
      south: 'Grows continuously year-round in bright, sheltered patio spots',
      best_months: [2, 3, 4, 8, 9]
    },
    medical_info: {
      uses: ['Natural 0-calorie sweetener for diabetic dietary control', 'Mildly regulates high blood pressure and cardiac tone', 'Inhibits oral bacteria and prevents dental cavities'],
      folk_remedies: [
        'Infuse 3 fresh stevia leaves with 10 dried chamomile blossoms in boiling water for 5 minutes for a calming, sweet sugar-free evening brew.',
        'Brew with mint and Indian borage to sweeten homemade children’s cough syrups safely without refined sugar.'
      ],
      preparation: ['Fresh or dried leaf tea infusion', 'Concentrated liquid stevia extract'],
      toxicity_warning: 'Recognized as universally safe by FDA and WHO. Those with hypotension should avoid drinking overly concentrated stevia tea.',
      disclaimer: 'Scientific guidance in accordance with National Institute of Nutrition and FDA GRAS.'
    },
    botanical_details: {
      family: 'Asteraceae (Daisy Family)',
      native_range: 'South America (Paraguay & Brazil), domesticated in Vietnam institutes',
      active_compounds: ['Stevioside', 'Rebaudioside A', 'Dulcoside A', 'Flavonoids'],
      soil_ph: '6.5 - 7.5',
      ideal_temp: '20°C - 30°C',
      pot_size: '20cm - 30cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Avoid Flowering', instruction: 'Pinch off flower buds immediately when they appear to channel maximum sweetness into the foliage.' }
    ],
    faqs: [
      { question: 'Does Stevia raise blood sugar?', answer: 'No, steviol glycosides pass through the digestive tract without caloric absorption, leaving blood glucose completely unchanged.' }
    ],
    monetization_tips: ['Pack artisanal loose-leaf stevia blends mixed with dried rosebuds and peppermint for health boutiques.'],
    tags: ['Zero Calorie', 'Diabetic Safe', 'Pure Natural Sweet', 'Artisanal Tea']
  },

  // ==========================================
  // SPRINT 1: NATIVE MEDICINAL HERBS (herb-26 to herb-35)
  // ==========================================
  'herb-26': {
    common_name: 'Longevity Spinach (Kim That Tai)',
    aliases: ['Leaves of the Gods', 'Gynura Procumbens', 'Diabetes Leaf'],
    description: 'Renowned Southeast Asian medicinal green revered for blood sugar stabilization, hypertension balance, and metabolic support. Thick succulent leaves propagate effortlessly from balcony cuttings.',
    quick_answer: 'Longevity Spinach thrives in partial shade or gentle morning light. Root cuttings in 10-14 days. Consume 3-5 fresh leaves daily or toss into daily broths.',
    growth_time: '20 days to start harvesting succulent tender shoots',
    seasonality: {
      north: 'Thrives during spring and summer; shelter from chilly winter frost',
      central: 'Flourishes year-round; ensure prompt rainwater drainage',
      south: 'Luxuriant emerald growth year-round in bright dappled light',
      best_months: [2, 3, 4, 8, 9]
    },
    medical_info: {
      uses: ['Supports type 2 blood sugar management', 'Aids cholesterol reduction and healthy blood pressure', 'Clears internal heat, soothes inflammation, and protects liver'],
      folk_remedies: [
        'Chew 3-5 fresh washed leaves thoroughly 30 minutes before breakfast.',
        'Cook 50g fresh leaves with lean minced pork or shrimp for a revitalizing soup.'
      ],
      preparation: ['Raw leaf consumption', 'Herbal soup cooking', 'Dried leaf tea infusion'],
      toxicity_warning: 'Gentle culinary vegetable; pregnant women should consult their physician before high-dose consumption.',
      disclaimer: 'Renowned Southeast Asian ethnomedical wellness herb.'
    },
    botanical_details: {
      family: 'Asteraceae (Daisy Family)',
      native_range: 'Vietnam, Malaysia, Thailand',
      active_compounds: ['Flavonoids', 'Phenolic acids', 'Sterols', 'Gynurin'],
      soil_ph: '6.0 - 7.0 (Moist, rich, well-aerated loam)',
      ideal_temp: '22°C - 32°C',
      pot_size: '25cm - 35cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Stem Cuttings', instruction: 'Insert 15cm semi-woody cuttings into moist organic coco peat; roots emerge vigorously within 10 days.' }
    ],
    faqs: [
      { question: 'Can I eat Longevity Spinach raw?', answer: 'Yes, leaves are succulent with a pleasant mild herbal taste, ideal for fresh salads or wraps.' }
    ],
    monetization_tips: ['Sell organic potted Longevity Spinach plants to health-conscious apartment dwellers.'],
    tags: ['Blood Sugar Support', 'Blood Pressure', 'Easy Cuttings', 'Edible Medicinal']
  },

  'herb-27': {
    common_name: 'Sabah Snake Grass (Xuong Khi / Bim Bip)',
    aliases: ['Clinacanthus Nutans', 'Bone-Knit Herb', 'Miser Grass'],
    description: 'Traditional tropical medicinal herb famed across Vietnam and Southeast Asia for joint rehabilitation, anti-inflammatory prowess, and cellular detox. Easily cultivated in lightweight balcony pots.',
    quick_answer: 'Sabah Snake Grass loves filtered sunlight and regular hydration. Blend leaves into raw restorative morning green juices or steam as wholesome culinary greens.',
    growth_time: '30 - 45 days for full vegetative harvest',
    seasonality: {
      north: 'Rapid growth in humid summer months; moves indoors in winter',
      central: 'Thrives in warm coastal conditions with organic mulch',
      south: 'Perennial vigorous growth across all seasons',
      best_months: [3, 4, 5, 8, 9, 10]
    },
    medical_info: {
      uses: ['Supports joint mobility and soothes bone aches', 'Broad-spectrum anti-inflammatory and cellular detox', 'Clears liver heat and cleanses lymphatic pathways'],
      folk_remedies: [
        'Blend 30-50g fresh washed leaves with pure apple juice or young coconut water as a daily restorative tonic.',
        'Crush fresh leaves and apply topically over sprained joints or minor skin eruptions.'
      ],
      preparation: ['Fresh restorative green smoothie', 'Simmered bone-broth soup', 'External poultice'],
      toxicity_warning: 'Safe culinary green. Drink plenty of warm water throughout the day.',
      disclaimer: 'Extensively researched botanical in Southeast Asian integrative medicine.'
    },
    botanical_details: {
      family: 'Acanthaceae (Acanthus Family)',
      native_range: 'Vietnam, Thailand, Malaysia',
      active_compounds: ['Lupeol', 'Betulin', 'Flavonoids', 'C-glycosylflavones'],
      soil_ph: '6.0 - 6.8',
      ideal_temp: '22°C - 35°C',
      pot_size: '30cm - 45cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Harvest Pruning', instruction: 'Snip top 20cm branches regularly to stimulate dense side shoots and continuous fresh foliage.' }
    ],
    faqs: [
      { question: 'What does Sabah Snake Grass taste like?', answer: 'Mildly grassy and sweet with zero bitterness, blending smoothly into juices and soups.' }
    ],
    monetization_tips: ['Craft freshly harvested cold-pressed medicinal green detox bottles.'],
    tags: ['Joint Support', 'Anti-Inflammatory', 'Liver Detox', 'Rich Green Smoothie']
  },


  'herb-29': {
    common_name: 'Snake Needle Grass (Bach Hoa Xa Thiet Thao)',
    aliases: ['Hedyotis Diffusa', 'Oldenlandia Diffusa', 'Diamond Burbark'],
    description: 'Classic heat-clearing and detoxifying herbal remedy extensively documented for anti-tumor, anti-inflammatory, and immune-modulating properties. Tender creeping herb suitable for mixed shallow planters.',
    quick_answer: 'Grows readily in moist, organic soil under mild sun. Boil fresh or sun-dried whole plant into refreshing detox infusions.',
    growth_time: '35 - 45 days from seedling to full carpet harvest',
    seasonality: {
      north: 'Vigorous summer carpet; self-seeds for following spring',
      central: 'Requires regular misting during dry summer wind periods',
      south: 'Perennial groundcover in moist shaded balcony pots',
      best_months: [3, 4, 5, 6, 7]
    },
    medical_info: {
      uses: ['Clears internal toxic heat and reduces inflammatory swellings', 'Frequently combined with Scutellaria in cellular wellness protocols', 'Soothes urinary tract heat and urinary discomfort'],
      folk_remedies: [
        'Simmer 40g dried Snake Needle Grass with 20g Ban Chi Lien (Barbed Skullcap) in 1.5L water down to 800ml for internal cellular cleanse.',
        'Drink fresh decoction during humid heatwaves to eliminate acne and skin eruptions.'
      ],
      preparation: ['Simmered detox tea', 'Cooling summer tisane'],
      toxicity_warning: 'Markedly cooling nature; individuals with cold digestive weakness should add fresh ginger slices.',
      disclaimer: 'Renowned classical herb in Oriental oncology and lymphatic medicine.'
    },
    botanical_details: {
      family: 'Rubiaceae (Coffee Family)',
      native_range: 'Tropical and subtropical Asia',
      active_compounds: ['Ursolic acid', 'Oleanolic acid', 'Asperuloside', 'Scandoside'],
      soil_ph: '5.5 - 6.5 (Rich, constantly moist humus)',
      ideal_temp: '20°C - 32°C',
      pot_size: 'Wide shallow rectangular planter (15cm - 20cm deep)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Moisture Retention', instruction: 'Top shallow containers with fine rice hull charcoal to retain consistent moisture around delicate creeping roots.' }
    ],
    faqs: [
      { question: 'Why does it have tiny white flowers?', answer: 'The name "Bach Hoa" means Hundred White Flowers, referring to its abundant needle-shaped star-white blooms.' }
    ],
    monetization_tips: ['Sell paired wellness combinations of Bach Hoa Xa Thiet Thao and Ban Chi Lien.'],
    tags: ['Cellular Detox', 'Anti-Inflammatory', 'Cooling Herb', 'Shallow Planter']
  },

  'herb-30': {
    common_name: 'Gymnema / Sugar Destroyer (Day Thia Canh)',
    aliases: ['Gymnema Sylvestre', 'Gurmar', 'Miracle Glucose Vine'],
    description: 'The legendary "sugar destroyer" vine of Ayurvedic and Vietnamese ethnobotany. Gymnemic acids suppress sweet taste receptors on the tongue and regulate pancreatic insulin secretion.',
    quick_answer: 'Train this perennial vine on balcony railings or trellis. Steep dried leaves after meals to curb sugar cravings and maintain balanced glucose levels.',
    growth_time: '60 days for lush climbing vine development',
    seasonality: {
      north: 'Flourishes from April to October; rests during cold northern winter',
      central: 'Tolerates summer heat well with daily morning watering',
      south: 'Perennial vigorous climbing growth all 12 months',
      best_months: [3, 4, 5, 8, 9, 10]
    },
    medical_info: {
      uses: ['Suppresses oral sensation of sweetness to curb sugar addiction', 'Stimulates healthy pancreatic beta-cell function', 'Aids holistic weight management and lipid balance'],
      folk_remedies: [
        'Brew 10-15g dried Gymnema leaves with 500ml boiling water; drink 20 minutes after lunch and dinner.',
        'Chew 1 fresh leaf before dessert to experience the natural loss of sweet taste perception.'
      ],
      preparation: ['Post-meal herbal tea', 'Standardized dried leaf infusion'],
      toxicity_warning: 'Diabetic individuals on insulin therapy should monitor blood glucose closely to prevent hypoglycemia.',
      disclaimer: 'Universally celebrated botanical for metabolic endocrine support.'
    },
    botanical_details: {
      family: 'Apocynaceae (Dogbane Family)',
      native_range: 'Tropical forests of Central and Southern Vietnam, India',
      active_compounds: ['Gymnemic acids', 'Gurmarin', 'Flavonoids', 'Anthraquinones'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '22°C - 35°C',
      pot_size: '35cm - 50cm pot with climbing trellis'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Balcony Trellis', instruction: 'Guide young vine tendrils onto balcony guardrails to create a lush, productive green screen.' }
    ],
    faqs: [
      { question: 'Why does sugar taste like sand after chewing this leaf?', answer: 'Gurmarin peptides temporarily block sweet taste buds on the tongue for 1-2 hours without affecting salty or sour tastes.' }
    ],
    monetization_tips: ['Produce premium loose-leaf Gymnema tea blends for health boutiques.'],
    tags: ['Sugar Destroyer', 'Glucose Balance', 'Craving Blocker', 'Balcony Trellis']
  },

  'herb-31': {
    common_name: 'Vietnamese Lowland Dandelion (Bo Cong Anh Thap)',
    aliases: ['Taraxacum Officinale', 'Wild Dandelion', 'Herba Taraxaci'],
    description: 'Potent lymphatic purifier, liver cleanser, and digestive tonic. Fluffy golden blooms and deeply toothed mineral-rich leaves pack high concentrations of inulin, luteolin, and vitamin A.',
    quick_answer: 'Thrives in organic balcony containers. Harvest crisp bitter greens for nutrient-dense spring salads or roast roots for caffeine-free herbal coffee.',
    growth_time: '25 - 30 days to begin harvesting tender bitter greens',
    seasonality: {
      north: 'Peak vitality from late autumn through spring; produces sunny blooms',
      central: 'Provide partial afternoon shade during sweltering summer months',
      south: 'Grows best in cooler breezy months or under 40% shade cloth',
      best_months: [1, 2, 3, 10, 11, 12]
    },
    medical_info: {
      uses: ['Classic botanical for mastitis and clearing breast congestion in nursing mothers', 'Powerful gentle diuretic that preserves potassium levels', 'Promotes digestive bile flow and liver cleansing'],
      folk_remedies: [
        'Boil 40g fresh dandelion leaves with rock sugar; drink warm to relieve breast swelling and soothe mastitis.',
        'Chop tender young leaves into fresh salads with olive oil and garlic as a spring liver detox.'
      ],
      preparation: ['Fresh detox green salad', 'Simmered leaf tisane', 'Roasted root herbal coffee'],
      toxicity_warning: 'Safe culinary bitter green. Individuals with gallstones should consult healthcare providers.',
      disclaimer: 'Celebrated worldwide as an indispensable culinary and medicinal weed.'
    },
    botanical_details: {
      family: 'Asteraceae (Daisy Family)',
      native_range: 'Temperate and subtropical regions, naturalized across Vietnam',
      active_compounds: ['Inulin', 'Taraxacin', 'Luteolin', 'Potassium', 'Choline'],
      soil_ph: '6.0 - 7.5',
      ideal_temp: '18°C - 28°C',
      pot_size: '20cm - 30cm deep container for taproot growth'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Deep Soil', instruction: 'Use pots at least 25cm deep to accommodate the strong medicinal taproot.' }
    ],
    faqs: [
      { question: 'Is low dandelion different from tall dandelion (Lactuca indica)?', answer: 'Yes, low dandelion forms a basal rosette with intense dandelion flowers and stronger medicinal taproots.' }
    ],
    monetization_tips: ['Sell fresh organic micro-greens and hand-roasted dandelion root brew bags.'],
    tags: ['Liver Cleanse', 'Nursing Support', 'Nutrient Rich', 'Bitters Salad']
  },



  'herb-34': {
    common_name: 'Crinum Lily (Trinh Nu Hoang Cung)',
    aliases: ['Crinum Latifolium', 'Royal Virgin Lily', 'Grand Crinum'],
    description: 'Imperial Vietnamese medicinal bulb celebrated for female reproductive vitality and prostate wellness. Broad sword-shaped foliage produces majestic fragrant trumpet-shaped floral clusters.',
    quick_answer: 'Needs a deep container and bright indirect to moderate sunlight. Dried leaf decoctions are traditionally consumed in regulated cycles for cellular protection.',
    growth_time: '3 - 4 months to yield robust, mature medicinal leaves',
    seasonality: {
      north: 'Prolific leaf growth in spring and summer; flowers in rainy months',
      central: 'Resilient in warm coastal balconies; shelter from typhoons',
      south: 'Perennial evergreen bulb producing large leaves all year',
      best_months: [3, 4, 5, 8, 9, 10]
    },
    medical_info: {
      uses: ['Botanical support for uterine fibroids and benign breast cysts', 'Supports prostate gland health and urinary flow in mature men', 'Enhances cellular immunity and resists irregular cell proliferation'],
      folk_remedies: [
        'Brew 10g dried leaves in 600ml water down to 300ml; divide into 3 daily doses after meals in 7-day cyclical regimens.',
        'Wilted fresh leaf wrapped over warm compress relieves localized inflammation.'
      ],
      preparation: ['Dried leaf water decoction', 'Standardized herbal syrup'],
      toxicity_warning: 'Ensure correct botanical identification (Crinum latifolium) to avoid mixing with toxic wild lilies. Not for pregnant women.',
      disclaimer: 'Renowned Vietnamese palace remedy extensively researched by modern clinical science.'
    },
    botanical_details: {
      family: 'Amaryllidaceae (Amaryllis Family)',
      native_range: 'Vietnam, India, Indochina',
      active_compounds: ['Crinine', 'Augustine', 'Pratosine', 'Glucan A', 'Alkaloids'],
      soil_ph: '6.0 - 7.0 (Rich porous loam with compost)',
      ideal_temp: '22°C - 35°C',
      pot_size: '35cm - 50cm deep pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Bulb Planting', instruction: 'Plant large bulb with top 1/3 protruding above the potting mix to prevent crown rot.' }
    ],
    faqs: [
      { question: 'Why is it called Royal Virgin Lily?', answer: 'In imperial dynasties, palace physicians reserved this precious herb exclusively to maintain health in court ladies.' }
    ],
    monetization_tips: ['Propagate certified pure-strain bulbs with authentication certificates.'],
    tags: ['Women Wellness', 'Prostate Care', 'Palace Legacy', 'Magnificent Bloom']
  },


  // ==========================================
  // BILINGUAL TRANSLATIONS FOR URBAN FRUIT PLANTS (MS3)
  // ==========================================
  'fruit-11': {
    common_name: 'Taiwan Sweet Mulberry F1',
    aliases: ['Long Fruit Mulberry', 'Sweet Container Mulberry', 'Tang Tham'],
    description: 'An extraordinary high-yielding long-fruit mulberry bred for compact balcony planters. Yields prolific finger-length berries with 18-20° Brix sweetness and zero sourness. Dark purple ripe fruit is loaded with anti-aging anthocyanin and resveratrol.',
    quick_answer: 'Taiwan Sweet Mulberry flourishes in a minimum 40L container with 6-8 hours of direct sun. Prune tips and strip old leaves after each harvest to trigger continuous flushes of sweet fruit all year.',
    growth_time: '4 - 5 months for the first prolific harvest of sweet berries',
    seasonality: {
      north: 'Plant in spring (Feb-Apr); prune for early summer berry flushes',
      central: 'Ensure quick drainage during severe tropical downpours',
      south: 'Perennial vigorous growth and continuous fruiting flushes all 12 months',
      best_months: [2, 3, 4, 9, 10],
      warning: 'Prevent root rot during prolonged monsoons by using perlite-rich substrate'
    },
    botanical_details: {
      family: 'Moraceae (Mulberry Family)',
      native_range: 'East Asia, fully adapted to tropical climates',
      active_compounds: ['Anthocyanins', 'Resveratrol', 'Vitamin C', 'Flavonoids'],
      soil_ph: '6.0 - 7.0 (Loose humus soil)',
      ideal_temp: '22°C - 35°C',
      pot_size: '40cm - 60cm wide container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Mix Rich Substrate', instruction: 'Combine 40% garden soil, 30% aged coco coir, 20% worm castings, and 10% perlite.' },
      { step: 2, title: 'Prune for Fruit Flush', instruction: 'When branches reach 50cm, tip-prune and strip 60% of foliage to wake latent fruiting buds in 10-14 days.' }
    ],
    faqs: [
      { question: 'Do I need two trees to cross-pollinate?', answer: 'No, Taiwan Sweet Mulberry is self-fertile via natural wind; a single pot will bear fruit profusely.' }
    ],
    monetization_tips: ['Propagate rooted stem cuttings for $2 - $3 each; craft artisanal fermented mulberry syrup jars.'],
    tags: ['Hyper Prolific', 'Anti-Aging', 'Easy Balcony Pot', 'Herbal Berry']
  },

  'fruit-12': {
    common_name: 'Four Seasons Bonsai Calamondin',
    aliases: ['Container Kumquat', 'Lucky Citrus Bonsai', 'Golden Tangerine'],
    description: 'The ultimate symbol of prosperity and vitality for city dwellings. Features fragrant white blossoms and golden juicy citrus fruit all four seasons. Rich in vitamin C and limonene for soothing winter throat ailments and zesty cooking.',
    quick_answer: 'Calamondin thrives in full sun with daily morning watering. Plant in well-draining rich loam amended with organic biochar. Blooms and sets golden fruit continuously throughout the year.',
    growth_time: 'Sets new fragrant blossom flushes every 3-4 months',
    seasonality: {
      north: 'Bears heavy golden fruit in Jan-Feb for Lunar New Year; prune in March',
      central: 'Water consistently during dry sunny spells',
      south: 'Produces continuous fruit flushes all 12 months',
      best_months: [1, 2, 3, 7, 8]
    },
    botanical_details: {
      family: 'Rutaceae (Citrus Family)',
      native_range: 'Southeast Asia and South Asia',
      active_compounds: ['Limonene', 'Citric Acid', 'Hesperidin', 'Vitamin C'],
      soil_ph: '5.5 - 6.5',
      ideal_temp: '20°C - 32°C',
      pot_size: '35cm - 50cm planter'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Organic Feeding', instruction: 'Apply worm castings or composted poultry manure every 20 days around pot perimeter.' }
    ],
    faqs: [
      { question: 'How to time heavy golden fruit for holiday display?', answer: 'Gently restrict water for 10 days in early summer to induce simultaneous blossom budding, then resume deep feeding.' }
    ],
    monetization_tips: ['Create desk-sized fruiting mini bonsai specimens selling for $25 - $60 each during festive seasons.'],
    tags: ['Wealth Symbol', 'Fragrant Blooms', 'Natural Cough Remedy', 'Patio Bonsai']
  },

  'fruit-13': {
    common_name: 'Southern Highbush Blueberry',
    aliases: ['Heat-Tolerant Blueberry', 'Tropical Balcony Blueberry'],
    description: 'An elite low-chill blueberry cultivar specially bred to flourish under intense tropical and subtropical heat. Yields plump, powdery-blue berry clusters with a refreshing sweet-tart flavor, ranking at the top of cognitive superfoods.',
    quick_answer: 'Southern Highbush Blueberries strictly require acidic soil (pH 4.5 - 5.2) composed of peat moss and perlite. Water with chlorine-free water and provide maximum bright sunlight on rooftop patios.',
    growth_time: '6 - 8 months to yield the first cluster of ripe blue berries',
    seasonality: {
      north: 'Flowers in late winter; berries ripen from April to June',
      central: 'Provide 30% afternoon shade cloth during scorching midsummer heat',
      south: 'Thrives year-round if roots are kept cool with organic pine bark mulch',
      best_months: [2, 3, 4, 10, 11]
    },
    botanical_details: {
      family: 'Ericaceae (Heath Family)',
      native_range: 'North America, bred for subtropical Asian performance',
      active_compounds: ['Anthocyanins', 'Pterostilbene', 'Polyphenols', 'Vitamin K'],
      soil_ph: '4.5 - 5.2 (Strictly acidic peat required)',
      ideal_temp: '18°C - 35°C',
      pot_size: '35cm - 50cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Acidic Potting Mix', instruction: 'Blend 60% Canadian peat moss with 30% perlite and 10% aged pine bark. Never add lime or alkaline compost.' }
    ],
    faqs: [
      { question: 'Why are leaves turning pale yellow with green veins?', answer: 'Iron chlorosis due to elevated pH. Apply diluted pine vinegar or organic sulfur to lower pH below 5.0 immediately.' }
    ],
    monetization_tips: ['Sell specialized acidic blueberry potting kit refills to city container growers.'],
    tags: ['Superfood', 'Antioxidant King', 'Acid Soil Plant', 'Blue Pearl']
  },

  'fruit-14': {
    common_name: 'Container Cantaloupe Melon',
    aliases: ['Sweet Honey Melon', 'Japanese Netted Melon', 'Kim Co Nuong'],
    description: 'The pinnacle of urban gardening satisfaction. In a single 20L container on a sunny balcony or rooftop, 75 days reward you with a magnificent netted melon bursting with honey-sweet orange flesh and irresistible aroma.',
    quick_answer: 'Container cantaloupes need fluffy potting mix, generous organic feeding, and early morning hand pollination (7am-9am). Retain only the single best-shaped fruit per vine to concentrate maximum sweetness.',
    growth_time: '65 - 75 days from seed germination to harvest',
    seasonality: {
      north: 'Crop 1: March-May; Crop 2: August-October',
      central: 'Plant Feb-August; avoid stormy typhoon season',
      south: 'Cultivate year-round; dry sunny months produce peak 15° Brix sweetness',
      best_months: [2, 3, 4, 8, 9]
    },
    botanical_details: {
      family: 'Cucurbitaceae (Gourd Family)',
      native_range: 'Southwest Asia and the Mediterranean',
      active_compounds: ['Beta-Carotene', 'Citrulline', 'Potassium', 'Vitamin A'],
      soil_ph: '6.0 - 6.8',
      ideal_temp: '25°C - 35°C',
      pot_size: '20L - 30L pot per vine'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Hand Pollination', instruction: 'Touch a freshly opened male blossom stamen directly onto the female flower stigma between 7am and 9am.' }
    ],
    faqs: [
      { question: 'When is the melon ready to pick?', answer: 'When netting fully surfaces, a fragrant sweet aroma wafts around the pot, and the stem collar shows fine radial cracks.' }
    ],
    monetization_tips: ['Supply premium gift-wrapped organic rooftop netted melons at $8 - $12 per melon.'],
    tags: ['75-Day Harvest', 'Honey Sweet', 'Rooftop Trophy', 'Net Melon']
  },

  'fruit-15': {
    common_name: 'Dwarf Red Papaya F1',
    aliases: ['Red Lady Dwarf Papaya', 'Container Papaya', 'Sweet Lady F1'],
    description: 'A remarkable dwarf papaya cultivar that sets heavy fruit just 40cm above the soil. Features stout wind-resistant stems perfect for windy apartment rooftops, yielding dozens of sweet, seedless, vibrant red-orange fruit annually.',
    quick_answer: 'Dwarf Red Papaya needs a deep 50L container or large cooler with multiple drainage holes, as roots dislike standing water. Requires full sun and organic potassium feeding for dense, candy-sweet fruit.',
    growth_time: '6 - 7 months from transplanting to ripe sweet harvest',
    seasonality: {
      north: 'Plant Feb-April to bypass winter cold snaps',
      central: 'Anchor containers against strong coastal storm gusts',
      south: 'Continuous harvest all 12 months in tropical warmth',
      best_months: [2, 3, 4, 8, 9]
    },
    botanical_details: {
      family: 'Caricaceae (Papaya Family)',
      native_range: 'Central America, now grown across all tropical zones',
      active_compounds: ['Papain enzyme', 'Lycopene', 'Vitamin C', 'Carotenoids'],
      soil_ph: '6.0 - 6.5',
      ideal_temp: '24°C - 33°C',
      pot_size: '50L - 80L large planter box'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Drainage Holes', instruction: 'Drill 8-10 perimeter drainage holes around the base of the planter to prevent root waterlogging.' }
    ],
    faqs: [
      { question: 'Can papaya grow in a styrofoam box?', answer: 'Yes, a standard large 60x40x40cm styrofoam box is the most economical container for dwarf papaya.' }
    ],
    monetization_tips: ['Sell organically ripened tree-sweetened red papayas to health-conscious condo neighbors.'],
    tags: ['Dwarf Heavy Bearer', 'Red Sweet Flesh', 'Papain Enzyme', 'Rooftop Planter']
  },

  // ==========================================
  // SPRINT 1: BALCONY FRUIT TREES (fruit-16 to fruit-20)
  // ==========================================

  'fruit-17': {
    common_name: 'Brazilian Cherry Grumixama (Cherry Brazil)',
    aliases: ['Eugenia Brasiliensis', 'Tropical Balcony Cherry', 'Grumixama'],
    description: 'An elite tropical cherry 100% adapted to hot Vietnamese climates with zero winter chill hours needed. A compact shrub adorned with white blossom flushes and abundant dark purple berries bursting with aristocratic sweetness.',
    quick_answer: 'Thrives in 50-60L balcony planters under blazing sunlight. Requires no winter dormancy, bearing hundreds of glossy sweet berries within 12 months.',
    growth_time: '1 year to the first sweet purple berry harvest',
    seasonality: {
      north: 'Spring blossoms; fruit ripens quickly in early summer',
      central: 'Easily tolerates 40°C+ on west-facing apartment balconies',
      south: 'Produces 2-3 prolific fruiting flushes each year',
      best_months: [3, 4, 5, 6, 7]
    },
    botanical_details: {
      family: 'Myrtaceae (Myrtle Family)',
      native_range: 'South America, thriving across tropical Southeast Asia',
      active_compounds: ['Anthocyanins', 'Vitamin C (20x orange)', 'Polyphenols', 'Quercetin'],
      soil_ph: '5.5 - 6.5',
      ideal_temp: '22°C - 38°C',
      pot_size: '50cm - 70cm planter'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Feed Organic Compost', instruction: 'Apply composted chicken manure or worm castings every 25 days to sustain rapid fruit swelling.' }
    ],
    faqs: [
      { question: 'Does it taste like temperate cherries?', answer: 'Yes, it offers a rich sweet flavor with subtle notes of plum and sweet cherry, juicy and intensely fragrant.' }
    ],
    monetization_tips: ['Supply fruiting 1-meter potted specimen trees at premium boutique prices.'],
    tags: ['Tropical Berry', 'Hyper Prolific', 'Anti-Aging', 'Sun Worshipper']
  },

  'fruit-18': {
    common_name: 'Southern Highbush Blueberry (Viet Quat Nhiet Doi)',
    aliases: ['Heat-Tolerant Blueberry', 'Vaccinium Darrowii', 'Tropical Balcony Blueberry'],
    description: 'A revolutionary low-chill blueberry variety developed specifically for warm tropical climates without winter freeze requirements. Compact bushes produce heavy clusters of plump blue-violet berries loaded with cognitive antioxidants.',
    quick_answer: 'Requires strictly acidic soil (pH 4.5 - 5.5) using peat moss and aged pine bark. Water with clean unchlorinated water and position in 5-6 hours of bright balcony sun.',
    growth_time: '6 - 8 months to harvest ripe blue berry clusters',
    seasonality: {
      north: 'Flourishes in spring; berry harvest peaks from April to August',
      central: 'Use 30% shade cloth during extreme midsummer heatwaves',
      south: 'Continuous berry production year-round with regular root moisture',
      best_months: [3, 4, 5, 6, 7, 8]
    },
    botanical_details: {
      family: 'Ericaceae (Heath Family)',
      native_range: 'North America, bred for Asian tropical performance',
      active_compounds: ['Anthocyanins', 'Resveratrol', 'Vitamin C', 'Organic Zinc'],
      soil_ph: '4.5 - 5.5 (Acidic substrate essential)',
      ideal_temp: '20°C - 36°C',
      pot_size: '40cm - 55cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Acidic Potting Mix', instruction: 'Combine 50% peat moss, 30% perlite, and 20% composted pine bark or spent coffee grounds.' }
    ],
    faqs: [
      { question: 'Why is acidic soil required?', answer: 'Blueberries have delicate fine root systems that only absorb iron and trace minerals in low pH environments below 5.5.' }
    ],
    monetization_tips: ['Sell fruiting blueberry container starter sets complete with acidic nutrient mixes.'],
    tags: ['Superfood', 'Brain Health', 'Antioxidant King', 'Acid Soil Plant']
  },

  'fruit-19': {
    common_name: 'Dwarf Urban Mulberry F1 (Dau Tam Lun)',
    aliases: ['Morus Alba var. Nana', 'Container Mulberry', 'Dwarf Taiwan Mulberry'],
    description: 'A specially bred dwarf mulberry cultivar tailored for compact balcony gardening. Staying at a manageable 70cm - 1m height, branches are laden with juicy finger-length berries that ripen from ruby-red to jet-black sweetness.',
    quick_answer: 'Incredibly easy to grow. Regular tip pruning triggers immediate flushes of new fruiting spurs. Keep in sunny balcony spots with daily watering for endless year-round berries.',
    growth_time: '2 - 3 months from rooted stem cutting to abundant fruit',
    seasonality: {
      north: 'Heavy crops from Feb to May; autumn prune for a second harvest',
      central: 'Flourishes vigorously across all seasons',
      south: 'Continuous four-season fruiting triggered by periodic pruning',
      best_months: [2, 3, 4, 5, 8, 9, 10]
    },
    botanical_details: {
      family: 'Moraceae (Mulberry Family)',
      native_range: 'East Asia, selected for ultra-compact heavy fruiting',
      active_compounds: ['Resveratrol', 'Anthocyanins', 'Vitamin C', 'Organic Iron', 'Fiber'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '20°C - 36°C',
      pot_size: '35cm - 50cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Prune for Berries', instruction: 'Snip top branch buds whenever stems reach 40cm to force lateral nodes into fruiting spurs.' }
    ],
    faqs: [
      { question: 'Can I grow this from cuttings?', answer: 'Yes! Semi-woody cuttings root with nearly 100% success in moist soil within 14 days.' }
    ],
    monetization_tips: ['Sell heavy-bearing fruiting balcony planters and organic mulberry elixir bottles.'],
    tags: ['Blood Nourishing', 'Hyper Prolific', 'Zero Maintenance', 'Sun Worshipper']
  },

  'fruit-20': {
    common_name: 'Red Flesh Balcony Dragon Fruit (Thanh Long Ruot Do)',
    aliases: ['Hylocereus Costaricensis', 'Container Red Pitaya', 'West-Facing Heat Shield'],
    description: 'The invincible green warrior for scorching west-facing balconies exceeding 42°C. Succulent cactus stems insulate walls from radiant heat, opening nocturnal fragrant white blossoms followed by deep ruby-red antioxidant fruit.',
    quick_answer: 'Plant in 40-50L containers against railings or posts. Withstands weeks of drought without flinching, yielding ruby-fleshed fruit brimming with anticancer betalains.',
    growth_time: '8 - 10 months to first fragrant nocturnal bloom and sweet fruit',
    seasonality: {
      north: 'Active summer flowering; keep dry during chilly winter rest',
      central: 'Master of hot winds and extreme summer droughts',
      south: 'Produces 4-5 prolific fruit cycles annually from May to November',
      best_months: [5, 6, 7, 8, 9, 10]
    },
    botanical_details: {
      family: 'Cactaceae (Cactus Family)',
      native_range: 'Central America, cultivated widely across Vietnam',
      active_compounds: ['Betalains', 'Prebiotic Fiber', 'Lycopene', 'Vitamin C', 'Iron'],
      soil_ph: '6.0 - 7.5 (Gritty soil amended with sand and biochar)',
      ideal_temp: '25°C - 42°C (Extreme heat tolerant)',
      pot_size: '40cm - 60cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Secure to Railing', instruction: 'Tie climbing cactus cladodes to balcony uprights to support the weight of heavy fruit.' }
    ],
    faqs: [
      { question: 'Why does urine turn reddish after eating?', answer: 'Natural betalain pigments pass harmlessly through the kidneys, confirming high antioxidant absorption.' }
    ],
    monetization_tips: ['Sell rooted heat-shield cuttings and decorative fruiting holiday specimens.'],
    tags: ['Drought Resilient', 'Extreme Heat Shield', 'Antioxidant King', 'Sweet Fruit']
  },

  // ==========================================
  // BILINGUAL TRANSLATIONS FOR ORNAMENTAL AIR-PURIFIERS (MS3)
  // ==========================================
  'orn-06': {
    common_name: 'Split-Leaf Tree Philodendron',
    aliases: ['Philodendron Bipinnatifidum', 'Hope Selloum', 'Tree Philodendron'],
    description: 'The majestic queen of deeply lobed tropical foliage. Features expansive, sculpted glossy green fronds that neutralize indoor radiation, reduce eye strain, and vigorously scrub airborne formaldehyde and VOCs.',
    quick_answer: 'Tree Philodendron flourishes in filtered indirect light or gentle morning sun. Water thoroughly when the top 3cm of soil dries out, and gently wipe broad leaves with a damp cloth to maximize photosynthesis.',
    growth_time: 'Maintains lush evergreen architectural beauty year-round',
    seasonality: {
      north: 'Thrives in warm humid seasons; shelter indoors during cold winters',
      central: 'Thrives in bright sheltered courtyards',
      south: 'Luxuriant growth year-round in bright shaded balconies',
      best_months: [3, 4, 5, 8, 9, 10]
    },
    botanical_details: {
      family: 'Araceae (Arum Family)',
      native_range: 'Tropical South American rainforests',
      active_compounds: ['Chlorophyll', 'Flavonoids', 'Air-Filtering Enzymes'],
      soil_ph: '5.5 - 6.5',
      ideal_temp: '18°C - 30°C',
      pot_size: '30cm - 45cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Wipe Foliage', instruction: 'Clean broad leaves monthly with a soft damp cloth to keep air-purifying pores clear of city dust.' }
    ],
    faqs: [
      { question: 'Why are leaf tips turning brown?', answer: 'Usually low ambient humidity or tap water fluoride. Mist surrounding air or switch to filtered water.' }
    ],
    monetization_tips: ['Propagate architectural specimen plants for upscale interior design staging.'],
    tags: ['Clean Air Champion', 'Tropical Luxury', 'Eye Comfort', 'Shade Lover']
  },

  'orn-07': {
    common_name: 'Fiddle-Leaf Fig (Bang Singapore)',
    aliases: ['Ficus Lyrata', 'Singapore Fig', 'Violin Leaf Fig'],
    description: 'The iconic darling of modern interior architecture. Showcases dramatic violin-shaped leathery leaves that command attention in living rooms and high-ceiling foyers while actively absorbing airborne toxins.',
    quick_answer: 'Fiddle-Leaf Figs crave consistent bright indirect sunlight and dislike being moved around. Water only when the top half of soil feels dry, and ensure zero standing water in the drip tray.',
    growth_time: 'Steadily produces 2-4 massive new glossy leaves every month in warm weather',
    seasonality: {
      north: 'Spring and summer produce dramatic growth flushes; rests in winter',
      central: 'Maintain in bright airy verandas',
      south: 'Flourishes vigorously year-round under bright skylights',
      best_months: [3, 4, 5, 6, 9, 10]
    },
    botanical_details: {
      family: 'Moraceae (Fig Family)',
      native_range: 'Lowland tropical rainforests of Western Africa',
      soil_ph: '6.0 - 7.0',
      ideal_temp: '18°C - 32°C',
      pot_size: '35cm - 50cm ceramic pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Rotate Container', instruction: 'Turn the pot 90 degrees every week so all sides receive balanced light and grow upright.' }
    ],
    faqs: [
      { question: 'Why is my Fiddle-Leaf dropping green leaves?', answer: 'Classic shock from sudden drafts, relocation, or overwatering. Keep in one bright spot and stabilize watering.' }
    ],
    monetization_tips: ['Sell mature trained single-trunk indoor tree specimens for $40 - $90.'],
    tags: ['Interior Icon', 'Sculptural Foliage', 'Modern Decor', 'Air Purifier']
  },

  'orn-08': {
    common_name: 'ZZ Plant (Kim Tien)',
    aliases: ['Zamioculcas Zamiifolia', 'Eternity Plant', 'Fortune Plant'],
    description: 'The ultimate indestructible houseplant. Waxy, mirror-gloss emerald leaflets emerge like wands from thick water-storing rhizomes. Symbolizes financial abundance, steady career prosperity, and serene resilience in low-light condos.',
    quick_answer: 'ZZ Plant tolerates extreme neglect, surviving weeks without water in dark office corners. Water once every 2-3 weeks only when bone-dry; overwatering is its sole vulnerability.',
    growth_time: 'Shoots up vigorous new lime-green spears in spring and summer',
    seasonality: {
      north: 'Evergreen all 12 months; drastically reduce water during cold damp winters',
      central: 'Ideal for indoor offices away from humid monsoons',
      south: 'Perennial hardy grower in ambient room temperatures',
      best_months: [1, 2, 3, 4, 10, 11]
    },
    botanical_details: {
      family: 'Araceae (Arum Family)',
      native_range: 'Drought-prone Eastern Africa (Kenya to South Africa)',
      soil_ph: '6.0 - 7.0',
      ideal_temp: '16°C - 32°C',
      pot_size: '25cm - 35cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Free Draining Soil', instruction: 'Use a succulent-grade potting mix amended with 30% perlite to protect bulbous rhizomes.' }
    ],
    faqs: [
      { question: 'Can ZZ Plant survive in rooms with no windows?', answer: 'Yes, it thrives comfortably under standard fluorescent or LED office lighting.' }
    ],
    monetization_tips: ['Divide rhizome clusters into feng-shui desktop arrangements for housewarming gifts.'],
    tags: ['Indestructible', 'Low Light Champion', 'Wealth Attractor', 'Neglect Tolerant']
  },

  'orn-09': {
    common_name: 'Variegated Golden Snake Plant',
    aliases: ['Sansevieria Trifasciata Laurentii', 'Mother-in-Law Tongue', 'Luoi Ho Vang'],
    description: 'NASA’s top-ranked bedroom air purifier. Rigid sword-shaped upright leaves bordered with brilliant gold bands absorb carbon dioxide and emit clean oxygen during nighttime hours via Crassulacean Acid Metabolism (CAM).',
    quick_answer: 'Snake Plants thrive on minimal care. Place in any lighting from full sun to dim bedroom corners. Water once a month in winter and every 10 days in summer when soil is completely dry.',
    growth_time: 'Produces fresh underground rhizome pup clusters every 2-3 months',
    seasonality: {
      north: 'Zero leaf drop even during chilly northern winters',
      central: 'Thrives in dry airy indoor living rooms',
      south: 'Vigorous year-round pup propagation',
      best_months: [1, 2, 3, 4, 5, 10]
    },
    botanical_details: {
      family: 'Asparagaceae (Asparagus Family)',
      native_range: 'Tropical West Africa from Nigeria east to the Congo',
      soil_ph: '6.0 - 7.5',
      ideal_temp: '15°C - 35°C',
      pot_size: '20cm - 30cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Separate Pups', instruction: 'Slice daughter rhizome offsets with a clean knife and repot into fresh sandy loam.' }
    ],
    faqs: [
      { question: 'Is it true Snake Plants release oxygen at night?', answer: 'Yes, through CAM photosynthesis, stomata open exclusively at night to absorb CO2 and release oxygen.' }
    ],
    monetization_tips: ['Sell paired bedroom clean-air planter sets with care warranty cards.'],
    tags: ['Night Oxygen', 'NASA Air Purifier', 'Bedroom Plant', 'Zero Effort']
  },

  'orn-10': {
    common_name: 'Hydroponic Peace Lily',
    aliases: ['Spathiphyllum Wallisii', 'White Flag Lily', 'Lan Y Thuy Canh'],
    description: 'An elegant air purifier famous for scrubbing acetone, benzene, and trichloroethylene. Pure white sail-like spathes rise gracefully above emerald foliage, growing cleanly in glass vessels of nutrient water without soil mess.',
    quick_answer: 'Hydroponic Peace Lilies require bright indirect light and clean dechlorinated water changed every 2 weeks. Add 2 drops of gentle hydroponic fertilizer monthly to trigger continuous white blooms.',
    growth_time: 'Produces striking white floral spathes every 6-8 weeks',
    seasonality: {
      north: 'Prefers warm room temperatures; keep away from icy winter draft windows',
      central: 'Flourishes indoors in coastal cities',
      south: 'Perennial year-round white blooms in air-conditioned apartments',
      best_months: [2, 3, 4, 9, 10, 11]
    },
    botanical_details: {
      family: 'Araceae (Arum Family)',
      native_range: 'Tropical Central and South America',
      soil_ph: 'Water pH 5.8 - 6.5',
      ideal_temp: '18°C - 28°C',
      pot_size: 'Clear glass hydroponic vase (20cm - 30cm)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Wash Roots Clean', instruction: 'Gently rinse all soil off roots under tepid running water before placing into clean glassware.' }
    ],
    faqs: [
      { question: 'Why are leaf tips drooping dramatically?', answer: 'Peace lilies are dramatic communicators. In water culture, ensure water level submerges 60% of roots; foliage perks back within 2 hours.' }
    ],
    monetization_tips: ['Create upscale hydroponic desk displays in Scandinavian-style glass decanters.'],
    tags: ['Hydroponic Clean', 'White Blossom', 'Formaldehyde Scrubber', 'Desktop Luxury']
  },

  'orn-11': {
    common_name: 'Burgundy Rubber Tree (Da Bup Do)',
    aliases: ['Ficus Elastica Burgundy', 'Black Prince Rubber Plant', 'Da Bup Do'],
    description: 'A striking ornamental tree boasting glossy deep burgundy-black leathery leaves. Young emerging leaves are sheathed in vibrant crimson caps, offering powerful feng-shui protection, grounding energy, and remarkable dust absorption.',
    quick_answer: 'Burgundy Rubber Plants thrive in bright, indirect sunlight which preserves their rich dark color. Water when the top half of soil feels dry, and prune tall stalks to encourage a bushy, branched canopy.',
    growth_time: 'Unfurls a fresh crimson-capped leaf every 10-14 days in warm weather',
    seasonality: {
      north: 'Rapid growth in spring and summer; holds thick foliage through winter',
      central: 'Ideal for bright balconies sheltered from monsoons',
      south: 'Year-round vigorous growth under bright balcony awnings',
      best_months: [2, 3, 4, 5, 8, 9]
    },
    botanical_details: {
      family: 'Moraceae (Fig Family)',
      native_range: 'Eastern South Asia and Southeast Asia',
      soil_ph: '6.0 - 7.0',
      ideal_temp: '18°C - 32°C',
      pot_size: '30cm - 45cm planter'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Notch for Branches', instruction: 'Make a shallow cut above a dormant node to stimulate lush lateral branches.' }
    ],
    faqs: [
      { question: 'Why are new leaves green instead of deep burgundy?', answer: 'Insufficient light. Move closer to a bright window to restore rich dark pigmentation.' }
    ],
    monetization_tips: ['Air-layer top branches to create rooted desktop rubber tree gifts.'],
    tags: ['Burgundy Drama', 'Feng Shui Shield', 'Dust Magnet', 'Hardy Foliage']
  },

  'orn-12': {
    common_name: 'China Doll Tree (Cay Hanh Phuc)',
    aliases: ['Radermachera Sinica', 'Emerald Tree', 'Happiness Tree'],
    description: 'The tree of joyful harmony and domestic bliss. Adorned with delicate, glossy emerald bipinnate leaves that form a dense, feathery canopy. Brings a tranquil forest ambiance into compact apartment living rooms.',
    quick_answer: 'China Doll Trees prefer bright, indirect sunlight and consistently moist but well-drained soil. They flourish when pruned lightly every couple of months to maintain a compact, bushy tree silhouette.',
    growth_time: 'Fast grower; dense emerald foliage flushes every 2-3 weeks',
    seasonality: {
      north: 'Lush spring flush; place in warm bright rooms in winter',
      central: 'Thrives in sheltered, humid verandas',
      south: 'Evergreen feathery canopy flourishing all 12 months',
      best_months: [2, 3, 4, 5, 9, 10]
    },
    botanical_details: {
      family: 'Bignoniaceae (Bignonia Family)',
      native_range: 'Subtropical mountainous regions of Southern China and Taiwan',
      soil_ph: '6.0 - 6.8',
      ideal_temp: '18°C - 28°C',
      pot_size: '25cm - 40cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Prune for Density', instruction: 'Snip leggy stems back by one-third to promote tight, lush emerald foliage.' }
    ],
    faqs: [
      { question: 'Why are leaves suddenly dropping when brought home?', answer: 'China Doll Trees react to sudden light changes. Keep in a consistent bright location and avoid drafts; new shoots emerge quickly.' }
    ],
    monetization_tips: ['Sell tabletop braided happiness bonsai trees for wedding and new home gifts.'],
    tags: ['Harmony Tree', 'Feathery Emerald', 'Living Room Bonsai', 'Air Cleanser']
  },

  'orn-13': {
    common_name: 'Chinese Evergreen (Ngoc Ngan)',
    aliases: ['Aglaonema Costatum', 'Valentine Plant', 'Silver Queen'],
    description: 'The romantic botanical token of pure love and career fortune. Oval leaves are artfully splashed with snowflake-white and creamy-ivory speckles across deep emerald borders. Extremely forgiving in low-light condo bedrooms.',
    quick_answer: 'Chinese Evergreen tolerates low ambient light and air-conditioned spaces easily. Water once a week when the soil surface is dry, and mist foliage occasionally to prevent dry tip edges.',
    growth_time: 'Sprouts fresh variegated cluster shoots continuously all year',
    seasonality: {
      north: 'Year-round indoor beauty; keep away from cold exterior windows in Dec-Jan',
      central: 'Thrives indoors without direct sun',
      south: 'Perennial lush variegation in room temperatures',
      best_months: [1, 2, 3, 4, 9, 10]
    },
    botanical_details: {
      family: 'Araceae (Arum Family)',
      native_range: 'Tropical rainforest floors of Southeast Asia',
      soil_ph: '5.5 - 6.5',
      ideal_temp: '18°C - 30°C',
      pot_size: '20cm - 30cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Divide Clumps', instruction: 'Separate rooted side shoots during spring repotting to multiply into new pots.' }
    ],
    faqs: [
      { question: 'Can Chinese Evergreen grow in water without soil?', answer: 'Yes, it adapts effortlessly to glass vase hydroponics with clean dechlorinated water.' }
    ],
    monetization_tips: ['Market paired Valentine desk arrangements with white ceramic pots.'],
    tags: ['Variegated Beauty', 'Pure Love Symbol', 'Condo Friendly', 'Low Light']
  },

  'orn-14': {
    common_name: 'Braided Money Tree (Kim Ngan Tam Tai)',
    aliases: ['Pachira Aquatica', 'Malabar Chestnut', 'Guiana Chestnut', 'Money Tree'],
    description: 'The quintessential symbol of wealth accumulation and harmonious fortune. Features five-fingered umbrella leaves representing the five natural elements (Metal, Wood, Water, Fire, Earth) atop an artfully braided three-stem trunk.',
    quick_answer: 'Money Trees store water in their swollen trunk bases and resent overwatering. Water thoroughly only when soil is completely dry (every 7-10 days). Place in bright, indirect light near entrance foyers.',
    growth_time: 'Unfurls fresh five-leafed emerald crowns continuously',
    seasonality: {
      north: 'Evergreen all year; minimize watering during cool damp winters',
      central: 'Ideal for indoor offices and living rooms',
      south: 'Lush canopy development year-round',
      best_months: [1, 2, 3, 4, 10, 11]
    },
    botanical_details: {
      family: 'Malvaceae (Mallow Family)',
      native_range: 'Central and South American wetlands',
      soil_ph: '6.0 - 7.0',
      ideal_temp: '18°C - 32°C',
      pot_size: '25cm - 40cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Keep Trunk Braided', instruction: 'Gently weave pliable young green stems as they grow upward to maintain the elegant braided trunk.' }
    ],
    faqs: [
      { question: 'Why is the trunk base feeling soft?', answer: 'Root and stem rot caused by chronic overwatering. Withhold water immediately and let soil aerate.' }
    ],
    monetization_tips: ['Supply braided fortune trees for business grand openings and corporate gifts.'],
    tags: ['Wealth Tree', 'Braided Trunk', 'Five Elements Balance', 'Feng Shui Essential']
  },

  'orn-15': {
    common_name: 'Lucky Bamboo (Truc Phu Quy)',
    aliases: ['Dracaena Sanderiana', 'Ribbon Dracaena', 'Water Bamboo'],
    description: 'An elegant Asian emblem of resilience, serene peace, and noble virtue. Slender segmented green stalks thrive in clear glass vases of water, unfurling delicate ribbon-like foliage that creates an instant Zen sanctuary on desks.',
    quick_answer: 'Lucky Bamboo in water culture is virtually effortless. Fill vase with clean filtered water, submerge roots, and refresh monthly. Add 2 drops of mild liquid fertilizer every month for rich green leaves.',
    growth_time: 'Roots vigorously in water within 10-14 days',
    seasonality: {
      north: 'Keep in warm interior rooms; avoid freezing window drafts in winter',
      central: 'Flourishes indoors in glass vases year-round',
      south: 'Perennial lush growth in room temperatures',
      best_months: [1, 2, 3, 4, 11, 12]
    },
    botanical_details: {
      family: 'Asparagaceae (Asparagus Family)',
      native_range: 'Central African rainforests',
      soil_ph: 'Water pH 6.0 - 6.5 (Clean dechlorinated water)',
      ideal_temp: '18°C - 30°C',
      pot_size: '25cm - 35cm tall glass vase'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Use Chlorine-Free Water', instruction: 'Let tap water stand for 24 hours before filling vases to let chlorine evaporate naturally.' }
    ],
    faqs: [
      { question: 'Why are stalks turning yellow from the bottom?', answer: 'Too much direct sunlight, chlorinated water, or excessive fertilizer. Switch to clean filtered water and indirect light.' }
    ],
    monetization_tips: ['Assemble tied red-ribbon lucky bamboo arrangements for Lunar New Year altars.'],
    tags: ['Zen Bamboo', 'Water Culture', 'Zero Soil', 'Prosperity Token']
  },

  // ==========================================
  // SPRINT 2 (BATCH 2): 15 NEW BOTANICAL ENCYCLOPEDIA ENTRIES
  // (herb-36 to herb-40, fruit-21 to fruit-25, orn-16 to orn-20)
  // ==========================================
  'herb-36': {
    common_name: 'Golden Eye-Grass (Sam Cau Do / Tien Mao)',
    aliases: ['Curculigo Orchioides', 'Black Musli', 'Kali Musli', 'Immortal Grass'],
    description: 'A prized indigenous Vietnamese tonic herb that warms kidney yang, dispels cold-dampness, strengthens tendons and bones, and boosts natural cellular immunity through curculigosides and triterpenoid saponins.',
    quick_answer: 'Features pleated palm-like leaves and bright yellow basal flowers. Thrives in 35-45cm deep balcony pots under dappled shade, yielding aromatic red-brown medicinal rhizomes after 10-12 months.',
    growth_time: '10 - 12 months to harvest mature medicinal rhizomes',
    seasonality: {
      north: 'Plant in spring (Feb-Apr); harvest mature tubers in late autumn to winter (Oct-Dec)',
      central: 'Grow under 40% shade netting or beneath larger balcony trees',
      south: 'Flourishes year-round on east-facing loggias',
      best_months: [2, 3, 4, 10, 11],
      warning: 'Avoid prolonged waterlogging to prevent basal tuber rot'
    },
    medical_info: {
      uses: ['Warms kidney yang and restores physical vitality', 'Dispels cold-dampness, relieving lower back pain, weak knees, and cold extremities', 'Modulates immunity and protects neural cells against oxidative stress'],
      folk_remedies: [
        'Soak 1kg fresh washed tubers overnight in thick rice-washing water to neutralize throat-irritating sap, slice and air-dry, then steep in 3L of 40% glutinous rice wine with 100ml wild honey for 90 days (15ml per meal).',
        'Decoct 10g golden-roasted Curculigo rhizome with 12g Epimedium and 12g Morinda officinalis to relieve cold lower back and knee ache.'
      ],
      preparation: ['Detoxify in rice-washing water before slicing and drying', 'Golden-roast for herbal decoction', 'Infuse in tonic rice wine'],
      toxicity_warning: 'Must be soaked thoroughly in rice-washing water before processing to remove irritating mucilage. Avoid high doses in individuals with yin-deficiency heat or dry mouth.',
      disclaimer: 'Warm-natured medicinal rhizome; use in accordance with traditional pharmacopoeia dosages.'
    },
    botanical_details: {
      family: 'Hypoxidaceae (Star-Grass Family)',
      native_range: 'Midland and mountainous regions of Northern Vietnam, Central Highlands, and South-Central Vietnam',
      active_compounds: ['Curculigoside A & B', 'Curculigine', 'Triterpenoid Saponins', 'Polysaccharides'],
      soil_ph: '5.5 - 6.8 (Rich, well-drained forest humus)',
      ideal_temp: '20°C - 32°C',
      pot_size: '35cm - 45cm deep container for vertical root development'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Deep Sandy Humus', instruction: 'Plant crowns in deep containers with 30% river sand and 40% leaf compost so tubers elongate straight down.' }
    ],
    faqs: [
      { question: 'Why soak tubers in rice water before drying?', answer: 'Rice water neutralizes calcium oxalate needles and acrid resins naturally present in raw tubers.' }
    ],
    monetization_tips: ['Propagate authentic highland seedlings and offer detoxified freeze-dried rhizome slices in glass jars.'],
    tags: ['Kidney Yang Tonic', 'Tendon Strength', 'Indigenous Ginseng', 'Dappled Shade']
  },

  'herb-37': {
    common_name: 'Vietnamese Poor Man’s Ginseng (Dang Sam Nam)',
    aliases: ['Codonopsis Javanica', 'Ngoc Linh Vine Ginseng', 'Campanumoea Javanica'],
    description: 'Revered as "Vietnamese Daily Ginseng", this graceful climbing vine bears delicate bell-shaped blossoms and sweet, aromatic tubers that replenish vital qi, fortify the spleen and lungs, and nourish blood.',
    quick_answer: 'A twining herbaceous vine ideal for 40cm deep pots with a balcony trellis. Harvest tender leaves for cooling soups after 4 months and sweet medicinal tubers after 12 months.',
    growth_time: '4 months for culinary leaves, 12 months for sweet ginseng tubers',
    seasonality: {
      north: 'Vigorous vine growth from spring through autumn; vines die back in winter to concentrate tuber energy',
      central: 'Prefers cool airy corners; provide shade cloth in peak summer',
      south: 'Grow on cool east-facing balconies with evening misting',
      best_months: [2, 3, 4, 9, 10]
    },
    medical_info: {
      uses: ['Replenishes central qi, strengthens digestion, and improves appetite and sleep', 'Promotes red blood cell production and relieves low blood pressure fatigue', 'Young leaves cooked in minced pork soup provide a cooling tonic for children and seniors'],
      folk_remedies: [
        'Steep 20g dried Codonopsis root, 10g goji berries, and 5 red dates in a 1L thermal flask for an all-day energy tea.',
        'Simmer 50g fresh tubers with black-bone chicken, lotus seeds, and Job’s tears for post-illness recovery.'
      ],
      preparation: ['Daily thermal flask herbal tea', 'Nourishing herbal chicken stew', 'Sun-dried and honey-roasted root slices'],
      toxicity_warning: 'Gentle and neutral in nature without raising blood pressure like red Panax ginseng. Do not combine with Veratrum (Le lo) in traditional formulas.',
      disclaimer: 'Official qi-tonifying botanical recorded in the Vietnamese Pharmacopoeia.'
    },
    botanical_details: {
      family: 'Campanulaceae (Bellflower Family)',
      native_range: 'Ngoc Linh highlands (Kon Tum, Quang Nam) and Northwestern Vietnam',
      active_compounds: ['Saponins', 'Tangshenoside', 'Polysaccharides', 'Inulin', '17 Amino Acids'],
      soil_ph: '5.5 - 6.5 (Loose humus with worm castings and charred rice husks)',
      ideal_temp: '16°C - 28°C',
      pot_size: '40cm - 50cm tall pot with A-frame trellis'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Trellis Support', instruction: 'Install a bamboo or wire trellis as soon as shoots reach 15cm so vines climb into filtered light.' }
    ],
    faqs: [
      { question: 'Can people with high blood pressure drink Codonopsis tea?', answer: 'Yes, unlike Korean Red Ginseng, Codonopsis javanica is mild and neutral, making it suitable for daily hydration.' }
    ],
    monetization_tips: ['Sell potted climbing ginseng vines and pre-packaged herbal chicken soup kits.'],
    tags: ['Qi & Blood Tonic', 'Ngoc Linh Herb', 'Balcony Climber', 'Edible Greens']
  },

  'herb-38': {
    common_name: 'Shiny Bush / Pepper Elder (Rau Cang Cua)',
    aliases: ['Peperomia Pellucida', 'SilverVein', 'Clearweed'],
    description: 'A crisp, translucent succulent herb with glossy heart-shaped leaves and tiny crab-claw flower spikes. Packed with bioavailable iron, potassium, magnesium, and natural anti-inflammatory compounds.',
    quick_answer: 'Thrives in cool, moist shade beneath larger fruit tree pots. Ready to harvest in just 25-30 days for tangy beef salads that cool the liver and help lower uric acid.',
    growth_time: '25 - 30 days to first harvest; self-seeds continuously',
    seasonality: {
      north: 'Most prolific from April to October during warm humid months',
      central: 'Grows year-round in shaded moist corners',
      south: 'Continuous year-round harvest with daily misting',
      best_months: [4, 5, 6, 7, 8, 9, 10]
    },
    medical_info: {
      uses: ['Helps excrete excess uric acid and soothes joint inflammation in gout sufferers', 'Clears heat, promotes diuresis, and relieves summer urinary discomfort', 'Provides plant-based iron and antioxidants with virtually zero calories'],
      folk_remedies: [
        'Toss 150g fresh washed Peperomia greens with olive oil, crispy garlic, and apple cider vinegar 3 times a week to cool the liver and support healthy uric acid levels.',
        'Crush fresh stems and leaves as a cooling poultice over minor burns or inflamed skin blemishes.'
      ],
      preparation: ['Fresh tangy salad with beef or boiled egg', 'Cooling green juice', 'Quick-simmered shrimp soup'],
      toxicity_warning: 'Completely non-toxic culinary green. Due to its cooling, high-water nature, eat in moderation if experiencing cold-stomach diarrhea.',
      disclaimer: 'Beloved functional salad green of Vietnamese home gardens.'
    },
    botanical_details: {
      family: 'Piperaceae (Pepper Family)',
      native_range: 'Tropical Americas, naturalized across moist shaded habitats in Vietnam',
      active_compounds: ['Pellucidin A', 'Patuloside A', 'Phytosterols', 'Organic Iron & Potassium', 'Vitamin C'],
      soil_ph: '6.0 - 7.0 (Moist humus-rich soil)',
      ideal_temp: '20°C - 30°C',
      pot_size: '15cm shallow tray or companion-planted under fruit tree containers'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Companion Underplanting', instruction: 'Scatter seeds on moist soil beneath guava, lemon, or pomelo pots to maximize balcony space.' }
    ],
    faqs: [
      { question: 'Why is it called Crab Claw herb?', answer: 'Its slender green flower spikes curve upward like miniature crab claws.' }
    ],
    monetization_tips: ['Grow zero-space companion crops under balcony fruit trees and sell fresh organic salad trays.'],
    tags: ['Iron Rich', 'Uric Acid Support', 'Companion Crop', 'Crisp Succulent']
  },

  'herb-39': {
    common_name: 'Stinking Passionflower / Bush Passionfruit (Lac Tien)',
    aliases: ['Passiflora Foetida', 'Wild Mossy Passionflower', 'Love-in-a-Mist'],
    description: 'Vietnam’s premier natural sedative and sleep-restoring botanical. A vigorous vine bearing lacy moss-bracted fruits, rich in harman alkaloids and vitexin flavonoids that calm anxious nerves and induce deep, restorative sleep.',
    quick_answer: 'Grows rapidly from seed or stem cuttings along sunny balcony railings. Boil tender shoot tips as a sweet vegetable or steep dried vines as an evening sleep tea 45 minutes before bed.',
    growth_time: '30 days to begin harvesting tender shoots and herbal vines',
    seasonality: {
      north: 'Explosive growth from March through October',
      central: 'Drought-resilient, flowering and fruiting year-round',
      south: 'Evergreen all 12 months; shoots surge after every rain',
      best_months: [3, 4, 5, 6, 7, 8, 9]
    },
    medical_info: {
      uses: ['Natural anxiolytic and sedative that relieves insomnia, restless dreams, and nervous exhaustion', 'Calms palpitations and stress-induced tachycardia', 'Clears liver heat when enjoyed as a traditional boiled green'],
      folk_remedies: [
        'Boil a handful of tender Passiflora shoots for dinner soup to promote effortless, unmedicated sleep.',
        'Classic Sleep Formula: Simmer 20g dried Passiflora foetida, 12g Erythrina leaves (La vong), 6g lotus plumule (Tam sen), and 10g mulberry leaves for evening consumption.'
      ],
      preparation: ['Boiled or soup-cooked tender shoots', 'Roasted dried vine herbal tea', 'Concentrated liquid herbal extract'],
      toxicity_warning: 'Only consume the fruit when fully ripe (golden-orange); unripe green fruits contain trace cyanogenic glycosides and should not be eaten raw.',
      disclaimer: 'Listed in the Ministry of Health’s Essential Traditional Medicines for insomnia relief.'
    },
    botanical_details: {
      family: 'Passifloraceae (Passionflower Family)',
      native_range: 'Tropical Americas, naturalized across all three regions of Vietnam',
      active_compounds: ['Passiflorin', 'Harman', 'Harmol', 'Harmine', 'Vitexin', 'Saponaretin'],
      soil_ph: '5.8 - 7.2 (Adaptable to most container soils)',
      ideal_temp: '22°C - 35°C',
      pot_size: '25cm - 35cm pot with railing trellis'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Railing Trellis', instruction: 'Guide main stems onto balcony railings and pinch shoot tips weekly for bushy lateral growth.' }
    ],
    faqs: [
      { question: 'Does it cause morning grogginess like sleeping pills?', answer: 'No, Passiflora foetida gently relaxes the nervous system so you wake up refreshed and clear-headed.' }
    ],
    monetization_tips: ['Craft artisanal sleep-support tea bags blending Passiflora, lotus heart, and jujube for office workers.'],
    tags: ['Insomnia Relief', 'Natural Sedative', 'Balcony Vine', 'Edible Shoots']
  },

  'herb-40': {
    common_name: 'Chinese Croton / Firestorm Shrub (Don La Do)',
    aliases: ['Excoecaria Cochinchinensis', 'Picara', 'Bicolor Red-Back Leaf'],
    description: 'A dual-purpose ornamental and dermatological herb featuring glossy emerald upper leaves and blazing crimson-purple undersides. Famous in Vietnamese herbal medicine for rapidly clearing hives, urticaria, allergies, and prickly heat.',
    quick_answer: 'A compact 60-90cm shrub that roots with 99% success from cuttings. Place in partial morning sun to intensify the ruby-red leaf undersides and maximize anti-allergic flavonoids.',
    growth_time: '35 days from stem cutting to first medicinal leaf harvest',
    seasonality: {
      north: 'Best leaf potency harvested from April to September in warm sun',
      central: 'Grown year-round as a colorful balcony border shrub',
      south: 'Vibrant emerald-and-crimson foliage all four seasons',
      best_months: [3, 4, 5, 6, 7, 8]
    },
    medical_info: {
      uses: ['Clears blood heat and resolves acute hives (urticaria), food allergies, and weather rashes', 'Relieves inflamed boils, atopic dermatitis, and children’s summer prickly heat', 'Golden-roasted leaf decoction soothes mild bacterial dysentery and diarrhea'],
      folk_remedies: [
        'Decoct 15g golden-roasted Excoecaria leaves with 10g honeysuckle flowers and 10g Xanthium fruit in 600ml water down to 200ml; drink twice daily to stop itching hives.',
        'Boil a handful of fresh leaves with a pinch of sea salt to prepare a soothing herbal bath for babies with prickly heat.'
      ],
      preparation: ['Golden-roasted leaf decoction', 'Soothing herbal bath wash'],
      toxicity_warning: 'Fresh stem latex can irritate eyes upon direct contact; always wash and boil or roast leaves before internal use. Avoid in individuals with bleeding disorders.',
      disclaimer: 'Traditional Vietnamese dermatological herb; ensure authentic identification.'
    },
    botanical_details: {
      family: 'Euphorbiaceae (Spurge Family)',
      native_range: 'Indigenous to Vietnam and mainland Southeast Asia',
      active_compounds: ['Flavonoids (1.5%)', 'Tannins', 'Coumarins', 'Polyphenols', 'Anthocyanins'],
      soil_ph: '5.5 - 6.8',
      ideal_temp: '20°C - 34°C',
      pot_size: '25cm - 35cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Morning Sun Exposure', instruction: 'Provide 3-4 hours of gentle morning sunlight so the lower leaf surface develops deep crimson anthocyanins.' }
    ],
    faqs: [
      { question: 'How to distinguish authentic Don La Do from ornamental crotons?', answer: 'Authentic Don La Do has opposite leaves with fine serrations, solid green tops, and uniform crimson-purple undersides without yellow spots.' }
    ],
    monetization_tips: ['Market Fire-element feng-shui pots and dried herbal baby-bath sachets with honeysuckle.'],
    tags: ['Hives & Allergy Relief', 'Blood Cooling', 'Crimson Foliage', 'Baby Bath Herb']
  },

  'fruit-21': {
    common_name: 'Australian Finger Lime (Chanh Ngon Tay Uc)',
    aliases: ['Citrus Australasica', 'Citrus Caviar', 'Caviar Lime'],
    description: 'Hailed by Michelin chefs as the "Caviar of the Plant Kingdom". Finger-shaped fruits split open to reveal hundreds of translucent, pearl-like juice vesicles that pop on the palate with an effervescent, herbal citrus burst.',
    quick_answer: 'A thorny micro-leaved shrub with a compact root system tailored for 35-45cm sunny balcony pots. Heat-resilient, pest-resistant, and commands the highest market value in the citrus family.',
    growth_time: '6 - 8 months from grafted sapling to first caviar fruit set',
    seasonality: {
      north: 'Main blossom flushes in spring (Mar-Apr) and autumn (Aug-Sep)',
      central: 'Vigorous grower; protect roots from typhoon waterlogging',
      south: 'Flowers and fruits year-round when given a 5-day light water stress',
      best_months: [3, 4, 8, 9, 10]
    },
    medical_info: {
      uses: ['Delivers 3x the Vitamin C and natural Folate of standard lemons', 'Essential oils and acidic pearls stimulate digestive enzymes and pair exquisitely with raw seafood', 'Rich in polyphenols and anthocyanins (in pink/red cultivars) that brighten skin'],
      folk_remedies: [
        'Spoon fresh finger lime pearls over oysters, sashimi, or sparkling water with wild honey for a liver-refreshing tonic.',
        'Steep halved finger limes in raw honey and fresh ginger slices to soothe sore throats.'
      ],
      preparation: ['Garnish directly onto fine-dining dishes', 'Craft sparkling mocktails and cocktails', 'Honey-citrus infusion'],
      toxicity_warning: 'Completely safe culinary fruit. Avoid consuming in excess on an empty stomach if prone to acute gastritis.',
      disclaimer: 'Ultra-premium gourmet citrus variety for modern urban container orchards.'
    },
    botanical_details: {
      family: 'Rutaceae (Citrus Family)',
      native_range: 'Subtropical rainforests of Eastern Australia, grafted for Vietnamese balconies',
      active_compounds: ['Citric Acid', 'Vitamin C', 'Limonene', 'Isocitric Acid', 'Anthocyanins'],
      soil_ph: '5.8 - 6.8 (Fast-draining mix with 20% perlite or pine bark)',
      ideal_temp: '20°C - 35°C',
      pot_size: '35cm - 45cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Porous Citrus Substrate', instruction: 'Blend loam with 20% perlite, 20% aged pine bark, and worm castings to prevent root suffocation.' }
    ],
    faqs: [
      { question: 'Why are Finger Limes so expensive?', answer: 'Slow compact growth and unique caviar-like vesicles that do not burst until chewed make them a prized luxury ingredient.' }
    ],
    monetization_tips: ['Supply fresh finger limes to upscale Japanese/European restaurants ($50-$80/kg) and sell grafted balcony trees.'],
    tags: ['Citrus Caviar', 'Gourmet Rarity', 'High Value', 'Balcony Citrus']
  },

  'fruit-22': {
    common_name: 'Dwarf Dien Pomelo in Pot (Buoi Dien Lun)',
    aliases: ['Citrus Maxima var. Dien', 'Hanoi Tet Bonsai Pomelo', 'Golden Heritage Pomelo'],
    description: 'Hanoi’s royal heirloom citrus miniaturized for urban rooftops. In spring, snow-white blossoms perfume the entire home; by Lunar New Year, golden lantern-like fruits ripen with honeyed, non-bitter shrimp-pink vesicles.',
    quick_answer: 'Choose air-layered or grafted dwarf trees in 50-65cm containers. Hand-pollinate blossoms with a soft brush in spring and feed organic potassium from autumn for intense sweetness.',
    growth_time: 'Blooms in Feb-Mar; golden fruit harvested for Lunar New Year',
    seasonality: {
      north: 'Fragrant blossoms in February; golden fruit ripens in Lunar November-December',
      central: 'Shield open blossoms from heavy unseasonal downpours',
      south: 'Fruits reliably on sunny rooftops with intoxicating floral fragrance',
      best_months: [1, 2, 3, 11, 12]
    },
    medical_info: {
      uses: ['Pulp rich in naringin helps lower blood lipids, reduce fatty liver, and support healthy metabolism', 'Pomelo blossoms distilled into neroli hydrosol calm nerves and scent tapioca starch', 'Peel decoctions stimulate thick hair growth and reduce postpartum hair loss'],
      folk_remedies: [
        'Simmer shredded pomelo peel with roasted soapberry (bo ket) and lemongrass for a traditional hair-strengthening wash.',
        'Candied pomelo peel simmered with rock sugar and honey relieves winter phlegm coughs.'
      ],
      preparation: ['Cure harvested fruit for 2 weeks until rind softens for peak sweetness', 'Pomelo blossom tea', 'Candied peel'],
      toxicity_warning: 'Contains furanocoumarins that may interact with statin or blood pressure medications; space consumption at least 2 hours apart from prescription drugs.',
      disclaimer: 'Iconic cultural and culinary heirloom of Northern Vietnam.'
    },
    botanical_details: {
      family: 'Rutaceae (Citrus Family)',
      native_range: 'Phu Dien Village (Tu Liem, Hanoi - Vietnam)',
      active_compounds: ['Naringin', 'Hesperidin', 'Vitamin C', 'Neroli Essential Oil', 'Pectin'],
      soil_ph: '5.5 - 6.5 (Alluvial loam mixed with composted manure and charred husk)',
      ideal_temp: '18°C - 32°C',
      pot_size: '50cm - 65cm (70L smart pot or ceramic planter)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Assisted Pollination', instruction: 'Dab pollen from freshly opened stamens onto the sticky stigma of strong blossoms on sunny mornings.' }
    ],
    faqs: [
      { question: 'Why is Dien Pomelo sweeter after storing for a few weeks?', answer: 'As the peel slightly wilts and loses moisture, starches convert into concentrated sugars without drying the pulp.' }
    ],
    monetization_tips: ['Rent or sell fruiting Tet bonsai pomelo pots ($60-$200) and harvest fresh spring blossoms for tea makers.'],
    tags: ['Fragrant Blossom', 'Tet Golden Fruit', 'Hanoi Heirloom', 'Lipid Support']
  },

  'fruit-23': {
    common_name: 'Sweet Purple Passionfruit (Chanh Leo Tim Ngot)',
    aliases: ['Passiflora Edulis', 'Da Lat Sweet Passionfruit', 'Granadilla'],
    description: 'The ultimate living heat-shield for sunny urban balconies and rooftops. Lush evergreen vines block up to 80% of solar radiation, unfurling intricate purple clock-like flowers followed by aromatic, honey-sweet purple fruit.',
    quick_answer: 'One grafted vine in a 40L planter covers 6-8m² of balcony cable trellis within 3 months. Pinch the main leader once it reaches the top wire to trigger dozens of fruiting secondary laterals.',
    growth_time: '4 - 5 months from grafted sapling to first sweet purple harvest',
    seasonality: {
      north: 'Plant in early spring (Feb-Mar); harvest continuously from summer through autumn',
      central: 'Provides exceptional balcony cooling during hot dry summer winds',
      south: 'Grows year-round; select heat-tolerant grafted cultivars for heavy fruit set',
      best_months: [2, 3, 4, 8, 9, 10]
    },
    medical_info: {
      uses: ['Boosts immunity and post-workout electrolyte recovery with high Vitamin C and Potassium', 'Piceatannol in passionfruit seeds protects skin collagen and improves insulin sensitivity', 'Natural floral esters calm the nervous system and promote restful sleep'],
      folk_remedies: [
        'Scoop 2 sweet purple passionfruits into warm water with 1 spoon of wild honey each morning for digestive cleansing and glowing skin.',
        'Simmer pulp with rock sugar to create concentrated passionfruit syrup for year-round refreshments.'
      ],
      preparation: ['Scoop and eat fresh with a spoon', 'Honey passionfruit cooler', 'Pastry & salad glaze'],
      toxicity_warning: 'Chew or blend seeds moderately; individuals with colonic diverticula should strain out whole hard seeds.',
      disclaimer: 'Dual-purpose green architecture vine that cools apartments and yields organic fruit.'
    },
    botanical_details: {
      family: 'Passifloraceae (Passionflower Family)',
      native_range: 'South America, widely cultivated in Vietnam’s Central Highlands and Northwest',
      active_compounds: ['Vitamin C', 'Beta-carotene', 'Polyphenols', 'Piceatannol', 'Potassium', 'Chrysin'],
      soil_ph: '5.5 - 6.8 (Rich, well-aerated organic soil)',
      ideal_temp: '18°C - 32°C',
      pot_size: '40L - 60L planter box with trellis net or wire cables'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Pinch Primary Leader', instruction: 'Snip the main vine tip once it reaches the trellis top to force vigorous fruiting side shoots.' }
    ],
    faqs: [
      { question: 'Can Sweet Purple Passionfruit be eaten raw without sugar?', answer: 'Yes, when the purple skin wrinkles slightly, acidity drops and sugar peaks for direct spoon enjoyment.' }
    ],
    monetization_tips: ['Sell disease-resistant grafted saplings and artisanal honey-fermented passionfruit jars.'],
    tags: ['Cooling Green Wall', 'Exotic Purple Bloom', 'Sweet Pulp', 'Vitamin C Power']
  },

  'fruit-24': {
    common_name: 'Vertical Trellis Mini Watermelon (Dua Hau Mini)',
    aliases: ['Citrullus Lanatus', 'Sugar Baby Watermelon', 'Pocket Balcony Melon'],
    description: 'Transform a compact balcony into a vertical wonderland with 1.2-1.8kg round Sugar Baby watermelons suspended in mesh hammocks. Ultra-thin rinds encase crisp, deep-red, sugar-sweet flesh kissed by high-rise sunshine.',
    quick_answer: 'Grow in a 25-30L pot and train vines vertically up a nylon trellis net. Hand-pollinate female flowers at nodes 12-16 between 7am-8am, and cradle swelling melons in mesh bags.',
    growth_time: '60 - 65 days from seed germination to sweet harvest',
    seasonality: {
      north: 'Spring-Summer crop (Feb-Jun) and Autumn crop (Aug-Nov)',
      central: 'Flourishes throughout the sunny season from February to August',
      south: 'Grown year-round; dry season crops achieve maximum Brix sweetness',
      best_months: [2, 3, 4, 5, 8, 9],
      warning: 'Reduce watering 4-5 days before harvest to concentrate sugars and prevent rind splitting'
    },
    medical_info: {
      uses: ['Replenishes hydration and electrolytes while supplying more heart-protective Lycopene than raw tomatoes', 'L-Citrulline in the white rind dilates blood vessels and relieves post-exercise muscle soreness', 'Clears summer heat and promotes gentle diuresis'],
      folk_remedies: [
        'Boil clean organic green peel and white rind (Xi Gua Pi) with corn silk to cool the kidneys and support healthy blood pressure.',
        'Blend chilled red flesh with fresh mint leaves to recover from summer heat exhaustion.'
      ],
      preparation: ['Chilled fresh wedges', 'Fresh pressed juice', 'Crisp pickled white rind salad or cooling rind tea'],
      toxicity_warning: 'Avoid eating large quantities of ice-cold watermelon late at night if prone to weak digestion.',
      disclaimer: 'An unforgettable farm-to-table educational project for children in city apartments.'
    },
    botanical_details: {
      family: 'Cucurbitaceae (Gourd Family)',
      native_range: 'Africa, bred into short-cycle F1 mini cultivars for urban vertical farming',
      active_compounds: ['Lycopene', 'L-Citrulline', 'Beta-carotene', 'Vitamins A & C', 'Potassium'],
      soil_ph: '6.0 - 6.8 (Loose mix with worm castings, charred rice husk, and agricultural lime)',
      ideal_temp: '24°C - 35°C',
      pot_size: '25L - 35L per vine (Minimum 30cm depth)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Hammock Support', instruction: 'Slip a breathable nylon mesh sling under each melon once it reaches tennis-ball size and tie securely to the trellis.' }
    ],
    faqs: [
      { question: 'How many melons should I keep on one container vine?', answer: 'Keep 1 to 2 fruits per vine so the plant channels 100% of its photosynthates into making them intensely sweet.' }
    ],
    monetization_tips: ['Sell vertical balcony melon starter kits (seeds + mesh slings + organic fertilizer) and calligraphy-carved Tet mini melons.'],
    tags: ['60-Day Harvest', 'Vertical Trellis', 'Crisp Red Flesh', 'Kids Garden Project']
  },

  'fruit-25': {
    common_name: 'Golden Fragrant Persimmon Bonsai (Thi Vang Bonsai)',
    aliases: ['Diospyros Decandra', 'Fairy Tale Tam’s Fruit Tree', 'Aromatic Velvet Apple'],
    description: 'Brings the poetic nostalgia of Vietnamese folklore to urban balconies. Features rugged, charcoal-barked bonsai trunks, glossy evergreen leaves, and golden autumn fruits that perfumed entire apartments for weeks.',
    quick_answer: 'Select grafted dwarf "Thi Sap" bonsai trees (60-100cm tall). Exceptionally hardy, drought-tolerant in ceramic pots, and prized both as living sculpture and natural home aromatherapy.',
    growth_time: 'Blossoms in Mar-Apr; golden aromatic fruit ripens through autumn (Aug-Oct)',
    seasonality: {
      north: 'Golden fruit ripens in Lunar July-August in time for the Mid-Autumn Festival',
      central: 'Withstands intense sun and coastal winds; develops gnarled ancient bark',
      south: 'Evergreen year-round; apply light early-spring water stress to trigger floral buds',
      best_months: [3, 4, 8, 9, 10]
    },
    medical_info: {
      uses: ['Natural volatile esters from ripe golden skin calm the central nervous system, relieve tension headaches, and promote restful sleep', 'Fully ripened soft pulp gently nourishes the spleen and stomach', 'Traditional bark and root decoctions are used externally for skin allergies'],
      folk_remedies: [
        'Place 2-3 ripe golden fruits in a woven bamboo basket in the bedroom or study to naturally deodorize the air and soothe insomnia.',
        'Gently warm dried fruit peels as a subtle botanical incense to repel mosquitoes.'
      ],
      preparation: ['Display indoors for natural aromatherapy', 'Gently roll ripe fruit between palms until soft before savoring the sweet pulp'],
      toxicity_warning: 'Never eat unripe astringent fruit or consume on an empty stomach, as high tannins can coagulate stomach proteins and cause indigestion.',
      disclaimer: 'Sacred cultural heritage tree immortalized in Vietnam’s "Tam Cam" fairy tale.'
    },
    botanical_details: {
      family: 'Ebenaceae (Ebony / Persimmon Family)',
      native_range: 'Indigenous to Vietnam, iconic in ancient pagodas and village courtyards',
      active_compounds: ['Natural Aromatic Esters', 'Tannins', 'Flavonoids', 'Betulinic Acid', 'Vitamins A & C'],
      soil_ph: '5.5 - 7.0 (Sandy loam mixed with crushed cinder and worm castings)',
      ideal_temp: '18°C - 35°C',
      pot_size: '35cm - 55cm ceramic bonsai pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Wire & Shape Canopy', instruction: 'Use anodized aluminum bonsai wire in late autumn to shape horizontal cloud pads.' }
    ],
    faqs: [
      { question: 'Can a potted bonsai Thi tree really bear fruit on a balcony?', answer: 'Yes! Grafted branches from mature mother trees flower and set fragrant golden fruit even at 60cm height.' }
    ],
    monetization_tips: ['Craft fruiting heritage bonsai specimens ($60-$350) and sell mini golden fruits in hand-knitted Mid-Autumn pouches.'],
    tags: ['Folklore Aroma', 'Heritage Bonsai', 'Golden Autumn Fruit', 'Natural Aromatherapy']
  },

  'orn-16': {
    common_name: 'Swiss Cheese Plant (Trau Ba Nam My Monstera)',
    aliases: ['Monstera Deliciosa', 'Monstera King', 'Split-Leaf Monster'],
    description: 'The undisputed king of contemporary Urban Jungle interiors. Giant heart-shaped emerald leaves develop dramatic natural clefts and perforations (fenestrations), acting as living botanical sculpture while scrubbing indoor formaldehyde.',
    quick_answer: 'Monstera thrives in bright indirect light near large windows. Plant in chunky Aroid mix (pine bark + perlite + coco chunks + worm castings) with a moss pole for aerial roots to climb.',
    growth_time: 'Unfurls 1-2 larger, more fenestrated leaves every month',
    seasonality: {
      north: 'Peak growth from March to October; keep in warm rooms during winter',
      central: 'Shield from scorching midday sun to prevent leaf scorch',
      south: 'Unfurls giant perforated leaves year-round',
      best_months: [3, 4, 5, 6, 8, 9]
    },
    botanical_details: {
      family: 'Araceae (Arum Family)',
      native_range: 'Tropical rainforests from Southern Mexico to Panama',
      active_compounds: ['Dense Chlorophyll', 'Flavonoids'],
      soil_ph: '5.5 - 6.8 (Chunky, airy Aroid substrate)',
      ideal_temp: '18°C - 30°C',
      pot_size: '30cm - 45cm pot with sphagnum moss pole'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Chunky Aroid Mix', instruction: 'Blend 30% treated pine bark, 30% perlite/pumice, 20% coco chunks, and 20% worm castings for zero root rot.' },
      { step: 2, title: 'Attach to Moss Pole', instruction: 'Secure the back of the stem against a moist moss pole so aerial roots anchor and trigger giant mature leaves.' },
      { step: 3, title: 'Polish Leaves', instruction: 'Wipe broad leaves biweekly with a damp microfiber cloth to keep stomata open for air purification.' }
    ],
    faqs: [
      { question: 'Why aren’t my Monstera’s new leaves splitting?', answer: 'Lack of bright indirect light or juvenile age. Move closer to a bright window and give aerial roots a vertical pole to climb.' }
    ],
    monetization_tips: ['Propagate single-node stem cuttings in sphagnum moss and sell mature double-fenestrated statement plants.'],
    tags: ['Foliage King', 'Fenestrated Leaf', 'Urban Jungle', 'Formaldehyde Scrubber']
  },

  'orn-17': {
    common_name: 'China Doll / Happiness Tree (Cay Hanh Phuc)',
    aliases: ['Radermachera Sinica', 'Emerald Tree', 'Serpent Tree'],
    description: 'An indoor hardwood tree radiating feng-shui warmth, family togetherness, and domestic bliss. Hundreds of glossy emerald heart-shaped leaflets interlace into a lush, rounded canopy brimming with vitality.',
    quick_answer: 'Prefers airy living rooms with soft natural light. Water 2-3 times weekly to keep soil lightly moist and mist the emerald crown in the morning for jewel-like shine.',
    growth_time: 'Develops a dense, multi-tiered emerald canopy year-round',
    seasonality: {
      north: 'Evergreen indoors all four seasons; protect from freezing winter drafts',
      central: 'Ideal for cool living rooms or covered verandas',
      south: 'Flourishes in apartments and air-conditioned offices',
      best_months: [2, 3, 4, 8, 9, 10]
    },
    botanical_details: {
      family: 'Bignoniaceae (Trumpet Vine Family)',
      native_range: 'Subtropical highlands of Southern China and Northern Indochina',
      active_compounds: ['Mild antibacterial phytoncides', 'Chlorophyll'],
      soil_ph: '6.0 - 7.0 (Loose humus-rich loam)',
      ideal_temp: '18°C - 28°C (Thrives in air-conditioned rooms)',
      pot_size: '18cm desktop pot or 35cm - 45cm floor planter'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Airy Placement', instruction: 'Position near a living room sofa 1-2m from a window, away from direct air-conditioner vents.' },
      { step: 2, title: 'Shape the Crown', instruction: 'Lightly trim leggy shoots every 2 months to encourage dense lateral budding.' }
    ],
    faqs: [
      { question: 'Why does the Happiness Tree drop leaflets in closed rooms?', answer: 'It craves fresh air circulation and gentle morning light. Open windows weekly or give it 1-2 mornings of soft balcony sun.' }
    ],
    monetization_tips: ['Pot in premium ceramic planters as housewarming and wedding anniversary gifts ($15-$50).'],
    tags: ['Family Bliss', 'Housewarming Gift', 'Glossy Emerald', 'Luxury Interior']
  },

  'orn-18': {
    common_name: 'Song of India (Truc Bach Hop Vien Vang)',
    aliases: ['Dracaena Reflexa Variegata', 'Pleomele Reflexa', 'Golden-Edged Dracaena'],
    description: 'Honored by NASA as a top botanical scrubber of Trichloroethylene, Xylene, and Formaldehyde. Whorls of emerald leaves edged in luminous gold spiral around sculptural woody stems, symbolizing enduring prosperity.',
    quick_answer: 'Exceptionally resilient in both air-conditioned offices and dappled balconies. Water 1-2 times weekly when top soil dries; brighter indirect light intensifies the golden leaf margins.',
    growth_time: 'Long-lived woody shrub thriving over 10 years in containers',
    seasonality: {
      north: 'Evergreen year-round with better cold tolerance than most tropical foliage',
      central: 'Perfect for lobbies, porches, and covered balconies',
      south: 'Radiant golden-green foliage all 12 months',
      best_months: [1, 2, 3, 4, 9, 10]
    },
    botanical_details: {
      family: 'Asparagaceae (Asparagus Family)',
      native_range: 'Tropical Indian Ocean islands (Madagascar, Mauritius)',
      active_compounds: ['Botanical Saponins', 'Lutein', 'Chlorophyll'],
      soil_ph: '6.0 - 6.8 (Well-draining mix with coco coir and perlite)',
      ideal_temp: '18°C - 32°C',
      pot_size: '25cm - 40cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Use Dechlorinated Water', instruction: 'Let tap water sit overnight before watering so chlorine and fluoride do not brown leaf tips.' },
      { step: 2, title: 'Top-Cut Propagation', instruction: 'Root 20cm top cuttings in moist soil or water; the mother stem will sprout 2-3 new side branches.' }
    ],
    faqs: [
      { question: 'Which feng-shui elements match Song of India?', answer: 'Its emerald-and-gold foliage harmonizes with Metal, Water, and Wood elements to attract career fortune.' }
    ],
    monetization_tips: ['Lease or sell 3-tiered lobby planters to offices and propagate desktop cuttings.'],
    tags: ['NASA Air Purifier', 'Golden Margin', '10-Year Hardy', 'Prosperity Feng Shui']
  },

  'orn-19': {
    common_name: 'Dwarf Buddhist Pine Bonsai (Tung Bong Lai)',
    aliases: ['Podocarpus Macrophyllus var. Maki', 'Fern Pine', 'Southern Yew Bonsai'],
    description: 'Captures the serene majesty of misty mountain peaks in a tabletop ceramic tray. Soft, deep-green needle pads arranged like floating clouds atop rock-clasping roots embody noble perseverance and longevity.',
    quick_answer: 'One of the few true conifers that thrives both on bright indoor desks and balconies. Features strong drought-tolerant roots; water when surface soil dries and mist the foliage pads.',
    growth_time: 'Lives for decades, gaining timeless bonsai character each year',
    seasonality: {
      north: 'Four-season evergreen that never drops needles even in winter frost',
      central: 'Withstands wind and partial sun with remarkable resilience',
      south: 'Pushes jade-green young needle flushes year-round',
      best_months: [1, 2, 3, 4, 9, 10, 11, 12]
    },
    botanical_details: {
      family: 'Podocarpaceae (Podocarp Conifer Family)',
      native_range: 'East Asia, dwarf Bong Lai cultivar adapted for Vietnamese bonsai trays',
      active_compounds: ['Air-cleansing Phytoncides', 'Pinene'],
      soil_ph: '5.5 - 6.5 (Bonsai mix: Akadama + Pumice + fired loam)',
      ideal_temp: '15°C - 32°C',
      pot_size: '15cm - 30cm Yixing clay or crackle-glaze bonsai tray'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Penjing Rock Scaping', instruction: 'Pair with miniature limestone peaks, velvet moss, and ceramic figurines on a tea-table tray.' },
      { step: 2, title: 'Cloud Pad Trimming', instruction: 'Shear upward shoots every 3 months to maintain flat, cloud-like foliage tiers.' }
    ],
    faqs: [
      { question: 'Does a desktop Buddhist Pine need outdoor sun?', answer: 'It adapts well to bright rooms, and giving it 1-2 mornings of gentle window sun each weekend keeps new shoots lush and compact.' }
    ],
    monetization_tips: ['Design rock-clasping Tung Bong Lai penjing trays on Bat Trang ceramics ($12-$40) as executive gifts.'],
    tags: ['Tea Table Bonsai', 'Longevity Symbol', 'Noble Conifer', 'Zen Penjing']
  },

  'orn-20': {
    common_name: 'Apple-Green Prayer Plant (Duoi Cong Tao Xanh)',
    aliases: ['Calathea Orbifolia', 'Peacock Prayer Plant', 'Silver-Striped Calathea'],
    description: 'The queen of living botanical art, showcasing wide, round leaves brushed with alternating strokes of metallic silver and apple green like a peacock fan. At nightfall, leaves fold upward in a tranquil prayer motion.',
    quick_answer: '100% Pet-Safe (non-toxic to cats, dogs, and babies). Flourishes in cool indoor shade with high ambient humidity and evenly moist, airy potting mix.',
    growth_time: 'Produces rolled flute-like new leaves from underground rhizomes',
    seasonality: {
      north: 'Peak beauty from spring to autumn; place near a humidifier during dry winter months',
      central: 'Keep in cool indoor rooms away from hot dry winds',
      south: 'Thrives year-round in living rooms and bedrooms',
      best_months: [3, 4, 5, 6, 7, 8, 9, 10]
    },
    botanical_details: {
      family: 'Marantaceae (Arrowroot / Prayer Plant Family)',
      native_range: 'Tropical rainforests of Bolivia (South America)',
      active_compounds: ['Zero Calcium Oxalate crystals (100% ASPCA Pet-Safe)'],
      soil_ph: '6.0 - 6.5 (Moisture-retentive airy mix: Coco coir + Perlite + Worm castings + Fine bark)',
      ideal_temp: '18°C - 27°C',
      pot_size: '20cm - 30cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Water with Filtered or Rain Water', instruction: 'Delicate Calathea leaves are sensitive to tap water salts; RO filtered water keeps leaf edges pristine green.' },
      { step: 2, title: 'Pebble Humidity Tray', instruction: 'Set the pot atop a tray of wet pebbles (above the water line) to bathe large leaves in gentle humidity.' }
    ],
    faqs: [
      { question: 'Is Calathea Orbifolia safe for homes with cats and toddlers?', answer: '100% safe! Unlike Araceae plants, the Marantaceae family is certified non-toxic to pets and children by the ASPCA.' }
    ],
    monetization_tips: ['Divide rhizome clumps into Nordic white ceramic pots for pet-friendly apartments and design studios ($8-$20).'],
    tags: ['100% Pet Safe', 'Night Prayer Motion', 'Silver Peacock Stripes', 'Nordic Interior']
  },

  // ==========================================
  // SPRINT 3 (BATCH 3): 20 NEW ENTRIES REACHING THE 100-SPECIES MILESTONE
  // (herb-41 to herb-48, fruit-26 to fruit-31, orn-21 to orn-26)
  // ==========================================
  'herb-41': {
    common_name: 'Crepe Ginger / Spiral Flag (Mia Do / Cat Loi)',
    aliases: ['Costus Speciosus', 'Hellenia Speciosa', 'Wild Spiral Ginger'],
    description: 'An indigenous medicinal herb and prized wild vegetable of Southern Vietnam. Spiraling stems crowned with crimson cones and crepe-white blossoms contain diosgenin, a natural steroidal saponin precursor that clears heat, promotes diuresis, and relieves joint inflammation.',
    quick_answer: 'Easily grown from rhizome cuttings in moist, shaded balcony pots. Crisp, mildly tangy young shoots are delicious wrapped with Vietnamese savory pancakes (Banh Xeo), while rhizomes soothe urinary and joint discomfort.',
    growth_time: '45 days for edible tender shoots, 8 months for medicinal rhizomes',
    seasonality: {
      north: 'Vigorous growth during warm summer-autumn rains; dormant above ground in winter',
      central: 'Thrives in shaded courtyard corners and cool balconies',
      south: 'Evergreen with year-round edible shoot production',
      best_months: [4, 5, 6, 7, 8, 9, 10]
    },
    medical_info: {
      uses: ['Natural anti-inflammatory that relieves neuralgia and rheumatic joint stiffness', 'Promotes diuresis, clears heat, and soothes painful urination and mild urinary tract inflammation', 'Traditionally used as a cooling liver tonic'],
      folk_remedies: [
        'Decoct 15g dried Costus rhizome, 15g corn silk, and 12g plantain herb (Ma de) as a daily tea for urinary comfort.',
        'Peel tender young shoots to enjoy raw or blanched with braised fish sauce to cool the body.'
      ],
      preparation: ['Raw or blanched tender shoots as a wild vegetable', 'Sliced, sun-dried, and golden-roasted rhizome decoction'],
      toxicity_warning: 'Raw unprocessed tubers in high doses may mildly irritate the throat; pregnant women should avoid medicinal rhizome doses.',
      disclaimer: 'Valuable ethnobotanical source of natural diosgenin.'
    },
    botanical_details: {
      family: 'Costaceae (Spiral Ginger Family)',
      native_range: 'Indigenous to Vietnam and tropical Asia',
      active_compounds: ['Diosgenin', 'Tigogenin', 'Steroidal Saponins', 'Curcuminoids', 'Flavonoids'],
      soil_ph: '5.5 - 7.0 (Moist humus-rich loam)',
      ideal_temp: '20°C - 34°C',
      pot_size: '30cm - 45cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Rhizome Division', instruction: 'Lay a 10cm rhizome segment with 2 buds horizontally 5cm deep in moist compost.' }
    ],
    faqs: [
      { question: 'How to distinguish Crepe Ginger from regular ginger?', answer: 'Crepe Ginger leaves spiral around the stem like a winding staircase rather than growing in two flat opposite rows.' }
    ],
    monetization_tips: ['Grow dual-purpose ornamental and culinary pots, harvesting fresh wild shoots for specialty restaurants.'],
    tags: ['Wild Culinary Shoot', 'Joint Anti-Inflammatory', 'Kidney Cooling', 'Spiral Stem']
  },

  'herb-42': {
    common_name: 'Fragrant Glorybower (Bach Dong Nu / Mo Hoa Trang)',
    aliases: ['Clerodendrum Chinense', 'Cashmere Bouquet', 'White Pagoda Flower'],
    description: 'A premier women’s wellness and blood-pressure balancing botanical. Hydrangea-like clusters of blush-white blossoms perfume the air, while flavonoid-rich leaves cool blood heat, gently dilate peripheral vessels, and soothe inflammation.',
    quick_answer: 'A hardy shrub that thrives in 35cm sunny pots. Serves both as a fragrant balcony ornamental and a fresh leaf source for liver-cooling tea and herbal washes.',
    growth_time: '60 days from stem cutting to fragrant floral clusters',
    seasonality: {
      north: 'Blooms fragrantly from May through October',
      central: 'Drought-tolerant and resilient year-round',
      south: 'Evergreen with continuous four-season flowering',
      best_months: [4, 5, 6, 7, 8, 9]
    },
    medical_info: {
      uses: ['Supports menstrual regularity and relieves gynecological inflammation', 'Gently lowers elevated blood pressure and calms liver-yang headaches', 'Soothes skin rashes, jaundice, and inflammatory blemishes'],
      folk_remedies: [
        'Decoct 16g dried Clerodendrum leaves, 12g motherwort (Ich mau), 10g mugwort, and 8g Cyperus rhizome 7 days prior to menstruation for cycle comfort.',
        'Boil a large handful of fresh leaves with sea salt for a soothing external skin wash.'
      ],
      preparation: ['Harvest leaves prior to flowering and shade-dry', 'Water decoction or concentrated herbal extract'],
      toxicity_warning: 'Gentle and safe. Individuals with low blood pressure should use moderate amounts after meals.',
      disclaimer: 'Clinically studied and widely prescribed in Vietnamese Traditional Medicine institutes.'
    },
    botanical_details: {
      family: 'Lamiaceae (Mint Family)',
      native_range: 'Indigenous to Vietnam, Southern China, and Southeast Asia',
      active_compounds: ['Clerodendrin', 'Flavonoids', 'Hispidulin', 'Tannins', 'Saponins'],
      soil_ph: '5.8 - 7.0',
      ideal_temp: '20°C - 34°C',
      pot_size: '30cm - 45cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Prune After Bloom', instruction: 'Trim spent flower heads to keep the shrub compact and stimulate fresh medicinal leaves.' }
    ],
    faqs: [
      { question: 'How does it differ from Red Glorybower (Xich Dong Nam)?', answer: 'Bach Dong Nu bears double blush-white fragrant flower clusters, whereas Xich Dong Nam produces scarlet red flowers.' }
    ],
    monetization_tips: ['Package freeze-dried leaf herbal bath sachets with betel leaf and sell fragrant potted shrubs.'],
    tags: ['Women’s Wellness', 'Blood Pressure Support', 'Fragrant Bouquet', 'Anti-Inflammatory']
  },

  'herb-43': {
    common_name: 'Five-Leaf Jiaogulan / Immortality Herb (Giao Co Lam)',
    aliases: ['Gynostemma Pentaphyllum', 'Southern Ginseng', 'Five-Leaf Ginseng'],
    description: 'Celebrated as "Southern Ginseng", containing over 80 gypenoside saponins structurally mirroring Panax ginsenosides. This graceful five-leaf climbing vine lowers blood lipids, reduces LDL cholesterol, stabilizes blood sugar, and promotes longevity.',
    quick_answer: 'A slender vine that loves cool dappled shade on east- or north-facing balconies. Dried leaves brew a revitalizing morning tea with a pleasant bitter-to-sweet ginseng aftertaste.',
    growth_time: '35 - 40 days to first herbal tea vine harvest',
    seasonality: {
      north: 'Rapid growth throughout spring, summer, and autumn',
      central: 'Grow under cool eaves away from scorching midday sun',
      south: 'Flourishes year-round on shaded, humid balconies',
      best_months: [2, 3, 4, 5, 9, 10]
    },
    medical_info: {
      uses: ['Lowers total cholesterol and triglycerides while preventing fatty liver and atherosclerosis', 'Activates AMPK enzymes to improve insulin sensitivity and support healthy blood glucose', 'Potent cellular antioxidant that boosts physical stamina and protects liver hepatocytes'],
      folk_remedies: [
        'Steep 15-20g dried 5-leaf Jiaogulan in 500ml of 90°C water each morning and early afternoon for mental clarity and metabolic balance.',
        'Combine 15g Jiaogulan, 15g Celastrus hindsii (Xa den), and 15g Solanum procumbens (Ca gai leo) for comprehensive liver detoxification.'
      ],
      preparation: ['Pan-fired or freeze-dried whole-leaf herbal tea', 'Blended with stevia or red dates'],
      toxicity_warning: 'Because Jiaogulan boosts alertness and metabolism, avoid drinking late at night before sleep. Add a slice of fresh ginger if prone to low blood pressure.',
      disclaimer: 'Subject of a Ho Chi Minh Prize-winning national pharmacological study by Prof. Dr. Pham Thanh Ky.'
    },
    botanical_details: {
      family: 'Cucurbitaceae (Gourd Family)',
      native_range: 'Limestone mountains of Hoa Binh, Lao Cai, Cao Bang (Vietnam) and East Asia',
      active_compounds: ['Gypenosides (80+ Saponins)', 'Flavonoids (Quercetin, Rutin)', 'Adenosine', 'Polysaccharides'],
      soil_ph: '6.0 - 7.2 (Loose humus with light calcium)',
      ideal_temp: '16°C - 28°C',
      pot_size: 'Hanging basket or 40cm planter box with light trellis'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Cool Dappled Shade', instruction: 'Hang baskets under 50% shade and keep soil evenly moist for tender, saponin-rich leaves.' }
    ],
    faqs: [
      { question: 'How to verify authentic 5-leaf Jiaogulan?', answer: 'Authentic Gynostemma pentaphyllum has 5 palmately compound leaflets, axillary tendrils, and a distinct bitter-then-sweet ginseng flavor when chewed raw.' }
    ],
    monetization_tips: ['Produce artisanal pan-fired 5-leaf Jiaogulan tea ($15-$22/kg) and sell authenticated Hoa Binh starter pots.'],
    tags: ['Cholesterol Support', 'Longevity Tea', 'Five-Leaf Ginseng', 'Glucose Balance']
  },

  'herb-44': {
    common_name: 'Hoa Binh Black-Sap Vine (Xa Den Hoa Binh)',
    aliases: ['Celastrus Hindsii', 'Muong Longevity Shrub', 'Hundred-Remedy Vine'],
    description: 'The treasured medicinal shrub of the Muong ethnic people in Hoa Binh province. Young shoots flush deep purple, and cut stems exude sap that oxidizes jet-black. Rich in Maytenfolone A, Celasdin B, and rosmarinic acid for liver detoxification, free-radical scavenging, and deep sleep.',
    quick_answer: 'A rugged woody climber that thrives in 40cm balcony pots under full sun or partial shade with zero pest issues. Prune leaves and semi-woody stems to dry for daily cooling tea.',
    growth_time: '3 - 4 months to begin pruning branches and leaves for herbal tea',
    seasonality: {
      north: 'Vigorous year-round; young shoots turn deepest purple in spring and autumn',
      central: 'Withstands intense sun and coastal winds effortlessly',
      south: 'Continuous leaf flushes all 12 months',
      best_months: [2, 3, 4, 8, 9, 10]
    },
    medical_info: {
      uses: ['Clears liver heat and supports healthy liver enzymes in hepatitis and fatty liver conditions', 'Quinones and Celasdin B neutralize free radicals and strengthen cellular immunity', 'Calms nervous tension and promotes restorative sleep'],
      folk_remedies: [
        'Simmer 30g dried Xa Den leaves and stems in 1.5L water for 15 minutes; enjoy as a mild, nutty daily hydration tea.',
        'Decoct 25g Celastrus hindsii, 15g Hedyotis diffusa, and 10g Scutellaria barbata 30 minutes after meals for cellular detoxification.'
      ],
      preparation: ['Fresh bruised leaf infusion', 'Dried and golden-roasted stem & leaf decoction'],
      toxicity_warning: 'Very gentle, but do not drink decoctions left unrefrigerated overnight. Not recommended for pregnant women or children under 5.',
      disclaimer: 'Extensively researched by the Vietnam Military Medical Academy (Prof. Dr. Le The Trung).'
    },
    botanical_details: {
      family: 'Celastraceae (Staff-Vine Family)',
      native_range: 'Limestone highlands of Hoa Binh, Ninh Binh, and Thua Thien Hue (Vietnam)',
      active_compounds: ['Maytenfolone A', 'Celasdin B', 'Flavonoids', 'Quinones', 'Triterpenoid Saponins', 'Rosmarinic Acid'],
      soil_ph: '5.5 - 7.0',
      ideal_temp: '18°C - 35°C',
      pot_size: '35cm - 50cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Prune for Bushiness', instruction: 'Harvest semi-woody branches every 3 months to stimulate dense purple-tipped new shoots.' }
    ],
    faqs: [
      { question: 'How to distinguish authentic Hoa Binh Xa Den from Xa Vang?', answer: 'Authentic Celastrus hindsii has finely serrated thick leaves, purple young tips, and brews a rich amber-brown fragrant tea.' }
    ],
    monetization_tips: ['Propagate certified purple-tip Hoa Binh saplings and craft concentrated Xa Den herbal extracts.'],
    tags: ['Liver Detox', 'Hoa Binh Heritage', 'Purple Shoot Strain', 'Cellular Defense']
  },

  'herb-45': {
    common_name: 'Red Fo-Ti / He Shou Wu (Ha Thu O Do)',
    aliases: ['Fallopia Multiflora', 'Reynoutria Multiflora', 'Tuber Fleeceflower'],
    description: 'The legendary longevity vine celebrated in Vietnamese verse: "For jet-black hair and rosy skin, climb the mountains for Ha Thu O." Twining vines shade balconies while underground red tubers nourish liver and kidney essence, replenish blood, and restore youthful hair pigment.',
    quick_answer: 'Grow in a 45-50cm deep pot with a trellis; tubers reach 0.5-1kg after 18-24 months. The leafy vines (Caulis Polygoni Multiflori) can be pruned regularly for calming sleep teas.',
    growth_time: '3 months for calming vine stems, 18 months for mature red tubers',
    seasonality: {
      north: 'Plant in spring; harvest heavy red tubers in late autumn-winter',
      central: 'Provide airy placement and fast bottom drainage',
      south: 'Vines form a lush green canopy year-round on balcony trellises',
      best_months: [2, 3, 4, 10, 11]
    },
    medical_info: {
      uses: ['Nourishes blood and liver-kidney essence, addressing premature gray hair, hair thinning, and pale complexion', 'Vine stems (Da Giao Dang) calm the spirit, relieve insomnia, and soothe aching shoulders', 'Fortifies tendons, bones, and antioxidant cellular longevity'],
      folk_remedies: [
        'Traditional Nine-Steaming Process (Cuu Chung Cuu Sai): Peel fresh red tubers, soak in rice water for 24h, remove the woody core, then steam with green-heart black bean broth and sun-dry for 9 cycles before rolling into honey-sesame pills.',
        'Simmer 15g dried vine stems with 15g Passiflora foetida for a restful evening tea.'
      ],
      preparation: ['Must be traditionally processed with black bean broth', 'Honey & black sesame tonic pills', 'Herbal wine infusion'],
      toxicity_warning: 'NEVER consume raw, unprocessed Fo-Ti tubers, as raw anthraquinones and tannins cause diarrhea and hepatotoxicity. Always use properly black-bean-steamed preparations.',
      disclaimer: 'Use only processed Radix Fallopiae multiflorae praeparata per Vietnamese Pharmacopoeia standards.'
    },
    botanical_details: {
      family: 'Polygonaceae (Buckwheat Family)',
      native_range: 'Northwestern highlands (Son La, Lai Chau, Ha Giang) and North-Central Vietnam',
      active_compounds: ['2,3,5,4-tetrahydroxystilbene-2-O-beta-D-glucoside (TSG)', 'Lecithin', 'Anthraquinones', 'Resveratrol Analogues'],
      soil_ph: '5.5 - 6.8 (Deep sandy humus for tuber expansion)',
      ideal_temp: '15°C - 30°C',
      pot_size: '45cm - 60cm deep container (50L)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Deep Loose Substrate', instruction: 'Mix 40% sandy loam, 30% compost, and 30% charred rice husk in a tall pot so tubers swell unhindered.' }
    ],
    faqs: [
      { question: 'Why must Red Fo-Ti be steamed with black beans before use?', answer: 'Steaming with black bean juice neutralizes laxative anthraquinones and enriches kidney-nourishing bioactive glycosides.' }
    ],
    monetization_tips: ['Handcraft traditional 9-steamed Fo-Ti, black sesame, and wild honey wellness pills.'],
    tags: ['Youthful Black Hair', 'Longevity Tonic', 'Liver & Kidney Essence', 'Nine-Steamed Heritage']
  },

  'herb-46': {
    common_name: 'Mediterranean Rosemary (Huong Thao)',
    aliases: ['Salvia Rosmarinus', 'Rosmarinus Officinalis', 'Dew of the Sea'],
    description: 'The aristocratic Mediterranean herb with silver-frosted pine-like needles that release an invigorating woodsy aroma. Rich in 1,8-cineole and rosmarinic acid, clinically shown to boost memory and alertness by up to 75% while naturally repelling mosquitoes.',
    quick_answer: 'Rosemary loves bright sun, breezy airflow, and gritty fast-draining soil (30% pumice/perlite). Water at the root base only when top soil is dry; avoid wetting foliage at night in humid weather.',
    growth_time: '30 days to tip-prune for culinary sprigs; matures into woody bonsai over years',
    seasonality: {
      north: 'Peak vigor in autumn, winter, and spring; shelter pot from summer monsoon downpours',
      central: 'Place on breezy balconies receiving morning sun',
      south: 'Grow in breathable terracotta pots with 4-5 hours of morning sun and good airflow',
      best_months: [1, 2, 3, 4, 10, 11, 12],
      warning: 'Never allow heavy waterlogged soil in hot, stagnant humidity'
    },
    medical_info: {
      uses: ['Inhaling 1,8-cineole inhibits acetylcholine breakdown, enhancing memory retention and study focus', 'Potent antioxidant that reduces heterocyclic amines when searing steaks or salmon', 'Rosemary oil or hydrosol scalp massage stimulates hair follicles comparably to 2% Minoxidil'],
      folk_remedies: [
        'Steep 1 fresh rosemary sprig in 250ml of 85°C water with a lemon slice and honey for jitter-free morning focus.',
        'Simmer 3 rosemary sprigs in 500ml water, cool, and spritz onto the scalp daily to reduce dandruff and stimulate baby hair growth.'
      ],
      preparation: ['Fresh focus tea', 'Gourmet roast & steak marinade', 'Distilled Rosemary Hydrosol hair tonic'],
      toxicity_warning: 'Culinary and tea amounts are completely safe. Undiluted essential oil must not be ingested orally.',
      disclaimer: 'Premier desk-side aromatherapy plant for students and knowledge workers.'
    },
    botanical_details: {
      family: 'Lamiaceae (Mint Family)',
      native_range: 'Mediterranean coast, acclimated to Vietnamese container gardens',
      active_compounds: ['Rosmarinic Acid', 'Carnosic Acid', '1,8-Cineole', 'Camphor', 'Alpha-Pinene'],
      soil_ph: '6.0 - 7.5 (Aerobic mix: 40% soil + 30% pumice/perlite + 20% charred husk + 10% worm castings)',
      ideal_temp: '15°C - 30°C',
      pot_size: '20cm - 35cm breathable terracotta pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Terracotta & Pumice', instruction: 'Always plant Rosemary in unglazed clay pots with 30% volcanic pumice so roots breathe freely.' }
    ],
    faqs: [
      { question: 'Why does Rosemary sometimes dry up at the base?', answer: 'Root suffocation from dense, soggy soil. Switch to gritty pumice mix and water only when the top 3cm is dry.' }
    ],
    monetization_tips: ['Train aged woody Rosemary bonsai trees ($10-$35) and distill artisan Rosemary-Pomelo hair growth sprays.'],
    tags: ['Memory Booster', 'Mosquito Repellent', 'Culinary Steak Herb', 'Hair Growth Tonic']
  },

  'herb-47': {
    common_name: 'Giant Leaf Aloe Vera (Nha Dam La Be)',
    aliases: ['Aloe Barbadensis Miller', 'Miracle Burn Plant', 'First-Aid Succulent'],
    description: 'The indispensable dermatological first-aid station for every family balcony. Thick, succulent leaves encase crystal-clear mucilage gel packed with over 75 bioactive compounds (Acemannan, Vitamins E & B12, Zinc) that instantly soothe burns, hydrate skin, and cool the digestive tract.',
    quick_answer: 'Ultra-drought-tolerant in sandy, fast-draining soil with virtually zero maintenance. Water 1-2 times weekly; outer leaves reach 2-3cm thickness ready for harvest in 4-5 months.',
    growth_time: '4 months to harvest thick basal leaves; produces abundant pups around the base',
    seasonality: {
      north: 'Rapid summer growth; keep nearly dry during cold winter months',
      central: 'Champion of hot, dry coastal sun and winds',
      south: 'Plump, crystal-gel leaves all 12 months',
      best_months: [2, 3, 4, 5, 6, 7, 8, 9]
    },
    medical_info: {
      uses: ['Instant first-aid relief for kitchen scalds, minor burns, and sunburn via cooling glycoproteins that accelerate epithelial healing', 'Cooked aloe cubes with rock sugar and pandan leaf cool the body, soothe mild gastritis, and promote regularity', 'CAM nighttime photosynthesis releases oxygen and scrubs indoor formaldehyde'],
      folk_remedies: [
        'For minor burns: Slice a fresh aloe leaf, peel off the green rind, rinse away yellow latex, and apply the chilled clear gel directly to prevent blistering.',
        'Peel and dice clear aloe gel, rinse thoroughly with salt and lemon juice, then poach for 2 minutes in pandan-infused rock sugar water with chia seeds.'
      ],
      preparation: ['Peel green skin and stand upright for 15 minutes to drain yellow aloin latex completely before using clear gel', 'Aloe-pandan cooling drink', 'Soothing facial hydration mask'],
      toxicity_warning: 'The yellow latex layer directly beneath the green skin contains strong laxative Aloin; always peel away all green skin and rinse the clear fillet thoroughly before eating or applying to facial skin.',
      disclaimer: 'Dual-purpose NASA air purifier and living home skin clinic.'
    },
    botanical_details: {
      family: 'Asphodelaceae (Aloe Family)',
      native_range: 'Arabian Peninsula, long naturalized in Ninh Thuan, Binh Thuan, and across Vietnam',
      active_compounds: ['Acemannan (Polysaccharide)', 'Aloin (in rind latex)', 'Natural Salicylic Acid', 'Glycoproteins', 'Vitamins A, C, E, B12'],
      soil_ph: '6.0 - 7.5 (Sandy loam with crushed cinder/perlite and worm castings)',
      ideal_temp: '20°C - 38°C',
      pot_size: '30cm - 45cm wide-mouth pot to accommodate offset pups'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Harvest Outer Leaves First', instruction: 'Always slice the oldest, thickest outermost leaves at the base so the central rosette keeps growing.' }
    ],
    faqs: [
      { question: 'How to remove all bitterness and slime from Aloe Vera before cooking?', answer: 'Peel the green skin completely, stand the leaf upright to drain yellow sap, then rub the diced clear cubes with sea salt and lemon juice and rinse in cold water.' }
    ],
    monetization_tips: ['Divide giant Thai Aloe pups and bottle fresh daily Aloe-Pandan-Chia beverages.'],
    tags: ['Burn First-Aid', 'Skin Hydration', 'Drought Champion', 'NASA Air Purifier']
  },

  'herb-48': {
    common_name: 'Butterfly Pea Vine (Hoa Dau Biec)',
    aliases: ['Clitoria Ternatea', 'Asian Pigeonwings', 'Blue Pea Flower'],
    description: 'The most enchanting cobalt-blue flowering vine for apartment balconies. Double sapphire petals boast extraordinary concentrations of heat-stable Ternatin anthocyanins that shield retinal capillaries from screen blue light, boost cerebral circulation, and color foods naturally.',
    quick_answer: 'Soak seeds in warm water for 4 hours; they sprout in 3 days and blanket balcony railings in sapphire blooms within 45 days. Brew dried flowers into color-changing tea with a squeeze of lime.',
    growth_time: '45 days from seed to daily continuous flower harvests',
    seasonality: {
      north: 'Blooms profusely from March through November',
      central: 'Sun-loving climber that shades balcony railings',
      south: 'Blooms non-stop 365 days a year',
      best_months: [3, 4, 5, 6, 7, 8, 9, 10]
    },
    medical_info: {
      uses: ['Protects retinal micro-capillaries and relieves digital eye strain and dry eyes', 'Elevates hippocampal acetylcholine levels to support memory and calm stress', '100% safe natural sapphire-blue and magenta food coloring for sticky rice, pastries, and jellies'],
      folk_remedies: [
        'Steep 5-7 dried butterfly pea flowers in 250ml hot water for 5 minutes for deep sapphire tea; add a few drops of kumquat or lime juice to watch it turn vibrant violet.',
        'Soak glutinous rice in butterfly pea infusion to steam aromatic five-color sticky rice.'
      ],
      preparation: ['Harvest blooms at 8am-9am once morning dew dries and dehydrate for airtight storage', 'Color-changing citrus iced tea', 'Natural culinary dye'],
      toxicity_warning: 'Flower petals are completely safe (5-10 blooms daily). Note: Mature hard seeds and roots have mild purgative properties and should not be eaten.',
      disclaimer: 'Globally beloved antioxidant super-flower and natural culinary pigment.'
    },
    botanical_details: {
      family: 'Fabaceae (Legume Family - naturally fixes nitrogen in soil)',
      native_range: 'Tropical Asia, cultivated across all three regions of Vietnam',
      active_compounds: ['Ternatins A, B, D (Polyacylated Anthocyanins)', 'Delphinidin', 'Kaempferol', 'Quercetin', 'Cyclotides'],
      soil_ph: '5.5 - 7.5 (Root nodules naturally enrich soil nitrogen)',
      ideal_temp: '20°C - 36°C',
      pot_size: '25cm - 35cm pot with railing trellis'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Daily Morning Picking', instruction: 'Pick open flowers every morning to prevent seed pod formation and keep the vine blooming non-stop.' }
    ],
    faqs: [
      { question: 'Why does Butterfly Pea tea change color from blue to purple?', answer: 'Ternatin anthocyanins are natural pH indicators that shift from sapphire blue in neutral water to luminous violet when acidity (lemon/lime) is added.' }
    ],
    monetization_tips: ['Dehydrate double-petal sapphire blooms in glass jars ($25-$38/kg) and sell blooming balcony pots.'],
    tags: ['Eye Strain Relief', 'Color-Changing Tea', 'Natural Food Dye', '45-Day Bloom']
  },

  'fruit-26': {
    common_name: 'Four-Season Jabuticaba / Brazilian Grape Tree (Nho Than Go)',
    aliases: ['Plinia Cauliflora', 'Black Diamond Tree Grape', 'Trunk-Fruiting Bonsai'],
    description: 'One of the plant kingdom’s most mesmerizing wonders for rooftop gardens. Snow-white blossoms and hundreds of glossy black-pearl fruits erupt directly along the main trunk and branches (cauliflory), offering translucent, juicy flesh with notes of Kyoho grape, mangosteen, and lychee.',
    quick_answer: 'Select mature Four-Season or Black Diamond Jabuticaba trees for 50-70cm pots. Lives for decades as a majestic bonsai; spraying the woody trunk directly during watering stimulates prolific floral buds.',
    growth_time: 'Fruit swells and ripens in just 25-30 days after trunk blossoms open',
    seasonality: {
      north: 'Produces 4-5 consecutive fruiting waves from spring to late autumn',
      central: 'Sturdy hardwood trunk withstands coastal storms admirably',
      south: 'Flowers and fruits year-round directly along the trunk',
      best_months: [3, 4, 5, 6, 8, 9, 10]
    },
    medical_info: {
      uses: ['Dark purple skin contains unique Jaboticabin depsides that protect lung tissue, combat inflammation, and strengthen blood vessels', 'Anthocyanin-rich pulp enhances skin elasticity and cardiovascular health', 'Fermented Jabuticaba wine offers an aristocratic aroma that aids digestion'],
      folk_remedies: [
        'Eat ripe black fruits fresh off the trunk or ferment with rock sugar into blood-nourishing Jabuticaba ruby wine.',
        'Sun-dried fruit skins steeped as a warm tisane soothe sore throats.'
      ],
      preparation: ['Eat fresh immediately upon picking', 'Artisanal jam & jelly', 'Fermented fruit wine'],
      toxicity_warning: '100% safe and delicious. Because the dark skin is rich in tannins, chew thoroughly or use for wine and preserves.',
      disclaimer: 'Feng-shui symbol of abundant progeny and wealth clinging to the family tree.'
    },
    botanical_details: {
      family: 'Myrtaceae (Myrtle / Guava Family)',
      native_range: 'South America (Brazil), thoroughly acclimated to tropical Vietnam',
      active_compounds: ['Jaboticabin', 'Cyanidin-3-glucoside', 'Ellagic Acid', 'Resveratrol', 'Vitamin C'],
      soil_ph: '5.5 - 6.5 (Slightly acidic, humus-rich, well-draining soil)',
      ideal_temp: '18°C - 35°C',
      pot_size: '50cm - 75cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Drench the Trunk', instruction: 'Hose down the woody bark daily when watering; moisture on the trunk wakes dormant cauliflorous flower buds.' }
    ],
    faqs: [
      { question: 'How long does Jabuticaba fruit stay fresh after picking?', answer: 'Thin-skinned berries begin fermenting 3-4 days after harvest, making home-grown trees the best way to savor them fresh.' }
    ],
    monetization_tips: ['Cultivate trunk-fruiting bonsai specimen trees ($60-$600+) and sell fresh organic berries ($8-$15/kg).'],
    tags: ['Cauliflorous Trunk Fruit', 'Aristocratic Bonsai', 'Anti-Aging Jaboticabin', 'Abundance Symbol']
  },

  'fruit-27': {
    common_name: 'Dwarf Mango-Shaped Sapodilla (Hong Xiem Xoai Lun)',
    aliases: ['Manilkara Zapota', 'Container Sapoche', 'Chico Fruit'],
    description: 'A dwarf grafted sapodilla tailored for urban rooftops: trees barely 1 meter tall carry dozens of large, mango-shaped fruits. Fully ripened flesh is buttery-smooth and grit-free, bursting with rich caramel and malt sweetness.',
    quick_answer: 'An ultra-hardy evergreen that resists drought and salt winds while shedding almost no messy leaves. Plant in a 50-60cm sunny pot and feed organic compost for overlapping year-round harvests.',
    growth_time: '6 months from air-layered/grafted sapling to first fruit set',
    seasonality: {
      north: 'Two main harvests in spring-summer and autumn-winter',
      central: 'Exceptionally resilient to heat, drought, and coastal breezes',
      south: 'Continuous overlapping flowers and fruit all 12 months',
      best_months: [2, 3, 4, 8, 9, 10, 11]
    },
    medical_info: {
      uses: ['Ripe pulp is rich in natural Calcium, Phosphorus, and Iron to fortify bones and teeth', 'Soluble fiber and B-vitamins soothe the gastric mucosa and promote gentle regularity', 'Provides instant natural glucose energy for fatigue recovery'],
      folk_remedies: [
        'Blend ripe sapodilla with fresh unsweetened milk and crushed ice for a restorative calcium-rich smoothie.',
        'Traditional remedy: Sliced, dried unripe sapodilla (high in tannins) decocted in water relieves acute diarrhea.'
      ],
      preparation: ['Harvest when skin turns golden-brown underneath and store in a rice bin for 2-3 days until soft and honey-sweet'],
      toxicity_warning: 'Only consume when fully soft-ripened (free of white latex); remove the glossy black hooked seeds before serving to young children.',
      disclaimer: 'Clean, glossy evergreen canopy with zero caterpillars, ideal for townhome rooftops.'
    },
    botanical_details: {
      family: 'Sapotaceae (Sapodilla Family)',
      native_range: 'Central America, prized Mango-Sapodilla cultivar grown across Vietnam',
      active_compounds: ['Polyphenols', 'Tannins (unripe)', 'Natural Fructose & Sucrose', 'Calcium, Iron & Phosphorus', 'Vitamins A & C'],
      soil_ph: '6.0 - 7.5 (Sandy loam enriched with organic compost)',
      ideal_temp: '22°C - 36°C',
      pot_size: '50cm - 65cm (60L - 80L planter)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Organic Fish & Humic Feeding', instruction: 'Feed composted fish emulsion or worm castings monthly to support heavy, sweet fruit development.' }
    ],
    faqs: [
      { question: 'How to tell when Sapodilla on the tree is mature enough to pick?', answer: 'Scratch the brown skin lightly with a fingernail: if the layer beneath is golden-yellow without green sap, it is ready to harvest and ripen.' }
    ],
    monetization_tips: ['Sell air-layered dwarf trees with flower buds ($8-$15) and tree-ripened organic sapodillas.'],
    tags: ['Caramel Honey Sweet', 'Evergreen Clean Leaf', 'Calcium Rich', 'Year-Round Fruit']
  },

  'fruit-28': {
    common_name: 'An Phuoc Red Wax Apple in Pot (Man An Phuoc)',
    aliases: ['Syzygium Samarangense', 'Red Java Apple', 'Bell Fruit'],
    description: 'The pride of Vietnamese tropical container orchards. Firework-like white blossom pom-poms transform into hanging clusters of ruby-red bell fruits that are seedless, solid-fleshed, and refreshingly crisp and juicy.',
    quick_answer: 'Grows rapidly in 50-60L rooftop pots and bears fruit within 5-6 months. Slip breathable mesh bags over fruit clusters as soon as they blush pink to block fruit flies 100% organically.',
    growth_time: '5 - 6 months from grafted/layered sapling to first ruby harvest',
    seasonality: {
      north: 'Blooms in Mar-Apr; crisp red harvest throughout summer (May-Aug)',
      central: 'Water generously during fruit swelling for crisp, non-spongy texture',
      south: '3-4 prolific harvests annually; sweetest during sunny dry months',
      best_months: [2, 3, 4, 5, 6, 11, 12]
    },
    medical_info: {
      uses: ['Over 90% biological water and dietary fiber quench summer thirst and support healthy weight management', 'Vescalagin and jambosine compounds help slow starch-to-sugar conversion', 'Tender leaves contain mild antibacterial essential oils'],
      folk_remedies: [
        'Enjoy chilled An Phuoc wax apples after summer lunches to clear heat and hydrate the throat.',
        'Juice ripe red wax apples with fresh mint and pink salt for an electrolyte-replenishing drink.'
      ],
      preparation: ['Eat fresh with chili-plum salt', 'Vietnamese shrimp & pork wax-apple salad', 'Pressed cooling juice'],
      toxicity_warning: 'Completely safe for all ages. Always bag developing fruit clusters with fine mesh to avoid any chemical sprays.',
      disclaimer: 'One of the fastest and most rewarding fruit trees for rooftop containers.'
    },
    botanical_details: {
      family: 'Myrtaceae (Myrtle / Guava Family)',
      native_range: 'Southeast Asia, elite An Phuoc grafted cultivar of Southern Vietnam',
      active_compounds: ['Vescalagin', 'Anthocyanins (red skin)', '90% Bio-Water', 'Vitamins C & A', 'Potassium'],
      soil_ph: '5.5 - 6.8 (Alluvial loam with worm castings and moisture-retentive coco coir)',
      ideal_temp: '22°C - 35°C',
      pot_size: '50cm - 65cm (60L+ container)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Bag Young Fruit Clusters', instruction: 'Enclose each cluster in a reusable nylon mesh bag right after petal drop to guarantee blemish-free fruit.' }
    ],
    faqs: [
      { question: 'Why do wax apples sometimes crack before harvest?', answer: 'Sudden heavy watering after a dry spell. Keep soil moisture consistent while fruits are swelling.' }
    ],
    monetization_tips: ['Sell potted An Phuoc saplings and protective fruit-fly mesh bag bundles for urban gardeners.'],
    tags: ['Ruby Bell Fruit', 'Crisp & Seedless', 'Summer Hydration', 'Fast Bearing']
  },

  'fruit-29': {
    common_name: 'Taiwan Golden Abiu / Golden Star Apple (Vu Sua Hoang Kim)',
    aliases: ['Pouteria Caimito', 'Abiu Fruit', 'Imperial Golden Star Apple'],
    description: 'The crown jewel of exotic rooftop fruit collectors. Plump round fruits with a charming pointed tip ripen from emerald to dazzling imperial gold. Inside lies translucent, jelly-like flesh with a heavenly vanilla-caramel milk flavor.',
    quick_answer: 'Naturally dwarf and early-branching; in a 50-60cm pot it self-pollinates along leaf axils and yields golden fruit within 8-10 months without needing a second tree.',
    growth_time: '8 - 10 months from grafted/layered sapling to first golden harvest',
    seasonality: {
      north: 'Shelter from freezing winter winds; fruits heavily in summer and autumn',
      central: 'Vigorous grower; mulch roots during dry hot spells',
      south: 'Produces up to 3 golden harvests per year, symbolizing royal prosperity',
      best_months: [3, 4, 5, 8, 9, 10]
    },
    medical_info: {
      uses: ['Translucent jelly pulp rich in Vitamins C, A, Niacin (B3), and Calcium boosts immunity and soothes the throat', 'Natural mucilage comforts the digestive tract', 'Refreshing natural sweetness that does not cause internal heat'],
      folk_remedies: [
        'Halve a chilled Golden Abiu, squeeze a few drops of fresh lime juice over the translucent flesh, and scoop with a spoon to heighten its caramel-milk aroma.',
        'Fold diced Abiu jelly pulp into Greek yogurt for a nutrient-dense children’s dessert.'
      ],
      preparation: ['Harvest only when the entire skin turns deep uniform gold (zero green at the stem) so all rind latex disappears'],
      toxicity_warning: 'Pro tip: Dab a drop of lime juice or cooking oil on the cut rind edge before scooping so trace skin sap never sticks to the lips.',
      disclaimer: 'Most sought-after golden feng-shui fruit tree for contemporary rooftop gardens.'
    },
    botanical_details: {
      family: 'Sapotaceae (Sapodilla Family)',
      native_range: 'Upper Amazon, selected into compact F1 cultivars in Taiwan and Vietnam',
      active_compounds: ['Beta-carotene', 'Vitamins C & B3 (Niacin)', 'Calcium & Phosphorus', 'Polyphenols'],
      soil_ph: '5.5 - 6.8 (Rich organic loam with steady moisture and good drainage)',
      ideal_temp: '20°C - 35°C',
      pot_size: '50cm - 65cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Mulch Root Zone', instruction: 'Cover the top of the pot withcoco coir or dry leaves to keep surface feeder roots cool and moist.' }
    ],
    faqs: [
      { question: 'Is Golden Abiu self-fertile in a single pot?', answer: 'Yes, a single tree sets abundant fruit along its branches without cross-pollination.' }
    ],
    monetization_tips: ['Retail organic Golden Abiu fruits ($6-$12/kg) and sell fruiting container trees ($20-$50).'],
    tags: ['Imperial Golden Fruit', 'Caramel Jelly Pulp', 'Self-Fertile', 'Rooftop Luxury']
  },

  'fruit-30': {
    common_name: 'Sweet Mandarin Orange in Pot (Quyt Duong Chau Tet)',
    aliases: ['Citrus Reticulata', 'Lai Vung Mandarin Pot', 'Auspicious Tet Tangerine'],
    description: 'In East Asian culture, the word for Mandarin ("Quyt" / 桔) is a homophone for "Good Fortune" (大吉大利). A balcony pot laden with glowing orange mandarins radiates Lunar New Year prosperity while providing thin-skinned, honey-sweet fruit and medicinal Chenpi peel.',
    quick_answer: 'Grow grafted trees in 45-55cm pots receiving 6+ hours of sun. Feed organic compost and banana-peel potassium as fruits color up for juicy, high-Brix segments.',
    growth_time: 'Blooms in spring; glowing orange fruit ripens for Lunar New Year',
    seasonality: {
      north: 'Ripens bright orange in late winter right for Tet celebrations',
      central: 'Shield open spring blossoms from heavy rain',
      south: 'Easily timed for Lunar New Year fruiting on sunny rooftops',
      best_months: [1, 2, 3, 11, 12]
    },
    medical_info: {
      uses: ['Segments rich in Vitamin C and Beta-Cryptoxanthin strengthen immunity and protect lung health', 'Sun-aged organic mandarin peel ("Tran Bi" / Chenpi) regulates qi, strengthens digestion, resolves phlegm, and relieves bloating', 'Nobiletin in the peel supports neuroprotection'],
      folk_remedies: [
        'Homemade Chenpi (Tran Bi): Wash pesticide-free homegrown mandarin peels, sun-dry thoroughly, and age in a dry ceramic jar for 1+ years; steep 5g with hot tea and ginger to relieve phlegm coughs and indigestion.',
        'Roast a whole ripe mandarin over a gentle flame for 5 minutes and eat warm to soothe nighttime cold coughs.'
      ],
      preparation: ['Eat fresh', 'Fresh-pressed mandarin juice', 'Sun-age organic peels into medicinal Tran Bi'],
      toxicity_warning: 'Homegrown organic mandarins allow safe harvesting of chemical-free peels for medicine (never use waxed supermarket peels for herbal decoctions).',
      disclaimer: 'Unites fresh orchard fruit, auspicious Tet bonsai, and classical Oriental medicine.'
    },
    botanical_details: {
      family: 'Rutaceae (Citrus Family)',
      native_range: 'Southeast Asia and Southern China; famed in Lai Vung and Bac Son (Vietnam)',
      active_compounds: ['Hesperidin', 'Nobiletin', 'Natural Synephrine', 'Limonene', 'Vitamin C & Beta-Cryptoxanthin'],
      soil_ph: '5.5 - 6.5 (Alluvial loam mixed with aged manure and charred rice husk)',
      ideal_temp: '18°C - 32°C',
      pot_size: '45cm - 60cm container'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Potassium Sweetening', instruction: 'Water with fermented banana peel bio-enzyme every 15 days during autumn fruit maturation.' }
    ],
    faqs: [
      { question: 'Why is homegrown mandarin peel so valuable?', answer: 'Because commercial citrus is heavily sprayed and waxed, only 100% organic homegrown peel can be safely aged into authentic medicinal Tran Bi.' }
    ],
    monetization_tips: ['Raise fruiting Tet mandarin bonsai pots ($25-$100) and craft 3-year aged organic Tran Bi peel jars.'],
    tags: ['Great Fortune Symbol', 'Medicinal Chenpi Peel', 'Honey-Sweet Citrus', 'Tet Holiday Tree']
  },

  'fruit-31': {
    common_name: 'Sweet Acerola Cherry Bonsai (So Ri Ngot Go Cong)',
    aliases: ['Malpighia Emarginata', 'Barbados Cherry', 'Vitamin C Champion'],
    description: 'The undisputed natural Vitamin C champion of the plant world (packing 20 to 30 times more Vitamin C than oranges!). A supple woody shrub ideal for balcony bonsai training, bursting with romantic pink-violet blossoms that ripen into glossy ruby cherries in just 3 weeks.',
    quick_answer: 'Extremely sun-loving and responsive to pruning. Every tip-prune followed by deep watering after a dry spell triggers a synchronized flush of pink flowers and ruby fruit.',
    growth_time: 'Only 20 - 25 days from pink blossom to ripe red cherry!',
    seasonality: {
      north: 'Flowers and fruits continuously from March through November',
      central: 'Drought-hardy; bursts into bloom after every summer shower',
      south: 'Yields 6-8 harvests per year on sunny balconies',
      best_months: [3, 4, 5, 6, 7, 8, 9, 10]
    },
    medical_info: {
      uses: ['Eating just 3-4 fresh acerola cherries off the tree each morning supplies 100% of daily bioavailable Vitamin C', 'Stimulates endogenous collagen synthesis for firm, radiant skin and healthy gums', 'Fortifies immune defenses against seasonal colds'],
      folk_remedies: [
        'Macerate 500g ripe red acerola cherries with 300g rock sugar and fresh ginger slices for a natural Vitamin C family syrup.',
        'Blend fresh acerola with apple or pineapple juice for an anti-aging skin elixir.'
      ],
      preparation: ['Pick and eat fresh in the morning', 'Rock sugar acerola syrup', 'Artisanal acerola jam'],
      toxicity_warning: 'Completely safe. Avoid eating excessive quantities on an empty stomach due to concentrated natural organic acids.',
      disclaimer: 'Living bioavailable Vitamin C source superior to any synthetic effervescent tablet.'
    },
    botanical_details: {
      family: 'Malpighiaceae (Acerola Family)',
      native_range: 'Central & South America; famed specialty of Go Cong (Tien Giang - Vietnam)',
      active_compounds: ['Natural Vitamin C (1500 - 3000mg / 100g)', 'Bioflavonoids (Rutin, Hesperidin)', 'Carotenoids', 'Anthocyanins'],
      soil_ph: '5.5 - 7.0 (Fast-draining porous loam)',
      ideal_temp: '20°C - 36°C',
      pot_size: '35cm - 50cm (Bonsai tray or balcony pot)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Prune & Drench Cycle', instruction: 'Trim leggy shoots after each harvest and water deeply to trigger the next wave of pink blossoms within 10 days.' }
    ],
    faqs: [
      { question: 'Why is Acerola so popular for fruiting bonsai?', answer: 'It has small glossy leaves, gnarlednebari surface roots, delicate pink flowers, and ruby-red fruits that appear simultaneously.' }
    ],
    monetization_tips: ['Train gnarled fruiting Acerola bonsai ($20-$85) and propagate sweet Thai/Go Cong air-layered saplings.'],
    tags: ['Vitamin C King', '22-Day Fruit Cycle', 'Pink-Blossom Bonsai', 'Collagen Booster']
  },

  'orn-21': {
    common_name: 'Traditional Single-Petal Arabian Jasmine (Hoa Nhai Ta)',
    aliases: ['Jasminum Sambac', 'Vietnamese Tea Jasmine', 'Maid of Orleans Jasmine'],
    description: 'The most beloved, pure-scented blossom in Vietnamese tea culture. Pearl-white buds open at dusk to release an intoxicating, tranquil fragrance across the balcony, soothing mental fatigue and scenting artisan green tea.',
    quick_answer: 'Thrives in direct sunlight and rich organic compost. Secret to non-stop blooms: after each flowering wave fades, snip 5cm off every branch tip and strip old basal leaves to force dozens of new bud-bearing shoots.',
    growth_time: 'Produces a fresh wave of fragrant buds every 25 - 30 days after pruning',
    seasonality: {
      north: 'Most abundant and fragrant blooms from April to October',
      central: 'Hotter sunshine yields deeper essential oil fragrance',
      south: 'Blooms snow-white all 12 months of the year',
      best_months: [4, 5, 6, 7, 8, 9, 10]
    },
    botanical_details: {
      family: 'Oleaceae (Olive / Jasmine Family)',
      native_range: 'South & Southeast Asia; heirloom single-petal Vietnamese tea cultivar',
      active_compounds: ['Linalool', 'Benzyl Acetate', 'Indole', 'cis-Jasmone', 'Methyl Anthranilate'],
      soil_ph: '5.5 - 6.8 (Rich loam mixed with worm castings and rice husk ash)',
      ideal_temp: '20°C - 35°C',
      pot_size: '25cm - 40cm pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Tip-Prune After Every Flush', instruction: 'Because jasmine flowers only on new wood, trimming branch tips right after blooms fade doubles the next bud flush.' },
      { step: 2, title: 'Harvest Buds at Dusk for Tea', instruction: 'Pick plump white buds at 5pm-6pm and layer overnight in an airtight jar with dry Thai Nguyen green tea leaves.' }
    ],
    faqs: [
      { question: 'Should I grow single-petal (Nhai Don) or multi-petal (Nhai Kep) for scenting tea?', answer: 'Traditional single-petal Jasmine contains 3x higher aromatic essential oils and never turns sour when layered with tea leaves.' }
    ],
    monetization_tips: ['Scent artisanal Thai Nguyen green or Oolong tea with homegrown organic jasmine ($20-$50/kg) and train old-trunk jasmine bonsai.'],
    tags: ['Summer Night Aroma', 'Artisan Tea Scenting', 'Stress Relief', 'White Blossom Bonsai']
  },

  'orn-22': {
    common_name: 'Freshwater Mangrove Bonsai (Loc Vung Bonsai)',
    aliases: ['Barringtonia Acutangula', 'Indian Oak Bonsai', 'Prosperity Curtain Tree'],
    description: 'Holds the central place of honor in Vietnam’s sacred Feng-Shui Triad ("Sung - Loc - Van" / Abundance - Prosperity - Longevity). Features majestic rock-clasping roots, ruby-pink young leaf flushes, and 30-50cm hanging garlands of scarlet blossoms resembling celebratory fireworks.',
    quick_answer: 'A semi-aquatic tree that loves water and sunshine. Grow in a non-draining ceramic water basin or bonsai pot with a deep water tray so it stays lush and never wilts.',
    growth_time: 'Flushes ruby young leaves monthly; drapes scarlet flower curtains in summer and late autumn',
    seasonality: {
      north: 'Dazzling red floral curtains in May-July and again in October-November',
      central: 'Withstands both drought and monsoon flooding',
      south: 'Easily timed to flush red leaves and flower garlands for Lunar New Year',
      best_months: [3, 4, 5, 6, 9, 10, 11]
    },
    botanical_details: {
      family: 'Lecythidaceae (Brazil Nut / Barringtonia Family)',
      native_range: 'Indigenous to Vietnam and South Asia; iconic around Hanoi’s Hoan Kiem Lake',
      active_compounds: ['Triterpenoid Saponins', 'Tannins', 'Barringtonin'],
      soil_ph: '5.5 - 7.0 (Nutrient-rich pond loam or alluvial clay)',
      ideal_temp: '20°C - 36°C',
      pot_size: '35cm - 60cm bonsai tray or ceramic water basin'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Rock-Clasping Water Basin', instruction: 'Seat the swollen root caudex over a porous landscape rock in a water-filled ceramic basin stocked with guppies.' },
      { step: 2, title: 'Synchronized Flower Induction', instruction: 'Withhold water for 5-7 days until old leaves droop, strip all foliage, then flood with water and potassium to trigger ruby shoots and hanging flower racemes.' }
    ],
    faqs: [
      { question: 'Are young Loc Vung leaves edible?', answer: 'Yes! Tender ruby shoots are a prized Vietnamese culinary herb with a crisp, mildly astringent-sweet finish enjoyed with savory pancakes and fish salads.' }
    ],
    monetization_tips: ['Sculpt caudex rock-clasping Loc Vung bonsai masterpieces ($35-$800+).'],
    tags: ['Feng Shui Triad Star', 'Scarlet Flower Curtain', 'Water-Basin Bonsai', 'Edible Young Shoots']
  },

  'orn-23': {
    common_name: 'Boston Sword Fern (Duong Xi Co Dai Boston)',
    aliases: ['Nephrolepis Exaltata', 'Hanging Balcony Fern', 'NASA #1 Air Humidifier'],
    description: 'Ranked #1 in NASA’s Clean Air Study for formaldehyde removal speed (clearing 1,863 micrograms per hour!) and celebrated as nature’s finest biological humidifier for air-conditioned apartments.',
    quick_answer: 'Perfect for hanging baskets on east/north balconies or tall pedestals near windows. Loves high humidity, cool filtered light, and is 100% Pet-Safe for cats and dogs.',
    growth_time: 'Unfurls charming fiddlehead fronds continuously every week',
    seasonality: {
      north: 'Lush from spring through autumn; mist regularly during dry winter heating',
      central: 'Hang under cool shaded eaves away from hot dry winds',
      south: 'Forms cascading emerald clouds year-round on apartment loggias',
      best_months: [2, 3, 4, 5, 6, 8, 9, 10]
    },
    botanical_details: {
      family: 'Nephrolepidaceae (Sword Fern Family)',
      native_range: 'Humid tropical forests of the Americas and Southeast Asia',
      active_compounds: ['Flavonoids', 'Pterosins', 'Intracellular Formaldehyde-Degrading Enzymes'],
      soil_ph: '5.5 - 6.5 (Moisture-retentive airy mix: Coco coir + Peat moss + Perlite + Worm castings)',
      ideal_temp: '16°C - 28°C',
      pot_size: '20cm - 30cm hanging basket for 360-degree cascading fronds'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Keep Root Ball Evenly Moist', instruction: 'Never let the potting mix dry bone-white; water consistently and mist fronds in the morning.' },
      { step: 2, title: 'Stolon Runner Division', instruction: 'Every 6 months, pot up fuzzy runners (stolons) around the base to multiply hanging baskets.' }
    ],
    faqs: [
      { question: 'Why did NASA rank Boston Fern #1 for formaldehyde removal?', answer: 'Thousands of feather-like pinnae combined with symbiotic root microbes rapidly metabolize airborne formaldehyde from new paint and pressed wood furniture.' }
    ],
    monetization_tips: ['Propagate full cascading baskets for newly renovated apartments ($5-$12) and vertical green walls.'],
    tags: ['NASA #1 Formaldehyde Scrubber', 'Natural Humidifier', '100% Pet Safe', 'Hanging Basket']
  },

  'orn-24': {
    common_name: 'Red Flamingo Flower / Tailflower (Hong Mon Do Phu Quy)',
    aliases: ['Anthurium Andraeanum', 'Painter’s Palette', 'Tropical Heart Flower'],
    description: 'Symbolizes warm hospitality, enduring love, and auspicious Fire-element fortune. Porcelain-glossy crimson heart-shaped spathes last 60-90 days per bloom while scrubbing airborne ammonia and xylene from offices.',
    quick_answer: 'An epiphyte like orchids that craves chunky, breathable substrate (pine bark + coco chunks + perlite). Place in bright indirect light for non-stop year-round red heart blooms.',
    growth_time: 'Each crimson spathe stays vibrant for 60 - 90 days; blooms year-round',
    seasonality: {
      north: 'Blooms steadily spring through autumn; keep in warm bright rooms in winter',
      central: 'Ideal for living rooms and reception desks',
      south: 'Unfurls crimson heart blooms all four seasons',
      best_months: [1, 2, 3, 4, 5, 9, 10, 11, 12]
    },
    botanical_details: {
      family: 'Araceae (Arum Family)',
      native_range: 'Tropical rainforests of Colombia & Ecuador; widely grown in Da Lat (Vietnam)',
      active_compounds: ['Anthocyanins (Pelargonidin & Cyanidin)', 'Chlorophyll'],
      soil_ph: '5.5 - 6.5 (Chunky orchid/aroid bark mix)',
      ideal_temp: '18°C - 30°C',
      pot_size: '18cm - 28cm desktop or table planter'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Orchid-Grade Bark Substrate', instruction: 'Never plant Anthurium in heavy mud; use 50% washed coco chunks + 30% pine bark + 20% worm castings so thick white roots breathe.' },
      { step: 2, title: 'Slow-Release Bloom Feeding', instruction: 'Sprinkle 10-15 slow-release balanced pellets around the rim every 3 months so every new leaf brings a flower.' }
    ],
    faqs: [
      { question: 'Can Red Flamingo Flower grow in a clear glass hydroponic vase?', answer: 'Yes! Its thick epiphytic roots adapt beautifully to glass vases with the lower half of roots submerged in clean water.' }
    ],
    monetization_tips: ['Create hydroponic Anthurium & betta-fish glass displays or ceramic desk gifts ($8-$20).'],
    tags: ['90-Day Lasting Bloom', 'Crimson Heart Spathe', 'Ammonia Scrubber', 'Hydroponic Ready']
  },

  'orn-25': {
    common_name: 'Orange Jasmine Bonsai (Nguyet Que Hoa Thom)',
    aliases: ['Murraya Paniculata', 'Mock Orange', 'Laurel of Victory'],
    description: 'The timeless emblem of victory, academic honor, and noble triumph. Features ivory-white twisted woody trunks, miniature glossy emerald leaflets, and snow-white floral clusters that fill balconies with an enchanting orange-blossom perfume.',
    quick_answer: 'Loves direct balcony sunshine and fast-draining bonsai soil. Famous for bursting into synchronized fragrant white bloom on bright full-moon nights or right after summer showers.',
    growth_time: 'Blooms fragrantly 6 - 8 times a year, followed by ornamental ruby berries',
    seasonality: {
      north: 'Fragrant white blossoms from spring through autumn',
      central: 'Thrives in sun and wind, developing ancient twisted bark',
      south: 'Blooms year-round on sunny balconies and rooftops',
      best_months: [3, 4, 5, 6, 7, 8, 9, 10]
    },
    botanical_details: {
      family: 'Rutaceae (Citrus Family)',
      native_range: 'Indigenous to Vietnam, South Asia, and Southeast Asia',
      active_compounds: ['Murapanicin', 'Aromatic Coumarins', 'Linalool', 'Nerolidol', 'Methyl Palmitate'],
      soil_ph: '6.0 - 7.5 (Porous bonsai mix: Fired loam + Cinder/Akadama + Charred husk + Compost)',
      ideal_temp: '20°C - 35°C',
      pot_size: '25cm - 50cm ceramic bonsai pot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Trim Fine Twigs for Synchronized Bloom', instruction: 'After each bloom wave fades, shear outer shoots evenly and feed organic fertilizer to trigger simultaneous flower buds across the entire crown.' },
      { step: 2, title: 'Gentle Root Repotting', instruction: 'Murraya roots dislike disturbance; never bare-root completely—keep 70% of the central root ball intact when repotting.' }
    ],
    faqs: [
      { question: 'Which Orange Jasmine variety is best for bonsai?', answer: 'Choose the "Small-Leaf Twisted-Trunk Cluster" cultivar: its nail-sized leaflets grow densely and produce heavy, intensely fragrant floral clusters.' }
    ],
    monetization_tips: ['Train twisted-trunk micro-leaf Murraya bonsai specimens ($25-$400+) and sell budding air-layered saplings.'],
    tags: ['Victory Laurel', 'Citrus Blossom Perfume', 'Prestigious Bonsai', 'Academic Honor']
  },

  'orn-26': {
    common_name: 'Variegated English Ivy (Day Thuong Xuan Cam Thach)',
    aliases: ['Hedera Helix', 'Glacier Ivy', 'Mold-Scrubbing Trailing Vine'],
    description: 'An enduring emblem of eternal youth, fidelity, and vitality. Graceful trailing vines with 5-pointed star leaves edged in marble-white cascade from bookshelves or railings, proven to eliminate up to 78% of airborne mold spores within 12 hours!',
    quick_answer: 'Prefers cool shade, bright indirect light, and moderate moisture. Plant in hanging baskets or high bookshelf planters so star-shaped foliage drapes like a living emerald curtain.',
    growth_time: 'Trails 10-15cm longer each month, staying evergreen all four seasons',
    seasonality: {
      north: 'Thrives vigorously in autumn, winter, and spring; keep in cool rooms during hot summers',
      central: 'Grow in air-conditioned rooms or shaded breezy corridors',
      south: 'Flourishes on living room bookshelves and air-conditioned study desks',
      best_months: [1, 2, 3, 4, 10, 11, 12]
    },
    botanical_details: {
      family: 'Araliaceae (Ginseng / Ivy Family)',
      native_range: 'Europe and Western Asia; variegated cultivars adapted to Vietnamese apartments',
      active_compounds: ['Hederacoside C', 'Alpha-Hederin (Active bronchodilator in standardized cough syrups)', 'Flavonoids'],
      soil_ph: '6.0 - 7.0 (Loose airy potting mix with perlite and worm castings)',
      ideal_temp: '15°C - 28°C',
      pot_size: '15cm - 25cm hanging pot or bookshelf planter'
    },
    how_to_grow_steps: [
      { step: 1, title: 'High Bookshelf or Damp-Corner Placement', instruction: 'Set on top of bookcases or near humid corners to actively scrub airborne mold spores and VOCs.' },
      { step: 2, title: 'Water or Soil Stem Propagation', instruction: 'Snip a 15cm trailing stem and place in a glass of clean water; white roots emerge from leaf nodes within 7-10 days.' }
    ],
    faqs: [
      { question: 'Why is English Ivy leaf extract famous in modern medicine?', answer: 'Standardized Hedera helix leaf extract (rich in Hederacoside C) is the active ingredient in German pediatric cough syrups like Prospan that relax bronchial spasms (use only standardized pharmacy extracts, not homemade raw leaf tea).' }
    ],
    monetization_tips: ['Propagate trailing variegated ivy baskets ($4-$8) and craft living wire-frame ivy topiary wreaths for desks and cafes.'],
    tags: ['Eliminates 78% Mold Spores', 'Star-Leaf Cascade', 'Eternal Youth Symbol', 'Bookshelf Decor']
  },

  // 4 Sample Ecosystem Publications
  'space-01': {
    common_name: 'West-Facing Balcony Multi-Layer Heat Shield Blueprint',
    aliases: ['West Balcony Thermal Blueprint', 'Apartment Sun Screen', 'Micro-climate Garden Design'],
    description: 'Architectural blueprint for a multi-layered west-facing apartment balcony garden that reduces concrete wall heat radiation by 4-6°C while optimizing air flow and drip irrigation.',
    quick_answer: 'Ideal for 2-4m² west-facing high-rise balconies. Features sun-tolerant fruiting trees in front, shaded medicinal herbs behind, and lightweight substrate (<0.65 kg/L).',
    growth_time: '1-2 days DIY installation',
    seasonality: {
      north: 'Best installed in spring before summer heat waves',
      central: 'Withstands extreme dry foehn winds over 40°C',
      south: 'Continuous cooling effect year-round',
      best_months: [2, 3, 4, 5, 6, 7]
    },
    botanical_details: {
      family: 'Urban Architecture / Ecological Engineering',
      native_range: 'Tropical high-rise cities in Vietnam',
      active_compounds: ['Micro-climate Insulation', 'Solar Absorption', 'Air Convection', 'Structural Safety'],
      soil_ph: '6.0 - 6.8 (Lightweight coco coir and perlite substrate)',
      ideal_temp: '25°C - 42°C',
      pot_size: '60-80cm composite balcony planters'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Sun Exposure & Weight Audit', instruction: 'Measure your balcony and determine sun angle between 1pm and 5pm to place heavy sun-loving plants along outer railings.' },
      { step: 2, title: 'Multi-layer Canopy Planting', instruction: 'Outer tier: Dwarf Ambarella and Guava; Middle tier: Cuban Oregano and Perilla; Floor tier: Aloe Vera and Betel Leaf.' },
      { step: 3, title: 'Capillary Wick Irrigation', instruction: 'Install automatic float-valve drip tubing or cotton capillary wicks to maintain steady root hydration during hot afternoons.' }
    ],
    faqs: [
      { question: 'What plants do not scorch on west-facing balconies?', answer: 'Thick-leaf varieties like dwarf ambarella, guava, Vernonia creeper, and bougainvillea thrive under intense afternoon sun.' },
      { question: 'What is the safe load limit for high-rise balconies?', answer: 'Apartment balconies are rated for 150-200 kg/m². Use perlite/coco peat rather than dense topsoil or heavy cement pots.' }
    ],
    monetization_tips: ['Sell custom 3D architectural garden blueprints and offer turnkey balcony installation packages ($150-$500).'],
    tags: ['West Balcony', 'Architectural Blueprint', 'Urban Heat Shield', 'Capillary Watering', 'Micro-climate']
  },

  'recycle-01': {
    common_name: 'DIY Capillary Self-Watering Planter (Upcycled HDPE Jug)',
    aliases: ['Recycled Jug SIP Planter', 'Upcycled Bottle Planter', 'Home Self-Watering Pot'],
    description: 'Eco-invention transforming 5L food-grade HDPE jugs into sub-irrigated capillary planters. Saves 70% of water and keeps plants hydrated for 7-10 days with zero root rot risk.',
    quick_answer: 'Two-chamber sub-irrigation system from repurposed 5L mineral or cooking oil bottles. Uses natural cotton capillary action to water plants from below.',
    growth_time: '30 minutes simple DIY build',
    seasonality: {
      north: 'Operates year-round; perfect for holiday travels and Tet vacations',
      central: 'Conserves water during dry summer spells',
      south: 'Eliminates mid-day dehydration in hot tropical sun',
      best_months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    },
    botanical_details: {
      family: 'Eco Innovation / Upcycling Systems',
      native_range: 'Eco-friendly household upcycling worldwide',
      active_compounds: ['Capillary Action', 'Zero Surface Evaporation', 'Root Zone Aeration', 'Zero Waste Circularity'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '15°C - 38°C',
      pot_size: '5L split jug (1.5L water reservoir + 3.5L potting soil)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Cut and Invert the Bottle', instruction: 'Clean a 5L HDPE food jug, cut horizontally 12cm above the base, and invert the top half into the bottom reservoir.' },
      { step: 2, title: 'Install Cotton Wicks and Overflow Hole', instruction: 'Thread a 20cm thick natural cotton cord through the bottle neck and drill an overflow drain hole 8cm from base.' },
      { step: 3, title: 'Fill Substrate and Add Water', instruction: 'Fill with loose aerated potting mix, arrange wicks around roots, and fill the reservoir below.' }
    ],
    faqs: [
      { question: 'What wick material works best?', answer: 'Natural braided cotton rope or recycled cotton t-shirt strips provide steady capillary draw for 1-2 years without decomposing.' },
      { question: 'Do mosquitoes breed in the reservoir?', answer: 'No, the closed dark lower reservoir with an upside-down funnel blocks mosquitoes from entering.' }
    ],
    monetization_tips: ['Package DIY Upcycled Planter Kits with seed starters for urban professionals ($3-$5 each) and host corporate sustainability workshops.'],
    tags: ['Self-Watering', 'HDPE Upcycling', 'Capillary Planter', 'Eco Invention', 'Water Saving']
  },

  'culinary-01': {
    common_name: 'Steamed Plectranthus & Calamondin Honey Cough Elixir',
    aliases: ['Cuban Oregano Cough Syrup', 'Folk Pediatric Elixir', 'Herbal Calamondin Syrup'],
    description: 'Time-honored folk remedy extracting plant antibiotics carvacrol and thymol from freshly harvested Cuban oregano leaves and backyard calamondin fruits, steamed with raw forest honey and rock sugar.',
    quick_answer: 'Gentle, natural cough syrup safe for children and families. Relieves chronic throat tickles, reduces mild fever, and tastes sweet and soothing.',
    growth_time: '45 minutes gentle steaming',
    seasonality: {
      north: 'Prepare in autumn and winter ahead of monsoon cold snaps',
      central: 'Ideal remedy during chilly rainy months',
      south: 'Soothes throat irritation caused by continuous air conditioning',
      best_months: [1, 2, 3, 8, 9, 10, 11, 12]
    },
    botanical_details: {
      family: 'Traditional Culinary Herbal Medicine',
      native_range: 'Traditional Vietnamese household medicine across all 3 regions',
      active_compounds: ['Carvacrol (Antimicrobial)', 'Thymol (Anti-inflammatory)', 'Hesperidin', 'Raw Honey Bio-enzymes'],
      soil_ph: '100% natural organic ingredients with zero artificial preservatives',
      ideal_temp: 'Refrigerate at 4°C - 8°C',
      pot_size: 'Sterilized glass jar (250ml - 500ml)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Harvest and Mince Fresh Herbs', instruction: 'Pick 15-20 thick Cuban oregano leaves and 5-7 calamondin fruits. Wash in mild salt water and finely dice, keeping calamondin seeds intact.' },
      { step: 2, title: 'Golden Ratio Formulation', instruction: 'Combine 100g oregano leaves + 100g calamondins + 80g natural rock sugar + 50ml raw wild honey in a ceramic bowl.' },
      { step: 3, title: 'Gentle Bain-Marie Steaming', instruction: 'Steam gently on low heat for 40-45 minutes. Allow to cool and strain the concentrated syrup into an airtight glass jar.' }
    ],
    faqs: [
      { question: 'Why keep the calamondin seeds?', answer: 'Calamondin seeds contain potent natural pectins and bitter bioflavonoids that break down stubborn phlegm twice as fast as the fruit pulp alone.' },
      { question: 'How long does this syrup last?', answer: 'Stored in a sterilized airtight glass jar in the refrigerator, it stays fresh and potent for 3 to 6 months.' }
    ],
    monetization_tips: ['Bottled artisan herbal syrup (250ml) sells for $4-$7 during flu seasons; also sell fresh DIY ingredient kits to mothers.'],
    tags: ['Cuban Oregano Syrup', 'Pediatric Cough Relief', 'Folk Culinary Remedy', 'Raw Forest Honey', 'Natural Antibiotic']
  },

  'forest-01': {
    common_name: 'Cuc Phuong National Park Sanctuary (Rainforest Biome)',
    aliases: ['Cuc Phuong Primary Forest', 'Cuc Phuong National Park', 'Limestone Karst Sanctuary'],
    description: "Vietnam's first national park encompassing 22,408 hectares (224,080,000 m²). Home to ancient thousand-year-old trees, Prehistoric Caves, the critically endangered Delacour's langur, and multi-layered primary rainforest biomes.",
    quick_answer: 'Iconic primeval rainforest sanctuary across Ninh Binh, Hoa Binh, and Thanh Hoa. Conservation NFTs are allocated at 10,000 m² (1 hectare) per lot, verifiable only via GPS presence.',
    growth_time: 'Millions of years primeval ecosystem',
    seasonality: {
      north: 'Peak beauty during butterfly swarming season (April-May) and dry trekking months (November-March)',
      central: 'Cool year-round beneath dense rainforest canopy',
      south: 'Premier eco-tourism pilgrimage in Northern Vietnam',
      best_months: [4, 5, 11, 12, 1, 2, 3]
    },
    botanical_details: {
      family: 'Tropical Rainforest / Limestone Karst Primeval Forest',
      native_range: 'Spans Ninh Binh, Hoa Binh, and Thanh Hoa provinces',
      active_compounds: ['Biodiversity of 2,234 vascular plant species', '436 medicinal herbs', 'Immense Carbon Sink', 'Watershed Sanctuary'],
      soil_ph: '6.5 - 7.5 (Feralit soil over ancient Karst limestone formations)',
      ideal_temp: '18°C - 28°C',
      pot_size: '22,408 hectares core reserve (10,000 m² per conservation NFT)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Visit Sanctuary & Enable Device GPS', instruction: 'Travel to Cuc Phuong National Park (within 18km radius from sanctuary center). Enable satellite GPS on your smartphone.' },
      { step: 2, title: 'Verify On-Site GPS via Web3 Sandbox', instruction: 'Press "Verify Forest GPS Location". System calculates Haversine distance; upon valid verification (<= 18km), a 24-hour Check-in Pass is granted.' },
      { step: 3, title: 'Sign Blockchain Transaction for 10,000m² Lot', instruction: 'Claim deterministic lot number with cryptographic proof, permanently recorded on the immutable ledger.' }
    ],
    faqs: [
      { question: 'Why is physical GPS presence required to mint this NFT?', answer: 'Proof-of-Presence directly ties digital ownership to actual on-the-ground eco-conservation, preventing speculative hoarding by users who have never visited the forest.' },
      { question: 'How many NFTs can be minted for Cuc Phuong?', answer: 'Each NFT represents 10,000 m² (1 hectare). With 22,408 hectares total, the maximum supply is capped at 22,408 NFTs. Once reached, minting is permanently stopped.' }
    ],
    monetization_tips: ['Holders receive eco-tourism perks such as discounted guided treks and generate verified personal Web3 Green Carbon credentials.'],
    tags: ['National Park', 'Primeval Rainforest', 'Cuc Phuong', 'Biodiversity Sanctuary', 'Delacours Langur', 'Millennial Tree']
  },

  // --- MILESTONE 3 ADDITIONS (16 ITEMS) ---
  'space-02': {
    common_name: 'Storm-Resistant Lightweight Rooftop Trellis Blueprint',
    aliases: ['Rooftop Trellis Blueprint', 'Plastic-Coated Steel Trellis', 'Storm-Proof Rooftop Garden'],
    description: 'Modular lightweight rooftop trellis engineering using plastic-coated galvanized steel and PVC-coated wire rope. Withstands Level 9-10 gale-force storms while protecting waterproof roof membranes.',
    quick_answer: 'Zero-penetration gravity footings protect roof membranes. Ideal for perennial vining fruits like grapes, passion fruit, and climbing ivy.',
    growth_time: '1 day modular assembly',
    seasonality: {
      north: 'Assemble in early spring before northern summer storm seasons',
      central: 'Withstands intense coastal typhoon gusts up to Level 10',
      south: 'Creates deep cooling shade year-round for hot rooftops',
      best_months: [2, 3, 4, 10, 11, 12]
    },
    botanical_details: {
      family: 'Urban Architecture / Structural Engineering',
      native_range: 'Urban Vietnamese townhouses and high-rise rooftops',
      active_compounds: ['Storm Gale Resistance', 'Anti-rust PE Coating', 'Ultra-light <15 kg/m²', 'Cools Roof Surface by 5°C'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '20°C - 42°C',
      pot_size: 'Large 67x43x20cm planters along perimeter footings'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Zero-Penetration Gravity Footing Placement', instruction: 'Set 25-30kg pre-cast concrete ballast footings on rubber pads to preserve roof waterproofing without drilling.' },
      { step: 2, title: 'Assemble 20mm PE-Coated Steel Arches', instruction: 'Connect tubular steel columns with cross-clamps to construct a stable 2.2m-high pergola structure.' },
      { step: 3, title: 'Tension Cable Wire Grid', instruction: 'Weave 15x15cm wire rope grid with turnbuckles to provide firm anchoring for heavy fruiting vines.' }
    ],
    faqs: [
      { question: 'Will this trellis get blown away by storms?', answer: 'The open grid lets 80% of high winds pass freely through, while heavy ballast footings anchor the frame solidly.' },
      { question: 'Which climbing vines grow the fastest?', answer: 'Vernonia creepers, sweet passion fruit, and edible butterfly peas cover the canopy within 2 to 3 months.' }
    ],
    monetization_tips: ['Sell complete DIY Rooftop Trellis Kits ($50-$120) and offer turnkey installation packages ($200-$400).'],
    tags: ['Rooftop Trellis', 'Storm Resistant', 'Coated Steel', 'Vining Canopy', 'Roof Cooling']
  },

  'space-03': {
    common_name: 'Modular Felt Vertical Living Wall Blueprint (Self-Wicking)',
    aliases: ['Indoor Vertical Living Wall', 'Felt Pocket Planter', 'Lightwell Living Wall'],
    description: '3-layer geotextile felt vertical pocket planter blueprint with waterproof backing. Integrates an automated 12V timer pump for recirculating indoor irrigation in lightwells and living rooms.',
    quick_answer: 'Zero wall moisture damage with 3cm air gap and alu backing. Ideal for indoor air-purifying plants such as philodendrons, peace lilies, and ferns.',
    growth_time: '3-4 hours quick installation',
    seasonality: {
      north: 'Flourishes year-round with auxiliary full-spectrum LED plant lights',
      central: 'Creates a cooling micro-climate for deep urban tube houses',
      south: 'Scrubs PM2.5 particulate matter and maintains indoor humidity',
      best_months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    },
    botanical_details: {
      family: 'Vertical Urban Agriculture / Bio-Filtration',
      native_range: 'Ecological interiors for space-constrained homes',
      active_compounds: ['PM2.5 Dust Capture', 'Nocturnal Oxygen Generation', 'Acoustic Sound Dampening', '+20% Natural Humidity'],
      soil_ph: '6.0 - 6.8',
      ideal_temp: '18°C - 32°C',
      pot_size: 'Multi-pocket geotextile felt wall (15x15cm pockets)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Mount Subframe and Moisture Barrier', instruction: 'Fasten galvanized steel battens with a 3cm standoff from masonry, face with waterproof alu-composite panels.' },
      { step: 2, title: 'Attach Geotextile Felt Pocket Blanket', instruction: 'Secure 12-24 pocket felt blanket and position collection gutter at bottom returning to water reservoir.' },
      { step: 3, title: 'Configure 12V Automatic Irrigation', instruction: 'Set timer for 3-minute drip intervals twice daily to soak pockets from top to bottom.' }
    ],
    faqs: [
      { question: 'Will moisture cause wall rot?', answer: 'No, the 3cm rear air gap and continuous alu backing keep interior drywall completely bone-dry.' },
      { question: 'Which indoor plants live longest on living walls?', answer: 'Philodendron xanadu, golden pothos, peace lily, and bird nest ferns thrive for years under diffuse indoor light.' }
    ],
    monetization_tips: ['Manufacture 1m² living wall modules ($80-$150/m²) and offer monthly office plant maintenance contracts.'],
    tags: ['Vertical Living Wall', 'Geotextile Felt', 'Air Purification', 'Indoor Lightwell', 'Modular Planter']
  },

  'space-04': {
    common_name: '3-Tier Stepped Balcony Herbal Stand Blueprint (2m² Space)',
    aliases: ['Stepped Balcony Stand', 'Vertical Herb Shelf', 'Micro Balcony Garden'],
    description: 'Stepped 3-tier 60-degree tiered planter stand optimized for ultra-compact 1.5 - 2m² apartment balconies. Ensures every planting trough receives 100% unimpeded solar exposure without shadowing.',
    quick_answer: 'Triple your growing surface on a tiny 2m² balcony. Upper tiers grow sun-loving kitchen herbs; lower tiers host shade-tolerant cooling greens.',
    growth_time: '2 hours easy bolt-together assembly',
    seasonality: {
      north: 'Best for cool-season herbs and leafy salads from autumn to spring',
      central: 'Compact footprint protected behind standard balcony balustrades',
      south: 'Supplies fresh culinary herbs daily throughout all seasons',
      best_months: [1, 2, 3, 4, 8, 9, 10, 11, 12]
    },
    botanical_details: {
      family: 'Compact Urban Balcony Architecture',
      native_range: 'High-density urban apartment balconies',
      active_compounds: ['300% Planter Space Multiplication', 'Unblocked Sunlight Angle', 'Clean Trough Drainage', 'Daily Kitchen Harvest'],
      soil_ph: '6.0 - 7.0',
      ideal_temp: '20°C - 35°C',
      pot_size: '65cm x 25cm modular sub-irrigated rectangular troughs'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Assemble Powder-Coated Steel Frame', instruction: 'Bolt together 60-degree stepped frame with non-slip rubber feet to protect balcony tiling.' },
      { step: 2, title: 'Drop In Smart Self-Watering Troughs', instruction: 'Arrange 3-6 planter troughs equipped with bottom water reservoirs to prevent dirty runoff.' },
      { step: 3, title: 'Sun-Tiered Herbal Planting', instruction: 'Tier 1 (Top): Cuban oregano, basil; Tier 2: Perilla, wormwood; Tier 3 (Bottom): Fish mint, pennywort.' }
    ],
    faqs: [
      { question: 'Does this block balcony walkways?', answer: 'Depth is only 45cm against the railing, preserving 70% of balcony floor space for laundry and sitting.' },
      { question: 'Is it sufficient for a family of four?', answer: 'Six troughs generate abundant fresh cilantro, scallions, perilla, and chili peppers for daily home cooking.' }
    ],
    monetization_tips: ['Offer all-in-one Urban Balcony Starter Kits (Stand + 6 Planters + Soil + Seedlings) for $40-$60.'],
    tags: ['Compact Balcony', 'Stepped Tier Stand', 'Space Optimization', 'Kitchen Herb Garden', 'Apartment Living']
  },

  'space-05': {
    common_name: 'Lightweight Multi-Layer Rooftop Planter Bed Blueprint',
    aliases: ['Rooftop Planter Bed Blueprint', 'Drainage Cell Roof Bed', 'Lightweight Green Roof Bed'],
    description: '3-tier sub-grade rooftop planter bed engineering: HDPE Root-Barrier + Plastic Drainage Cells + Non-woven Geotextile Filter. Prevents root intrusion, stops ponding, and insulates top-floor living rooms.',
    quick_answer: 'Safe, ultra-light green roof installation with engineered drainage cell matrix. High drainage rate of 16.5 L/m²s prevents ponding under monsoon rains.',
    growth_time: '2 days professional installation',
    seasonality: {
      north: 'Install in dry autumn months for optimal waterproofing adhesion',
      central: 'Rapid drainage prevents root rot during torrential typhoons',
      south: 'Reduces heat transfer to bedroom ceilings directly below by 4-6°C',
      best_months: [1, 2, 3, 9, 10, 11, 12]
    },
    botanical_details: {
      family: 'Rooftop Ecological Engineering / Drainage Systems',
      native_range: 'Urban concrete flat roofs and penthouse terraces',
      active_compounds: ['Anti-Root Penetration Membrane', 'High Flow 16.5 L/m²s Drainage', 'Ultra-light 0.55 kg/L Substrate', 'Roof Ceiling Thermal Insulation'],
      soil_ph: '6.0 - 6.8',
      ideal_temp: '22°C - 40°C',
      pot_size: 'Raised planter beds 30-40cm deep with composite perimeter walls'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Polyurethane Waterproofing & Root Barrier', instruction: 'Apply double-coat polyurethane waterproofing and lay continuous anti-root puncture membrane.' },
      { step: 2, title: 'Interlocking Drainage Cells & Geotextile', instruction: 'Snap together 30mm plastic drainage cell modules and overlay with non-woven filter fabric.' },
      { step: 3, title: 'Load Lightweight Engineered Substrate', instruction: 'Fill bed with 40% perlite + 30% coco peat + 20% vermicompost + 10% topsoil; plant dwarf container trees.' }
    ],
    faqs: [
      { question: 'Will this crack concrete roof slabs?', answer: 'Using lightweight expanded perlite mix cuts wet soil weight by 65%, remaining well within structural engineering safety margins.' },
      { question: 'How long do drainage cells last?', answer: 'Virgin polypropylene drainage cells buried beneath soil outlast UV exposure for 20+ years.' }
    ],
    monetization_tips: ['Charge turnkey rooftop garden construction at $70-$120 per square meter with structural warranty.'],
    tags: ['Rooftop Bed', 'Waterproof Membrane', 'Drainage Cells', 'Lightweight Substrate', 'Green Roof']
  },

  'recycle-02': {
    common_name: 'Zero-Odor DIY Bokashi Composter (Upcycled 18L Paint Buckets)',
    aliases: ['Recycled Bokashi Bucket', 'Zero-Odor Kitchen Composter', 'Apartment Food Scrap Fermenter'],
    description: 'Two-tier anaerobic Bokashi kitchen composter crafted from upcycled 18L paint buckets with bottom spigot. Employs beneficial EM microbes to ferment food scraps into nutrient-rich organic fertilizer with zero apartment odors.',
    quick_answer: 'Ferments kitchen scraps anaerobically in 14 days without foul smells or pests. Generates liquid Bokashi tea fertilizer and organic pre-compost for potting soil.',
    growth_time: '14 days anaerobic fermentation',
    seasonality: {
      north: 'Works year-round; keep near warm kitchen in winter to accelerate microbe activity',
      central: 'Hygienic food waste disposal during humid monsoon weather',
      south: 'Fast fermentation at tropical ambient temperatures (28-32°C)',
      best_months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    },
    botanical_details: {
      family: 'Anaerobic Composting / Micro-organism Recycling',
      native_range: 'Household circular zero-waste composting worldwide',
      active_compounds: ['Effective Microorganisms (EM)', 'Natural Lactic Acid', 'NPK-rich Bio-fertilizer Tea', 'Zero Odor Decomposition'],
      soil_ph: '3.5 - 4.5 (Acidic ferment neutralized upon soil burial)',
      ideal_temp: '22°C - 35°C',
      pot_size: 'Two nested 18L paint buckets with airtight rubber-gasket lid'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Drill Sieve Holes and Install Bottom Spigot', instruction: 'Drill 30-40 small 3mm holes in the inner bucket base and mount drainage tap in the outer bucket.' },
      { step: 2, title: 'Layer Food Scraps with Bokashi Bran', instruction: 'Chop scraps small, sprinkle a handful of inoculated Bokashi bran over each 3cm layer, and compact firmly to expel air.' },
      { step: 3, title: 'Harvest Nutrient Tea and Pre-Compost', instruction: 'Drain liquid Bokashi tea every 3-5 days (dilute 1:100 for watering). After 14 days, bury fermented solids in potting soil.' }
    ],
    faqs: [
      { question: 'Does Bokashi smell in small apartments?', answer: 'Anaerobic fermentation smells like pickled cider, with zero rotting stench or fruit flies when sealed tight.' },
      { question: 'What is liquid Bokashi tea used for?', answer: 'Diluted 1:100, it is an elite organic foliar and root booster; poured neat, it clears and deodorizes drain pipes.' }
    ],
    monetization_tips: ['Assemble and sell upcycled Bokashi buckets ($12-$18 each) and supply refill inoculated bran bags ($3/kg).'],
    tags: ['Bokashi Composter', 'Zero Odor', 'Recycled Buckets', 'Organic Fertilizer', 'Kitchen Waste']
  },

  'recycle-03': {
    common_name: 'Gravity-Fed Precision Drip Kit (Recycled PET Bottle & IV Tubing)',
    aliases: ['PET Bottle Drip Kit', 'IV Drip Irrigation DIY', 'Gravity Waterer'],
    description: 'Precision gravity-fed micro-drip emitter built from a repurposed 1.5L PET beverage bottle and recycled medical IV roller-clamp tubing. Delivers zero-power, drop-by-drop hydration for 3-5 days when away from home.',
    quick_answer: 'Zero electricity, zero plumbing. Adjust roller clamp to dispense 1 drop every 10-15 seconds for effortless plant vacation care.',
    growth_time: '15 minutes DIY build',
    seasonality: {
      north: 'Lifesaver during holiday travel, Lunar New Year visits, and business trips',
      central: 'Saves water drop-by-drop in harsh dry summer months',
      south: 'Protects balcony container plants from searing afternoon dehydration',
      best_months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    },
    botanical_details: {
      family: 'Gravity Precision Micro-Irrigation',
      native_range: 'Global eco-upcycling and resource conservation',
      active_compounds: ['0W Electricity Consumption', 'Micro-drop Precision Rate', 'Deep Root Hydration', '85% Water Conservation'],
      soil_ph: '6.0 - 7.5',
      ideal_temp: '15°C - 40°C',
      pot_size: '1.5L - 5L plastic bottles suspended 20-30cm above soil'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Mount IV Tube to Bottle Cap', instruction: 'Puncture the bottle cap with a warm awl, insert the IV spike fitting, and seal with silicone sealant.' },
      { step: 2, title: 'Invert Bottle and Insert Soil Emitter', instruction: 'Hang inverted bottle above planter and insert the delivery needle deep into the active root ball.' },
      { step: 3, title: 'Calibrate Roller Clamp Flow Rate', instruction: 'Dial flow rate to 1 drop every 12 seconds to supply steady sub-surface hydration for 4 days.' }
    ],
    faqs: [
      { question: 'Will sediment clog the fine IV tubing?', answer: 'Use clean filtered tap water or place a small cotton ball inside the cap to filter out fine debris.' },
      { question: 'How long does 1.5 liters last?', answer: 'At 1 drop per 12 seconds, 1.5 liters waters continuously for 72 to 96 hours (3-4 days).' }
    ],
    monetization_tips: ['Assemble 5-pack DIY Gravity Drip Kits ($4-$6) and bundle them with office desk plant sales.'],
    tags: ['Drip Irrigation', 'Recycled PET Bottle', 'IV Tubing', 'Water Saving', 'Vacation Plant Care']
  },

  'recycle-04': {
    common_name: 'Vertical Vermiculture Garden Tower (Upcycled 220L Plastic Drum)',
    aliases: ['Vermicompost Tower', 'Recycled Drum Planter', '50-Pocket Worm Tower'],
    description: 'Transform an industrial 220L plastic drum into a 50-pocket vertical garden tower with a perforated central worm chute. Red worms process kitchen food scraps into rich living vermicompost distributed directly to plant roots.',
    quick_answer: 'Grow 50 plants vertically on less than 1m² of patio space. Internal red wiggler colony recycles kitchen food scraps directly into natural organic fertilizer.',
    growth_time: '1 day fabrication and pocket forming',
    seasonality: {
      north: 'Produces fresh salads year-round; worms burrow deep into core during cold winters',
      central: 'Tower shape prevents root inundation during heavy seasonal downpours',
      south: 'Extremely high year-round harvest of fresh organic greens and herbs',
      best_months: [1, 2, 3, 4, 8, 9, 10, 11, 12]
    },
    botanical_details: {
      family: 'Permaculture / Vermiculture Urban Agriculture',
      native_range: 'Circular closed-loop urban agriculture innovation',
      active_compounds: ['Living Humic Vermicompost', 'Nitrogen-Fixing Microbes', 'Closed-Loop Circularity', '5x Vertical Yield Multiplier'],
      soil_ph: '6.5 - 7.2',
      ideal_temp: '22°C - 33°C',
      pot_size: '220L drum (1m tall, 60cm diameter, 50 planting pockets)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Cut and Heat-Form 50 Planter Pockets', instruction: 'Make horizontal 12cm slits around drum, warm with heat gun, and push inward to create flared planting cups.' },
      { step: 2, title: 'Mount Central 160mm Perforated PVC Worm Chute', instruction: 'Drill 8mm holes along a central 160mm PVC pipe for earthworms to migrate through into the surrounding soil.' },
      { step: 3, title: 'Load Potting Mix & Inoculate Red Worms', instruction: 'Fill soil around pipe, introduce 500g of red wiggler worm starter colony into central tube, and begin feeding kitchen scraps.' }
    ],
    faqs: [
      { question: 'Will earthworms escape onto the patio?', answer: 'Earthworms are photophobic; they stay entirely within the damp, dark interior soil matrix and never venture out.' },
      { question: 'How much produce does one tower yield?', answer: 'A 50-pocket tower harvests 8-12kg of clean organic salads, herbs, and leafy greens each month on a continuous rotation.' }
    ],
    monetization_tips: ['Fabricate and deliver finished garden towers to rooftop homeowners ($45-$80 each) and supply live red worm starter cultures.'],
    tags: ['Vermiculture Tower', 'Red Wiggler Worms', '220L Drum Upcycling', 'Circular Permaculture', 'Rooftop Farm']
  },

  'recycle-05': {
    common_name: 'Organic Botanical Bio-Pesticide (Garlic-Chili-Ginger Alcohol Tincture)',
    aliases: ['Garlic Chili Bio-Pesticide', 'Organic Plant Spray', 'Zero-Chemical Pest Shield'],
    description: 'Artisan cold extraction of pungent Allicin, Capsaicin, and Gingerol from raw garlic, hot chili peppers, and ginger steeped in 45-degree rice spirit. Knocks down mealybugs, thrips, and aphids without toxic synthetic residues.',
    quick_answer: 'Safe natural pest barrier for balcony gardens. Destroys soft-bodied insect pests while remaining completely safe around children and household pets.',
    growth_time: '15 days alcohol maceration',
    seasonality: {
      north: 'Apply most heavily during humid spring aphid surges (February - April)',
      central: 'Controls thrips and spider mites through dry summer spells',
      south: 'Provides dependable four-season biological pest protection for city gardens',
      best_months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    },
    botanical_details: {
      family: 'Botanical Pesticide / Biochemical Protection',
      native_range: 'Traditional Vietnamese organic agriculture practice',
      active_compounds: ['Allicin (Antifungal & Antibacterial)', 'Capsaicin (Mucosal Irritant to Insect Pests)', 'Gingerol (Repels Beetles)', '100% Biodegradable Residue'],
      soil_ph: 'Neutral impact on soil biology; degrades into organic nutrients',
      ideal_temp: 'Store in cool pantry at 20°C - 30°C',
      pot_size: 'Glass jar or 5L jug for steeping extract'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Mince Ingredients at 1:1:1 Ratio', instruction: 'Crush 1kg dried garlic + 1kg spicy fresh chilies + 1kg mature ginger roots in mortar or food processor.' },
      { step: 2, title: 'Steep in 45-degree Rice Spirit', instruction: 'Transfer to glass carboy, cover with 3 liters of 45-degree distilled rice alcohol, seal and steep for 15 days.' },
      { step: 3, title: 'Dilute and Spray with Biodegradable Surfactant', instruction: 'Mix 20ml strained extract + 2 liters water + 5ml organic soap surfactant; mist leaf surfaces thoroughly at dawn.' }
    ],
    faqs: [
      { question: 'Is this spray harmful to dogs or cats?', answer: 'Ingredients are purely edible kitchen culinary staples. It causes mild eye tearing if directly contacted, with zero chemical toxicity.' },
      { question: 'How long does the bottled concentrate keep?', answer: 'Stored in sealed amber bottles in a dark pantry, the alcohol extract remains potent for 1 to 2 years.' }
    ],
    monetization_tips: ['Bottle ready-to-use 500ml organic spray bottles for balcony gardeners ($3-$4) and sell 250ml pure concentrate refills.'],
    tags: ['Bio-Pesticide', 'Garlic Chili Ginger', 'Mealybug Control', 'Pet Safe', 'Zero Chemicals']
  },

  'culinary-02': {
    common_name: 'Color-Changing Butterfly Pea Flower Antioxidant Elixir',
    aliases: ['Butterfly Pea Citrus Tea', 'Color Changing Tea', 'Anthocyanin Elixir'],
    description: 'Artisanal tea brewed from freshly picked balcony butterfly pea blossoms. The intense sapphire-blue infusion transforms into radiant magenta upon contact with natural citric acid from fresh calamondin and raw honey.',
    quick_answer: 'Packed with potent anthocyanin antioxidants that fight free radicals, enhance eyesight, and rejuvenate skin elasticity. Transforms colors before your eyes!',
    growth_time: '10 minutes infusion time',
    seasonality: {
      north: 'Served warm in winter; chilled with crushed ice for summer refreshment',
      central: 'Beloved soothing herbal cooler across Central Vietnam',
      south: 'Trending natural detox drink in urban cafes',
      best_months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    },
    botanical_details: {
      family: 'Nutraceutical / Botanical Infusion',
      native_range: 'Cultivated in home gardens throughout tropical Vietnam',
      active_compounds: ['Anthocyanins (10x antioxidant strength of Vitamin C)', 'Bioflavonoids', 'Proanthocyanidins (Collagen Protection)'],
      soil_ph: 'Organic blossoms harvested from chemical-free home trellises',
      ideal_temp: 'Brew at 85°C - 90°C',
      pot_size: 'Clear glass teapot to showcase color transition'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Harvest Fresh Morning Blossoms', instruction: 'Pick 5-8 freshly opened butterfly pea flowers at dawn, remove green calyxes, and rinse gently in cold water.' },
      { step: 2, title: 'Steep for Deep Sapphire Hue', instruction: 'Place blossoms into glass teapot, pour 250ml 90°C hot water, and steep for 5-7 minutes until sapphire blue.' },
      { step: 3, title: 'Add Citrus to Trigger Color Shift', instruction: 'Stir in 1-2 spoons of raw honey, squeeze half a fresh lime or calamondin, and watch the liquid transform into vibrant purple.' }
    ],
    faqs: [
      { question: 'Why does butterfly pea tea change color with lime?', answer: 'Natural anthocyanin pigments alter molecular shape based on pH: blue in neutral water, shifting to vibrant magenta in citric acid.' },
      { question: 'Can I drink this tea daily?', answer: 'Drinking 3-5 flowers daily supports deep sleep, ocular health, and glowing skin; avoid exceeding 10 flowers daily.' }
    ],
    monetization_tips: ['Freeze-dry balcony-grown flowers in 50g glass jars ($3-$5) and offer bottled ready-to-drink purple tea in cafes.'],
    tags: ['Butterfly Pea Tea', 'Color Changing', 'Anthocyanin', 'Anti-Aging', 'Vision Health']
  },

  'culinary-03': {
    common_name: 'Southern Vietnamese Cooling Herbal Detox Infusion (Mia Lau La Dua)',
    aliases: ['Nuoc Sam Mia Lau', 'Southern Vietnamese Detox Drink', 'Cooling Herb Infusion'],
    description: 'Traditional Southern Vietnamese folk cooling recipe simmered with purple sugarcane, pandan leaves, cogon grass roots (re tranh), and plantain herb. Flushes toxins via gentle diuresis and cools internal body heat.',
    quick_answer: 'Classic Saigon street-side cooling tea. Lightly sweet from simmered sugarcane, aromatic with pandan leaves, and deeply soothing for liver and kidney detox.',
    growth_time: '1 hour gentle simmering',
    seasonality: {
      north: 'Ideal cooling relief during scorching summer heatwaves (May - August)',
      central: 'Quenches thirst during blistering dry foehn winds',
      south: 'Quintessential daily street beverage across Saigon all year round',
      best_months: [3, 4, 5, 6, 7, 8, 9]
    },
    botanical_details: {
      family: 'Traditional Herbal Cooling Drinks',
      native_range: 'Southern Vietnamese folk medicinal cuisine',
      active_compounds: ['Arundoin (Natural Diuretic from Cogon Root)', 'Pandan Chlorophyll', 'Natural Sucrose & Minerals from Sugarcane'],
      soil_ph: 'Fresh harvested natural herbs washed free of loam',
      ideal_temp: 'Serve warm or chilled over ice (10°C - 15°C)',
      pot_size: '5-10 liter stainless steel stockpot'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Split Sugarcane and Wash Cogon Roots', instruction: 'Split 2 joints of purple sugarcane into thin batons to line pot bottom; wash 50g cogon grass roots and tie into neat bundles.' },
      { step: 2, title: 'Simmer and Add Fragrant Pandan Leaves', instruction: 'Cover with 3 liters of water, simmer on gentle heat for 45 minutes, then add 5 knotted pandan leaves for the final 10 minutes.' },
      { step: 3, title: 'Strain Clear and Sweeten with Rock Sugar', instruction: 'Discard botanical solids, stir in 50g organic yellow rock sugar, cool, bottle, and chill for 2-3 days.' }
    ],
    faqs: [
      { question: 'Why line the pot bottom with split sugarcane?', answer: 'Split sugarcane imparts deep natural sweetness and acts as a barrier preventing delicate herbal roots from scorching on pot metal.' },
      { question: 'Does this drink reduce liver heat?', answer: 'Cogon grass root and plantain herb promote active renal excretion, lowering heat accumulation and clearing complexion.' }
    ],
    monetization_tips: ['Bottle sterilized 330ml bottles ($0.80-$1.20) for farmers markets and sell dried herbal ingredient bundles ($2/bag).'],
    tags: ['Nuoc Sam Mia Lau', 'Liver Detox', 'Summer Cooling', 'Fragrant Pandan', 'Cogon Grass Root']
  },

  'culinary-04': {
    common_name: 'Artisan Northwest Highland Forest Spice Salt (Mac Khen Hat Doi)',
    aliases: ['Northwest Herb Salt', 'Cham Cheo Spice Salt', 'Wild Highland Seasoning'],
    description: 'Iconic wild spice blend from the high Northwest mountain forests: stone-ground roasted Mac Khen peppercorns, charcoal-toasted wild Doi seeds, mountain bird-eye chilies, and hand-toasted sea salt.',
    quick_answer: 'Signature Northwest spice seasoning. Intoxicating aromatic camphor from roasted wild Doi seeds combined with mild tongue-tingling numbing from Mac Khen pepper.',
    growth_time: '30 minutes artisan roasting and stone grinding',
    seasonality: {
      north: 'Essential warming condiment for winter barbecues in mountain villages',
      central: 'Pairs exceptionally with poached hill-tribe chicken and wild game',
      south: 'Highly sought-after artisan delicacy among Southern food enthusiasts',
      best_months: [1, 2, 9, 10, 11, 12]
    },
    botanical_details: {
      family: 'Indigenous Highland Spice Blend',
      native_range: 'Old-growth mountain canopies of Dien Bien, Son La, and Lai Chau',
      active_compounds: ['Limonene and Phellandrene (Mild Tongue Numbing)', 'Wild Doi Camphor Aroma', 'Capsaicin from Mountain Chilies'],
      soil_ph: '100% pure wild harvest with zero MSG or chemical preservatives',
      ideal_temp: 'Store in airtight jars at dry room temperature',
      pot_size: '150g - 250g bamboo containers or glass spice jars'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Toast Wild Doi Seeds and Mac Khen', instruction: 'Toast 3-5 wild Doi seeds over hot coals until fragrant and cracked; roast Mac Khen peppercorns over low heat for 3 minutes.' },
      { step: 2, title: 'Dry Roast Sea Salt and Chili Flakes', instruction: 'Pan-roast coarse sea salt with dried chilies and chiffonade lime leaves in cast-iron skillet until crisp.' },
      { step: 3, title: 'Coarse Stone Mortar Grinding', instruction: 'Pound mixture in a granite mortar into coarse textured granules (avoid fine powder to preserve essential oil pockets).' }
    ],
    faqs: [
      { question: 'Why are wild Doi seeds called Northwest Black Gold?', answer: 'Wild Doi trees grow wild in ancient mountain canopies for decades before yielding precious, deeply aromatic spice pods.' },
      { question: 'What dishes does this salt best accompany?', answer: 'Sublime with poached free-range chicken, grilled river fish, roast pork, boiled bamboo shoots, and fresh orchard fruits.' }
    ],
    monetization_tips: ['Package 200g artisan spice jars ($3-$5 each) for specialty food stores and create premium holiday gift boxes.'],
    tags: ['Wild Forest Salt', 'Mac Khen Peppercorn', 'Hat Doi Seed', 'Northwest Seasoning', 'Stone Ground']
  },

  'culinary-05': {
    common_name: 'Probiotic Wild Docynia & Chrysanthemum Fermented Vinegar',
    aliases: ['Tao Meo Vinegar', 'Chrysanthemum Fruit Vinegar', 'Probiotic Herbal Vinegar'],
    description: 'Bio-fermentation of wild Northwest highland docynia (Tao Meo) fruits with organic chrysanthemum blossoms and live mother of vinegar (Scoby). Loaded with live acetic acid enzymes supporting healthy digestion and lipid balance.',
    quick_answer: 'Raw probiotic fruit vinegar with pleasant floral aroma and bright fruity tartness. Sip with warm water and raw honey after meals to stimulate digestion.',
    growth_time: '30-45 days biological fermentation',
    seasonality: {
      north: 'Brew during wild Tao Meo mountain harvest season (August - October)',
      central: 'Refreshing acidifying dressing for summer salads and dipping sauces',
      south: 'Popular daily morning wellness tonic for metabolic health',
      best_months: [8, 9, 10, 11]
    },
    botanical_details: {
      family: 'Probiotic Bio-Fermentation / Functional Vinegar',
      native_range: 'High-altitude forests of Mu Cang Chai, Yen Bai & Son La',
      active_compounds: ['Living Acetic Acid Bacteria', 'Gut-Friendly Enzymes', 'Docynia Polyphenols', 'Chrysanthemum Bioflavonoids'],
      soil_ph: 'Naturally fermented vinegar pH 3.0 - 3.5',
      ideal_temp: 'Ferment at 22°C - 30°C in dark ventilated pantry',
      pot_size: '3-5L wide-mouth glass carboys covered with muslin cloth'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Prepare Wild Docynia & Dried Chrysanthemum', instruction: 'Halve 1.5kg wild Tao Meo fruits keeping seeds intact; rinse 30g dried organic chrysanthemum flowers in boiling water.' },
      { step: 2, title: 'Combine with Scoby and Rock Sugar Solution', instruction: 'Layer fruits and flowers into glass jar, pour warm rock sugar solution (200g sugar + 2L water), and float vinegar mother.' },
      { step: 3, title: 'Cover with Muslin Cloth for Aerobic Ferment', instruction: 'Cover opening with 2 layers of breathable muslin, ferment undisturbed in dark pantry for 30-45 days until golden clear.' }
    ],
    faqs: [
      { question: 'Is the white film on top of the vinegar mold?', answer: 'No, that is the living cellulose mother of vinegar (Scoby), confirming active colony proliferation of beneficial bacteria.' },
      { question: 'How is Tao Meo vinegar consumed for wellness?', answer: 'Stir 1-2 spoons into a warm glass of water with 1 spoon raw honey, drinking 30 minutes after breakfast to aid lipid metabolism.' }
    ],
    monetization_tips: ['Bottle 500ml artisan fermented docynia vinegar ($5-$8) and sell live starter Scoby cultures to home fermentation crafters.'],
    tags: ['Docynia Vinegar', 'Tao Meo', 'Chrysanthemum', 'Live Probiotic', 'Metabolic Health']
  },

  'forest-02': {
    common_name: 'Cat Tien National Park Sanctuary (UNESCO Biosphere Reserve)',
    aliases: ['Cat Tien Primary Forest', 'Cat Tien National Park', 'Bau Sau Wetland Reserve'],
    description: "UNESCO World Biosphere Reserve covering 71,920 hectares (719,200,000 m²). The premier green lung of Southern Vietnam, harboring the critically endangered Siamese crocodiles of Bau Sau Lake, wild Asian elephants, and centennial giant Tung trees.",
    quick_answer: 'Immense tropical lowland rainforest sanctuary across Dong Nai, Lam Dong, and Binh Phuoc. Mint 10,000 m² (1 hectare) lots when physically present in the reserve.',
    growth_time: 'Perpetual primeval ecosystem',
    seasonality: {
      north: 'Major winter pilgrimage for northern nature and eco-tourism enthusiasts',
      central: 'Vital reservoir of Indochinese tropical biodiversity',
      south: 'Dry season (December - May) is prime time for wildlife spotting and trekking',
      best_months: [12, 1, 2, 3, 4, 5]
    },
    botanical_details: {
      family: 'Tropical Lowland Evergreen Rainforest',
      native_range: 'Spans Dong Nai, Lam Dong, and Binh Phuoc provinces',
      active_compounds: ['1,610 Vascular Plant Species', '400-Year-Old Giant Tung Trees', 'International Ramsar Bau Sau Wetland', 'Massive Regional Carbon Sink'],
      soil_ph: '5.5 - 6.5 (Rich basalt red loam and ancient alluvial terraces)',
      ideal_temp: '22°C - 34°C',
      pot_size: '71,920 hectares core sanctuary (10,000 m² per conservation NFT)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Visit Sanctuary & Enable Device GPS', instruction: 'Travel to Cat Tien National Park (within 25km radius from forest center). Enable GPS on your phone.' },
      { step: 2, title: 'Verify On-Site GPS via Web3 Sandbox', instruction: 'Press "Verify Forest GPS Location". System calculates Haversine distance and grants 24-hour Check-in Pass.' },
      { step: 3, title: 'Mint 10,000 m² Cat Tien Forest Lot NFT', instruction: 'Sign transaction to permanently record your conservation lot number on the blockchain.' }
    ],
    faqs: [
      { question: 'How many NFTs can be minted for Cat Tien?', answer: 'Each NFT represents 10,000 m² (1 hectare). With 71,920 hectares total, supply is capped at exactly 71,920 NFTs.' },
      { question: 'What makes Bau Sau Lake in Cat Tien famous?', answer: 'Bau Sau is Vietnam’s 2nd International Ramsar Wetland, successfully reviving the endangered freshwater Siamese crocodile population.' }
    ],
    monetization_tips: ['Holders earn digital eco-conservation credentials and receive discounts on night safari wildlife watching excursions.'],
    tags: ['National Park', 'Cat Tien', 'Bau Sau', 'Siamese Crocodile', 'UNESCO Biosphere', 'Dong Nai']
  },

  'forest-03': {
    common_name: 'Phong Nha - Ke Bang National Park (UNESCO World Natural Heritage)',
    aliases: ['Phong Nha Sanctuary', 'Phong Nha Ke Bang National Park', 'Ancient Karst Forest'],
    description: "UNESCO World Natural Heritage site encompassing 123,326 hectares (1,233,260,000 m²). The oldest 400-million-year-old limestone karst biome in Asia, cradling Son Doong—the largest natural cave on Earth—and 500-year-old calocedrus forests.",
    quick_answer: 'Globally celebrated subterranean and rainforest sanctuary in Quang Binh. Allocation of 10,000 m² lots verifiable only via physical GPS presence in the park zone.',
    growth_time: '400-million-year-old Karst geological biome',
    seasonality: {
      north: 'World-class expedition destination for adventurers globally',
      central: 'Ideal exploration window from March to August during dry months',
      south: 'Premier adventure and speleological destination in Vietnam',
      best_months: [3, 4, 5, 6, 7, 8]
    },
    botanical_details: {
      family: 'Limestone Karst Primeval Ecosystem',
      native_range: 'Bo Trach and Minh Hoa districts, Quang Binh province',
      active_compounds: ['Son Doong Largest Cave on Earth', '500-Year-Old Calocedrus rupestris Forest', '400-Million-Year Geological Museum', '2,900+ Vascular Flora Species'],
      soil_ph: '6.8 - 7.8 (Mildly alkaline limestone weathered soil)',
      ideal_temp: '18°C - 28°C outside (caves stay 20°C year-round)',
      pot_size: '123,326 hectares World Heritage site (10,000 m² per conservation NFT)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Visit Phong Nha & Turn On Satellite GPS', instruction: 'Travel to Phong Nha - Ke Bang (within 30km radius from park center). Turn on satellite GPS.' },
      { step: 2, title: 'Verify Location in World Heritage Zone', instruction: 'Press "Verify Forest GPS Location" on Web3 Sandbox to claim a 24-hour verifiable Check-in Pass.' },
      { step: 3, title: 'Mint 10,000 m² Heritage Lot NFT', instruction: 'Confirm cryptographic proof of presence and mint 1 hectare of Phong Nha primeval conservation land on-chain.' }
    ],
    faqs: [
      { question: 'Why was Phong Nha recognized twice by UNESCO?', answer: 'First in 2003 for outstanding global geological and geomorphological values, and second in 2015 for terrestrial biodiversity and ecosystems.' },
      { question: 'What is the maximum NFT lot supply?', answer: 'Covering 123,326 hectares, the maximum lot supply is capped at 123,326 NFTs (1 ha per lot).' }
    ],
    monetization_tips: ['NFT holders receive priority booking perks for cave expeditions and support conservation patrols in buffer zones.'],
    tags: ['UNESCO Heritage', 'Phong Nha Ke Bang', 'Son Doong', 'Giant Caves', 'Ancient Karst', 'Quang Binh']
  },

  'forest-04': {
    common_name: 'Hoang Lien National Park Sanctuary (Roof of Indochina Biome)',
    aliases: ['Hoang Lien National Park', 'Fansipan Alpine Forest', 'Hoang Lien Sa Pa Sanctuary'],
    description: "Roof of Indochina Fansipan Peak (3,143m) spanning 29,845 hectares (298,450,000 m²). ASEAN Heritage Park conserving centennial Rhododendron cloud forests, rare Himalayan yew trees, and unique sub-alpine montane ecosystems.",
    quick_answer: 'Sub-alpine cloud forest and alpine peak biome in Sa Pa. Mint 10,000 m² conservation lots when trekking within the park boundaries.',
    growth_time: 'Ancient sub-alpine temperate cloud forest',
    seasonality: {
      north: 'Peak rhododendron blooming season from February to April; winter frost and snowfall',
      central: 'Most distinctive high-altitude alpine ecosystem in Indochina',
      south: 'Dream trekking pilgrimage for outdoor adventurers',
      best_months: [2, 3, 4, 9, 10, 11]
    },
    botanical_details: {
      family: 'High Mountain Alpine & Subtropical Cloud Forest',
      native_range: 'Hoang Lien Son mountain range across Sa Pa (Lao Cai) and Than Uyen (Lai Chau)',
      active_compounds: ['Mount Fansipan Peak (3,143m)', '30 Endemic Rhododendron Species', 'Rare Himalayan Yew (Taxus wallichiana)', '2,000+ Highland Plant Species'],
      soil_ph: '4.5 - 5.5 (Acidic alpine humus and peat soils)',
      ideal_temp: '5°C - 20°C (drops below 0°C with winter snow)',
      pot_size: '29,845 hectares alpine reserve (10,000 m² per conservation NFT)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Visit Sa Pa / Hoang Lien & Enable GPS', instruction: 'Travel to Hoang Lien National Park (within 20km radius from park center). Turn on smartphone GPS.' },
      { step: 2, title: 'Verify On-Site GPS via Web3 Sandbox', instruction: 'Press "Verify Forest GPS Location" to receive an authenticated 24-hour Check-in Pass.' },
      { step: 3, title: 'Mint 10,000 m² Alpine Forest Lot NFT', instruction: 'Confirm on-chain transaction registering your 1 hectare conservation lot of Hoang Lien cloud forest.' }
    ],
    faqs: [
      { question: 'Why does Hoang Lien have so many rhododendrons?', answer: 'Between 1,500m and 3,000m altitude, persistent mountain mist creates an ideal cradle for over 30 endemic Rhododendron species.' },
      { question: 'What is the conservation lot quota?', answer: 'Covering 29,845 hectares, supply is capped at 29,845 NFTs (1 ha per lot).' }
    ],
    monetization_tips: ['Holders earn digital Roof of Indochina Conqueror badges and receive trekking perks in Sa Pa.'],
    tags: ['Hoang Lien Sa Pa', 'Fansipan', 'Rhododendron Forest', 'ASEAN Heritage Park', 'Alpine Biome']
  },

  'forest-05': {
    common_name: 'Con Dao National Park Sanctuary (Ramsar Marine & Forest Biome)',
    aliases: ['Con Dao National Park', 'Con Dao Ramsar Marine Reserve', 'Sea Turtle Sanctuary'],
    description: "International Ramsar Wetland covering 19,998 hectares (199,980,000 m²). Renowned island and marine sanctuary protecting pristine coral reefs, seagrass feeding beds of rare Dugongs, and Vietnam's largest sea turtle nesting grounds.",
    quick_answer: 'Protected island archipelago and marine coral sanctuary in Ba Ria - Vung Tau. Mint 10,000 m² marine-terrestrial conservation lots when on the island.',
    growth_time: 'Perpetual marine and island primeval ecosystem',
    seasonality: {
      north: 'Sacred spiritual and pristine eco-tourism paradise',
      central: 'Richest clear-water marine coral archipelago in Vietnam',
      south: 'Calmest seas and peak green sea turtle nesting from March to September',
      best_months: [3, 4, 5, 6, 7, 8, 9]
    },
    botanical_details: {
      family: 'Island & Marine Coral Reef Ramsar Wetland Ecosystem',
      native_range: 'Con Dao Archipelago, Ba Ria - Vung Tau province',
      active_compounds: ['Largest Sea Turtle Nesting Ground in Vietnam', 'Dugong Seagrass Beds', '360 Pristine Coral Reef Species', 'Island Mangrove Biome'],
      soil_ph: '7.5 - 8.2 (Coastal coral sand and island feralit soil)',
      ideal_temp: '25°C - 32°C warm tropical maritime',
      pot_size: '19,998 hectares marine-terrestrial reserve (10,000 m² per conservation NFT)'
    },
    how_to_grow_steps: [
      { step: 1, title: 'Visit Con Dao Islands & Enable GPS', instruction: 'Travel to Con Dao Archipelago (within 15km radius from island center). Turn on satellite GPS.' },
      { step: 2, title: 'Verify On-Site GPS at Con Dao', instruction: 'Press "Verify Forest GPS Location" on Web3 Sandbox to claim an authenticated 24-hour Check-in Pass.' },
      { step: 3, title: 'Mint 10,000 m² Island Marine Lot NFT', instruction: 'Sign transaction to permanently record your 1 hectare sea turtle conservation lot on the blockchain.' }
    ],
    faqs: [
      { question: 'Why is Con Dao recognized as an International Ramsar site?', answer: 'Con Dao is Vietnam’s 6th Ramsar site due to its exceptional marine biodiversity, coral ecosystems, and strictly protected sea turtle beaches.' },
      { question: 'What is the maximum NFT quota for Con Dao?', answer: 'Encompassing 19,998 hectares, the maximum supply is capped at exactly 19,998 NFTs.' }
    ],
    monetization_tips: ['Holders receive Sea Turtle Guardian credentials and special access to guided hatchling release excursions.'],
    tags: ['Con Dao', 'National Park', 'Ramsar Wetland', 'Sea Turtle Nesting', 'Dugong Sanctuary', 'Marine Reserve']
  },

  // Milestone 4 Translations (space-06..10, recycle-06..10, culinary-06..10, forest-06..10)
  'space-06': {
      "common_name": "Rooftop Pergola Fruiting Vine Architectural System",
      "aliases": [
          "Rooftop Grape Pergola",
          "Rooftop Trellis Architecture",
          "Multi-Purpose Balcony Pergola"
      ],
      "description": "An architectural engineering blueprint designed to withstand category-8 winds, optimizing west-facing shading to lower home temperatures by up to 4°C while delivering heavy harvests of climbing fruits.",
      "quick_answer": "Anchors hot-dip galvanized steel frames into structural concrete beams with 3mm stainless steel cables for urban storm resilience.",
      "growth_time": "1-2 days construction; full green canopy coverage in 45-60 days",
      "seasonality": {
          "north": "Plant climbing vines in early spring (Feb-Mar) or early autumn (Aug-Sep)",
          "central": "Trim and lower upper vine foliage before typhoons in Oct-Nov",
          "south": "Provides cooling sunshade over corrugated metal roofs year-round",
          "best_months": [
              2,
              3,
              4,
              8,
              9,
              10
          ]
      },
      "botanical_details": {
          "family": "Pergola Architectural & Botanical Vine Integration",
          "native_range": "Urban Climate-Resilient Architecture (Vietnam)",
          "active_compounds": [
              "40x40x1.4mm Hot-Dip Galvanized Steel Frame",
              "UV-Resistant Stainless Cables",
              "Sub-Irrigated Reservoirs",
              "4°C Thermal Shading Barrier"
          ],
          "soil_ph": "6.0 - 6.8",
          "ideal_temp": "22°C - 38°C High Heat Tolerance",
          "pot_size": "100L composite planters or structural rooftop planters"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Anchor Support Posts to Concrete Beams",
              "instruction": "Drill stainless 304 expansion bolts deep into load-bearing roof beams."
          },
          {
              "step": 2,
              "title": "Assemble Frame and Tension Cables",
              "instruction": "Erect 2.2m-2.4m steel posts and weave 20x20cm grid cables with turnbuckles."
          },
          {
              "step": 3,
              "title": "Position Planters and Train Vines",
              "instruction": "Place fruit planters (grapes, passion fruit) and train shoots along guide cables."
          }
      ],
      "faqs": [
          {
              "question": "Is the pergola vulnerable to lightning or severe storms?",
              "answer": "The open grid allows winds to pass freely, and the framework includes standard grounding rods."
          },
          {
              "question": "What does the NFT Blueprint include?",
              "answer": "Complete CAD structural drawings, bill of materials, and step-by-step DIY assembly video."
          }
      ],
      "monetization_tips": [
          "Offer turnkey rooftop pergola construction packages for urban townhouses."
      ],
      "tags": [
          "Rooftop",
          "Pergola Vines",
          "Heat Shield",
          "Green Architecture",
          "Blueprint"
      ]
  },

  'space-07': {
      "common_name": "Townhouse Skylight Atrium Micro-Oasis Blueprint",
      "aliases": [
          "Atrium Garden",
          "Tropical Skylight Oasis",
          "Townhouse Lightwell Garden"
      ],
      "description": "Passive stack-ventilation (chimney effect) architectural blueprint for 2m²-6m² townhouse atriums, combining shade-tolerant tropical foliage and humidity-retaining moss to filter indoor pollutants.",
      "quick_answer": "Combines sub-gravel pumice drainage with a scheduled 4000K full-spectrum grow light (8 hrs/day) for lush indoor growth.",
      "growth_time": "1 day setup; plants establish deep root systems within 3 weeks",
      "seasonality": {
          "north": "Thrives year-round in temperature-moderated indoor interiors",
          "central": "Maintains lush humidity during hot dry foehn wind months",
          "south": "Evergreen vibrancy across wet and dry seasons alike",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Indoor Atrium & Shade-Tolerant Ecological Architecture",
          "native_range": "Urban Eco-Interior Design",
          "active_compounds": [
              "Thermal Chimney Airflow Induction",
              "40W Sun-Spectrum LED Grow Lights",
              "Natural Cobblestone Humidity Buffer",
              "Negative Ion Dust Scavenging"
          ],
          "soil_ph": "5.5 - 6.5",
          "ideal_temp": "20°C - 30°C indoor room comfort",
          "pot_size": "Recessed floor planters or 40cm composite containers"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Waterproof Floor and Base",
              "instruction": "Apply dual-layer polyurethane waterproofing membrane and non-woven geotextile."
          },
          {
              "step": 2,
              "title": "Install Pumice Bed and Media",
              "instruction": "Lay 10cm pumice stone base topped with fermented coconut coir and perlite."
          },
          {
              "step": 3,
              "title": "Plant Foliage and Living Moss",
              "instruction": "Center canopy foliage (Philodendron, Pachira) bordered by ferns and living moss cushions."
          }
      ],
      "faqs": [
          {
              "question": "Will plants survive with limited natural skylight?",
              "answer": "Yes, the engineered 4000K grow light provides sufficient PAR photons for perpetual vitality."
          },
          {
              "question": "Does the water reservoir breed mosquitoes?",
              "answer": "No, sub-drainage channels evacuate excess water within 15 minutes, leaving zero stagnant puddles."
          }
      ],
      "monetization_tips": [
          "Provide customized indoor green interior consultations for luxury homes and villas."
      ],
      "tags": [
          "Atrium",
          "Townhouse",
          "Tropical Foliage",
          "Passive Cooling",
          "Air Cleansing"
      ]
  },

  'space-08': {
      "common_name": "West-Facing Heat-Resistant Balcony Garden Architecture",
      "aliases": [
          "Heat Shield Balcony",
          "West Sun Balcony Garden",
          "Urban Xeriscape Loggia"
      ],
      "description": "A 3-layer living thermal barrier engineered for 40°C scorching afternoon sun on west-facing balconies. Combines drought-tolerant climbers, shading mid-tier shrubs, and ground-level herbs to reduce bedroom temperatures by 3-5°C.",
      "quick_answer": "Utilizes insulating terracotta planters, pine bark mulch, and drought-hardy bougainvillea and Indian ivy to block afternoon heat.",
      "growth_time": "4 hours installation; full cascading sun-curtain in 30 days",
      "seasonality": {
          "north": "Peak thermal shielding efficiency from May through August",
          "central": "Resilient against severe dry heat and solar radiation",
          "south": "Perpetual year-round solar protection for high-rise condos",
          "best_months": [
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10
          ]
      },
      "botanical_details": {
          "family": "Balcony Thermal Barrier & Xeriscape Urban Blueprint",
          "native_range": "Urban High-Rise Condominiums",
          "active_compounds": [
              "3-5°C Ambient Thermal Attenuation",
              "Heat-Dissipating Terracotta Planters",
              "Organic Pine Bark Moisture Armor",
              "15-20% AC Energy Savings"
          ],
          "soil_ph": "6.0 - 7.0",
          "ideal_temp": "25°C - 42°C High Thermal Tolerance",
          "pot_size": "60cm terracotta troughs or 35cm deep composite planters"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Mount Anti-Drop Safety Brackets",
              "instruction": "Install powder-coated steel brackets rated for 60kg tightly against railing."
          },
          {
              "step": 2,
              "title": "Arrange 3-Tier Foliage Shield",
              "instruction": "Outer curtain of weeping ivy, mid-tier flowering bougainvillea, inner aromatic herbs."
          },
          {
              "step": 3,
              "title": "Apply Pine Bark Moisture Barrier",
              "instruction": "Cover soil surface with a 3cm layer of sterilized pine bark to prevent root dehydration."
          }
      ],
      "faqs": [
          {
              "question": "Are railing planters safe during high-altitude wind gusts?",
              "answer": "Dual mechanical lock pins tested to withstand Category-9 storm gusts on 30+ story buildings."
          },
          {
              "question": "How much electricity does it save on air conditioning?",
              "answer": "Lowers wall surface temperatures, cutting air conditioning workload by approximately 15-20%."
          }
      ],
      "monetization_tips": [
          "Sell ready-to-mount west-facing thermal balcony kits to apartment residents."
      ],
      "tags": [
          "Apartment Balcony",
          "Heat Shield",
          "West Sun",
          "Bougainvillea",
          "Energy Saving"
      ]
  },

  'space-09': {
      "common_name": "360-Degree Rotating Vertical Garden Tower Blueprint",
      "aliases": [
          "Rotating Hydro Tower",
          "Vertical 360 Garden",
          "Space-Saving Salad Tower"
      ],
      "description": "Space-saving 360-degree rotating vertical tower blueprint allowing 45 leafy plants to receive uniform sunlight on tight 1.5m² loggias, integrated with a central vermicompost digestive core.",
      "quick_answer": "A 1.3m tall tower housing 45 planting pockets and a perforated central worm-feeding tube that turns kitchen scraps into rich root nutrients.",
      "growth_time": "2 hours assembly; leafy greens ready for continuous harvest in 25-30 days",
      "seasonality": {
          "north": "Lettuce and brassicas in autumn-winter; water spinach and amaranth in summer",
          "central": "Rotate tower 180 degrees daily for balanced sunlight distribution",
          "south": "Continuous four-season salad greens and aromatic culinary herbs",
          "best_months": [
              1,
              2,
              3,
              4,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Vertical Urban Agriculture & Vermiculture Integration",
          "native_range": "Urban Micro-Farming Blueprint",
          "active_compounds": [
              "45 Growing Pockets on 0.35m² Footprint",
              "Internal Scraps-Composting Worm Core",
              "150kg-Rated Stainless Steel Turntable",
              "Microbial Compost Tea Catcher"
          ],
          "soil_ph": "6.2 - 6.8",
          "ideal_temp": "18°C - 35°C",
          "pot_size": "60cm base diameter, 130cm height"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Assemble Turntable Base and Modules",
              "instruction": "Position ball-bearing swivel plate and stack interlocking food-grade PP tower tiers."
          },
          {
              "step": 2,
              "title": "Install Compost Core and Add Worms",
              "instruction": "Insert central perforated aerating pipe and inoculate with 300g Eisenia fetida worms."
          },
          {
              "step": 3,
              "title": "Fill Growing Media and Transplant",
              "instruction": "Pack media into tiers and insert 45 seedlings (lettuce, mint, basil) into outer pockets."
          }
      ],
      "faqs": [
          {
              "question": "Does decomposing kitchen waste smell bad?",
              "answer": "No, aerated vermicomposting decomposes food organically through aerobic worm digestion without foul odors."
          },
          {
              "question": "How much food does a single tower produce?",
              "answer": "Consistently provides 4-6 kg of fresh organic salad greens per month for a family of 3."
          }
      ],
      "monetization_tips": [
          "Fabricate modular rotating garden towers and sell organic starter seed bundles."
      ],
      "tags": [
          "Vertical Tower",
          "Vermiculture",
          "360 Rotation",
          "Compact Balcony",
          "Organic Salad"
      ]
  },

  'space-10': {
      "common_name": "Rooftop Permaculture Micro-Forest Ecosystem Architecture",
      "aliases": [
          "Rooftop Food Forest",
          "Rooftop Permaculture Oasis",
          "Micro-Forest System"
      ],
      "description": "A multi-layered permaculture food forest blueprint adapted for reinforced concrete rooftops. Harmoniously integrates dwarf fruit canopies, productive berry shrubs, creeping groundcover herbs, and rainwater bioswales.",
      "quick_answer": "Utilizes high-strength Plastic Cell drainage modules and ultra-lightweight volcanic perlite media to engineer a zero-leakage, 5-layer living forest on concrete rooftops.",
      "growth_time": "2 days construction; self-balancing ecological harmony established in 6 months",
      "seasonality": {
          "north": "Multi-tiered canopies protect root zones through winter cold and summer heat",
          "central": "Living mulch retention helps the forest thrive through dry summer droughts",
          "south": "Perpetual flowering and fruiting attracts pollinators and wild birds",
          "best_months": [
              2,
              3,
              4,
              8,
              9,
              10
          ]
      },
      "botanical_details": {
          "family": "Urban Rooftop Permaculture & Biodiversity Reserve",
          "native_range": "Sustainable Rooftop Urban Agroecology",
          "active_compounds": [
              "100% Anti-Root Plastic Cell Sub-Drainage Matrix",
              "Ultra-Lightweight Perlite-Expanded Clay Media",
              "15+ Companion Polyculture Plant Guilds",
              "Natural Rainwater Retention Layer"
          ],
          "soil_ph": "6.0 - 6.8",
          "ideal_temp": "20°C - 38°C",
          "pot_size": "Continuous corrugated or composite raised beds (45-60cm deep)"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Install Drainage Matrix and Filter Fabric",
              "instruction": "Cover slab with 30mm Plastic Cell interlocks and lay heavy-duty non-woven geotextile."
          },
          {
              "step": 2,
              "title": "Place Engineered Featherweight Media",
              "instruction": "Blend 40% fermented coco-peat, 30% perlite, 20% worm castings, 10% biochar to cut 60% load."
          },
          {
              "step": 3,
              "title": "Plant 5 Structural Canopy Tiers",
              "instruction": "Layer dwarf trees (guava, fig, lime), berry shrubs (chili, eggplant), and creeping mint groundcover."
          }
      ],
      "faqs": [
          {
              "question": "Will rooftop soil trees cause ceiling cracks or water leaks?",
              "answer": "Plastic Cell forms a continuous air gap separating roots from slab, preventing water retention damage."
          },
          {
              "question": "Does this forest require synthetic pesticide spraying?",
              "answer": "No, permaculture companion guilds attract predatory insects to naturally control pests."
          }
      ],
      "monetization_tips": [
          "Design luxury rooftop food forests for penthouses and eco-resort villas."
      ],
      "tags": [
          "Rooftop Forest",
          "Permaculture",
          "Plastic Cell",
          "Featherweight Soil",
          "Biodiversity"
      ]
  },

  'recycle-06': {
      "common_name": "DIY Stackable Tote Vermicomposting Urban Bin System",
      "aliases": [
          "DIY Worm Bin",
          "Balcony Vermiculture Tote",
          "Upcycled Kitchen Waste Worm System"
      ],
      "description": "An ingenious 3-tier vermicomposting bin upcycled from discarded plastic storage totes. Worms migrate upwards to feed on fresh kitchen scraps, leaving dense, pure casting gold and nutrient-rich worm tea below.",
      "quick_answer": "Stack 3 plastic totes, drill 5mm migration holes in the upper bins, and install a drainage spigot at the bottom to harvest organic microbial liquid gold.",
      "growth_time": "1 hour build; monthly harvests of rich black worm castings",
      "seasonality": {
          "north": "Insulate bin with extra shredded cardboard during cold northern winters",
          "central": "Place in shaded, breezy corners away from direct midday solar heat",
          "south": "Worms feed ravenously and double population every 60-90 days",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Vermiculture Circular Kitchen Waste Recycling",
          "native_range": "Circular Domestic Agroecology Invention",
          "active_compounds": [
              "Eisenia fetida & Perionyx excavatus Earthworms",
              "Worm Digestive Coelomic Enzymes",
              "Humic and Fulvic Rich Castings",
              "Zero Food Waste Footprint"
          ],
          "soil_ph": "6.8 - 7.2 neutral worm haven",
          "ideal_temp": "22°C - 30°C in cool ambient shade",
          "pot_size": "Set of three 50L upcycled storage totes"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Drill Ventilation and Migration Holes",
              "instruction": "Drill 5mm holes across bottoms of upper totes and 2mm breathing holes along lids."
          },
          {
              "step": 2,
              "title": "Install Drainage Spigot in Base Bin",
              "instruction": "Drill hole near bottom edge of base tote and fasten plastic tap with silicone washers."
          },
          {
              "step": 3,
              "title": "Prepare Bedding and Introduce Worms",
              "instruction": "Lay moist shredded cardboard bedding, introduce 500g worm colony, and add vegetable scraps."
          }
      ],
      "faqs": [
          {
              "question": "Will worms escape into the apartment at night?",
              "answer": "Worms are light-averse and thrive in moist bedding; if well-fed, they remain inside comfortably."
          },
          {
              "question": "What foods should be avoided in the bin?",
              "answer": "Avoid large quantities of citrus peels, onions, garlic, hot chili peppers, or oily animal meats."
          }
      ],
      "monetization_tips": [
          "Assemble ready-to-use DIY worm bins bundled with starter colonies and bedding."
      ],
      "tags": [
          "Vermiculture",
          "Worm Bin",
          "Upcycled Totes",
          "Kitchen Scraps",
          "Liquid Gold"
      ]
  },

  'recycle-07': {
      "common_name": "Capillary Action Cotton Wick Self-Irrigation System",
      "aliases": [
          "Cotton Wick Auto-Watering",
          "Zero-Power Capillary Irrigation",
          "Upcycled Fabric Irrigation"
      ],
      "description": "A zero-electricity, pressure-free self-watering invention powered purely by the capillary physics of braided upcycled cotton clothing. Roots sip water automatically on demand, eliminating over- and under-watering while traveling.",
      "quick_answer": "Braid discarded 100% cotton clothing strips into thick wicks; submerge one end in a recycled water bottle and insert the other deep into the plant root ball.",
      "growth_time": "15-minute setup; delivers continuous automatic moisture for 15-20 days",
      "seasonality": {
          "north": "Indispensable during Lunar New Year holidays and winter vacations",
          "central": "Saves delicate balcony foliage through severe summer dry spells",
          "south": "Maintains lush green houseplants with zero daily manual watering",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Capillary Physics & Upcycled Textile Hydration",
          "native_range": "Zero-Energy Urban Water Conservation Invention",
          "active_compounds": [
              "Capillary Fiber Hydraulic Lift",
              "0W Electricity Consumption",
              "85% Evaporation Loss Reduction",
              "Root Rot Prevention"
          ],
          "soil_ph": "Compatible with all potting media",
          "ideal_temp": "All ambient indoor and outdoor temperatures",
          "pot_size": "Suitable for pots from mini succulent bowls to 40cm planters"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Cut and Braid Cotton Strips",
              "instruction": "Cut discarded cotton t-shirts into 3cm wide strips and braid three strands tightly."
          },
          {
              "step": 2,
              "title": "Embed Wick into Root Ball",
              "instruction": "Use a chopstick to insert one wick end 10-15cm deep into the root zone."
          },
          {
              "step": 3,
              "title": "Submerge Wick in Water Jug",
              "instruction": "Drop other end to the bottom of a 5L-20L water bottle and cap loosely to prevent mosquitoes."
          }
      ],
      "faqs": [
          {
              "question": "Will natural cotton wicks rot over time in soil?",
              "answer": "Cotton wicks remain functional for 6-8 months, easily replaced with household textile scraps."
          },
          {
              "question": "Does the water reservoir need to be placed higher than the pot?",
              "answer": "No! Capillary suction naturally pulls water against gravity according to soil dryness."
          }
      ],
      "monetization_tips": [
          "Package aesthetic natural cotton braided wicks for indoor plant lovers."
      ],
      "tags": [
          "Self-Watering",
          "Cotton Wick",
          "Zero Electricity",
          "Travel Friendly",
          "Upcycled Fabric"
      ]
  },

  'recycle-08': {
      "common_name": "Anaerobic Fermented Fish Protein Organic Fertilizer Recipe",
      "aliases": [
          "DIY Fish Amino Fertilizer",
          "Odorless Fermented Fish Emulsion",
          "Bio-Fish Protein"
      ],
      "description": "A bio-fermentation process converting market fish scraps into concentrated amino acid plant food using beneficial EM microbes, sugarcane molasses, and pineapple enzymes. Odorless, potent, and rich in bio-available marine minerals.",
      "quick_answer": "Ferment 10kg fish offal anaerobically with 1L molasses, 200g EM microbes, and crushed pineapple for 30-45 days. Bromelain rapidly hydrolyzes proteins without foul odors.",
      "growth_time": "30-45 days fermentation; 1-year stable shelf life",
      "seasonality": {
          "north": "Summer heat completes fermentation in 25 days; winter takes 45 days",
          "central": "Store in dry shelter protected from heavy rainwater intrusion",
          "south": "Warm tropical temperatures optimize microbial enzyme activity year-round",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Bio-Fermentation & Marine Waste Upcycling",
          "native_range": "Organic Bio-Fertilizer Formulation",
          "active_compounds": [
              "Short-Chain Free Amino Acids (Peptides)",
              "Lactobacillus & Yeast Probiotic Consortia",
              "Marine Zinc, Calcium, and Trace Minerals",
              "Papain & Bromelain Proteolytic Enzymes"
          ],
          "soil_ph": "Concentrate pH 4.0 - 4.5 (Diluted 1:500 neutralizes to pH 6.5)",
          "ideal_temp": "25°C - 35°C optimal fermentation",
          "pot_size": "20L - 50L sealed plastic barrels with rubber airtight gasket"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Chop Scraps and Ripe Pineapple",
              "instruction": "Chop fresh market fish offal and mix with crushed ripe pineapple to introduce bromelain."
          },
          {
              "step": 2,
              "title": "Blend Molasses and Inoculant",
              "instruction": "Dissolve EM microbial inoculant into molasses water and pour thoroughly over fish scraps."
          },
          {
              "step": 3,
              "title": "Seal Container and Vent Periodically",
              "instruction": "Lock lid with airtight seal and release carbon dioxide pressure every 5 days."
          }
      ],
      "faqs": [
          {
              "question": "Will my neighbors complain about smelly fish odors?",
              "answer": "Anaerobic fermentation with molasses and pineapple creates a mild sweet-sour aroma resembling fermented pickles."
          },
          {
              "question": "What is the correct dilution ratio for feeding plants?",
              "answer": "Dilute filtered liquid 1:500 for soil drenching, or 1:1000 for early morning foliar misting."
          }
      ],
      "monetization_tips": [
          "Collect seafood market offal and bottle premium organic fish amino acid fertilizers."
      ],
      "tags": [
          "Fish Amino Acid",
          "Organic Fertilizer",
          "Upcycled Fish Offal",
          "EM Microbes",
          "Bio-Enzymes"
      ]
  },

  'recycle-09': {
      "common_name": "Sub-Irrigated Bucket Planter (SIP) Upcycled Container System",
      "aliases": [
          "DIY SIP Bucket",
          "Self-Watering Paint Pail",
          "Upcycled Sub-Irrigated Planter"
      ],
      "description": "Upcycles discarded 18L-20L paint pails into heavy-duty self-watering Sub-Irrigated Planters (SIP). Features an internal 5L water reservoir and air gap overflow port that saves 80% water and eliminates root rot.",
      "quick_answer": "Partitions bucket into a 5L lower water cellar and top potting zone via an aerated perforated baffle, capillary soil wick cup, and side overflow drain.",
      "growth_time": "30-minute construction; plants grow 1.5x faster than conventional pots",
      "seasonality": {
          "north": "Withstands harsh summer heat and protects against monsoon downpours",
          "central": "Sub-water reservoir keeps root balls cool in intense summer heat",
          "south": "Produces heavy continuous harvests of tomatoes, eggplants, and peppers",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Sub-Irrigated Urban Container Engineering",
          "native_range": "Construction Waste Upcycling into Food Security",
          "active_compounds": [
              "5L Subterranean Evaporation-Free Water Cellar",
              "Aeration Air-Gap Root Chamber",
              "Passive Capillary Soil Wick Core",
              "Durable UV-Stabilized Plastic Shell"
          ],
          "soil_ph": "6.0 - 7.0",
          "ideal_temp": "18°C - 38°C",
          "pot_size": "18L - 20L upcycled paint pails"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Drill Side Overflow Weep Hole",
              "instruction": "Drill a 10mm overflow drainage hole exactly 10cm above the pail bottom."
          },
          {
              "step": 2,
              "title": "Fabricate False Bottom and Wick Cup",
              "instruction": "Cut pail lid into a perforated separator platform fitted with a drilled yogurt cup packed with coir."
          },
          {
              "step": 3,
              "title": "Insert PVC Fill Tube and Add Media",
              "instruction": "Seat a 21mm PVC pipe into the water zone to fill water directly without disturbing soil."
          }
      ],
      "faqs": [
          {
              "question": "Will standing water in the bottom cause root rot?",
              "answer": "No! The side weep hole maintains an engineered air gap above water so roots breathe freely."
          },
          {
              "question": "How often does the SIP reservoir require refilling?",
              "answer": "Refill only every 7-10 days, saving hours of tedious daily watering."
          }
      ],
      "monetization_tips": [
          "Source discarded construction buckets and market ready-to-plant SIP kits."
      ],
      "tags": [
          "SIP Planter",
          "Paint Bucket",
          "Self-Watering",
          "Water Conservation",
          "Anti Root-Rot"
      ]
  },

  'recycle-10': {
      "common_name": "DIY Venturi Fertilizer Injector Upcycled Irrigation Mod",
      "aliases": [
          "DIY Venturi Injector",
          "Automatic Fertilizer Doser",
          "Upcycled Fertigation Unit"
      ],
      "description": "An automatic liquid fertilizer dosing invention powered by the Venturi fluid-dynamics differential. Repurposes plumbing pipe fittings and check valves to automatically blend organic fertilizer into drip lines.",
      "quick_answer": "A narrowed pipe constriction creates a vacuum differential that siphons organic fertilizer broth directly into main watering lines without separate electric pumps.",
      "growth_time": "45-minute assembly; operates reliably for 3+ years",
      "seasonality": {
          "north": "Deliver growth nutrients during spring spurts and summer fruiting",
          "central": "Automates fertilizing during scorching midday hours",
          "south": "Delivers balanced organic nutrition year-round to rooftop gardens",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Fluid Dynamics Venturi Applied Urban Fertigation",
          "native_range": "Hydraulic Micro-Engineering Urban Agriculture",
          "active_compounds": [
              "Venturi Hydrodynamic Vacuum Effect",
              "Zero External Electric Booster Pumps",
              "100% Homogeneous Nutrient Dilution",
              "Precision Metering Needle Valve"
          ],
          "soil_ph": "Unaffected by injector unit",
          "ideal_temp": "Reliable across all outdoor weather conditions",
          "pot_size": "Scalable for systems supporting 10 to 50 containers"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Assemble Constriction Vacuum Chamber",
              "instruction": "Connect 27-to-21mm reducer bushings to create a throat constriction that induces suction."
          },
          {
              "step": 2,
              "title": "Mount One-Way Valve and Suction Tube",
              "instruction": "Thread small brass or plastic check-valve into throat and attach flexible tube into fertilizer jug."
          },
          {
              "step": 3,
              "title": "Plumb Bypass Loop into Water Line",
              "instruction": "Install Venturi assembly parallel with main water shut-off valve for on/off dosing control."
          }
      ],
      "faqs": [
          {
              "question": "Does domestic municipal tap pressure provide enough suction?",
              "answer": "Yes! Standard 1.5 - 2.5 bar urban household water pressure readily activates vacuum suction."
          },
          {
              "question": "Will organic particles clog drip emitters?",
              "answer": "The suction hose includes a 120-mesh stainless steel filter foot to block all sediment."
          }
      ],
      "monetization_tips": [
          "Assemble plug-and-play Venturi injector bypass manifolds for balcony gardeners."
      ],
      "tags": [
          "Fertigation",
          "Venturi Injector",
          "Drip Irrigation",
          "Zero Power",
          "Smart Garden"
      ]
  },

  'culinary-06': {
      "common_name": "Steamed Male Papaya Flower Honey Cough Elixir",
      "aliases": [
          "Papaya Flower Honey Syrup",
          "Male Papaya Cough Elixir",
          "Traditional Papaya Cough Remedy"
      ],
      "description": "A revered Vietnamese folk remedy steaming fresh dawn-picked male papaya blossoms with wild mountain honey and rock sugar. Rich in natural flavonoids and papain enzymes that soothe throat inflammation and stop persistent nocturnal coughs.",
      "quick_answer": "Steam freshly picked blossoms with raw honey and crystallized rock sugar on gentle heat for 40 minutes; take 1 warm teaspoon morning and evening.",
      "growth_time": "50-minute preparation; keeps 3 months refrigerated",
      "seasonality": {
          "north": "Peak therapeutic value in cold, dry late autumn and winter seasons",
          "central": "Soothes throats during prolonged damp winter rainy spells",
          "south": "Protects respiratory mucosal lining from sudden air conditioning shocks",
          "best_months": [
              1,
              2,
              3,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Caricaceae & Apis Mellifera Folk Pharmacology",
          "native_range": "Vietnamese Traditional Herbal Pharmacopoeia",
          "active_compounds": [
              "Anti-Inflammatory Flavonoids & Polyphenols",
              "Mucolytic Papain Protease Enzymes",
              "Natural Antibacterial Honey Bio-Factors",
              "Isothiocyanate Microbial Inhibitors"
          ],
          "soil_ph": "Not applicable (Culinary formulation)",
          "ideal_temp": "Store refrigerated between 10°C - 20°C",
          "pot_size": "350ml - 500ml sealed glass jars"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Harvest and Clean Male Papaya Flowers",
              "instruction": "Pick male blossom clusters at dawn, rinse gently to preserve pollen grains, and air dry."
          },
          {
              "step": 2,
              "title": "Layer with Rock Sugar and Wild Honey",
              "instruction": "Alternate layers of flowers and crushed rock sugar, then pour wild raw honey until submerged."
          },
          {
              "step": 3,
              "title": "Gently Steam in Water Bath",
              "instruction": "Place sealed glass jar in a water bath and simmer gently for 35-40 minutes until blossoms soften."
          }
      ],
      "faqs": [
          {
              "question": "Can infants under 1 year old consume this syrup?",
              "answer": "Infants under 1 year should avoid raw honey; prepare the syrup using pure rock sugar instead."
          },
          {
              "question": "Are fresh blossoms better than dried ones?",
              "answer": "Fresh flowers retain aromatic essential oils and fresh pollen; dried flowers offer year-round convenience."
          }
      ],
      "monetization_tips": [
          "Cultivate male papaya trees specifically for selling prized fresh floral clusters."
      ],
      "tags": [
          "Papaya Flowers",
          "Wild Honey",
          "Cough Elixir",
          "Folk Medicine",
          "Respiratory Care"
      ]
  },

  'culinary-07': {
      "common_name": "Northwest Mountain Mac Khen & Doi Wild Chili Herbal Salt",
      "aliases": [
          "Cham Cheo Dry Spice Salt",
          "Wild Mac Khen Doi Salt",
          "Northwest Forest Spice Blend"
      ],
      "description": "An artisanal tribal seasoning hand-pounded from slow-toasted sea salt, charcoal-roasted wild Doi tree seeds, tongue-tingling Mac Khen pepper, and sun-dried highland chilis.",
      "quick_answer": "Roast Doi seeds over hot coals until puffed, toast Mac Khen pepper gently, and grind in a stone mortar with sea salt, dried wild chili, and fresh lime leaf threads.",
      "growth_time": "30-minute crafting; retains pungent mountain aroma for 12 months",
      "seasonality": {
          "north": "Warm aromatic spice staple throughout cool northern winter barbecue feasts",
          "central": "Enhances boiled free-range chicken and fresh seafood with unmatched fragrance",
          "south": "Prized gourmet indigenous spice across urban artisan culinary scenes",
          "best_months": [
              1,
              2,
              3,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Zanthoxylum & Michelia Wild Spices Botanical Blend",
          "native_range": "Highland Rainforests of Hoang Lien Son Range, Northwest Vietnam",
          "active_compounds": [
              "Limonene & Terpineol in Mac Khen Pepper",
              "Prized Indigenous Terpenes in Roasted Doi Seeds",
              "Natural Thermogenic Capsaicin",
              "Mineral-Rich Slow-Toasted Sea Salt"
          ],
          "soil_ph": "Not applicable",
          "ideal_temp": "Store in airtight containers in a cool dry pantry",
          "pot_size": "Sealed moisture-proof glass spice jars"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Toast Doi Seeds and Mac Khen Pepper",
              "instruction": "Roast Doi seeds over charcoal until fragrant and lightly toast Mac Khen pepper in a dry pan."
          },
          {
              "step": 2,
              "title": "Slow-Roast Unrefined Sea Salt",
              "instruction": "Stir sea salt in an iron skillet until fine, bone-dry, and crackling."
          },
          {
              "step": 3,
              "title": "Pound in Stone Mortar",
              "instruction": "Hand-crush all ingredients in a stone mortar to maintain coarse textures and prevent oil loss."
          }
      ],
      "faqs": [
          {
              "question": "Why avoid grinding with an electric blender?",
              "answer": "Blender blade heat dissipates volatile aromatic oils and causes Mac Khen pepper to turn bitter."
          },
          {
              "question": "What dishes pair best with this seasoning?",
              "answer": "Exceptional with boiled free-range chicken, smoked wild pork, grilled meats, and tart green fruits."
          }
      ],
      "monetization_tips": [
          "Jar authentic artisan tribal seasonings for culinary gift baskets and specialty dining."
      ],
      "tags": [
          "Mac Khen",
          "Doi Seed",
          "Wild Chili Salt",
          "Northwest Vietnam",
          "Artisan Spice"
      ]
  },

  'culinary-08': {
      "common_name": "Royal Chrysanthemum & Stevia Cold-Dried Beauty Infusion",
      "aliases": [
          "Chrysanthemum Stevia Tea",
          "Royal Detox Floral Tea",
          "Cuc Chi Imperial Elixir"
      ],
      "description": "An exquisite wellness infusion blending freeze-dried golden Royal Chrysanthemum blossoms, zero-calorie naturally sweet Stevia leaves, and organic Ningxia goji berries.",
      "quick_answer": "Steep 8-10 golden blossoms with 3 Stevia leaves and goji berries in 85°C water for 5 minutes for a honey-scented, restorative floral tea.",
      "growth_time": "5-minute infusion; daily mindful rejuvenation ritual",
      "seasonality": {
          "north": "Warm soothing floral beverage for cold northern winter afternoons",
          "central": "Clears internal heat and calms eye fatigue in scorching sunny weather",
          "south": "Serve chilled over ice for a revitalizing zero-sugar summer cooler",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Asteraceae Imperial Botanical Tea Blend",
          "native_range": "Traditional Chrysanthemum Medicinal Fields (Nghia Trai, Hung Yen)",
          "active_compounds": [
              "Neuro-Calming Bisabolol & Apigenin",
              "Zero-Calorie Glycemic-Safe Steviosides",
              "Macular-Protective Carotenoids",
              "Anti-Aging Flavonoid Bio-Complex"
          ],
          "soil_ph": "Not applicable",
          "ideal_temp": "Brewing water temperature 85°C - 90°C",
          "pot_size": "Clear glass tea pot to appreciate blossoming petals"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Rinse Glass Teapot and Awaken Blossoms",
              "instruction": "Place blossoms and goji berries in teapot, rinse with a splash of hot water, and discard rinse."
          },
          {
              "step": 2,
              "title": "Add Stevia and Pour 85°C Water",
              "instruction": "Add dried Stevia leaves, pour 350ml water at 85°C, and steep covered for 5-7 minutes."
          },
          {
              "step": 3,
              "title": "Strain and Sip Mindfully",
              "instruction": "Pour through fine mesh, inhale the floral honey aroma, and sip to savor smooth natural sweetness."
          }
      ],
      "faqs": [
          {
              "question": "Is this tea safe for individuals managing diabetes?",
              "answer": "Yes! Stevia provides pure plant-based sweetness without carbohydrates or glycemic impact."
          },
          {
              "question": "Will drinking this tea in the evening cause insomnia?",
              "answer": "No, it is naturally caffeine-free; apigenin actively calms neural pathways to support restful sleep."
          }
      ],
      "monetization_tips": [
          "Curate premium loose floral tea jars for corporate wellness gift sets."
      ],
      "tags": [
          "Chrysanthemum",
          "Stevia",
          "Beauty Tea",
          "Zero Caffeine",
          "Eye Health"
      ]
  },

  'culinary-09': {
      "common_name": "Southern Wild Mixed Field Greens & Freshwater Shrimp Soup",
      "aliases": [
          "Wild Greens River Shrimp Soup",
          "Canh Tap Tang",
          "Rustic Southern Field Greens Soup"
      ],
      "description": "A comforting, mineral-dense soup capturing the soul of Southern Vietnamese rural cooking. Blends over 7 tender backyard and wild-foraged greens with hand-pounded sweet freshwater river shrimp.",
      "quick_answer": "Saute pounded river shrimp with shallots, bring pure water to a rolling boil, and drop in fresh garden greens for 1 minute before serving over steamed jasmine rice.",
      "growth_time": "20-minute cook time; ancestral cooling soul food",
      "seasonality": {
          "north": "Cooling summer soup dispelling sticky sweltering heat waves",
          "central": "Wholesome rustic staple soothing during dry foehn wind months",
          "south": "Abundant wild greens emerge vigorously following early monsoon rains",
          "best_months": [
              4,
              5,
              6,
              7,
              8,
              9,
              10
          ]
      },
      "botanical_details": {
          "family": "Wild Foraged Indigenous Greens Traditional Cuisine",
          "native_range": "Rural Homestead Gardens of Mekong Delta, Vietnam",
          "active_compounds": [
              "Digestive Gastric Mucilage from Malabar Spinach and Jute",
              "Gut-Cleansing Chlorophyll and Soluble Prebiotics",
              "Highly Bio-Available Organic Calcium from Shrimp Shells",
              "Broad-Spectrum Polyphenols from 7 Botanicals"
          ],
          "soil_ph": "Not applicable",
          "ideal_temp": "Serve piping hot freshly prepared",
          "pot_size": "Traditional family ceramic soup bowl"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Harvest and Wash 7 Wild Greens",
              "instruction": "Pick tender spinach, amaranth, jute, wild pepper leaf, and watercress; rinse gently and chop."
          },
          {
              "step": 2,
              "title": "Pound River Shrimp and Saute",
              "instruction": "Pound freshwater river shrimp in a stone mortar; saute briefly in shallot oil until fragrant."
          },
          {
              "step": 3,
              "title": "Simmer on High Heat Uncovered",
              "instruction": "Add 1L water, bring to a rolling boil, add greens for 1-2 minutes uncovered, season, and serve."
          }
      ],
      "faqs": [
          {
              "question": "Can river shrimp be substituted with other proteins?",
              "answer": "Pounded field crabs, freshwater river clams, or minced organic pork all create delicious broths."
          },
          {
              "question": "Why leave the pot uncovered while boiling the greens?",
              "answer": "Keeping the pot uncovered on high heat preserves vibrant natural green chlorophyll and prevents yellowing."
          }
      ],
      "monetization_tips": [
          "Deliver pre-portioned organic mixed field greens packs directly to urban families."
      ],
      "tags": [
          "Field Greens",
          "River Shrimp",
          "Mekong Cuisine",
          "Cooling Soup",
          "Superfood"
      ]
  },

  'culinary-10': {
      "common_name": "Wild Perilla & Artisanal Raw Apple Cider Vinaigrette",
      "aliases": [
          "Perilla Salad Dressing",
          "Raw Probiotic Vinaigrette",
          "Wild Herb Vinaigrette"
      ],
      "description": "An artisanal raw botanical salad dressing combining living raw apple cider vinegar with antioxidant-rich wild purple perilla extract, cold-pressed black sesame oil, and crushed single-clove garlic.",
      "quick_answer": "Shake finely shredded purple perilla leaves with raw apple cider vinegar, cold-pressed sesame oil, and wild honey for an aromatic magenta-hued vinaigrette.",
      "growth_time": "15-minute preparation; keeps 30 days refrigerated",
      "seasonality": {
          "north": "Aids lipid digestion and warms stomach during chilly winter dining",
          "central": "Light and appetizing accompaniment to summer seafood salads",
          "south": "Vibrant daily salad dressing over microgreens and hydroponic greens year-round",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Lamiaceae & Raw Probiotic Acetobacter Fermentation",
          "native_range": "Holistic Vietnamese Botanical Functional Food",
          "active_compounds": [
              "Liver-Protective Rosmarinic Acid",
              "Plant-Derived Alpha-Linolenic Acid (Omega-3)",
              "Natural Acetic Acid Digestive Cleanser",
              "Live Acetobacter Vinegar Mother Cultures"
          ],
          "soil_ph": "Vinaigrette pH 3.8 - 4.2",
          "ideal_temp": "Store in cool pantry or refrigerator (10°C - 15°C)",
          "pot_size": "250ml cork-stoppered glass bottles"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Infuse Magenta Perilla Color",
              "instruction": "Finely shred fresh perilla leaves and steep in raw apple cider vinegar for 10 minutes to draw out vivid purple pigments."
          },
          {
              "step": 2,
              "title": "Add Sesame Oil and Aromatics",
              "instruction": "Combine cold-pressed black sesame oil, raw wild honey, crushed single-clove garlic, and sea salt."
          },
          {
              "step": 3,
              "title": "Vigorously Shake to Emulsify",
              "instruction": "Seal glass bottle and shake for 15 seconds into a silky, fragrant emulsion ready to drizzle."
          }
      ],
      "faqs": [
          {
              "question": "Can this perilla dressing be kept at room temperature?",
              "answer": "Natural acetic acidity and perilla essential oils naturally preserve the dressing for 7 days at room temperature, or 30 days refrigerated."
          },
          {
              "question": "What health benefits does it offer for weight management?",
              "answer": "Plant omega-3s and acetic acid increase satiety, support metabolic lipid breakdown, and stabilize post-meal glucose spikes."
          }
      ],
      "monetization_tips": [
          "Bottle functional botanical salad vinaigrettes for organic health food grocers."
      ],
      "tags": [
          "Wild Perilla",
          "Apple Cider Vinegar",
          "Cold-Pressed Sesame",
          "Probiotics",
          "Clean Eating"
      ]
  },

  'forest-06': {
      "common_name": "Ba Be National Park Sanctuary (Limestone Forest & Freshwater Lake Biome)",
      "aliases": [
          "Ba Be National Park",
          "Ba Be Lake Nature Reserve",
          "Ba Be Ramsar Wetland"
      ],
      "description": "Emerald jewel of Northeast Vietnam covering 10,048 hectares (100,480,000 m²). Pristine karst mountain forests embrace Vietnam’s largest natural mountain freshwater lake, designated an International Ramsar Wetland and ASEAN Heritage Park.",
      "quick_answer": "Protects 1,268 vascular plant species and endangered Tonkin snub-nosed monkeys. Each NFT sponsors 10,000 m² (1 ha) of karst forest and lake waters.",
      "growth_time": "Perpetual primeval limestone karst forest and ancient lake ecosystem",
      "seasonality": {
          "north": "Spring and autumn showcase mirror-like crystal waters reflecting ancient forest peaks",
          "central": "Hydrological watershed buffer regulating climate for the Red River basin",
          "south": "Esteemed eco-tourism destination for birdwatchers and nature lovers",
          "best_months": [
              2,
              3,
              4,
              9,
              10,
              11
          ]
      },
      "botanical_details": {
          "family": "Karst Mountain & Natural Freshwater Lake Ecosystem",
          "native_range": "Ba Be District, Bac Kan Province",
          "active_compounds": [
              "Rare Short-Leaved Hemlock (Tsuga chinensis) stands",
              "Largest Natural Mountain Freshwater Lake in Vietnam",
              "Critical Habitat for Tonkin Snub-Nosed Monkeys",
              "182 Indigenous Wild Orchid Taxa"
          ],
          "soil_ph": "6.5 - 7.5 (Rendzina limestone soils)",
          "ideal_temp": "16°C - 28°C year-round cool mountain climate",
          "pot_size": "10,048 hectares sanctuary (10,000 m² per conservation NFT)"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Visit Ba Be National Park with GPS",
              "instruction": "Travel to Ba Be National Park (Bac Kan province) within 8km radius of lake center. Enable GPS."
          },
          {
              "step": 2,
              "title": "Verify Web3 GPS Check-in",
              "instruction": "Click \"Verify Forest GPS Location\" on Web3 Sandbox to receive your authenticated 24-hour Check-in Pass."
          },
          {
              "step": 3,
              "title": "Mint 10,000 m² Ba Be Forest Lot NFT",
              "instruction": "Sign Web3 transaction to secure permanent on-chain sponsorship for 1 hectare of Ba Be karst forest."
          }
      ],
      "faqs": [
          {
              "question": "How was Lake Ba Be formed?",
              "answer": "Formed over 200 million years ago through subterranean karst tectonic movements, it is Vietnam’s largest natural mountain freshwater lake."
          },
          {
              "question": "What is the maximum NFT allocation for Ba Be?",
              "answer": "10,048 hectares corresponds to an immutable maximum supply of 10,048 NFT lots."
          }
      ],
      "monetization_tips": [
          "Holders earn the Protector of Ba Be Lake credential and discounts on guided eco-kayaking explorations."
      ],
      "tags": [
          "Ba Be",
          "Bac Kan",
          "National Park",
          "Ramsar Wetland",
          "ASEAN Heritage",
          "Mountain Lake"
      ]
  },

  'forest-07': {
      "common_name": "Ba Vi National Park Sanctuary (Subtropical Mountain Forest Biome)",
      "aliases": [
          "Ba Vi National Park",
          "Mount Tan Vien Primeval Forest",
          "Hanoi Green Lungs"
      ],
      "description": "The monumental green lungs shielding the Northern Delta covering 9,702 hectares (97,020,000 m²). Features high-altitude subtropical cloud forests, a treasury of over 503 traditional medicinal plant taxa, and the legendary heritage of Mount Tan Vien.",
      "quick_answer": "Protects 1,209 plant species including 503 rare traditional Nam Duoc medicinal herbs. Each NFT represents 10,000 m² (1 ha) of Ba Vi mountain forest.",
      "growth_time": "Ancestral sacred mountain primeval forest protected perpetually",
      "seasonality": {
          "north": "Cool mountain air year-round; ethereal winter mists shroud mountain temples",
          "central": "Western ecological shield cleansing atmospheric winds reaching Hanoi capital",
          "south": "Iconic eco-trekking retreat and botanical wonderland of Northern Vietnam",
          "best_months": [
              3,
              4,
              5,
              9,
              10,
              11
          ]
      },
      "botanical_details": {
          "family": "Subtropical Evergreen Mountain Forest Ecosystem",
          "native_range": "Ba Vi Mountain Range, Hanoi Capital",
          "active_compounds": [
              "503 Rare Traditional Medicinal Plant Species",
              "Centuries-Old Calocedrus macrolepis Stands",
              "Golden Wild Sunflower Carpets in Early Winter",
              "Critical Aquifer Buffer Protecting Hanoi Basin"
          ],
          "soil_ph": "5.0 - 6.0 (Brownish-red mountain humic feralit soils)",
          "ideal_temp": "15°C - 26°C temperate mountain microclimate",
          "pot_size": "9,702 hectares reserve (10,000 m² per conservation NFT)"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Visit Mount Ba Vi with GPS Enabled",
              "instruction": "Travel to Ba Vi National Park (within 7km radius from Tan Vien peak). Turn on phone GPS."
          },
          {
              "step": 2,
              "title": "Verify Web3 Check-in",
              "instruction": "Press \"Verify Forest GPS Location\" on Web3 Sandbox to claim an authenticated 24-hour Check-in Pass."
          },
          {
              "step": 3,
              "title": "Mint 10,000 m² Ba Vi Mountain Forest NFT",
              "instruction": "Sign Web3 transaction to claim your 1 hectare conservation stewardship of Mount Tan Vien on the blockchain."
          }
      ],
      "faqs": [
          {
              "question": "What makes Ba Vi’s Calocedrus cypress forest so special?",
              "answer": "The high-altitude stands of Calocedrus macrolepis on Ba Vi’s peaks represent an endangered relict conifer listed in Vietnam’s Red Data Book."
          },
          {
              "question": "What is the maximum NFT allocation for Ba Vi?",
              "answer": "Encompassing 9,702 hectares, the maximum supply is capped at exactly 9,702 NFT lots."
          }
      ],
      "monetization_tips": [
          "Holders receive the Guardian of Tan Vien credential and complimentary seasonal wildflower passes."
      ],
      "tags": [
          "Ba Vi",
          "Hanoi",
          "National Park",
          "Tan Vien Mountain",
          "Medicinal Flora",
          "Calocedrus"
      ]
  },

  'forest-08': {
      "common_name": "Pu Mat National Park Sanctuary (Annamite Range Rainforest Core)",
      "aliases": [
          "Pu Mat National Park",
          "Pu Mat Rainforest Reserve",
          "Western Nghe An Biosphere Core"
      ],
      "description": "Vast primeval rainforest wilderness of the Northern Annamite Range covering 94,804 hectares (948,040,000 m²). UNESCO Biosphere Core protecting endangered grey-shanked douc langurs and the legendary Saola.",
      "quick_answer": "One of the premier biodiversity strongholds in Indochina with nearly 2,500 vascular plant species. Each NFT protects 10,000 m² (1 ha) of primary Annamite rainforest.",
      "growth_time": "Primeval Annamite tropical rainforest preserved perpetually",
      "seasonality": {
          "north": "Dense multi-layered rainforest holds mountain aquifers and halts erosion",
          "central": "Essential green barrier protecting Nghe An plains from flash floods and typhoons",
          "south": "A legendary frontier of pristine tropical biodiversity in Central Vietnam",
          "best_months": [
              2,
              3,
              4,
              5,
              8,
              9
          ]
      },
      "botanical_details": {
          "family": "Annamite Mountain Lowland & Montane Rainforest Biome",
          "native_range": "Con Cuong, Anh Son, and Tuong Duong districts, Nghe An Province",
          "active_compounds": [
              "Habitat of Elusive Saola (Asian Unicorn)",
              "Largest Remaining Population of White-Cheeked Gibbons in Vietnam",
              "Nearly 2,500 Vascular Flora Species",
              "Millennial Cunninghamia konishii Giant Conifer Stands"
          ],
          "soil_ph": "5.2 - 6.2 (Feralit soils derived from shale)",
          "ideal_temp": "18°C - 32°C year-round humid tropical montane",
          "pot_size": "94,804 hectares sanctuary (10,000 m² per conservation NFT)"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Visit Pu Mat Rainforest with GPS",
              "instruction": "Travel to Con Cuong / Pu Mat region (within 20km radius from park center). Enable GPS."
          },
          {
              "step": 2,
              "title": "Verify Web3 Check-in",
              "instruction": "Press \"Verify Forest GPS Location\" on Web3 Sandbox to claim your authenticated 24-hour Check-in Pass."
          },
          {
              "step": 3,
              "title": "Mint 10,000 m² Pu Mat Rainforest NFT",
              "instruction": "Sign Web3 transaction to sponsor 1 hectare of deep Annamite rainforest on the blockchain."
          }
      ],
      "faqs": [
          {
              "question": "What does \"Pu Mat\" mean in the indigenous dialect?",
              "answer": "In the ancient Thai language, \"Pu\" means mountain and \"Mat\" means cooling breeze; Pu Mat translates to \"The Mountain of Eternal Breezes\"."
          },
          {
              "question": "What is the maximum NFT allocation for Pu Mat?",
              "answer": "Covering 94,804 hectares, the maximum supply is capped at exactly 94,804 NFT lots."
          }
      ],
      "monetization_tips": [
          "Holders receive Guardian of the Annamite Range credentials and verified forest carbon offsets."
      ],
      "tags": [
          "Pu Mat",
          "Nghe An",
          "National Park",
          "UNESCO Biosphere",
          "Saola Habitat",
          "Annamites"
      ]
  },

  'forest-09': {
      "common_name": "Tram Chim National Park Sanctuary (Dong Thap Muoi Wetland Ramsar Biome)",
      "aliases": [
          "Tram Chim National Park",
          "Kingdom of the Red-Crowned Crane",
          "Tram Chim Ramsar Wetland"
      ],
      "description": "Pristine Dong Thap Muoi wetland wilderness covering 7,313 hectares (73,130,000 m²). The world’s 2,000th Ramsar site, celebrated for expansive grasslands, Melaleuca swamp forests, and sanctuary for endangered Sarus Cranes.",
      "quick_answer": "Protects the seasonally flooded wetland biome of the Mekong Basin with 130 freshwater fish species and 233 waterbirds. Each NFT protects 10,000 m² (1 ha) of flooded savannah.",
      "growth_time": "Primeval Dong Thap Muoi flooded wetland preserved perpetually",
      "seasonality": {
          "north": "Iconic symbol of the pristine natural wealth of Southern Vietnam",
          "central": "Placid wetlands supporting regional flyways across Southeast Asia",
          "south": "Floating water lily carpets during flood season (Sep-Nov); cranes return in dry months (Jan-May)",
          "best_months": [
              1,
              2,
              3,
              4,
              9,
              10,
              11
          ]
      },
      "botanical_details": {
          "family": "Freshwater Seasonally Inundated Wetland Ramsar Biome",
          "native_range": "Tam Nong District, Dong Thap Province",
          "active_compounds": [
              "Eleocharis dulcis Grasslands (Preferred Food of Sarus Cranes)",
              "Melaleuca cajuputi Inundated Swamp Forests",
              "Lotus and Nymphaea Aquatic Floral Beds",
              "Wild Rice (Oryza rufipogon) Genetic Reservoir"
          ],
          "soil_ph": "4.5 - 5.5 (Acidic alluvial marsh soils)",
          "ideal_temp": "26°C - 33°C tropical monsoon",
          "pot_size": "7,313 hectares sanctuary (10,000 m² per conservation NFT)"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Visit Tram Chim Wetlands with GPS",
              "instruction": "Travel to Tam Nong district (Dong Thap) within 7km radius of park center. Enable GPS."
          },
          {
              "step": 2,
              "title": "Verify Web3 Check-in",
              "instruction": "Press \"Verify Forest GPS Location\" on Web3 Sandbox to claim your authenticated 24-hour Check-in Pass."
          },
          {
              "step": 3,
              "title": "Mint 10,000 m² Tram Chim Wetland NFT",
              "instruction": "Sign Web3 transaction to record your 1 hectare Sarus Crane wetland stewardship on the blockchain."
          }
      ],
      "faqs": [
          {
              "question": "Why was Tram Chim designated the world’s 2,000th Ramsar site?",
              "answer": "It is the last remaining pristine microcosm of the ancient Dong Thap Muoi wetlands before broad-scale modern agricultural reclamation."
          },
          {
              "question": "What is the maximum NFT allocation for Tram Chim?",
              "answer": "Covering 7,313 hectares, the maximum supply is capped at exactly 7,313 NFT lots."
          }
      ],
      "monetization_tips": [
          "Holders receive the Red-Crowned Crane Protector credential and discounts on seasonal ecoboat excursions."
      ],
      "tags": [
          "Tram Chim",
          "Dong Thap",
          "Ramsar 2000",
          "Sarus Crane",
          "Melaleuca Forest",
          "Wetlands"
      ]
  },

  'forest-10': {
      "common_name": "Can Gio Mangrove Biosphere Reserve (Green Tidal Shield Biome)",
      "aliases": [
          "Can Gio Mangrove Forest",
          "Green Lungs of Ho Chi Minh City",
          "Can Gio UNESCO Biosphere"
      ],
      "description": "Monumental mangrove tidal barrier shielding Vietnam’s largest metropolis covering 75,740 hectares (757,400,000 m²). UNESCO’s first World Biosphere Reserve in Vietnam (2000), acting as a massive blue carbon sink and surge shield against sea level rise.",
      "quick_answer": "World-renowned mangrove ecological restoration marvel protecting Rhizophora stilt root forests and marine nurseries. Each NFT represents 10,000 m² (1 ha) of tidal mangrove forest.",
      "growth_time": "Grand restored coastal tidal mangrove forest preserved perpetually",
      "seasonality": {
          "north": "Heroic symbol of environmental restoration and resilience in the South",
          "central": "Benchmark coastal mangrove reforestation model for disaster reduction",
          "south": "Green tidal barrier and giant air purifier serving 10 million Saigon residents",
          "best_months": [
              1,
              2,
              3,
              4,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Rhizophoraceae Coastal Tidal Mangrove Biome",
          "native_range": "Can Gio Island District, Ho Chi Minh City",
          "active_compounds": [
              "Interlocking Prop Roots of Rhizophora apiculata",
              "Blue Carbon Atmospheric Sequestration 4x Greater Than Terrestrial Forests",
              "Indigenous Avicennia & Sonneratia Mangrove Stands",
              "Natural Estuarine Marine Fishery Nursery"
          ],
          "soil_ph": "6.5 - 7.5 (Estuarine saline mud deposits)",
          "ideal_temp": "26°C - 34°C maritime tropical sunshine",
          "pot_size": "75,740 hectares reserve (10,000 m² per conservation NFT)"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Visit Can Gio Mangrove Forest with GPS",
              "instruction": "Cross Binh Khanh ferry into Can Gio district (within 18km radius). Turn on GPS."
          },
          {
              "step": 2,
              "title": "Verify Web3 Check-in",
              "instruction": "Press \"Verify Forest GPS Location\" on Web3 Sandbox to claim your authenticated 24-hour Check-in Pass."
          },
          {
              "step": 3,
              "title": "Mint 10,000 m² Can Gio Mangrove NFT",
              "instruction": "Sign Web3 transaction to record 1 hectare of Saigon’s green tidal barrier on the blockchain."
          }
      ],
      "faqs": [
          {
              "question": "Why was Can Gio recognized as Vietnam’s first UNESCO Biosphere Reserve?",
              "answer": "Honored in 2000 for the heroic reforestation triumph that restored lush green mangroves onto herbicide-devastated wastelands."
          },
          {
              "question": "What is the maximum NFT allocation for Can Gio?",
              "answer": "Spanning 75,740 hectares, the maximum supply is capped at exactly 75,740 NFT lots."
          }
      ],
      "monetization_tips": [
          "Holders earn the Protector of Saigon Tidal Shield credential and international Blue Carbon offset credits."
      ],
      "tags": [
          "Can Gio",
          "Ho Chi Minh City",
          "Mangrove Forest",
          "UNESCO",
          "Blue Carbon",
          "Tidal Shield"
      ]
  },

  // Milestone 5 Final Translations (space-11..15, recycle-11..15, culinary-11..15, forest-11..15)
  'space-11': {
      "common_name": "Upcycled Pine Pallet Planter Rooftop Orchard Blueprint",
      "aliases": [
          "Rooftop Pallet Orchard",
          "Wooden Planter Fruit Garden",
          "Pallet Container Orchard"
      ],
      "description": "Technical carpentry blueprint for crafting thermal-insulated planting boxes from reclaimed pine shipping pallets. Engineered to shield woody fruit tree roots (guava, pomegranate, lime, fig) from 50°C concrete roof heat.",
      "quick_answer": "Utilizes 1.8cm heat-treated pine pallet slats sealed with linseed oil and lined with HDPE membrane, with a 5cm raised air gap to prevent root baking.",
      "growth_time": "3 hours box assembly; trees flower and set fruit within 4-6 months",
      "seasonality": {
          "north": "Insulated wood protects root balls from freezing winter temperatures",
          "central": "Air gap prevents destructive thermal conduction from scorching summer concrete slabs",
          "south": "Abundant year-round harvests of tropical container fruit trees",
          "best_months": [
              2,
              3,
              4,
              8,
              9,
              10
          ]
      },
      "botanical_details": {
          "family": "Urban Rooftop Woodcraft & Pomology System",
          "native_range": "Circular Rooftop Agroforestry Invention",
          "active_compounds": [
              "Linseed-Treated Upcycled Pine Pallet Timber",
              "0.5mm Impermeable HDPE Geotextile Liner",
              "5cm Air-Convection Raised Rubber Standoffs",
              "Multi-Point Gravity Drainage Holes"
          ],
          "soil_ph": "6.0 - 6.8",
          "ideal_temp": "20°C - 38°C High Thermal Tolerance",
          "pot_size": "60x60x50cm square wooden planters"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Sand and Treat Pine Timber",
              "instruction": "Sand reclaimed pallet planks and coat with 2 layers of raw linseed oil for non-toxic outdoor rot resistance."
          },
          {
              "step": 2,
              "title": "Assemble Frame with Rubber Feet",
              "instruction": "Fasten stainless 4x40 screws into corner posts and attach 4 heavy-duty rubber feet elevating box 5cm."
          },
          {
              "step": 3,
              "title": "Install Liner and Plant Trees",
              "instruction": "Staple HDPE barrier inside, puncture 6 drainage ports, and fill with nutrient-rich compost media for fruit trees."
          }
      ],
      "faqs": [
          {
              "question": "Will pine timber planters rot quickly under tropical rains?",
              "answer": "Treated with linseed oil and insulated from direct wet soil contact by HDPE membrane, boxes last 5-7 years."
          },
          {
              "question": "Why is the 5cm bottom air gap essential?",
              "answer": "It promotes passive air-cooling underneath, stopping heat transfer from concrete roof slabs that reach 50°C in summer."
          }
      ],
      "monetization_tips": [
          "Manufacture pre-assembled upcycled pallet planter boxes for urban rooftop gardens."
      ],
      "tags": [
          "Wooden Planter",
          "Pallet Upcycling",
          "Fruit Trees",
          "Rooftop Garden",
          "Heat Insulation"
      ]
  },

  'space-12': {
      "common_name": "Studio Apartment Multi-Tier Railing Herb Garden Blueprint",
      "aliases": [
          "Railing Herb Garden",
          "2m² Studio Balcony Garden",
          "Zero-Footprint Loggia Herbs"
      ],
      "description": "An ultra-compact 3-tier railing hanger blueprint saving 100% floor space on tight 1.5m² - 2m² studio apartment balconies. Arranges essential cooking herbs and relaxation teas within arm’s reach of the kitchen.",
      "quick_answer": "Dual stainless steel clamp brackets lock securely onto glass or steel railings, supporting self-watering troughs to keep herbs perpetually fresh without cluttering walking space.",
      "growth_time": "1 hour installation; daily fresh culinary herb harvests",
      "seasonality": {
          "north": "Grow dill, coriander, and mint in winter; basil and perilla in summer",
          "central": "Self-watering reservoir shields delicate herb roots through scorching dry heat",
          "south": "Continuous 365-day fresh aromatic kitchen herbs for gourmet home cooking",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Micro-Apartment Zero-Footprint Culinary Herb System",
          "native_range": "Urban Micro-Apartment Green Interior Design",
          "active_compounds": [
              "304 Stainless Anti-Corrosion Railing Brackets",
              "Capillary Self-Watering Planter Troughs",
              "100% Conservation of Balcony Floor Space",
              "Natural Mosquito-Repellent Essential Oils"
          ],
          "soil_ph": "6.2 - 6.8",
          "ideal_temp": "18°C - 35°C",
          "pot_size": "60cm length, 18cm depth multi-tier troughs"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Calibrate and Lock Railing Clamps",
              "instruction": "Adjust stainless clamp jaws around railing handrail and tighten twin security bolts."
          },
          {
              "step": 2,
              "title": "Mount Self-Watering Troughs",
              "instruction": "Slot troughs into 3 tiers and verify horizontal alignment with a bubble level."
          },
          {
              "step": 3,
              "title": "Zonally Plant Herbs and Teas",
              "instruction": "Upper tier for sun-loving rosemary and thyme; middle tier for basil and perilla; lower tier for spearmint."
          }
      ],
      "faqs": [
          {
              "question": "Is it completely safe on high-rise balconies with small children?",
              "answer": "Brackets face inward towards the apartment and feature dual anti-sway safety locks tested for high wind shear."
          },
          {
              "question": "How frequently does the water trough require refilling?",
              "answer": "The built-in 1.5L sub-reservoir needs refilling only once per week."
          }
      ],
      "monetization_tips": [
          "Offer turnkey railing herb planters bundled with fresh culinary herbs for condo owners."
      ],
      "tags": [
          "Compact Balcony",
          "Studio Apartment",
          "Railing Garden",
          "Culinary Herbs",
          "Zero Floor Space"
      ]
  },

  'space-13': {
      "common_name": "Indoor Vertical Felt Pocket Living Wall System Blueprint",
      "aliases": [
          "Felt Pocket Living Wall",
          "Indoor Green Wall",
          "Automated Vertical Garden"
      ],
      "description": "An architectural living wall blueprint transforming bare indoor walls into lush vertical ecosystems using breathable dual-sided geotextile felt pockets integrated with top-down automated drip recycling.",
      "quick_answer": "Galvanized steel sub-frame with aluminum moisture barrier board prevents dampness, supporting geotextile felt pockets with an automated drip loop that cascades water cleanly down.",
      "growth_time": "1 day installation; lush full wall coverage established in 3 weeks",
      "seasonality": {
          "north": "Humidifies dry winter air and filters airborne fine particulate matter",
          "central": "Creates a calming natural microclimate cooling down living room areas",
          "south": "Tropical foliage decor thrives in vibrant glossy green health year-round",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Architectural Vertical Hydro-Felt Botanical Wall",
          "native_range": "Contemporary Sustainable Interior Architecture",
          "active_compounds": [
              "Non-Woven Geotextile Felt Root-Breathing Pockets",
              "Impervious Aluminum Composite Moisture Shield",
              "Automated Scheduled Drip Fertigation Loop",
              "High-Efficiency Formaldehyde & Benzene Bioremediation"
          ],
          "soil_ph": "5.8 - 6.5 (Sphagnum moss and coarse perlite media)",
          "ideal_temp": "18°C - 30°C",
          "pot_size": "15x18cm pocket modules (24-30 planting pockets per m²)"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Anchor Frame and Moisture Shield",
              "instruction": "Fasten galvanized steel frame with a 2cm air standoff and mount aluminum composite board."
          },
          {
              "step": 2,
              "title": "Mount Felt Pocket Sheets and Drip Tubing",
              "instruction": "Staple dual-layer felt pocket sheets and run 6mm drip tubing along the top tier."
          },
          {
              "step": 3,
              "title": "Insert Foliage into Felt Pockets",
              "instruction": "Wrap root balls of air-cleansing plants (Philodendron, Ferns, Fittonia) in moss and insert snugly into pockets."
          }
      ],
      "faqs": [
          {
              "question": "Will an indoor living wall cause mold on drywall or wallpaper?",
              "answer": "The continuous aluminum barrier and 2cm rear ventilation gap isolate all moisture completely from the building wall."
          },
          {
              "question": "Where does runoff drainage water collect?",
              "answer": "A discreet stainless steel catchment gutter at the base routes excess water to a recirculating reservoir."
          }
      ],
      "monetization_tips": [
          "Design and install custom artistic vertical green walls for modern offices, cafes, and luxury spas."
      ],
      "tags": [
          "Living Wall",
          "Felt Pockets",
          "Vertical Garden",
          "Interior Decor",
          "Air Purification"
      ]
  },

  'space-14': {
      "common_name": "Rooftop Mini Aquatic Wetland & Lotus Ecosystem Blueprint",
      "aliases": [
          "Rooftop Lotus Wetland",
          "Rooftop Water Garden",
          "Mini Wetland Permaculture"
      ],
      "description": "An ultra-lightweight, multi-layer waterproofed rooftop aquatic water garden. Combines sacred lotus, fragrant water lilies, and mosquito-hunting guppies to create a cooling Zen sanctuary that lowers roof surface heat.",
      "quick_answer": "Uses lightweight composite ponds or 1.0mm EPDM rubber liners over EPS foam cushioning, with mineral-rich clay mud and hornwort to naturally filter water crystal-clear.",
      "growth_time": "1 day setup; fragrant lotus blooms appear in 40 days",
      "seasonality": {
          "north": "Plant lotus rhizomes in spring to enjoy divine fragrant blossoms all summer",
          "central": "Evaporative water surface cools rooftop ambient temperatures by 4-6°C",
          "south": "Thai water lilies and Quan Am sacred lotus flower continuously all four seasons",
          "best_months": [
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9
          ]
      },
      "botanical_details": {
          "family": "Nelumbonaceae & Aquatic Wetland Permaculture Design",
          "native_range": "Zen Meditative Ecological Landscape Architecture",
          "active_compounds": [
              "30-Year UV-Resistant EPDM Elastic Geomembrane",
              "100% Chemical-Free Biological Mosquito Control by Guppy Fish",
              "Alluvial Clay Mud Packed with Beneficial Microflora",
              "Self-Sustaining Biological Balance Requiring Zero Water Changes"
          ],
          "soil_ph": "6.5 - 7.5 (Aged paddy mud or saturated alluvial loam)",
          "ideal_temp": "22°C - 38°C High Sunlight Affinity",
          "pot_size": "1.2m - 2.0m diameter composite water ponds (45cm depth)"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Position Pond on Shock-Absorbing EPS Base",
              "instruction": "Lay composite basin or fold EPDM liner over 30mm EPS foam cushion to eliminate puncture risks."
          },
          {
              "step": 2,
              "title": "Lay Clay Bed and Plant Lotus Rhizomes",
              "instruction": "Fill 20cm of alluvial mud, place lotus rhizome at a 15-degree angle along edge, and cover lightly."
          },
          {
              "step": 3,
              "title": "Fill Still Water and Introduce Guppy Fish",
              "instruction": "Gently add water without churning mud; once clear after 3 days, release 10 pairs of mosquito-eating guppies."
          }
      ],
      "faqs": [
          {
              "question": "Will a rooftop pond breed mosquitoes?",
              "answer": "The guppy fish and cloud minnows actively devour 100% of mosquito larvae within seconds of hatching."
          },
          {
              "question": "Is the water weight safe for domestic concrete slabs?",
              "answer": "Water depth is only 25-30cm (around 300kg/m² load), well within structural residential roof engineering limits."
          }
      ],
      "monetization_tips": [
          "Offer turnkey mini rooftop lotus water garden setups bundled with lotus runners and guppy fish."
      ],
      "tags": [
          "Lotus Pond",
          "Aquatic Garden",
          "Guppy Fish",
          "Rooftop Wetland",
          "Zen Feng Shui"
      ]
  },

  'space-15': {
      "common_name": "Northeast Cold-Wind Barrier Urban Balcony Blueprint",
      "aliases": [
          "Northeast Balcony Shield",
          "Cold Windbreak Balcony",
          "Winter-Proof Balcony Garden"
      ],
      "description": "An aerodynamic green windbreak blueprint sheltering high-rise apartments from chilling winter Northeast monsoons. Uses flexible, wind-resistant bamboo screens combined with micro-wind glass baffles to maintain warm living loggias.",
      "quick_answer": "Arranges hedge bamboo (Truc quan tu) along outer balcony edges to reduce wind shear gusts by 60%, creating a warm haven for delicate jasmine and kitchen herbs inside.",
      "growth_time": "4 hours setup; establishes a permanent living windbreak shield",
      "seasonality": {
          "north": "Peak protective efficiency from November through March cold snaps",
          "central": "Retains comfortable living room temperatures during cold surges",
          "south": "Captures gentle, soothing morning sunrise light year-round",
          "best_months": [
              1,
              2,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Windbreak Aerodynamic & Thermal Comfort Balcony Design",
          "native_range": "Northern Vietnamese High-Rise Condominiums",
          "active_compounds": [
              "Biological Wind Barrier Attenuating 60% Gust Pressure",
              "2-3°C Microclimate Temperature Elevation in Winter",
              "Wide-Base Anti-Toppling Heavy Composite Planters",
              "Aerodynamic Bamboo Stalks Flexible Under High Shear"
          ],
          "soil_ph": "6.0 - 7.0",
          "ideal_temp": "10°C - 32°C High Cold Tolerance",
          "pot_size": "80x30x40cm rectangular composite planters"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Align Heavy Planters Along Outer Edge",
              "instruction": "Position high-density rectangular composite planters continuously along the northeast balcony edge."
          },
          {
              "step": 2,
              "title": "Plant Flexible Screening Bamboo",
              "instruction": "Plant Truc quan tu or Truc can cau to form an elegant living screen that diffuses gusting winds."
          },
          {
              "step": 3,
              "title": "Arrange Teahouse Nook and Delicate Herbs",
              "instruction": "Position outdoor seating and cold-sensitive herbs in the serene, sheltered calm behind the bamboo barrier."
          }
      ],
      "faqs": [
          {
              "question": "Will 25th-floor monsoon gusts snap bamboo stalks?",
              "answer": "Bamboo features flexible hollow culms engineered by nature to bend and slice gracefully through severe wind without snapping."
          },
          {
              "question": "Does the living screen darken the living room interior?",
              "answer": "Delicate feathery bamboo foliage softly diffuses natural sunlight without obstructing panoramic skyline views."
          }
      ],
      "monetization_tips": [
          "Provide winter balcony windbreak design consults for high-rise apartment owners across Hanoi."
      ],
      "tags": [
          "Northeast Facing",
          "Cold Windbreak",
          "Screening Bamboo",
          "Warm Balcony",
          "Winter Garden"
      ]
  },

  'recycle-11': {
      "common_name": "Anaerobic Kitchen Bokashi Dry Bran Fermenter System",
      "aliases": [
          "Bokashi Composter",
          "Odorless Kitchen Fermenter",
          "Bokashi Bran System"
      ],
      "description": "An anaerobic indoor kitchen waste composting invention using inoculated Bokashi dry bran. Safely digests food scraps, meat, small bones, and dairy without foul decomposition odors, producing lactic-rich probiotic liquid plant food.",
      "quick_answer": "Kitchen scraps are compacted inside an airtight container and layered with Bokashi bran; lactic microbes ferment food rapidly in 14 days while conserving 100% of organic nitrogen.",
      "growth_time": "14 days fermentation; converts into rich garden soil within 2 weeks after burying",
      "seasonality": {
          "north": "Tucks neatly under warm kitchen sink cabinets for convenient year-round use",
          "central": "Eliminates rotting food odors completely during sweltering summer heat",
          "south": "Diverts 100% of household kitchen scraps away from municipal landfills",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Lactic Acid Anaerobic Bokashi Bio-Conversion System",
          "native_range": "Domestic Zero-Waste Agroecological Invention",
          "active_compounds": [
              "Lactobacillus plantarum & Saccharomyces cerevisiae Yeasts",
              "Antimicrobial Organic Lactic Acid Matrix",
              "Trace-Mineral Dense Bokashi Leachate Juice",
              "Preserves 100% of Natural Organic Nitrogen"
          ],
          "soil_ph": "Sour fermented leachate pH 3.5 - 4.0 (Diluted 1:500 achieves neutral pH 6.5)",
          "ideal_temp": "20°C - 35°C indoor room comfort",
          "pot_size": "15L - 20L airtight fermenting buckets with bottom drainage spigot"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Chop Scraps and Layer in Bucket",
              "instruction": "Chop vegetable peelings, leftover rice, and scraps into 3cm chunks and spread a 5cm layer into bucket."
          },
          {
              "step": 2,
              "title": "Sprinkle Bokashi Bran and Compress",
              "instruction": "Scatter 1-2 handfuls of Bokashi bran evenly across food, pressing down firmly with a tamper to expel air."
          },
          {
              "step": 3,
              "title": "Seal Lid and Drain Liquid Gold",
              "instruction": "Lock airtight lid; open the base spigot every 3 days to collect probiotic Bokashi tea for garden watering."
          }
      ],
      "faqs": [
          {
              "question": "Can Bokashi compost cooked meats and dairy scraps?",
              "answer": "Yes! Unlike conventional aerobic compost, Bokashi’s lactic fermentation safely pickles meats and dairy without rotting."
          },
          {
              "question": "Will foul odors escape into the kitchen?",
              "answer": "No! Airtight rubber gaskets seal the bin, and lactic fermentation yields a pleasant pickled cider scent."
          }
      ],
      "monetization_tips": [
          "Produce organic Bokashi bran bags and sell customized airtight kitchen fermentation buckets."
      ],
      "tags": [
          "Bokashi",
          "Kitchen Scraps",
          "Odorless Compost",
          "Lactic Acid",
          "Circular Economy"
      ]
  },

  'recycle-12': {
      "common_name": "Upcycled Construction PVC Pipe NFT Hydroponic System",
      "aliases": [
          "PVC Hydroponic System",
          "DIY NFT Pipe Garden",
          "Upcycled Hydroponics"
      ],
      "description": "Upcycles discarded 90mm construction PVC pipe offcuts into an automated recirculating Nutrient Film Technique (NFT) hydroponic system. Harvests 100% clean, pesticide-free salad greens without soil.",
      "quick_answer": "Drill 50mm net-pot holes spaced 15cm apart on reclaimed PVC pipes, mount on a 2% gradient, and use a mini 15W aquarium pump to recirculate nutrient solution across plant roots.",
      "growth_time": "3 hours system assembly; crisp hydroponic leafy greens ready in 25-30 days",
      "seasonality": {
          "north": "Produces sweet, crisp salad greens through autumn and winter seasons",
          "central": "Continuous water flow keeps delicate root systems cool in midsummer heat",
          "south": "Year-round heavy harvests of water spinach, Asian greens, and fresh basil",
          "best_months": [
              1,
              2,
              3,
              4,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Recycled Polymer Hydroponic Nutrient Film Technique (NFT)",
          "native_range": "High-Tech DIY Urban Agriculture Invention",
          "active_compounds": [
              "Closed-Loop Recirculation Conserving 90% Water",
              "Thermal-Insulating Rigid PVC-U Piping",
              "Ultra-Efficient 15W Submersible Aquarium Pump",
              "Certified Pure Vegetables Zero Heavy-Metal Residue"
          ],
          "soil_ph": "Nutrient solution pH 5.8 - 6.5, electrical conductivity 600 - 900 ppm",
          "ideal_temp": "18°C - 32°C",
          "pot_size": "2m - 4m modular pipe tracks with 4-6 parallel channels"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Hole-Saw Net Pot Ports on PVC Pipes",
              "instruction": "Use a 50mm hole saw to drill net pot openings every 15cm along reclaimed 90mm PVC pipes."
          },
          {
              "step": 2,
              "title": "Mount Sloped Frame and Return Bends",
              "instruction": "Assemble pipes on a sturdy rack with a gentle 2cm-per-meter slope and connect with U-bends."
          },
          {
              "step": 3,
              "title": "Connect Pump and Insert Seedlings",
              "instruction": "Plumb aquarium pump from reservoir to top inlet and insert sponge-rooted seedlings into net pots."
          }
      ],
      "faqs": [
          {
              "question": "Will recycled PVC pipes leach harmful chemicals into vegetables?",
              "answer": "Reclaimed PVC-U construction pipe is washed clean; roots only touch the clean flowing water film absorbing pure mineral ions."
          },
          {
              "question": "Does running the circulation pump consume significant power?",
              "answer": "The 15W pump on an intermittent 15-min timer uses less than 3,000 VND (~$0.12) of electricity per month."
          }
      ],
      "monetization_tips": [
          "Design and fabricate affordable DIY upcycled PVC hydroponic systems for urban apartments."
      ],
      "tags": [
          "Hydroponics",
          "PVC Pipe",
          "NFT System",
          "Clean Greens",
          "Upcycled Materials"
      ]
  },

  'recycle-13': {
      "common_name": "Micro-Drip Pressure Compensating Emitter Upcycled Mod",
      "aliases": [
          "DIY Drip Emitter",
          "Ballpoint Pen Drip Irrigation",
          "Upcycled Micro Drip Mod"
      ],
      "description": "An ingenious drop-by-drop precision irrigation emitter upcycled from empty ballpoint pen refills and medical IV drip roller clamps. Delivers a steady 1-2 liters/hour without clogging from waterborne sand.",
      "quick_answer": "Removes the tiny roller ball from an empty pen tip to create a micro-capillary orifice, connected to flexible medical tubing with an adjustable roller clamp for exact drops per minute.",
      "growth_time": "10-minute build; operates reliably drop-by-drop year-round",
      "seasonality": {
          "north": "Delivers precise drops without splashing soil onto indoor apartment floors",
          "central": "Maintains steady moisture around root balls during scorching summer droughts",
          "south": "Nourishes prized bonsai and rare foliage plants with tailored care",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Micro-Hydraulic Precision Upcycled Irrigation Mod",
          "native_range": "Micro-Water Conservation Agricultural Invention",
          "active_compounds": [
              "Precision Flow Regulation from 10 to 60 drops/minute",
              "Non-Corroding Metal Needle Tip Resisting Algae Clogging",
              "Precise Pinch Roller Hydrostatic Regulation",
              "Completely Zero Electricity Required"
          ],
          "soil_ph": "Unaffected by emitter",
          "ideal_temp": "All outdoor and indoor temperatures",
          "pot_size": "Suitable for pots from mini tabletop planters to large shrubs"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Clean Empty Pen Refill and Tip",
              "instruction": "Flush empty pen refill with rubbing alcohol and gently dislodge the ballpoint to open the micro-capillary."
          },
          {
              "step": 2,
              "title": "Fit Medical Tubing with Roller Clamp",
              "instruction": "Insert metal tip into sterile medical silicone tubing fitted with a graduated roller clamp."
          },
          {
              "step": 3,
              "title": "Insert at Root Zone and Adjust Flow",
              "instruction": "Anchor tip near root crown and calibrate roller wheel to deliver 20 drops per minute."
          }
      ],
      "faqs": [
          {
              "question": "Could residual ballpoint ink contaminate plant roots?",
              "answer": "Refills are soaked in alcohol and thoroughly flushed clean of all ink before installation."
          },
          {
              "question": "Are these metal tips less prone to mineral clogging?",
              "answer": "Yes! Polished stainless steel metal tips resist algae and calcium crusting far better than cheap plastic nozzles."
          }
      ],
      "monetization_tips": [
          "Produce DIY upcycling video tutorials showcasing zero-waste smart garden innovations."
      ],
      "tags": [
          "Drip Irrigation",
          "Ballpoint Pen",
          "IV Tubing",
          "DIY Upcycling",
          "Water Saving"
      ]
  },

  'recycle-14': {
      "common_name": "Banana Peel & Eggshell Organic Bio-Available Potassium Calcium Tea",
      "aliases": [
          "Banana Eggshell Fertilizer",
          "Natural Bio-Potassium Tea",
          "Organic Calcium Elixir"
      ],
      "description": "An organic homemade foliar and soil tea combining potassium-dense banana peels and calcium-rich roasted eggshells extracted with vinegar or rice-wash water. Enhances blossom set, sweetens fruit, and prevents blossom-end rot naturally.",
      "quick_answer": "Ferment diced banana peels in rice-wash water for 3 days; crush roasted eggshells in rice vinegar to extract bio-available calcium acetate, then blend and dilute 1:20 for weekly feeding.",
      "growth_time": "3-5 days extraction; feed flowering and fruiting plants weekly",
      "seasonality": {
          "north": "Stimulates prolific flower buds on roses and peach blossoms for Lunar New Year",
          "central": "Calcium strengthens cell walls to prevent fruit split during heavy monsoon downpours",
          "south": "Powers continuous sweet fruiting on potted guava, pomegranate, and citrus",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Domestic Kitchen Mineral Extraction Organic Fertilizer",
          "native_range": "Traditional Domestic Circular Fertilizer Formulation",
          "active_compounds": [
              "Soluble Organic Potassium (K2O) from Banana Peels",
              "Fast-Absorbing Calcium Acetate from Acid-Reacted Eggshells",
              "Bio-Available Magnesium and Phosphorus for Floral Differentiation",
              "100% Free of Synthetic Chemical Stabilizers"
          ],
          "soil_ph": "Diluted solution drenches soil at optimal pH 6.2 - 6.8",
          "ideal_temp": "22°C - 35°C",
          "pot_size": "2L - 5L glass fermentation jars or recycled plastic jugs"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Dice Banana Peels and Roast Eggshells",
              "instruction": "Dice banana peels into 1cm ribbons; wash eggshells, roast dry in a skillet, and crush finely in a mortar."
          },
          {
              "step": 2,
              "title": "Extract Calcium Acetate with Vinegar",
              "instruction": "Submerge crushed eggshells in rice vinegar (1:5 ratio); bubbling CO2 indicates conversion to soluble calcium."
          },
          {
              "step": 3,
              "title": "Steep Banana Peels and Combine",
              "instruction": "Steep banana ribbons in rice water for 3 days, strain, combine with calcium acetate, and dilute 1:20."
          }
      ],
      "faqs": [
          {
              "question": "Will banana water attract annoying ants and fruit flies?",
              "answer": "The mild vinegar acidity and natural fermentation deter pests, eliminating fruit fly attraction."
          },
          {
              "question": "Which plants benefit most from this tonic?",
              "answer": "Exceptional for heavy blossom setters and fruiting plants like roses, strawberries, tomatoes, and chilis."
          }
      ],
      "monetization_tips": [
          "Bottle organic microbial banana-eggshell bio-fertilizers for rose and fruit tree hobbyists."
      ],
      "tags": [
          "Banana Peel",
          "Eggshells",
          "Organic Potassium",
          "Natural Calcium",
          "Rose Blooms"
      ]
  },

  'recycle-15': {
      "common_name": "DIY Upcycled Styrofoam Aquaponics Micro-Ecosystem",
      "aliases": [
          "Styrofoam Aquaponics",
          "DIY Fish-Plant Ecosystem",
          "Closed-Loop Aquaponics"
      ],
      "description": "A closed-loop symbiotic ecosystem built from 2 recycled styrofoam shipping boxes. Lower tank houses guppies or freshwater climbing perch; upper tier grows fresh vegetables in expanded clay pebbles. Fish waste fertilizes plants, and plant roots clean the fish water.",
      "quick_answer": "Lower styrofoam box holds fish; a 5W mini pump elevates water to upper vegetable bed where a DIY bell siphon creates an automatic flood-and-drain oxygenating cycle.",
      "growth_time": "3 hours build; biological nitrogen cycle balances in 14 days",
      "seasonality": {
          "north": "Cover with clear plastic sheeting to keep fish warm during cold winter spells",
          "central": "Continuous closed-loop circulation prevents water evaporation during dry months",
          "south": "Healthy fish and crisp organic salad greens harvested continuously year-round",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Closed-Loop Recirculating Aquaponic Agroecology",
          "native_range": "Urban Circular Aquaculture-Agriculture Invention",
          "active_compounds": [
              "Nitrosomonas Bacteria Oxidizing Ammonia into Nitrites",
              "Nitrobacter Bacteria Converting Nitrites into Plant-Feeding Nitrates",
              "Automatic Bell Siphon Flood-and-Drain Aeration Action",
              "Zero Fertilizer Additions and Zero Water Changes Required"
          ],
          "soil_ph": "Balanced ecosystem pH 6.8 - 7.2 healthy for both fish and greens",
          "ideal_temp": "22°C - 32°C",
          "pot_size": "Two stacked 40x60cm upcycled seafood styrofoam boxes"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Waterproof Lower Fish Tank",
              "instruction": "Line lower box with heavy-duty black pond liner or waterproof cement coating to hold fish safely."
          },
          {
              "step": 2,
              "title": "Fabricate Automatic Bell Siphon",
              "instruction": "Install a central drain pipe fitted with an upcycled plastic bottle bell siphon to automate flood-and-drain cycles."
          },
          {
              "step": 3,
              "title": "Fill Clay Pebbles and Introduce Fish",
              "instruction": "Spread expanded clay pebbles in top bed, transplant seedlings, and introduce 15-20 guppies into bottom pond."
          }
      ],
      "faqs": [
          {
              "question": "Does the fish tank require periodic water changes?",
              "answer": "Never! Plant roots and nitrifying bacteria in the clay pebble bed continuously bio-filter water 24/7."
          },
          {
              "question": "Do the vegetables require synthetic chemical fertilizers?",
              "answer": "Never! Organic fish food provides all necessary nutrients via fish waste, ensuring 100% pure organic produce."
          }
      ],
      "monetization_tips": [
          "Assemble turnkey tabletop styrofoam aquaponics kits as educational STEM nature projects for schools."
      ],
      "tags": [
          "Aquaponics",
          "Styrofoam Box",
          "Fish and Veggies",
          "Closed Loop",
          "Bell Siphon"
      ]
  },

  'culinary-11': {
      "common_name": "Roasted Ginger, Lemongrass & Wild Honey Lung-Warming Infusion",
      "aliases": [
          "Roasted Ginger Tea",
          "Lemongrass Ginger Wild Honey",
          "Lung-Warming Elixir"
      ],
      "description": "A traditional Vietnamese therapeutic tea slow-roasting mature ginger on hot coals until charred and fragrant, simmered with bruised lemongrass stalks, young lime peel, and raw forest honey. Warms spleen-stomach and expels deep cold.",
      "quick_answer": "Roast unpeeled mature ginger over flames until aromatic; simmer with crushed lemongrass for 10 minutes, stir in wild honey and fresh lime juice, and sip piping hot.",
      "growth_time": "15-minute preparation; instant cold-dispelling relief",
      "seasonality": {
          "north": "Supreme wellness tea for cold northern winters and drizzly northeast monsoon snaps",
          "central": "Warms internal core and prevents stomach chills during prolonged rainy seasons",
          "south": "A restorative morning beverage invigorating blood circulation and mental focus",
          "best_months": [
              1,
              2,
              3,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Zingiberaceae & Cymbopogon Thermal Metabolic Pharmacology",
          "native_range": "Vietnamese Traditional Botanical Pharmacopoeia",
          "active_compounds": [
              "Thermogenic Gingerols & Shogaols Boosting Microcirculation",
              "Antimicrobial Citral & Geraniol from Lemongrass",
              "Live Enzymes & Natural Polyphenols from Wild Forest Honey",
              "Immune-Boosting Vitamin C and Volatile Lime Terpenes"
          ],
          "soil_ph": "Not applicable",
          "ideal_temp": "Sip piping hot between 50°C - 60°C",
          "pot_size": "Artisanal heat-retaining ceramic tea mugs"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Char Mature Ginger Over Flames",
              "instruction": "Roast unpeeled mature ginger directly over a burner until skin is blistered and deeply fragrant, then crush."
          },
          {
              "step": 2,
              "title": "Simmer with Fresh Lemongrass",
              "instruction": "Add charred ginger and 2 bruised lemongrass stalks to 500ml water; simmer gently for 8-10 minutes."
          },
          {
              "step": 3,
              "title": "Stir Wild Honey and Sip Warm",
              "instruction": "Pour into mugs, allow to cool slightly to 50°C, stir in 2 spoons of wild honey, and squeeze fresh lime."
          }
      ],
      "faqs": [
          {
              "question": "Why roast ginger over an open flame first?",
              "answer": "Roasting converts gingerols into shogaols, which possess double the thermogenic warming potency without irritating stomach linings."
          },
          {
              "question": "Why avoid adding raw honey to boiling water?",
              "answer": "Water temperatures exceeding 60°C denature delicate living enzymes and precious vitamins in raw honey."
          }
      ],
      "monetization_tips": [
          "Pack freeze-dried herbal tea ingredients in eco-friendly kraft pouches for gift markets."
      ],
      "tags": [
          "Roasted Ginger",
          "Lemongrass",
          "Wild Honey",
          "Cold Relief",
          "Lung Warming"
      ]
  },

  'culinary-12': {
      "common_name": "Artisanal Lacto-Fermented Indigenous Chili Sauce Recipe",
      "aliases": [
          "Artisanal Fermented Chili",
          "Living Probiotic Hot Sauce",
          "Natural Fermented Chili Sauce"
      ],
      "description": "An ancestral hot sauce recipe lacto-fermenting ripe bird’s eye chilis with sweet glutinous rice wine yeast, purple garlic, and sun-dried sea salt in ceramic crocks. Delivers deep, lingering heat and live probiotics.",
      "quick_answer": "Coarsely crush fresh chilis with garlic and unrefined sea salt; ferment anaerobically in ceramic crocks with rice wine starter for 21 days for smooth, natural preservative-free acidity.",
      "growth_time": "21 days fermentation; keeps 12 months with rich savory complexity",
      "seasonality": {
          "north": "Invigorating warming table condiment brightening winter dining tables",
          "central": "Irreplaceable companion to bun bo, banh mi, and Mi Quang specialties",
          "south": "Gourmet artisanal condiment elevating traditional pho and noodle broths",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Capsicum & Probiotic Lacto-Fermentation Gastronomy",
          "native_range": "Traditional Fermented Vietnamese Gastronomy",
          "active_compounds": [
              "Thermogenic Capsaicin Stimulating Caloric Expenditure",
              "Live Beneficial Lactic Acid Bacteria Supporting Gut Flora",
              "Allicin from Garlic Enhancing Immune Resilience",
              "Zero Artificial Dyes and Zero Sodium Benzoate Preservatives"
          ],
          "soil_ph": "Natural fermented pH 3.6 - 4.0 ensures complete natural shelf-stability",
          "ideal_temp": "Store in cool pantry or refrigerator",
          "pot_size": "300ml - 500ml glass jars or ceramic crocks"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Clean Chilis and Dry Thoroughly",
              "instruction": "Stem red chilis, rinse in mild salt water, and spread across bamboo trays to dry completely in shade."
          },
          {
              "step": 2,
              "title": "Coarsely Grind with Garlic, Salt, and Starter",
              "instruction": "Grind chilis with peeled purple garlic, sea salt, and a splash of sticky rice wine to create an optimal starter culture."
          },
          {
              "step": 3,
              "title": "Ferment Anaerobically for 21 Days",
              "instruction": "Pack into ceramic crocks, submerge under weights, and ferment at room temperature for 21 days until bubbly and aromatic."
          }
      ],
      "faqs": [
          {
              "question": "Why is lacto-fermented hot sauce superior to commercial sauces?",
              "answer": "Commercial sauces rely on modified cornstarch, refined sugar, and synthetic preservatives; lacto-fermentation yields live probiotics and clean natural heat."
          },
          {
              "question": "Does the sauce require refrigeration?",
              "answer": "Thanks to natural lactic acidity below pH 4.0, the sauce remains completely shelf-stable at room temperature for an entire year."
          }
      ],
      "monetization_tips": [
          "Bottle small-batch artisanal fermented hot sauces for gourmet food markets and boutique restaurants."
      ],
      "tags": [
          "Fermented Chili",
          "Hot Sauce",
          "Probiotic",
          "No Preservatives",
          "Birdseye Chili"
      ]
  },

  'culinary-13': {
      "common_name": "Steamed Indian Borage, Calamondin & Rock Sugar Cough Elixir",
      "aliases": [
          "Indian Borage Cough Syrup",
          "Calamondin Borage Elixir",
          "Traditional Herbal Cough Syrup"
      ],
      "description": "A gentle, time-tested Vietnamese cough syrup safe for children and nursing mothers. Steams succulent thick Indian borage leaves with seeded calamondin citrus, fresh garlic chives, and crystallized rock sugar.",
      "quick_answer": "Chop borage leaves and steam with halved seeded calamondins and natural rock sugar for 45 minutes; yields an amber, golden syrup that coats irritated throats instantly.",
      "growth_time": "50-minute gentle steaming; keeps 3 months refrigerated",
      "seasonality": {
          "north": "Trusted folk remedy for childhood coughs and congested throats during winter",
          "central": "Relieves tickling sore throats during rainy, damp seasonal shifts",
          "south": "Soothes vocal fatigue for teachers, speakers, and vocal professionals",
          "best_months": [
              1,
              2,
              3,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Lamiaceae & Rutaceae Pediatric Herbal Therapy",
          "native_range": "Vietnamese Family Herbal Medicine",
          "active_compounds": [
              "Carvacrol & Thymol in Borage Delivering Potent Antibacterial Action",
              "Limonene in Calamondin Peels Liquefying Viscous Mucus",
              "Natural Vitamin C Strengthening Vascular Capillaries",
              "Rock Sugar Soothing Lung Dryness and Nourishing Vital Fluids"
          ],
          "soil_ph": "Not applicable",
          "ideal_temp": "Store sealed glass jars in cool pantry or refrigerator",
          "pot_size": "300ml - 500ml airtight glass jars"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Clean and Prep Botanicals",
              "instruction": "Wash fresh Indian borage leaves and shred finely; halve calamondins and remove seeds to eliminate bitterness."
          },
          {
              "step": 2,
              "title": "Combine with Rock Sugar in Steaming Bowl",
              "instruction": "Place ingredients into a ceramic bowl with crystallized rock sugar and sliced young ginger."
          },
          {
              "step": 3,
              "title": "Steam in Water Bath and Strain",
              "instruction": "Steam over low heat for 40-45 minutes, press pulp to express all aromatic golden syrup, and bottle."
          }
      ],
      "faqs": [
          {
              "question": "Is this formula safe for infants under 1 year old?",
              "answer": "Yes! Prepared with pure crystallized rock sugar (completely honey-free), it is gentle and safe for infants over 6 months."
          },
          {
              "question": "Why must calamondin seeds be removed before cooking?",
              "answer": "Calamondin seeds release acrid bitter compounds when cooked; removing seeds keeps the syrup pleasantly sweet-tart."
          }
      ],
      "monetization_tips": [
          "Handcraft artisanal herbal cough syrups for health-conscious urban mothers."
      ],
      "tags": [
          "Indian Borage",
          "Calamondin",
          "Rock Sugar",
          "Cough Syrup",
          "Pediatric Remedy"
      ]
  },

  'culinary-14': {
      "common_name": "Ampelopsis Cantoniensis Wild Forest Gastro-Protective Tea",
      "aliases": [
          "Wild Che Day Tea",
          "Cao Bang Gastro Tea",
          "Ampelopsis Forest Infusion"
      ],
      "description": "A prized wild forest medicinal tea harvested from highland limestone cliffs in Cao Bang and Sa Pa. Coated with natural white snowy yeast frost rich in flavonoids that neutralize Helicobacter pylori (HP) and soothe peptic ulcers.",
      "quick_answer": "Steep 15-20g of snow-frosted wild vine tea with 500ml of 95°C water for 10 minutes; sip warm amber tea 30 minutes before meals for gastro-protective coating.",
      "growth_time": "10-minute infusion; daily soothing stomach wellness ritual",
      "seasonality": {
          "north": "Celebrated high-altitude botanical specialty of Hoang Lien Son and Cao Bang ranges",
          "central": "Quenches internal heat, relieving upper abdominal burning and acid reflux",
          "south": "Mindful corporate desk tonic melting away stress-induced stomach cramps",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Vitaceae Mountain Forest Pharmacology",
          "native_range": "Hoang Lien Son Mountain Range & Northeast Limestone Cliffs, Vietnam",
          "active_compounds": [
              "Myricetin & Dihydromyricetin Inhibiting Helicobacter pylori",
              "Natural Plant Tannins Rapidly Astringing Peptic Ulcers",
              "Broad-Spectrum Total Flavonoids Neutralizing Gastric Acid",
              "Zero Side Effects during Long-Term Daily Consumption"
          ],
          "soil_ph": "Not applicable",
          "ideal_temp": "Brewing water temperature 90°C - 95°C",
          "pot_size": "Glass teapot or 1-liter thermal flask"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Rinse and Awaken Vine Leaves",
              "instruction": "Place 20g wild vine tea into a glass pot, pour a splash of boiling water, swirl, and discard rinse."
          },
          {
              "step": 2,
              "title": "Steep with Licorice Vine",
              "instruction": "Pour 600ml of 95°C water, cover tightly, and steep for 10-15 minutes to release active snowy flavonoids."
          },
          {
              "step": 3,
              "title": "Sip Warm 30 Minutes Before Meals",
              "instruction": "Drink 1 warm cup 30 minutes before breakfast and lunch to establish a protective mucosal coating."
          }
      ],
      "faqs": [
          {
              "question": "Is the white powdery coating on leaves a sign of spoilage?",
              "answer": "No! It is a natural white frost that develops during traditional anaerobic leaf curing; heavier frost denotes higher medicinal purity."
          },
          {
              "question": "Does Che Day cause caffeine jitters or sleeplessness?",
              "answer": "No! It is 100% caffeine-free; in fact, its flavonoids actively soothe neural tension and promote deep, restful sleep."
          }
      ],
      "monetization_tips": [
          "Package premium mountain Che Day tea for corporate professionals managing digestive stress."
      ],
      "tags": [
          "Che Day",
          "Stomach Ulcers",
          "HP Bacteria",
          "Highland Forest",
          "Herbal Gastro Tea"
      ]
  },

  'culinary-15': {
      "common_name": "Ocimum Tenuiflorum Var. White Holy Basil Herbal Sea Salt",
      "aliases": [
          "La E White Basil Salt",
          "Phu Yen Herbal Salt",
          "Grilled Chicken Basil Salt"
      ],
      "description": "The iconic culinary dipping salt of Phu Yen province hand-pounded from fresh garden-picked white holy basil leaves, crackled roasted sea salt, and fiery green mountain chilis. The cool spicy aroma pairs exquisitely with wood-fired chicken.",
      "quick_answer": "Pound fresh white basil leaves in a stone mortar with fiery green chilis and crisp toasted sea salt, finished with a squeeze of fresh lime for a legendary emerald dipping salt.",
      "growth_time": "10-minute crafting; served freshly pounded at the table",
      "seasonality": {
          "north": "Sensational aromatic condiment elevating family barbecue feasts",
          "central": "The unmistakable soul of Phu Yen wood-fired chicken and chicken hotpot",
          "south": "A wildly celebrated regional gourmet herbal seasoning across major food hubs",
          "best_months": [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Lamiaceae Indigenous Coastal Spice Gastronomy",
          "native_range": "Phu Yen Coastal Province, South-Central Vietnam",
          "active_compounds": [
              "High Eugenol & Citral Volatiles Delivering Cool Pungency",
              "Natural Mountain Capsaicin Warming Stomach Fire",
              "Marine Trace Electrolytes in Slow-Roasted Sea Salt",
              "Stimulates Digestive Bile Secretion for Rich Meats"
          ],
          "soil_ph": "Not applicable",
          "ideal_temp": "Best enjoyed freshly hand-pounded on the day of preparation",
          "pot_size": "Artisanal dipping bowls"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Pick Fresh White Basil Leaves",
              "instruction": "Harvest tender white holy basil leaves early in the morning to capture concentrated aromatic oils, and rinse dry."
          },
          {
              "step": 2,
              "title": "Slow-Toast Sea Salt to Crispness",
              "instruction": "Roast coarse sea salt in an iron pan until kernels crackle bone-dry and aromatic."
          },
          {
              "step": 3,
              "title": "Hand-Crush in Stone Mortar",
              "instruction": "Pound white basil leaves, green mountain chilis, and toasted salt together in a stone mortar until a vivid emerald paste forms."
          }
      ],
      "faqs": [
          {
              "question": "How does white holy basil differ from sweet Thai basil?",
              "answer": "White holy basil features fine velvety hairs, white blooms, and far higher eugenol content, giving a distinct cooling, clove-like herbal pungency."
          },
          {
              "question": "Can this herb salt be preserved for travel?",
              "answer": "Yes, dehydrating the blended paste at 50°C produces an aromatic dry seasoning that stores for 3-6 months."
          }
      ],
      "monetization_tips": [
          "Produce freeze-dried white basil dipping salt jars for specialty grill and hotpot restaurants."
      ],
      "tags": [
          "White Basil",
          "Phu Yen",
          "Chicken Salt",
          "Green Chili",
          "Regional Artisan Spice"
      ]
  },

  'forest-11': {
      "common_name": "U Minh Ha National Park Sanctuary (Melaleuca Peat Swamp Forest Biome)",
      "aliases": [
          "U Minh Ha National Park",
          "Ca Mau Melaleuca Forest",
          "Mui Ca Mau Biosphere Reserve Core"
      ],
      "description": "Vast ancient peat swamp Melaleuca wetlands at the southernmost tip of Vietnam covering 8,527 hectares (85,270,000 m²). UNESCO Biosphere Core (2009) world-famous for the centuries-old intangible heritage of wild honey harvesting (Gac Keo Ong).",
      "quick_answer": "Protects an irreplaceable ancient peat swamp Melaleuca forest. Each NFT sponsors 10,000 m² (1 ha) of pristine Ca Mau wetland peat forest.",
      "growth_time": "Ancient flooded peat swamp forest preserved perpetually",
      "seasonality": {
          "north": "Generous southern wilderness immortalized in legendary folklore tales",
          "central": "Vital freshwater reservoir sweetening coastal Ca Mau soils",
          "south": "Peak honey season fills the air with sweet Melaleuca blossom scent from Nov to Apr",
          "best_months": [
              1,
              2,
              3,
              4,
              11,
              12
          ]
      },
      "botanical_details": {
          "family": "Melaleuca Cajuputi Tropical Peat Swamp Forest Ecosystem",
          "native_range": "U Minh and Tran Van Thoi districts, Ca Mau Province",
          "active_compounds": [
              "Vast Ancient Carbon-Rich Peat Soil Substratum",
              "White-Flowering Melaleuca Trees Yielding Pure Forest Honey",
              "National Intangible Heritage of Wild Honey Luring (Gac Keo Ong)",
              "Rich Aquatic Delta Fauna and Flora Guilds"
          ],
          "soil_ph": "3.8 - 4.8 (Characteristic acidic peat marsh soils)",
          "ideal_temp": "26°C - 34°C sunny southern maritime",
          "pot_size": "8,527 hectares sanctuary (10,000 m² per conservation NFT)"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Visit U Minh Ha with GPS Enabled",
              "instruction": "Travel to U Minh Ha National Park (Ca Mau) within 9km radius of park center. Turn on GPS."
          },
          {
              "step": 2,
              "title": "Verify Web3 GPS Check-in",
              "instruction": "Click \"Verify Forest GPS Location\" on Web3 Sandbox to claim your authenticated 24-hour Check-in Pass."
          },
          {
              "step": 3,
              "title": "Mint 10,000 m² U Minh Ha Forest NFT",
              "instruction": "Sign Web3 transaction to secure permanent on-chain sponsorship of 1 hectare of peat swamp Melaleuca forest."
          }
      ],
      "faqs": [
          {
              "question": "What makes the wild honey harvesting craft here so extraordinary?",
              "answer": "Recognized as a National Intangible Heritage, artisans position sloped tree poles that lure wild forest bee colonies to construct natural honeycombs."
          },
          {
              "question": "What is the maximum NFT allocation for U Minh Ha?",
              "answer": "8,527 hectares corresponds to an immutable maximum supply of 8,527 NFT lots."
          }
      ],
      "monetization_tips": [
          "Holders receive the Guardian of Ca Mau Melaleuca Forest credential and priority access to authentic honey expeditions."
      ],
      "tags": [
          "U Minh Ha",
          "Ca Mau",
          "Melaleuca Forest",
          "Wild Honey",
          "UNESCO Biosphere",
          "Peat Swamp"
      ]
  },

  'forest-12': {
      "common_name": "U Minh Thuong National Park Sanctuary (Peat Swamp Ramsar Biome)",
      "aliases": [
          "U Minh Thuong National Park",
          "Kien Giang Melaleuca Forest",
          "World Ramsar Site 2,228"
      ],
      "description": "An ASEAN Heritage Park and the world’s 2,228th Ramsar Wetland covering 8,038 hectares (80,380,000 m²). Preserves the last pristine semi-inundated ancient peat swamp Melaleuca forest in the Mekong Delta and sanctuary for the hairy-nosed otter.",
      "quick_answer": "Houses ancient peat layers up to 1.5m thick with 243 vascular plant species and waterbird colonies. Each NFT protects 10,000 m² (1 ha) of Ramsar swamp wetland.",
      "growth_time": "Primeval inundated peat swamp forest preserved perpetually",
      "seasonality": {
          "north": "Internationally recognized ecological marvel of the Southern Delta",
          "central": "Placid freshwater wetlands teeming with indigenous fish and aquatic life",
          "south": "Floating flood season offers breathtaking boat journeys through giant Melaleuca stands",
          "best_months": [
              9,
              10,
              11,
              12,
              1,
              2
          ]
      },
      "botanical_details": {
          "family": "Tropical Peat Swamp Forest Ramsar Wetland Biome",
          "native_range": "U Minh Thuong District, Kien Giang Province",
          "active_compounds": [
              "Ancient Subterranean Peat Stratum up to 1.5 Meters Deep",
              "Critical Sanctuary for Critically Endangered Hairy-Nosed Otters (Lutra sumatrana)",
              "Centuries-Old Primeval Melaleuca Forest Giants",
              "Expansive Freshwater Marshes of Trang Doi and Trang Chim"
          ],
          "soil_ph": "3.5 - 4.5",
          "ideal_temp": "25°C - 33°C",
          "pot_size": "8,038 hectares sanctuary (10,000 m² per conservation NFT)"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Visit U Minh Thuong with GPS",
              "instruction": "Travel to U Minh Thuong National Park (Kien Giang) within 9km radius. Turn on GPS."
          },
          {
              "step": 2,
              "title": "Verify Web3 GPS Check-in",
              "instruction": "Press \"Verify Forest GPS Location\" on Web3 Sandbox to claim your authenticated 24-hour Check-in Pass."
          },
          {
              "step": 3,
              "title": "Mint 10,000 m² U Minh Thuong Ramsar NFT",
              "instruction": "Sign Web3 transaction to record your 1 hectare Ramsar peat wetland stewardship on the blockchain."
          }
      ],
      "faqs": [
          {
              "question": "Why is U Minh Thuong peat crucial for climate change mitigation?",
              "answer": "Peat swamp soils store exponentially more carbon per square meter than conventional terrestrial forests worldwide."
          },
          {
              "question": "What is the maximum NFT allocation for U Minh Thuong?",
              "answer": "Encompassing 8,038 hectares, the maximum supply is capped at exactly 8,038 NFT lots."
          }
      ],
      "monetization_tips": [
          "Holders earn the Protector of ASEAN Heritage credential and guided birdwatching privileges."
      ],
      "tags": [
          "U Minh Thuong",
          "Kien Giang",
          "ASEAN Heritage",
          "Ramsar 2228",
          "Hairy-Nosed Otter",
          "Peat Marsh"
      ]
  },

  'forest-13': {
      "common_name": "Yok Don National Park Sanctuary (Dipterocarp Deciduous Dry Forest Biome)",
      "aliases": [
          "Yok Don National Park",
          "Yok Don Dry Forest Reserve",
          "Kingdom of the Central Highlands Elephants"
      ],
      "description": "Vietnam’s second largest national park spanning an immense 115,545 hectares (1,155,450,000 m²). The only sanctuary in Vietnam preserving the unique deciduous dry dipterocarp forest ecosystem, home to roaming wild Asian elephants.",
      "quick_answer": "Dipterocarp forest sheds leaves in the dry season into a golden savannah and bursts green with monsoons. Each NFT protects 10,000 m² (1 ha) of Central Highlands wilderness.",
      "growth_time": "Gigantic centuries-old dipterocarp dry forest preserved perpetually",
      "seasonality": {
          "north": "Grand wild landscape capturing the heroic spirit of the Central Highlands",
          "central": "Deciduous dry season (Dec-Apr) creates a dramatic African-like golden savannah landscape",
          "south": "Monsoon season (May-Nov) brings rushing waters along the reverse-flowing Serepok River",
          "best_months": [
              11,
              12,
              1,
              2,
              3,
              4
          ]
      },
      "botanical_details": {
          "family": "Dipterocarpaceae Deciduous Dry Forest Ecosystem",
          "native_range": "Buon Don and Ea Sup districts, Dak Lak Province",
          "active_compounds": [
              "Deciduous Dipterocarp Species: Dipterocarpus tuberculatus, Shorea obtusa",
              "Largest Population of Wild Asian Elephants (Elephas maximus) in Vietnam",
              "Guar, Banteng, and Rare Ungulate Populations",
              "Legendary Serepok River Flowing Westward into the Mekong"
          ],
          "soil_ph": "5.5 - 6.5 (Leached grey soils over volcanic bedrock)",
          "ideal_temp": "20°C - 35°C",
          "pot_size": "115,545 hectares sanctuary (10,000 m² per conservation NFT)"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Visit Yok Don National Park with GPS",
              "instruction": "Travel to Buon Don district (Dak Lak) within 25km radius of park center. Enable GPS."
          },
          {
              "step": 2,
              "title": "Verify Web3 GPS Check-in",
              "instruction": "Click \"Verify Forest GPS Location\" on Web3 Sandbox to receive an authenticated 24-hour Check-in Pass."
          },
          {
              "step": 3,
              "title": "Mint 10,000 m² Yok Don Forest NFT",
              "instruction": "Sign Web3 transaction to claim on-chain sponsorship for 1 hectare of ancient dipterocarp wilderness."
          }
      ],
      "faqs": [
          {
              "question": "What characterizes a Dipterocarp dry forest?",
              "answer": "It is an open-canopy forest dominated by winged-seed dipterocarp trees that shed leaves during dry months, unique in Vietnam to Yok Don."
          },
          {
              "question": "What is the maximum NFT allocation for Yok Don?",
              "answer": "Covering 115,545 hectares, the maximum supply is capped at exactly 115,545 NFT lots."
          }
      ],
      "monetization_tips": [
          "Holders earn the Protector of Central Highlands Elephants credential and ethical elephant-watching tour benefits."
      ],
      "tags": [
          "Yok Don",
          "Dak Lak",
          "Dipterocarp Forest",
          "Wild Elephants",
          "Serepok River",
          "Central Highlands"
      ]
  },

  'forest-14': {
      "common_name": "Bidoup - Nui Ba National Park Sanctuary (Cloud Forest Langbiang Biome)",
      "aliases": [
          "Bidoup Nui Ba National Park",
          "Roof of the Central Highlands",
          "Langbiang Biosphere Core"
      ],
      "description": "The monumental roof of the Lang Biang Plateau covering 70,038 hectares (700,380,000 m²). Core of the UNESCO Langbiang Biosphere Reserve (2015), celebrating ancient living fossil conifers and mystical high-altitude mossy cloud forests.",
      "quick_answer": "Protects the millennia-old Flat-Leaved Pine (Pinus krempfii), a unique living fossil of the plant world. Each NFT protects 10,000 m² (1 ha) of Langbiang cloud forest.",
      "growth_time": "Ancient mossy cloud forest and millennial conifer stands preserved perpetually",
      "seasonality": {
          "north": "Majestic temperate-subtropical cloud forest wonderland of the Da Lat highlands",
          "central": "Vital watershed basin feeding the entire Dong Nai river hydrological network",
          "south": "Premier eco-trekking paradise discovering ancient moss forests and giant pines",
          "best_months": [
              11,
              12,
              1,
              2,
              3,
              4
          ]
      },
      "botanical_details": {
          "family": "Montane Mossy Cloud Forest & Ancient Conifer Ecosystem",
          "native_range": "Lac Duong and Dam Rong districts, Lam Dong Province",
          "active_compounds": [
              "Flat-Leaved Pine (Pinus krempfii) Unique Living Fossil Endemic Conifer",
              "Over 300 Rare Indigenous Wild Orchid Species",
              "Mystical Moss-Draped Cloud Forests at 2,000m Elevation",
              "Critically Endangered Grey-Crowned Crocias (Mi Langbiang)"
          ],
          "soil_ph": "4.8 - 5.8 (High-altitude organic humic soils)",
          "ideal_temp": "10°C - 24°C crisp cool mountain climate",
          "pot_size": "70,038 hectares sanctuary (10,000 m² per conservation NFT)"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Visit Bidoup Cloud Forest with GPS",
              "instruction": "Travel to Lac Duong district (Lam Dong) within 18km radius of Bidoup summit. Turn on GPS."
          },
          {
              "step": 2,
              "title": "Verify Web3 GPS Check-in",
              "instruction": "Click \"Verify Forest GPS Location\" on Web3 Sandbox to claim your authenticated 24-hour Check-in Pass."
          },
          {
              "step": 3,
              "title": "Mint 10,000 m² Bidoup Cloud Forest NFT",
              "instruction": "Sign Web3 transaction to record 1 hectare of Langbiang ancient cloud forest on the blockchain."
          }
      ],
      "faqs": [
          {
              "question": "Why is the Flat-Leaved Pine called a living fossil?",
              "answer": "Pinus krempfii is the world’s only pine species with lance-shaped flat leaves, surviving from prehistoric eras only on Bidoup’s high peaks."
          },
          {
              "question": "What is the maximum NFT allocation for Bidoup - Nui Ba?",
              "answer": "70,038 hectares corresponds to an immutable maximum supply of 70,038 NFT lots."
          }
      ],
      "monetization_tips": [
          "Holders receive the Guardian of Langbiang Roof credential and priority eco-trekking expedition perks."
      ],
      "tags": [
          "Bidoup",
          "Lam Dong",
          "Langbiang UNESCO",
          "Cloud Forest",
          "Flat-Leaved Pine",
          "Da Lat"
      ]
  },

  'forest-15': {
      "common_name": "Bach Ma National Park Sanctuary (Annamite Transition Zone Cloud Biome)",
      "aliases": [
          "Bach Ma National Park",
          "Bach Ma Primeval Forest Hue",
          "Indochina Biodiversity Transition Zone"
      ],
      "description": "Spectacular primeval cloud forest at the ecological crossroads between Northern and Southern flora covering 37,487 hectares (374,870,000 m²). Perched at 1,450m overlooking the East Sea, recording Vietnam’s highest rainfall with mystical moss forests and the 300m Do Quyen Waterfall.",
      "quick_answer": "Protects 2,373 plant species with the dramatic 300m Do Quyen waterfall bursting into crimson rhododendron blooms each spring. Each NFT protects 10,000 m² (1 ha) of Bach Ma cloud forest.",
      "growth_time": "Montane biodiversity transition rainforest preserved perpetually",
      "seasonality": {
          "north": "Unique ecological confluence of northern and southern species in Indochina",
          "central": "Vital green climate regulator for the historic imperial capital Hue and Da Nang",
          "south": "Crimson Rhododendron blooms flank the 300m waterfall cliffs from February to April",
          "best_months": [
              2,
              3,
              4,
              5,
              6,
              7
          ]
      },
      "botanical_details": {
          "family": "Annamite Biodiversity Transition Cloud Forest Biome",
          "native_range": "Phu Loc and Nam Dong districts, Thua Thien Hue Province",
          "active_compounds": [
              "Ancient Crimson Rhododendron Stands on Do Quyen Waterfall Crest",
              "Ecotone Crossroads of North-South Biotas with 2,373 Flora Species",
              "Primeval Stands of Fokienia hodginsii and Agarwood (Aquilaria)",
              "Habitat of Endemic Crested Argus and Saola"
          ],
          "soil_ph": "4.5 - 5.5 (Montane feralit humic soils)",
          "ideal_temp": "15°C - 26°C misty cool mountain air",
          "pot_size": "37,487 hectares sanctuary (10,000 m² per conservation NFT)"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Visit Bach Ma Summit with GPS",
              "instruction": "Travel to Bach Ma National Park (Thua Thien Hue) within 14km of Hai Vong Dai summit. Turn on GPS."
          },
          {
              "step": 2,
              "title": "Verify Web3 GPS Check-in",
              "instruction": "Click \"Verify Forest GPS Location\" on Web3 Sandbox to receive an authenticated 24-hour Check-in Pass."
          },
          {
              "step": 3,
              "title": "Mint 10,000 m² Bach Ma Cloud Forest NFT",
              "instruction": "Sign Web3 transaction to sponsor 1 hectare of Bach Ma primeval cloud rainforest on the blockchain."
          }
      ],
      "faqs": [
          {
              "question": "Why does Bach Ma experience the highest rainfall in Vietnam?",
              "answer": "Bach Ma is the final high mountain spur of the Annamites meeting the sea, directly intercepting ocean monsoon clouds to generate up to 8,000mm of rain annually."
          },
          {
              "question": "What is the maximum NFT allocation for Bach Ma?",
              "answer": "Spanning 37,487 hectares, the maximum supply is capped at exactly 37,487 NFT lots."
          }
      ],
      "monetization_tips": [
          "Holders earn the Protector of the Annamite Crossroads credential and complimentary passes to the Hai Vong Dai summit trail."
      ],
      "tags": [
          "Bach Ma",
          "Thua Thien Hue",
          "Do Quyen Waterfall",
          "Hai Vong Dai",
          "Cloud Forest",
          "Biodiversity"
      ]
  },
  "mpts-01": {
      "common_name": "Pigeon Pea (Multipurpose Nitrogen Fixer)",
      "aliases": ["Dau coc rao", "Dau sang", "Moc dau", "Pigeon pea"],
      "description": "A woody perennial legume that fixes atmospheric nitrogen, breaks compacted subsoils with deep taproots, and yields protein-rich edible seeds, fodder, and green manure.",
      "growth_time": "4–6 months",
      "quick_answer": "Pigeon pea (Cajanus cajan) is a multipurpose woody perennial shrub living 3–5 years, thriving in full sun (6–8h daily) and pH 5.0–7.5 soils. It fixes atmospheric nitrogen, breaks hardpan subsoils, yields edible seeds in 120–150 days, and provides continuous chop-and-drop mulch biomass.",
      "tags": ["Nitrogen fixing", "Soil builder", "Living fence", "Drought tolerant", "Food forest", "ICRAF MPTS"]
  },
  "mpts-02": {
      "common_name": "Gliricidia (Quickstick / Mother of Cocoa)",
      "aliases": ["Cay do mai", "Muong hoa dao", "Hong mai", "Quickstick"],
      "description": "A flagship ICRAF multipurpose tree: large stem cuttings root directly into living fences, pepper stakes, and coffee shade while supplying nectar and nitrogen-rich mulch.",
      "growth_time": "6–12 months",
      "quick_answer": "Gliricidia sepium is a fast-growing nitrogen-fixing tree reaching 6–10m in full sun (6–8h/day) and pH 5.0–7.5 soils. Thick stem cuttings (3–5cm) root within 2–3 weeks, yielding nitrogen-rich green manure, bee forage, and living support stakes.",
      "tags": ["Nitrogen fixing", "Living fence", "Living stake", "Green manure", "Bee forage", "ICRAF MPTS"]
  },
  "mpts-03": {
      "common_name": "Vegetable Hummingbird (Sesbania)",
      "aliases": ["So dua trang", "So dua do", "Agati", "Hummingbird tree"],
      "description": "Fast-growing tropical woody perennial producing edible blossoms, high-protein fodder, medicinal bark, and rapid nitrogen fixation for wet or mildly acid soils.",
      "growth_time": "4–6 months",
      "quick_answer": "Sesbania grandiflora is one of the fastest-growing nitrogen-fixing trees, needing 6–8h full sun and pH 5.5–8.0. Within 4–6 months from seed, it produces edible flowers while fixing soil nitrogen, stabilizing pond banks, and yielding high-protein forage.",
      "tags": ["Nitrogen fixing", "Edible flower", "Fodder", "Pond bank", "Fast growing", "ICRAF MPTS"]
  },
  "mpts-04": {
      "common_name": "White Hoarypea (Soil-Building Contour Shrub)",
      "aliases": ["Cot khi trang", "Muong cot khi", "Cay phan xanh cot khi", "White tephrosia"],
      "description": "A hardy native agroforestry shrub prioritized by VAFS for acidic sloping lands (pH 4.5+): fixes nitrogen, arrests soil erosion along contours, and supplies dense green mulch.",
      "growth_time": "4–5 months",
      "quick_answer": "Tephrosia candida is an acid-tolerant woody legume (pH 4.5–7.0) thriving in 6–8h full sun. Planted along contour lines per VAFS agroforestry guidelines, it halts slope erosion, fixes substantial atmospheric nitrogen, and yields 2–3 annual prunings of green mulch.",
      "tags": ["Erosion control", "Nitrogen fixing", "Acid soil tolerant", "Green manure", "Agroforestry", "ICRAF MPTS"]
  },
  "mpts-05": {
      "common_name": "Siamese Cassia (Kassod Windbreak Tree)",
      "aliases": ["Muong xiem", "Muong la me", "Kassod tree", "Cassia siamea"],
      "description": "A drought-hardy Southeast Asian timber and windbreak tree widely planted across Vietnam highlands to shelter coffee farms while producing durable dark heartwood and dense mulch.",
      "growth_time": "3–5 years",
      "quick_answer": "Senna siamea is a native 12–20m timber and windbreak tree thriving in 7–8h full sun and pH 5.5–7.5 soils. Unlike many legumes, it does not nodulate for N2 fixation; instead it acts as a vigorous nutrient pump, windbreak, coppicing fuelwood, and dense heartwood producer.",
      "tags": ["Windbreak", "Coffee shade", "Durable heartwood", "Drought tolerant", "Agroforestry", "ICRAF MPTS"]
  },
  "mpts-06": {
      "common_name": "Cassia Cinnamon (Native NTFP Tree)",
      "aliases": ["Que Ngoc Tra", "Que Van Yen", "Que Thanh Hoa", "Chinese cassia"],
      "description": "Vietnam flagship multipurpose native tree: yields high-value medicinal bark, essential oil distilled from annual leaf/twig thinnings, watershed protection, and long-term timber.",
      "growth_time": "5–10 years",
      "quick_answer": "Cassia cinnamon (Cinnamomum cassia) is a native evergreen thriving in acidic pH 4.5–6.0 hill soils, needing light shade for the first 2 years. Thinned twigs and leaves yield cinnamaldehyde essential oil from year 4, with prime bark harvest from years 7–12.",
      "tags": ["NTFP", "Essential oil", "Medicinal tree", "Watershed protection", "VAFS", "ICRAF MPTS"]
  },
  "mpts-07": {
      "common_name": "Star Anise (Highland Spice & Medicinal Tree)",
      "aliases": ["Hoa hoi", "Bat giac hoi huong", "Tai vi", "Star anise"],
      "description": "An iconic evergreen spice tree of Northeast Vietnam yielding two annual star anise harvests, trans-anethole oil, shikimic acid, and multi-decade slope protection.",
      "growth_time": "6–8 years",
      "quick_answer": "Star anise (Illicium verum) is an evergreen highland tree suited to cool 15–26°C climates and pH 4.5–6.0 soils, requiring shade during its first 3–4 years. Fruit harvests begin in years 6–7 with two crops annually over a 60–80 year lifespan.",
      "tags": ["NTFP", "Native spice", "Shikimic acid", "Slope protection", "Highlands", "ICRAF MPTS"]
  },
  "mpts-08": {
      "common_name": "Oil-Seed Camellia (Edible Oil & Firebreak Shrub)",
      "aliases": ["Cay so", "Tra dau", "So trang", "Tea-oil camellia"],
      "description": "A prized native evergreen yielding olive-grade oleic cooking oil, saponin-rich seed cake for organic snail control, winter bee forage, and effective forest firebreak belts.",
      "growth_time": "4–6 years",
      "quick_answer": "Oil-seed camellia (Camellia oleifera) thrives in acidic pH 4.5–6.0 hill soils with 5–7h sun. Seeds yield 75–85% oleic oil, the residual cake acts as organic molluscicide, winter flowers feed bees, and thick evergreen leaves form effective forest firebreaks.",
      "tags": ["Edible seed oil", "Firebreak belt", "Bio-molluscicide", "Winter bee forage", "VAFS", "ICRAF MPTS"]
  },
  "mpts-09": {
      "common_name": "Cajeput Tree (Wetland & Essential Oil MPTS)",
      "aliases": ["Tram gio", "Tram cu", "Cajeput", "Swamp tea-tree"],
      "description": "A resilient wetland multipurpose tree native to Vietnam: harvests cajeput leaves for cineole oil, yields abundant honeybee nectar, provides rot-resistant poles, and rehabilitates acid sulfate soils.",
      "growth_time": "2–4 years",
      "quick_answer": "Melaleuca cajuputi tolerates severe acid sulfate soils (pH 3.5–6.5), seasonal flooding, and 6–8h full sun. Leaf harvests for 1,8-cineole oil start in year 2, flowers sustain honeybees, and coppiced stems regrow rapidly.",
      "tags": ["Cajeput oil", "Acid wetland", "Melaleuca honey", "Wetland buffer", "Timber poles", "ICRAF MPTS"]
  },
  "mpts-10": {
      "common_name": "Alexandrian Laurel (Tamanu Oil & Coastal Windbreak)",
      "aliases": ["Cay mu u", "Ho dong", "Tamanu", "Kamani"],
      "description": "A salt- and wind-tolerant coastal native yielding high-value Tamanu skin-healing oil from its nuts, fragrant bee blossoms, boat-building timber, and resilient coastal shelterbelts.",
      "growth_time": "4–6 years",
      "quick_answer": "Calophyllum inophyllum is a salt- and storm-hardy evergreen thriving in 6–8h sun and pH 5.5–8.0 coastal or alluvial soils. Nuts from year 4–5 yield Tamanu oil (rich in calophyllolide) for skin repair while sheltering coastal farms.",
      "tags": ["Tamanu oil", "Coastal windbreak", "Marine timber", "Mekong canal tree", "Skincare NTFP", "ICRAF MPTS"]
  },
  "mpts-11": {
      "common_name": "Honey Locust (Saponin Pod & Living Barrier Tree)",
      "aliases": ["Cay bo ket", "Chum ket", "Tao giac", "Asian honey locust"],
      "description": "A thorny native multipurpose tree yielding saponin-rich pods for herbal haircare and bio-detergents, medicinal spines, durable wood, and impenetrable living farm boundaries.",
      "growth_time": "4–6 years",
      "quick_answer": "Gleditsia fera is a deciduous native tree thriving in 6–8h full sun and pH 5.5–7.5 soils. From year 4–5, pods yield up to 10% natural saponins for herbal shampoos while branched trunk spines form effective living farm security hedges.",
      "tags": ["Herbal shampoo", "Natural saponin", "Thorny hedge", "Native tree", "Drought tolerant", "ICRAF MPTS"]
  },
  "mpts-12": {
      "common_name": "Neem Tree (Bio-Pesticide & Arid Land Reclaimer)",
      "aliases": ["Cay neem", "Sau dau An Do", "Xoan chiu han", "Neem"],
      "description": "A premier arid-zone multipurpose tree: seeds and leaves yield azadirachtin bio-pesticide, thrives in semi-arid sandy soils, provides termite-resistant timber, and supplies edible shoots in Southern Vietnam.",
      "growth_time": "3–5 years",
      "quick_answer": "Neem (Azadirachta indica) endures 40°C heat, extreme drought, and pH 5.5–8.5 soils in 7–8h full sun. Seed kernels yield azadirachtin oil for organic pest control against aphids and thrips while reforesting drylands.",
      "tags": ["Bio-pesticide", "Extreme drought", "Dryland restoration", "Termite-resistant wood", "Organic farm", "ICRAF MPTS"]
  },
  "mpts-13": {
      "common_name": "Tea Shrub (Contour Soil Binder & Polyphenol Crop)",
      "aliases": ["Cay che xanh", "Tra xanh", "Che trung du", "Tea plant"],
      "description": "A classic evergreen woody shrub of Vietnamese midlands: planted along contour terraces to bind sloping soils, yielding EGCG-rich tea leaves, winter bee pollen, and seed oil.",
      "growth_time": "2–3 years",
      "quick_answer": "Camellia sinensis is an acid-loving woody shrub (pH 4.5–5.5) thriving in 4–6h filtered sun. Planted in contour hedgerows beneath shade trees like macadamia or legumes, it prevents hillside erosion while yielding EGCG-rich tea flushes for decades.",
      "tags": ["Tea shrub", "Contour soil binder", "Acid soil", "Shade-grown", "EGCG", "ICRAF MPTS"]
  },
  "mpts-14": {
      "common_name": "Tropical Hibiscus (Living Hedge & Herbal Blossom Shrub)",
      "aliases": ["Bong but", "Phu tang", "Chu can", "Shoe-flower"],
      "description": "An accessible urban-to-rural multipurpose shrub: cuttings root effortlessly into dust-trapping living fences while supplying anthocyanin-rich tea petals, fodder leaves, and pollinator nectar.",
      "growth_time": "3–4 months",
      "quick_answer": "Hibiscus rosa-sinensis is a fast-rooting woody shrub thriving in 5–7h sun and pH 6.0–7.0 soils. Stem cuttings (15–20cm) root in 2 weeks to form dust-filtering hedges while producing edible tea petals, nutritious fodder foliage, and pollinator habitat.",
      "tags": ["Living hedge", "Floral tea", "Pollinator magnet", "Container friendly", "Dust barrier", "ICRAF MPTS"]
  },
  "mpts-15": {
      "common_name": "Macadamia (Agroforestry Nut & Windbreak Tree)",
      "aliases": ["Cay mac ca", "Hat macadamia", "Hoang hau hat kho", "Queensland nut"],
      "description": "A flagship ICRAF & VAFS agroforestry species in Vietnam highlands: yields high-value macadamia nuts, shelters coffee and tea from wind and frost, and converts hard shells into biochar.",
      "growth_time": "4–5 years",
      "quick_answer": "Macadamia integrifolia grows 10–15m tall in pH 5.0–6.5 deep soils and 6–8h sun, needing cool 12–18°C winters for flower induction. Grafted trees bear nuts from year 4–5 while serving as windbreaks and shade rows in coffee or tea farms.",
      "tags": ["Nut crop", "Coffee windbreak", "Shell biochar", "Highland agroforestry", "VAFS", "ICRAF MPTS"]
  },
  "mpts-16": {
      "common_name": "Michelia / Gioi Tree (Spice Seed & Timber MPTS)",
      "aliases": ["Cay gioi xanh", "Gioi an hat", "Michelia mediocris", "Vang den Tay Bac"],
      "description": "A model VAFS short-term-for-long-term native species: grafted trees yield prized aromatic Gioi spice seeds annually from year 6–7 while accumulating high-grade timber and forest carbon.",
      "growth_time": "6–8 years",
      "quick_answer": "Magnolia mediocris is a native timber and spice tree thriving in deep pH 4.5–6.5 soils with 30–40% shade for its first 2 years. Grafted trees begin yielding high-value aromatic seeds from year 6–7 without felling, pairing annual income with long-term timber.",
      "tags": ["Gioi spice seed", "Native timber", "Long-term asset", "Canopy layer", "VAFS", "ICRAF MPTS"]
  },
  "mpts-17": {
      "common_name": "Chinese White Olive (Edible Fruit & Resin Tree)",
      "aliases": ["Cay tram trang", "Ca na rung", "Thanh qua", "Chinese olive"],
      "description": "A windfirm native canopy tree with deep anchoring roots: yields culinary and throat-soothing fruits, industrial elemi resin, durable timber, and multi-decade hillside protection.",
      "growth_time": "5–7 years",
      "quick_answer": "Canarium album is a storm-resilient native tree reaching 15–25m in 6–8h sun and pH 5.0–6.8 soils. Grafted varieties fruit in 4–5 years for culinary and medicinal preserves while providing elemi resin and deep-rooted slope stability.",
      "tags": ["Heritage fruit", "Elemi resin", "Windfirm roots", "Midland heritage", "Food forest", "ICRAF MPTS"]
  },
  "mpts-18": {
      "common_name": "Taraw Palm (Slope Binder & Eco-Thatch Palm)",
      "aliases": ["Cay co trung du", "Co xe", "La co", "Taraw palm"],
      "description": "An iconic palm of Northern Vietnam hills: dense fibrous roots anchor steep slopes against landslides, fan leaves provide cooling eco-thatch for farmstays, and fruits yield traditional delicacies.",
      "growth_time": "5–8 years",
      "quick_answer": "Livistona saribus thrives in acidic pH 4.5–6.5 soils and 5–8h sun (seedlings tolerate partial shade). Its dense fibrous root mat prevents hill landslides while regular pruning from year 4–5 supplies cooling eco-thatch leaves and edible autumn fruits.",
      "tags": ["Landslide control", "Eco-thatch", "Edible palm fruit", "Natural craft", "Midland palm", "ICRAF MPTS"]
  },
  "mpts-19": {
      "common_name": "Red Silk-Cotton Tree (Fiber, Medicinal & Avian Magnet)",
      "aliases": ["Cay gao", "Moc mien", "Po lang", "Red silk cotton"],
      "description": "An iconic emergent heritage tree of Vietnam: yields buoyant kapok-like pillow fibers, medicinal blossoms, and spring nectar that attracts insect-eating birds to protect surrounding crops.",
      "growth_time": "5–8 years",
      "quick_answer": "Bombax ceiba is an emergent deciduous tree reaching 15–25m in 7–8h sun and pH 5.5–7.5 soils. Its prolific spring blossoms draw insectivorous birds for natural orchard pest control while supplying silky pillow fibers and dried medicinal flowers.",
      "tags": ["Emergent canopy", "Avian pest control", "Natural floss", "Medicinal flower", "Heritage tree", "ICRAF MPTS"]
  },
  "mpts-20": {
      "common_name": "Golden Shower Tree (Ornamental Canopy & Medicinal Pod)",
      "aliases": ["Bo cap vang", "Osaka vang", "Mai day", "Golden shower tree"],
      "description": "A drought-hardy ornamental and agroforestry tree famed for cascading golden summer blooms, pharmacopeial laxative fruit pulp, dense hardwood for tool handles, and light dappled shade.",
      "growth_time": "3–5 years",
      "quick_answer": "Cassia fistula is a medium tree (8–15m) enduring 38°C heat in 6–8h sun and pH 5.5–7.8 soils. It delivers striking golden-blossom landscaping, bee forage, dense tool-handle hardwood, and pharmacopeial medicinal pod pulp.",
      "tags": ["Farmstay landscape", "Medicinal pod", "Toolwood", "Drought tolerant", "Bee forage", "ICRAF MPTS"]
  },
  // === MULTIPURPOSE BATCH 2 (mpts-21..28) ===
  "mpts-21": {
      "common_name": "Leucaena (White Leadtree / Alley-Cropping Nitrogen Fixer)",
      "aliases": [
          "Binh linh",
          "Bo ket dai",
          "Ipil-ipil",
          "White leadtree"
      ],
      "description": "ICRAF flagship nitrogen-fixing alley-cropping tree: forms Rhizobium nodules, coppices rapidly after pruning, and yields 22–28% protein foliage, rich green mulch, and high-calorific fuelwood.",
      "growth_time": "4–6 months",
      "quick_answer": "Leucaena leucocephala is a fast-growing legume tree (5–12m) thriving in 6–8h full sun and neutral-to-alkaline pH 5.5–8.0 soils. It fixes atmospheric nitrogen vigorously and tolerates 4–6 prunings/year after 6 months for green mulch, fodder, and fuelwood.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Hot-water seed scarification and Rhizobium inoculation",
              "instruction": "Soak seeds in 80°C water for 2–3 minutes, then cool water for 12–24 hours; mix soil from beneath healthy Leucaena roots to introduce native Rhizobium."
          },
          {
              "step": 2,
              "title": "Establish contour alley-cropping hedgerows",
              "instruction": "Direct-sow 2cm deep in contour rows spaced 4–6m apart (25–50cm in-row), avoiding strongly acidic soils below pH 5.0 unless limed."
          },
          {
              "step": 3,
              "title": "Prune regularly before mature pod set",
              "instruction": "Once 1.5–2m tall (5–6 months), coppice at 50–80cm height every 6–10 weeks to harvest green mulch and prevent invasive seed spread."
          }
      ],
      "faqs": [
          {
              "question": "How should Leucaena foliage be fed safely given its mimosine content?",
              "answer": "Keep Leucaena under 20–30% of dry-matter rations for cattle or goats, or wilt/ensile leaves first to avoid mimosine toxicity."
          },
          {
              "question": "How do farmers prevent Leucaena from becoming invasive?",
              "answer": "Maintain regular 6–10 week pruning cycles before seed pods ripen, or plant low-seeding high-biomass ICRAF hybrids."
          }
      ],
      "tags": [
          "Nitrogen fixing",
          "Alley cropping",
          "Green manure",
          "Livestock fodder",
          "Drought tolerant",
          "ICRAF MPTS"
      ]
  },
  "mpts-22": {
      "common_name": "Flemingia (Contour Hedgerow & Slow-Mulch Nitrogen Fixer)",
      "aliases": [
          "Cot khi la to",
          "Cop",
          "Large-leaf flemingia"
      ],
      "description": "Premier ICRAF and VAFS contour-hedgerow legume for acidic upland slopes in Vietnam: thrives down to pH 4.5, fixes nitrogen via Bradyrhizobium, and yields slow-decomposing mulch that suppresses weeds and conserves soil moisture.",
      "growth_time": "5–6 months",
      "quick_answer": "Flemingia macrophylla is a woody perennial legume shrub (1.5–3m) tolerating acidic soils (pH 4.5–6.5) and 6–8h full sun. It fixes nitrogen, forms erosion-stopping contour terraces, and yields slow-decomposing mulch lasting 3–5 months across 3–4 annual prunings.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Pre-soak seeds and mark slope contour lines",
              "instruction": "Soak seeds in 50°C water for 10 minutes then cool water for 12 hours, and prepare contour trenches spaced 4–6m apart along the slope."
          },
          {
              "step": 2,
              "title": "Sow staggered double-row erosion barriers",
              "instruction": "Plant two staggered rows 30cm apart with 20–25cm spacing, 2cm deep, weeding lightly during the first 2 months."
          },
          {
              "step": 3,
              "title": "Prune for durable orchard and coffee mulch",
              "instruction": "After 6–8 months, prune at 40–50cm height 3–4 times yearly and lay branches around coffee, tea, or fruit trees to retain moisture and suppress weeds."
          }
      ],
      "faqs": [
          {
              "question": "How does Flemingia mulch differ from pigeon pea or Leucaena mulch?",
              "answer": "Its higher tannin and lignin content slows decomposition, creating a durable 3–5 month surface mulch that suppresses weeds and retains dry-season moisture."
          },
          {
              "question": "Can Flemingia grow under partial orchard shade?",
              "answer": "Yes. It tolerates light shade better than many legumes, making it ideal for intercropping with coffee, tea, and macadamia on upland slopes."
          }
      ],
      "tags": [
          "Erosion control",
          "Nitrogen fixing",
          "Acid soil tolerant",
          "Long-lasting mulch",
          "Contour hedgerow",
          "ICRAF MPTS"
      ]
  },
  "mpts-23": {
      "common_name": "May Chang (Litsea cubeba — Citral Oil & Pioneer NTFP Tree)",
      "aliases": [
          "Mang tang",
          "Son ke tieu",
          "Tieu rung",
          "Mountain pepper"
      ],
      "description": "Native Vietnamese pioneer Lauraceae tree prized for high-citral (60–80%) fruit essential oil, forest pepper spice, traditional medicine, and rapid restoration of degraded highland watersheds.",
      "growth_time": "3–4 years",
      "quick_answer": "Litsea cubeba is a native small pioneer tree (5–10m) thriving in 6–8h full sun and acidic highland soils (pH 4.5–6.0). Fruiting from year 3–4, its berries yield 60–80% citral essential oil while rapidly reforesting degraded mountain watersheds.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Wash oily fruit pulp and sow fresh seeds promptly",
              "instruction": "Harvest ripe black berries in Aug–Sep, rub with wood ash or moist sand to remove the oily pericarp, and sow immediately before viability drops."
          },
          {
              "step": 2,
              "title": "Plant agroforestry rows with balanced male-to-female ratio",
              "instruction": "Transplant 30–40cm seedlings at 3x3m or 3x4m spacing at the onset of rains, maintaining roughly 1 male tree per 8–10 females for pollination."
          },
          {
              "step": 3,
              "title": "Harvest ripe fruits sustainably without cutting main limbs",
              "instruction": "Pick fruits from year 3–4 when turning dark purple-black (Jul–Sep) for peak citral distillation, avoiding destructive branch felling."
          }
      ],
      "faqs": [
          {
              "question": "Why does male-to-female tree ratio matter in Litsea cubeba plantations?",
              "answer": "Litsea cubeba is dioecious (male and female flowers grow on separate trees); keeping roughly 1 male per 8–10 females ensures reliable pollination and fruit yield."
          },
          {
              "question": "What multipurpose value does May Chang offer beyond essential oil?",
              "answer": "Dried berries serve as aromatic Northwest Vietnam forest pepper spice, roots are used in traditional medicine, and fast canopy growth restores degraded slopes while providing early-spring bee forage."
          }
      ],
      "tags": [
          "NTFP",
          "Citral essential oil",
          "Pioneer tree",
          "Forest spice",
          "VAFS",
          "ICRAF MPTS"
      ]
  },
  "mpts-24": {
      "common_name": "Chinese Soapberry (Sapindus mukorossi — Saponin NTFP Tree)",
      "aliases": [
          "Bo hon",
          "Moc hoan tu",
          "Soapnut tree",
          "Reetha"
      ],
      "description": "Native Asian deciduous canopy tree whose fruit pericarp contains 10–15% natural saponins for biodegradable detergents and shampoos, while supplying shade, bee forage, timber, and watershed stability.",
      "growth_time": "6–8 years",
      "quick_answer": "Sapindus mukorossi is a native canopy tree (15–20m) thriving in 6–8h full sun and deep well-drained pH 5.5–7.5 soils. Bearing from year 6–8 for over 50 years, its pericarp yields 10–15% natural saponins for zero-chemical household bio-detergents.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Scarify hard seeds before nursery sowing",
              "instruction": "Lightly file a small spot on the hard seed coat near the hilum without nicking the embryo, then soak in 40°C water for 24 hours before potting."
          },
          {
              "step": 2,
              "title": "Plant wide-spaced farm boundary or food-forest rows",
              "instruction": "Dig 50x50x50cm pits enriched with 10–15kg compost and space 40–60cm saplings 6x6m or 8x8m apart, intercropping legumes in early years."
          },
          {
              "step": 3,
              "title": "Harvest golden-brown fruits and dry saponin shells",
              "instruction": "Collect mature fruits in Oct–Dec, remove hard black seeds, and dry the shells thoroughly for bio-detergent decoctions or enzyme fermentation."
          }
      ],
      "faqs": [
          {
              "question": "Are soapnuts edible and safe for human skin?",
              "answer": "Never eat soapnuts—high saponin levels irritate the digestive tract—but external washes for laundry, dishes, and hair are gentle and 100% biodegradable."
          },
          {
              "question": "How long does a mature Sapindus mukorossi tree keep bearing?",
              "answer": "Trees live 50–70+ years, yielding consistent annual soapnut crops for decades with minimal inputs after establishment."
          }
      ],
      "tags": [
          "NTFP",
          "Natural saponin",
          "Circular economy",
          "Shade canopy",
          "Bee forage",
          "ICRAF MPTS"
      ]
  },
  "mpts-25": {
      "common_name": "Coast She-Oak (Casuarina equisetifolia — Coastal Windbreak & Frankia N-Fixer)",
      "aliases": [
          "Phi lao",
          "Duong lieu",
          "Horsetail she-oak",
          "Whistling pine"
      ],
      "description": "Vietnam premier coastal shelterbelt and sand-dune stabilizer: fixes nitrogen on barren beach sands via Frankia actinorhizal symbiosis, resists salt spray and typhoons, and yields high-calorific fuelwood and poles.",
      "growth_time": "3–5 years",
      "quick_answer": "Casuarina equisetifolia is a 15–25m coastal windbreak tree thriving in 7–8h sun and sandy pH 5.0–8.5 soils. Its roots symbiotically host Frankia actinobacteria to fix nitrogen on barren dunes, forming typhoon shelterbelts in 3–4 years while yielding dense fuelwood and poles.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Raise seedlings inoculated with Frankia soil",
              "instruction": "Sow fine seeds in clean moist sand beds and blend 5–10% soil from beneath healthy Casuarina stands into potting mix to establish nitrogen-fixing Frankia nodules."
          },
          {
              "step": 2,
              "title": "Establish staggered multi-row coastal shelterbelts",
              "instruction": "Plant 3–5 staggered rows at 2x2m or 2x3m perpendicular to prevailing winds at the start of the rainy season, setting rootballs 10–15cm deeper on shifting dunes."
          },
          {
              "step": 3,
              "title": "Thin selectively and diversify inner rows",
              "instruction": "After 4–5 years, thin 25–30% for poles and fuelwood to maintain aerodynamic 30–40% windbreak porosity, adding native Calophyllum or Acacia along inner edges."
          }
      ],
      "faqs": [
          {
              "question": "How does Casuarina fix nitrogen despite not being a legume?",
              "answer": "It is an actinorhizal tree: its roots form nodules with soil actinobacteria of the genus Frankia, enabling vigorous growth on nutrient-poor coastal sands."
          },
          {
              "question": "Does Casuarina litter affect adjacent vegetable crops?",
              "answer": "Yes—dense needle litter contains phenolic allelopathic compounds and roots draw moisture strongly; leave a 3–5m buffer or root-pruning trench beside crop beds."
          }
      ],
      "tags": [
          "Coastal windbreak",
          "Dune stabilization",
          "Frankia N-fixer",
          "Salt tolerant",
          "VAFS",
          "ICRAF MPTS"
      ]
  },
  "mpts-26": {
      "common_name": "Siamese Rough Bush (Streblus asper — Living Hedge, Fodder & Medicinal Tree)",
      "aliases": [
          "Cay duoi",
          "Hoang anh moc",
          "Toothbrush tree",
          "Siamese rough bush"
      ],
      "description": "Iconic Vietnamese native evergreen Moraceae tree: tolerates heavy hedging into dense living fences and windbreaks, provides dry-season livestock fodder, traditional dental-care twigs, medicinal bark, and prized heritage bonsai.",
      "growth_time": "2–3 years",
      "quick_answer": "Streblus asper is a drought-hardy native evergreen tree (4–12m) thriving in 6–8h full sun and pH 5.5–7.8 soils. Heavy pruning shapes impenetrable living farm hedges in 2–3 years while supplying dry-season fodder, edible sweet berries, and traditional medicinal twigs.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Propagate from fresh ripe berries or semi-hardwood cuttings",
              "instruction": "Wash seeds from ripe yellow berries (Jun–Aug) and sow immediately in sandy loam, or root 20–25cm semi-hardwood cuttings during humid spring weather."
          },
          {
              "step": 2,
              "title": "Plant tight staggered perimeter hedge rows",
              "instruction": "Space saplings 40–50cm apart in 1–2 staggered boundary lines; water during the first 1–2 months, after which established plants endure severe drought."
          },
          {
              "step": 3,
              "title": "Clip regularly to thicken canopy and harvest fodder",
              "instruction": "Pinch tips at 60cm height to promote dense lateral branching; trim 2–3 times yearly and feed pruned leafy shoots to goats or cattle."
          }
      ],
      "faqs": [
          {
              "question": "Are ripe Streblus asper berries edible?",
              "answer": "Yes—sweet golden-yellow berries are safe to eat and attract insect-eating birds that naturally protect surrounding orchards."
          },
          {
              "question": "Why does Streblus asper root bark require medical caution?",
              "answer": "Root bark contains potent cardiac glycosides (such as strebloside) that can be toxic if self-dosed internally; use only externally or under qualified herbalist guidance."
          }
      ],
      "tags": [
          "Living fence",
          "Drought tolerant",
          "Dust barrier",
          "Livestock fodder",
          "Native bonsai",
          "ICRAF MPTS"
      ]
  },
  "mpts-27": {
      "common_name": "Black Canarium (Canarium tramdenum — Emergent Food-Forest & Oil-Fruit Tree)",
      "aliases": [
          "Tram den",
          "O lam",
          "Chinese black olive"
      ],
      "description": "Flagship Northern Vietnam emergent food-forest canopy tree (20–30 m): prized for oleic-acid-rich (~40%) edible black drupes, aromatic resin, durable timber, and deep-rooted watershed stabilization.",
      "growth_time": "5–8 years (grafted)",
      "quick_answer": "Canarium tramdenum is a native emergent tree (20–30m) thriving in 6–8h sun and deep acidic hill soils (pH 4.5–6.2). Grafted female trees fruit in 4–5 years, yielding black drupes rich in ~40% oleic acid and polyphenols while anchoring multi-strata food forests.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Select grafted female saplings with 5–10% male pollinators",
              "instruction": "Because Canarium tramdenum is dioecious, plant grafted female cultivars for guaranteed fruiting in 4–5 years alongside 5–10% male trees for pollination."
          },
          {
              "step": 2,
              "title": "Space wide 8x8m emergent canopy pits with nurse crops",
              "instruction": "Prepare 60x60x60cm composted pits at 8x8m to 10x10m spacing; provide 30% shade in year one and intercrop pigeon pea or Tephrosia for soil cover."
          },
          {
              "step": 3,
              "title": "Harvest purple-black drupes and steep in 60–70°C water",
              "instruction": "Pick ripe waxy purple-black fruits in Aug–Oct; soften flesh in 60–70°C warm water for 15–20 minutes (never boiling 100°C water, which hardens the pulp)."
          }
      ],
      "faqs": [
          {
              "question": "Why do seed-grown black canarium trees take longer or fail to fruit?",
              "answer": "Seedlings take 8–10 years to mature and roughly half are non-fruiting male trees; grafted female saplings ensure reliable yields in 4–5 years."
          },
          {
              "question": "Which understory crops pair well beneath Canarium tramdenum?",
              "answer": "Its high, airy emergent canopy pairs well with tea, purple cardamom (Amomum), ginger, turmeric, and shade-loving medicinal herbs."
          }
      ],
      "tags": [
          "Emergent canopy",
          "Northern specialty",
          "Omega-9 fruit oil",
          "Native timber",
          "VAFS",
          "ICRAF MPTS"
      ]
  },
  "mpts-28": {
      "common_name": "Indochina Dragonplum (Dracontomelon duperreanum — Canopy & Culinary Fruit Tree)",
      "aliases": [
          "Cay sau",
          "Sau trang",
          "Long coc",
          "Indochina dragonplum"
      ],
      "description": "Iconic Vietnamese native evergreen canopy tree (20–30 m): wind-firm deep roots and dense shade canopy, prized sour culinary drupes for soups and summer syrups, useful timber, medicinal leaves, and long-lived carbon sequestration.",
      "growth_time": "5–7 years",
      "quick_answer": "Dracontomelon duperreanum is a native evergreen canopy tree (20–30m) thriving in 6–8h sun and deep alluvial or hillside soils (pH 5.0–7.0). Fruiting from year 5–7 (Jun–Sep), it delivers iconic sour culinary fruits, storm-resistant shade, and century-scale carbon storage.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Source grafted thick-flesh cultivars or fresh ripe seeds",
              "instruction": "Collect ripe yellow fruits in Aug–Sep for fresh sowing, or select grafted thick-pulp selections to begin fruiting within 4–5 years."
          },
          {
              "step": 2,
              "title": "Plant wide-spaced pits and train a straight storm-firm trunk",
              "instruction": "Plant in 60x60x60cm composted pits spaced 7x7m to 10x10m apart, pruning lower limbs below 2.5m during the first 3 years for balanced wind resistance."
          },
          {
              "step": 3,
              "title": "Harvest firm green culinary fruits and intercrop understory",
              "instruction": "Pick mature-green fruits in Jun–Aug before pits harden for soups, sugared syrups, or frozen export, while growing shade-tolerant herbs beneath the canopy."
          }
      ],
      "faqs": [
          {
              "question": "Does Dracontomelon duperreanum fruit well in Southern Vietnam?",
              "answer": "It grows vigorously for shade in the South, but yields best in Northern/North-Central Vietnam and cooler highlands where mild winter chill stimulates heavier flowering."
          },
          {
              "question": "Why is it favored as a food-forest and estate anchor tree?",
              "answer": "Deep buttressed roots resist typhoons, dense evergreen foliage cools microclimates significantly, and trees produce culinary fruit for decades with low maintenance."
          }
      ],
      "tags": [
          "Emergent canopy",
          "Shade tree",
          "Culinary fruit",
          "Wind-firm",
          "Carbon sink",
          "ICRAF MPTS"
      ]
  },
  "endemic-01": {
      "common_name": "Krempf's Pine (Flat-Needled Pine)",
      "aliases": [
          "Thong hai la det",
          "Thong Krempf",
          "Su",
          "Flat-needled pine"
      ],
      "description": "A botanical living fossil and the only pine on Earth with flat lanceolate needles; strictly endemic to misty montane forests of Lam Dong and Khanh Hoa, Vietnam.",
      "growth_time": "Centuries-old relic conifer",
      "quick_answer": "Pinus krempfii is the world only flat-needled pine (needles 2–4mm wide), strictly endemic to 1,200–2,000m cloud forests in Lam Dong and Khanh Hoa on acidic pH 4.5–5.8 soils. Listed as Vulnerable (IUCN), wild extraction is strictly prohibited.",
      "botanical_details": {
          "family": "Pinaceae (Ho Thong)",
          "native_range": "Dac huu 100% Viet Nam — Cao nguyen Lam Vien (Lam Dong, Khanh Hoa)",
          "active_compounds": [
              "Alpha-pinene & Limonene (oleoresin)",
              "Resin diterpenoids",
              "Heartwood flavanones"
          ],
          "soil_ph": "4.5 - 5.8",
          "ideal_temp": "14°C - 24°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Identify unique flattened two-needle fascicles",
              "instruction": "Recognize paired flat, lanceolate needles (4–7cm long, 2–4mm wide) unlike any cylindrical-needled pine species on Earth."
          },
          {
              "step": 2,
              "title": "Preserve montane cloud-forest microclimate",
              "instruction": "Occurs in mixed broad-leaved evergreen forests at 1,200–2,000m where intact canopy moisture is critical for seedling recruitment."
          },
          {
              "step": 3,
              "title": "Support legal in-situ park conservation",
              "instruction": "Never collect cones, resin, or wild seedlings; observe respectfully along guided trails in Bidoup-Nui Ba National Park."
          }
      ],
      "faqs": [
          {
              "question": "Why do botanists call Pinus krempfii a living fossil?",
              "answer": "Placed in its own monotypic subsection Krempfianae, its ancestral flat-needle morphology survives nowhere else on Earth except Vietnam."
          },
          {
              "question": "Can Pinus krempfii be kept as a city balcony bonsai?",
              "answer": "No. It relies on specific montane mycorrhizal fungi and cool 14–24°C cloud-forest humidity; wild collection is illegal and lethal to the tree."
          }
      ],
      "seasonality": {
          "north": "Khong phan bo tu nhien ngoai mien Bac; nhiet do mua he nong am dong bang khong phu hop.",
          "central": "Vung loi dac huu duy nhat tai Khanh Hoa (Hon Ba) va vung giap ranh cao nguyen.",
          "south": "Phan bo chinh tai VQG Bidoup – Nui Ba, Da Lat (Lam Dong) o dai cao 1.200–2.000m.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Loai co thuc vat Sach Do (VU) dac huu hep cua Viet Nam; nghiem cam chat ha, trich nhua hoac thu hai hat giong trai phep trong rung dac dung."
      },
      "tags": [
          "Strictly VN endemic",
          "Living fossil",
          "IUCN Vulnerable",
          "Bidoup Nui Ba",
          "Protected flora",
          "Kew POWO"
      ]
  },
  "endemic-02": {
      "common_name": "Poilane's Catkin Yew",
      "aliases": [
          "De tung Poilane",
          "Sam bong Kon Tum",
          "Poilane's catkin yew"
      ],
      "description": "A rare endangered conifer of the yew family strictly endemic to misty montane forests around Ngoc Linh massif in Central Vietnam, distinguished by pale stomatal bands beneath its leaves.",
      "growth_time": "Very slow montane growth",
      "quick_answer": "Amentotaxus poilanei is an evergreen yew relative strictly endemic to Ngoc Linh mountain forests at 1,500–2,300m on humid acidic soils (pH 4.5–5.5). It is globally threatened and strictly protected from wild harvesting.",
      "botanical_details": {
          "family": "Taxaceae (Ho Thanh Tung)",
          "native_range": "Dac huu 100% Viet Nam — Khoi nui Ngoc Linh (Kon Tum, Quang Nam)",
          "active_compounds": [
              "Biflavonoids (Amentoflavone)",
              "Taxaceae-type trace taxanes",
              "Bark catechins"
          ],
          "soil_ph": "4.5 - 5.5",
          "ideal_temp": "14°C - 22°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Identify broad white underside stomatal bands",
              "instruction": "Opposite flat leathery leaves (5–8cm) carry two distinct pale-white stomatal bands beneath, unlike surrounding broadleaves."
          },
          {
              "step": 2,
              "title": "Safeguard deep humus & closed-canopy shade",
              "instruction": "Requires 60–80% canopy cover along misty mountain gullies; highly vulnerable to understory clearing."
          },
          {
              "step": 3,
              "title": "Support Ngoc Linh sanctuary monitoring",
              "instruction": "Avoid disturbing fruiting mother trees with red arils so natural regeneration persists."
          }
      ],
      "faqs": [
          {
              "question": "Are Amentotaxus poilanei seeds edible?",
              "answer": "No. Members of Taxaceae often contain toxic taxane compounds; the species value lies in biodiversity conservation and scientific study."
          },
          {
              "question": "Where is Amentotaxus poilanei found?",
              "answer": "Strictly on high misty ridges around Ngoc Linh massif in Kon Tum and adjacent Quang Nam above 1,500m elevation."
          }
      ],
      "seasonality": {
          "north": "Khong phan bo tai mien Bac (mien Bac co loai khac cung chi).",
          "central": "Vung phan bo duy nhat tai khoi nui Ngoc Linh (Kon Tum, Quang Nam) o do cao tren 1.500m.",
          "south": "Khong phan bo tu nhien tai dong bang Nam Bo.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Nghiem cam chat ha, khai thac go hoac dao bung cay rung tu nhien; thuoc danh muc bao ton uu tien cao cua Sach Do Viet Nam."
      },
      "tags": [
          "Strictly VN endemic",
          "Ngoc Linh",
          "Yew family",
          "IUCN Threatened",
          "Cloud forest",
          "Kew POWO"
      ]
  },
  "endemic-03": {
      "common_name": "Huu Lien Cypress (Vietnamese Golden Cypress)",
      "aliases": [
          "Hoang dan Lang Son",
          "Hoang dan tuyet",
          "Huu Lien cypress"
      ],
      "description": "Critically Endangered (CR) conifer strictly endemic to northern Vietnamese limestone cliffs, famous for intensely fragrant rot-resistant heartwood and strictly protected under Decree 84 Group IA.",
      "growth_time": "Slow-growing karst conifer",
      "quick_answer": "Cupressus tonkinensis is a Critically Endangered (CR), Group IA protected conifer clinging to alkaline pH 6.8–8.0 limestone karsts at 300–900m in Lang Son, Vietnam. Wild logging or collection is strictly illegal.",
      "botanical_details": {
          "family": "Cupressaceae (Ho Hoang Dan)",
          "native_range": "Dac huu 100% Viet Nam — Vach da voi Lang Son (Huu Lien) & nui da voi Bac Bo",
          "active_compounds": [
              "Cedrol & Cedrene (aromatic wood oil)",
              "Thujopsene",
              "Natural Hinokitiol traces"
          ],
          "soil_ph": "6.8 - 8.0",
          "ideal_temp": "14°C - 28°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Identify scale foliage & globose woody cones",
              "instruction": "Slender branchlets carry tightly appressed dark-green scale leaves and 1.5–2cm globose cones with 6–8 thick scales."
          },
          {
              "step": 2,
              "title": "Strictly safeguard wild karst cliff survivors",
              "instruction": "Very few mature individuals remain on steep limestone ridges in Huu Lien; root digging or wood chipping is devastating."
          },
          {
              "step": 3,
              "title": "Support official VAFS conservation propagation",
              "instruction": "Only forestry agencies and licensed conservation nurseries may propagate seedlings for ecological restoration."
          }
      ],
      "faqs": [
          {
              "question": "Why is Cupressus tonkinensis Critically Endangered?",
              "answer": "Centuries of overharvesting for its fragrant heartwood reduced wild populations to tiny cliff-top remnants in northern Vietnam."
          },
          {
              "question": "Is wild harvesting allowed for bonsai?",
              "answer": "No. Group IA status strictly prohibits commercial harvesting or trade of wild specimens."
          }
      ],
      "seasonality": {
          "north": "Dac huu hep vung nui da voi Huu Lien (Lang Son) va khu vuc lan can.",
          "central": "Khong phan bo tu nhien ngoai mien Bac.",
          "south": "Khong phan bo tu nhien tai mien Nam.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Thuoc Nhom IA Nghi dinh 84/2021/ND-CP va CR (IUCN): moi hanh vi khai thac, van chuyen, mua ban go hoac cay Hoang dan tu nhien trai phep deu bi truy cuu trach nhiem hinh su."
      },
      "tags": [
          "Strictly VN endemic",
          "Group IA Protected",
          "Critically Endangered",
          "Huu Lien Lang Son",
          "Limestone karst",
          "Kew POWO"
      ]
  },
  "endemic-04": {
      "common_name": "Ha Long Cycad (Karst Island Cycad)",
      "aliases": [
          "Tue Ha Long",
          "Tue Cat Ba",
          "Van tue da voi Ha Long"
      ],
      "description": "An ancient cycad strictly endemic to steep limestone sea cliffs of Ha Long Bay and Cat Ba Archipelago, thriving in salt spray and alkaline crevices.",
      "growth_time": "Slow karst perennial",
      "quick_answer": "Cycas tropophylla is strictly endemic to Ha Long Bay and Cat Ba limestone cliffs, enduring alkaline pH 7.0–8.2 crevices, salt spray, and intense sun. Protected under CITES Appendix II within World Heritage park boundaries.",
      "botanical_details": {
          "family": "Cycadaceae (Ho Tue)",
          "native_range": "Dac huu 100% Viet Nam — Dao da voi Vinh Ha Long (Quang Ninh) & Cat Ba (Hai Phong)",
          "active_compounds": [
              "Cycasin (cycad glycoside)",
              "Macrozamin",
              "Cycad biflavonoids"
          ],
          "soil_ph": "7.0 - 8.2",
          "ideal_temp": "16°C - 34°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognize cliff-clinging caudex & deciduous flush",
              "instruction": "Often clings to sheer coastal limestone with seasonal leaf-shedding adaptations (tropophyllous) to survive dry winter winds."
          },
          {
              "step": 2,
              "title": "Never uproot wild limestone specimens",
              "instruction": "Coralloid roots host nitrogen-fixing cyanobacteria on bare rock; wild extraction breaks this symbiosis and violates CITES/park law."
          },
          {
              "step": 3,
              "title": "Protect Ha Long – Cat Ba karst habitats",
              "instruction": "Admire populations from tour boats and park trails without disturbing rock crevices or seeds."
          }
      ],
      "faqs": [
          {
              "question": "How does Cycas tropophylla differ from common Sago Palm?",
              "answer": "Sago palm (Cycas revoluta) originates in Japan/China, whereas C. tropophylla is an endemic Vietnamese karst-cliff species with distinct leaflet anatomy."
          },
          {
              "question": "Are cycad seeds safe to touch or eat?",
              "answer": "No—cycad seeds and tissues contain toxic cycasin; never ingest any part of the plant."
          }
      ],
      "seasonality": {
          "north": "Vung phan bo duy nhat tren Trai Dat tai Vinh Ha Long (Quang Ninh) va Dao Cat Ba (Hai Phong).",
          "central": "Khong phan bo tu nhien tai mien Trung.",
          "south": "Khong phan bo tu nhien tai mien Nam.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Toan bo hat va than cac loai Tue chua cycasin va BMAA doc voi gan, than kinh nguoi va thu cung; nghiem cam dao bung mau tu nhien."
      },
      "tags": [
          "Strictly VN endemic",
          "Ha Long Bay",
          "Cat Ba NP",
          "CITES II",
          "Ancient cycad",
          "Kew POWO"
      ]
  },
  "endemic-05": {
      "common_name": "Coastal Elongate Cycad",
      "aliases": [
          "Tue than cao",
          "Tue bo bien",
          "Tue Nam Trung Bo"
      ],
      "description": "A tall-trunked cycad strictly endemic to Vietnam driest coastal granite hills from Quang Ngai to Ninh Thuan, enduring 38°C heat and prolonged drought.",
      "growth_time": "Slow-growing arid coastal cycad",
      "quick_answer": "Cycas elongata is strictly endemic to dry coastal granite hills from Quang Ngai to Ninh Thuan (including Nui Chua NP) on pH 5.8–7.5 sandy soils. Listed as Vulnerable (IUCN) and CITES Appendix II.",
      "botanical_details": {
          "family": "Cycadaceae (Ho Tue)",
          "native_range": "Dac huu 100% Viet Nam — Dai doi cat & da granite ven bien tu Quang Ngai den Ninh Thuan",
          "active_compounds": [
              "Cycasin",
              "Macrozamin",
              "Cycad stem polysaccharides"
          ],
          "soil_ph": "5.8 - 7.5",
          "ideal_temp": "24°C - 38°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Identify slender tall trunk & glaucous fronds",
              "instruction": "Mature trunks reach 2–5m in dry coastal scrub with 1–1.5m blue-green fronds adapted to intense radiation."
          },
          {
              "step": 2,
              "title": "Prevent dry-season scrub fires & land clearing",
              "instruction": "Protect coastal scrub habitats; while mature trunks resist brief fires, seedlings and cones are easily destroyed."
          },
          {
              "step": 3,
              "title": "Support Nui Chua biosphere conservation",
              "instruction": "Never purchase wild-dug coastal cycads for landscaping; verify CITES-compliant nursery origin."
          }
      ],
      "faqs": [
          {
              "question": "How does Cycas elongata survive Vietnam driest coastal region?",
              "answer": "Its thick moisture-storing caudex and deep granite-crevice roots endure 6–8 month dry seasons."
          },
          {
              "question": "Which national park protects this species?",
              "answer": "Nui Chua National Park (Ninh Thuan) safeguards core coastal populations of Cycas elongata."
          }
      ],
      "seasonality": {
          "north": "Khong phan bo tu nhien tai mien Bac.",
          "central": "Vung phan bo dac huu duy nhat: Quang Ngai, Binh Dinh, Phu Yen, Khanh Hoa, Ninh Thuan.",
          "south": "Khong phan bo tu nhien tai Nam Bo.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Chua doc to cycasin o hat va la; thuoc Phu luc II CITES va Danh luc Do IUCN (VU), cam dao bung tu nhien."
      },
      "tags": [
          "Strictly VN endemic",
          "Nui Chua NP",
          "CITES II",
          "Extreme drought",
          "IUCN Vulnerable",
          "Kew POWO"
      ]
  },
  "endemic-06": {
      "common_name": "Cuc Phuong Golden Camellia",
      "aliases": [
          "Kim hoa tra Cuc Phuong",
          "Che hoa vang la lon",
          "Cuc Phuong yellow camellia"
      ],
      "description": "A famed golden-flowered camellia strictly endemic to Cuc Phuong limestone forests in northern Vietnam, legally propagated ex-situ via cuttings for conservation gardens and polyphenol-rich floral tea.",
      "growth_time": "3–5 years (propagated)",
      "quick_answer": "Camellia flava is strictly endemic to northern Vietnam limestone forest understories, thriving in 50% filtered shade and humus-rich pH 5.5–6.8 soil. Cultivate only legally propagated nursery cuttings; never collect wild forest plants.",
      "botanical_details": {
          "family": "Theaceae (Ho Che)",
          "native_range": "Dac huu 100% Viet Nam — Rung da voi Cuc Phuong (Ninh Binh) & Hoa Binh",
          "active_compounds": [
              "EGCG & tea polyphenols",
              "Camellia saponins",
              "Flavonoids (Quercetin, Kaempferol)"
          ],
          "soil_ph": "5.5 - 6.8",
          "ideal_temp": "16°C - 28°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Source legally propagated nursery stock",
              "instruction": "Acquire only cutting- or tissue-propagated saplings from licensed nurseries; reject wild-dug trunks from Cuc Phuong."
          },
          {
              "step": 2,
              "title": "Prepare aerated humus mix under 50% shade",
              "instruction": "Blend loam, aged pine bark, and rice-hull biochar (pH 5.5–6.8) under partial canopy or 50–60% shade cloth."
          },
          {
              "step": 3,
              "title": "Maintain even moisture & winter floral harvest",
              "instruction": "Water every 2–3 days without waterlogging; harvest winter-spring blossoms for gentle cold-dried herbal tea."
          }
      ],
      "faqs": [
          {
              "question": "How long until propagated Camellia flava blooms?",
              "answer": "Healthy cutting- or graft-propagated plants typically flower within 2–3 years under 50% filtered shade."
          },
          {
              "question": "Why is Camellia flava suited to under-canopy agroforestry?",
              "answer": "In nature it grows beneath tall limestone forest trees, making it ideal for shaded garden corners."
          }
      ],
      "seasonality": {
          "north": "Vung ban dia dac huu tai Ninh Binh (VQG Cuc Phuong), Hoa Binh, Thanh Hoa.",
          "central": "Co the trong thuan duoi tan vuon ram mat tu Thanh Hoa den Nghe An.",
          "south": "Chi hop vung cao nguyen mat (Lam Dong) do cay can nhiet do mat phan hoa nu hoa.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Khong mua ban hoac tiep tay dao bung cay me ngoai tu nhien; nuoc tra hoa vang pha loang vua phai, tranh uong dac luc doi."
      },
      "tags": [
          "Strictly VN endemic",
          "Golden camellia",
          "Cuc Phuong NP",
          "Shade loving",
          "Medicinal tea",
          "Kew POWO"
      ]
  },
  "endemic-07": {
      "common_name": "Vietnamese Rose Camellia (Hai Duong)",
      "aliases": [
          "Hoa hai duong ta",
          "Hai duong do",
          "Hai duong Tam Dao"
      ],
      "description": "Vietnam beloved Lunar New Year courtyard flower is scientifically a strictly Vietnamese endemic camellia originating from northern mountain forests like Tam Dao, prized for stem-clasping leaves and crimson-pink winter blooms.",
      "growth_time": "2–3 years",
      "quick_answer": "Camellia amplexicaulis is a strictly Vietnamese endemic shrub thriving in 3–4h morning sun and acidic pH 5.0–6.5 humus soil. Widely propagated legally in nurseries, potted specimens bloom reliably in crimson-pink during Lunar New Year.",
      "botanical_details": {
          "family": "Theaceae (Ho Che)",
          "native_range": "Dac huu 100% Viet Nam — Nguon goc Tam Dao (Vinh Phuc) & mien nui phia Bac, thuan hoa vuon co truyen",
          "active_compounds": [
              "Petal anthocyanins",
              "Leaf catechins & polyphenols",
              "Natural saponins"
          ],
          "soil_ph": "5.0 - 6.5",
          "ideal_temp": "15°C - 28°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Prepare acidic well-drained potting mix",
              "instruction": "Blend 50% hill loam, 30% aged rice-hull/coir, and 20% worm castings or pine bark to keep pH 5.0–6.5."
          },
          {
              "step": 2,
              "title": "Site in morning sun & afternoon shade",
              "instruction": "Place on east-facing verandas or under light tree shade; harsh >34°C afternoon sun scorches thick foliage."
          },
          {
              "step": 3,
              "title": "Bud thinning & pre-Tet organic feed",
              "instruction": "Keep 1–2 strong buds per twig in late autumn and apply organic P-K feed for vivid Lunar New Year blooms."
          }
      ],
      "faqs": [
          {
              "question": "Is Vietnamese Hai Duong the same as Chinese crabapple?",
              "answer": "No. Chinese \"Hai Tang\" refers to Malus species (Rosaceae), whereas Vietnam Hai Duong (Camellia amplexicaulis) is a strictly Vietnamese endemic Camellia."
          },
          {
              "question": "Why do flower buds sometimes drop before opening?",
              "answer": "Sudden pot relocation, root waterlogging, or overly dry winter air commonly cause bud drop."
          }
      ],
      "seasonality": {
          "north": "Phat trien tuyet voi khap dong bang & trung du Bac Bo; no hoa ruc ro dip Tet.",
          "central": "Trong tot tu Thanh Hoa den Thua Thien Hue noi co hien mat tranh gio Lao.",
          "south": "Thich hop vung cao nguyen Da Lat – Bao Loc; o TP.HCM can che mat va giu am cao.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Quan the tu nhien trong rung Tam Dao rat it; chi mua cay giong chiet/giam canh tu cac lang hoa truyen thong, khong dao cay rung."
      },
      "tags": [
          "Strictly VN endemic",
          "Tet flower",
          "Tam Dao",
          "Container friendly",
          "Theaceae",
          "Kew POWO"
      ]
  },
  "endemic-08": {
      "common_name": "Tam Dao Golden Camellia",
      "aliases": [
          "Tra vang Tam Dao",
          "Kim hoa tra Tam Dao"
      ],
      "description": "A rare golden-flowered camellia strictly endemic to the Tam Dao mountain range, celebrated for waxy golden blooms, potent antioxidant polyphenols, and local ex-situ conservation farming.",
      "growth_time": "3–4 years (propagated)",
      "quick_answer": "Camellia tamdaoensis is strictly endemic to Tam Dao National Park (400–1,100m), preferring acidic humus pH 4.8–6.0 and 60% shade. Only legally propagated buffer-zone nursery stock should be grown.",
      "botanical_details": {
          "family": "Theaceae (Ho Che)",
          "native_range": "Dac huu 100% Viet Nam — Vuon Quoc Gia Tam Dao (Vinh Phuc, Thai Nguyen, Tuyen Quang)",
          "active_compounds": [
              "Camellianin A & B",
              "High-concentration polyphenols & catechins",
              "Trace Selenium & Zinc"
          ],
          "soil_ph": "4.8 - 6.0",
          "ideal_temp": "15°C - 26°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Source licensed Tam Dao buffer-zone cuttings",
              "instruction": "Plant only clonally propagated nursery stock; refuse wild-collected forest specimens."
          },
          {
              "step": 2,
              "title": "Provide 60% shade & porous acidic mulch",
              "instruction": "Grow beneath high-canopy shade in leaf-mold rich soil on well-drained slopes."
          },
          {
              "step": 3,
              "title": "Feed compost twice yearly & pick fresh blooms",
              "instruction": "Top-dress aged compost in spring and autumn; harvest freshly opened golden flowers for gentle drying."
          }
      ],
      "faqs": [
          {
              "question": "When does Camellia tamdaoensis bloom?",
              "answer": "Mainly from November through March during cool misty mountain weather."
          },
          {
              "question": "Is buffer-zone cultivation helping conservation?",
              "answer": "Yes—legal clonal propagation in Tam Dao buffer zones supplies tea demand without poaching wild forest trees."
          }
      ],
      "seasonality": {
          "north": "Vung dac huu ban dia tai day Tam Dao (Vinh Phuc, Thai Nguyen, Tuyen Quang).",
          "central": "Co the thu nghiem tai vung nui mat am Bac Trung Bo.",
          "south": "Chi phu hop cao nguyen mat Lam Dong.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Anh minh hoa thuc vat hoc dung de nhan dien hinh thai; nghiem cam moi hanh vi xam nhap VQG Tam Dao dao bung cay rung."
      },
      "tags": [
          "Strictly VN endemic",
          "Golden camellia",
          "Tam Dao NP",
          "Ex-situ conservation",
          "Antioxidant",
          "Kew POWO"
      ]
  },
  "endemic-09": {
      "common_name": "Hakoda's Golden Camellia",
      "aliases": [
          "Tra Hakoda",
          "Tra hoa vang Ninh-Hakoda"
      ],
      "description": "A narrow endemic golden camellia of Tam Dao named after botanist Naotoshi Hakoda, distinguished by large cup-shaped golden blossoms and leathery oblong leaves.",
      "growth_time": "4–5 years",
      "quick_answer": "Camellia hakodae is a narrow Tam Dao endemic thriving in acidic humus (pH 4.8–6.0) under 60–70% forest shade. Due to tiny wild numbers, priority is placed on in-situ protection and scientific propagation.",
      "botanical_details": {
          "family": "Theaceae (Ho Che)",
          "native_range": "Dac huu 100% Viet Nam — Vung nui Tam Dao (Vinh Phuc)",
          "active_compounds": [
              "Floral polyphenols & flavonoids",
              "Epicatechin",
              "Natural saponins"
          ],
          "soil_ph": "4.8 - 6.0",
          "ideal_temp": "15°C - 26°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Identify large cup-shaped golden blossoms",
              "instruction": "Produces axillary waxy yellow blooms 5–7cm wide with dense golden stamens."
          },
          {
              "step": 2,
              "title": "Maintain streamside canopy humidity",
              "instruction": "Inhabits moist ravines beneath evergreen Tam Dao forest canopy; requires intact shade cover."
          },
          {
              "step": 3,
              "title": "Support botanical garden gene banks",
              "instruction": "Conservation relies on protecting wild ravines alongside authorized scientific collections."
          }
      ],
      "faqs": [
          {
              "question": "Why does Tam Dao host multiple endemic golden camellias?",
              "answer": "Its isolated mountain topography and year-round cloud humidity drove localized speciation within Camellia."
          },
          {
              "question": "Is the image an illustration?",
              "answer": "Yes—a botanical illustration depicting flower and leaf morphology to avoid exposing wild locations."
          }
      ],
      "seasonality": {
          "north": "Chi ghi nhan tu nhien tai vung nui Tam Dao (Vinh Phuc).",
          "central": "Khong phan bo tu nhien tai mien Trung.",
          "south": "Khong phan bo tu nhien tai mien Nam.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Quan the hoang da cuc ky han che; khong khai thac mau vat tu nhien duoi moi hinh thuc. Anh trong bai la minh hoa thuc vat hoc."
      },
      "tags": [
          "Strictly VN endemic",
          "Golden camellia",
          "Tam Dao",
          "Gene conservation",
          "Theaceae",
          "Kew POWO"
      ]
  },
  "endemic-10": {
      "common_name": "Cat Tien Golden Camellia",
      "aliases": [
          "Tra vang Cat Tien",
          "Kim hoa tra Cat Tien"
      ],
      "description": "A remarkable golden camellia strictly endemic to lowland tropical rainforests of Cat Tien National Park, proving golden camellias also thrive in warm southern Vietnamese ecosystems.",
      "growth_time": "4–5 years",
      "quick_answer": "Camellia cattienensis is strictly endemic to lowland forests (120–300m) in Cat Tien National Park, thriving in warm 22–32°C shaded pH 5.0–6.5 soils. Strictly protected within the UNESCO biosphere reserve.",
      "botanical_details": {
          "family": "Theaceae (Ho Che)",
          "native_range": "Dac huu 100% Viet Nam — Vuon Quoc Gia Cat Tien (Dong Nai, Lam Dong)",
          "active_compounds": [
              "Plant polyphenols",
              "Petal flavonoids",
              "Camellia tannins"
          ],
          "soil_ph": "5.0 - 6.5",
          "ideal_temp": "22°C - 32°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognize warm lowland rainforest adaptation",
              "instruction": "Unlike northern mountain camellias, it thrives in warm 22–32°C shaded riparian corridors of Cat Tien."
          },
          {
              "step": 2,
              "title": "Respect Cat Tien strictly protected zones",
              "instruction": "Never collect cuttings or seedlings along eco-trails inside the national park."
          },
          {
              "step": 3,
              "title": "Promote lowland biodiversity awareness",
              "instruction": "Highlights the irreplaceable endemic flora of southern Vietnam lowland forests."
          }
      ],
      "faqs": [
          {
              "question": "What makes Camellia cattienensis scientifically remarkable?",
              "answer": "It is one of the very few golden camellias adapted to warm lowland tropical rainforests rather than cool mountain cloud belts."
          },
          {
              "question": "Can visitors explore its habitat?",
              "answer": "Yes, via authorized eco-tourism routes in Cat Tien National Park with park guides."
          }
      ],
      "seasonality": {
          "north": "Khong phan bo tu nhien tai mien Bac.",
          "central": "Khong phan bo tu nhien tai mien Trung.",
          "south": "Vung phan bo duy nhat tai Vuon Quoc Gia Cat Tien (Dong Nai / giap Lam Dong).",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Nam trong vung loi Vuon Quoc Gia Cat Tien — nghiem cam tuyet doi khai thac mau vat tu nhien. Anh dung trong bai la minh hoa thuc vat hoc."
      },
      "tags": [
          "Strictly VN endemic",
          "Cat Tien NP",
          "Golden camellia",
          "Lowland rainforest",
          "UNESCO Biosphere",
          "Kew POWO"
      ]
  },
  "endemic-11": {
      "common_name": "Vietnamese Slipper Orchid",
      "aliases": [
          "Hai Viet Nam",
          "Lan hai Thai Nguyen",
          "Paph. vietnamense"
      ],
      "description": "The globally celebrated slipper orchid bearing Vietnam name, discovered in Thai Nguyen in 1998; Critically Endangered (CR), Group IA protected, and CITES Appendix I listed.",
      "growth_time": "4–6 years from lab flask",
      "quick_answer": "Paphiopedilum vietnamense is strictly endemic to mossy limestone crevices (pH 6.5–7.5, 350–550m) in Thai Nguyen under 70% shade. Listed as CR, Group IA, and CITES Appendix I—wild collection and trade are strictly illegal.",
      "botanical_details": {
          "family": "Orchidaceae (Ho Phong Lan)",
          "native_range": "Dac huu 100% Viet Nam — Nui da voi Thai Nguyen",
          "active_compounds": [
              "Pink-magenta petal anthocyanins",
              "Orchid trace alkaloids",
              "Root polysaccharides"
          ],
          "soil_ph": "6.5 - 7.5",
          "ideal_temp": "16°C - 26°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognize mottled foliage & magenta-pink pouch",
              "instruction": "Dark silver-marbled leaves with purple undersides; 10–12cm pink-white flowers with a deep rose-purple pouch."
          },
          {
              "step": 2,
              "title": "Zero tolerance for wild-collected plants",
              "instruction": "Over-collection pushed wild populations to the brink within years of discovery; never purchase wild-sourced slipper orchids."
          },
          {
              "step": 3,
              "title": "Support CITES-certified lab flasking",
              "instruction": "Ex-situ survival depends strictly on authorized sterile seed-flasking and habitat guarding."
          }
      ],
      "faqs": [
          {
              "question": "Why is Paphiopedilum vietnamense Critically Endangered?",
              "answer": "Its entire wild range is confined to tiny limestone hills in Thai Nguyen, devastated by illegal poaching soon after its 1998 discovery."
          },
          {
              "question": "Is international trade allowed?",
              "answer": "Wild-collected plants are banned globally under CITES Appendix I; only registered lab-propagated seedlings with permits may move legally."
          }
      ],
      "seasonality": {
          "north": "Vung phan bo duy nhat tren Trai Dat tai vung nui da voi tinh Thai Nguyen.",
          "central": "Khong phan bo tu nhien tai mien Trung.",
          "south": "Khong phan bo tu nhien tai mien Nam.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "CITES Phu luc I & Nhom IA Nghi dinh 84/2021/ND-CP: nghiem cam tuyet doi moi hanh vi khai thac, van chuyen, buon ban cay tu nhien."
      },
      "tags": [
          "Strictly VN endemic",
          "Group IA Protected",
          "CITES I",
          "Critically Endangered",
          "Slipper orchid",
          "Kew POWO"
      ]
  },
  "endemic-12": {
      "common_name": "Delanat's Slipper Orchid",
      "aliases": [
          "Lan hai hong",
          "Hai Nha Trang",
          "Hai Delenatii"
      ],
      "description": "A world-renowned pink-pouched slipper orchid strictly endemic to mossy granite ridges in south-central Vietnam, uniquely preferring acidic humus rather than limestone.",
      "growth_time": "3–4 years (CITES flasked)",
      "quick_answer": "Paphiopedilum delenatii is strictly endemic to 600–1,500m granite mountains in south-central Vietnam, preferring acidic pH 5.5–6.5 humus and 60% shade. Grow only CITES-certified lab-propagated seedlings; wild collection is banned.",
      "botanical_details": {
          "family": "Orchidaceae (Ho Phong Lan)",
          "native_range": "Dac huu 100% Viet Nam — Rung da granite am Khanh Hoa, Ninh Thuan, Lam Dong",
          "active_compounds": [
              "Rose-pink anthocyanins",
              "Light floral monoterpenes",
              "Succulent leaf polysaccharides"
          ],
          "soil_ph": "5.5 - 6.5",
          "ideal_temp": "16°C - 27°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Acquire only CITES-certified lab-flasked plants",
              "instruction": "Artificially propagated seedlings are widely available; refuse all wild-harvested clumps."
          },
          {
              "step": 2,
              "title": "Use acidic airy bark mix (avoid limestone)",
              "instruction": "Unlike northern karst Paphiopedilums, grow in fine pine bark, perlite, and moss at pH 5.5–6.5 without calcium carbonate."
          },
          {
              "step": 3,
              "title": "Provide soft morning light & low-mineral water",
              "instruction": "Water every 2–3 days with low-EC water under 60–75% humidity and gentle air movement."
          }
      ],
      "faqs": [
          {
              "question": "Why does Paphiopedilum delenatii dislike limestone mixes?",
              "answer": "Its wild habitat is acidic mossy granite crevices (pH 5.5–6.5) rather than alkaline karst limestone."
          },
          {
              "question": "Is Paphiopedilum delenatii fragrant?",
              "answer": "Yes—unlike most slipper orchids, its blooms emit a delicate rose-citrus scent in morning light."
          }
      ],
      "seasonality": {
          "north": "Trong thuan duoc trong vuon lan co che nang va giu am nhe khi ret duoi 12°C.",
          "central": "Vung ban dia goc tai Khanh Hoa, Ninh Thuan (khoi nui ven bien cao tren 600m).",
          "south": "Vung ban dia tai Lam Dong; o vung nong can tieu khi hau mat am.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Quan the hoang da xep hang Nguy cap (EN), Nhom IA (Nghi dinh 84/2021) va CITES Phu luc I; cam khai thac cay rung tu nhien."
      },
      "tags": [
          "Strictly VN endemic",
          "CITES I",
          "Group IA Protected",
          "Pink slipper orchid",
          "Fragrant orchid",
          "Kew POWO"
      ]
  },
  "endemic-13": {
      "common_name": "Canh's Slipper Orchid",
      "aliases": [
          "Hai Canh",
          "Lan hai Dien Bien",
          "Paph. canhii"
      ],
      "description": "Discovered in 2010 in Dien Bien and placed in its own distinct subgenus Megastaminodium due to its oversized staminode; strictly endemic and Critically Endangered (CR).",
      "growth_time": "Very slow micro-endemic",
      "quick_answer": "Paphiopedilum canhii is a micro-endemic restricted to 1,100–1,500m limestone cliffs in Dien Bien (pH 6.8–7.8). Listed as CR, Group IA, and CITES Appendix I—wild collection is strictly forbidden.",
      "botanical_details": {
          "family": "Orchidaceae (Ho Phong Lan)",
          "native_range": "Dac huu 100% Viet Nam — Vach da voi vung nui cao Dien Bien",
          "active_compounds": [
              "Pale-violet petal anthocyanins",
              "Montane UV-protective flavonoids",
              "Trace saponins"
          ],
          "soil_ph": "6.8 - 7.8",
          "ideal_temp": "12°C - 24°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognize oversized heart-shaped staminode",
              "instruction": "Compact 2–4 silver-mottled leaves producing spring blooms with a uniquely large yellow-green staminode."
          },
          {
              "step": 2,
              "title": "Prevent lowland poaching mortality",
              "instruction": "Wild plants rapidly perish in warm lowland climates; poaching wiped out over 90% of initial colonies."
          },
          {
              "step": 3,
              "title": "Protect exact locations & report illegal trade",
              "instruction": "Keep karst ridge locations undisclosed and never purchase wild-harvested Group IA orchids."
          }
      ],
      "faqs": [
          {
              "question": "Why was a separate subgenus created for Paphiopedilum canhii?",
              "answer": "Its giant staminode and DNA placement reveal a unique evolutionary bridge within Paphiopedilum."
          },
          {
              "question": "Can it survive outside cool highland limestone cliffs?",
              "answer": "Wild plants rarely survive warm lowlands; strict in-situ habitat conservation is essential."
          }
      ],
      "seasonality": {
          "north": "Vung phan bo duy nhat tai vung nui da voi tinh Dien Bien o do cao 1.100–1.500m.",
          "central": "Khong phan bo tu nhien tai mien Trung.",
          "south": "Khong phan bo tu nhien tai mien Nam.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Cuc ky nguy cap (CR), Nhom IA (Nghi dinh 84/2021) va CITES Phu luc I; nghiem cam khai thac, tang tru va buon ban trai phep."
      },
      "tags": [
          "Strictly VN endemic",
          "Critically Endangered",
          "CITES I",
          "Group IA Protected",
          "Dien Bien",
          "Kew POWO"
      ]
  },
  "endemic-14": {
      "common_name": "Moore's Coelogyne (Snow Orchid)",
      "aliases": [
          "Thanh dam Tuyet Ngoc",
          "Thanh dam Da Lat",
          "Moore's Coelogyne"
      ],
      "description": "The snow-white orchid jewel strictly endemic to misty Langbiang cloud forests near Da Lat, bearing fragrant pure-white blooms with glowing golden-yellow throats.",
      "growth_time": "2–3 years (nursery stock)",
      "quick_answer": "Coelogyne mooreana is strictly endemic to Da Lat-Langbiang cloud forests (1,300–2,000m), thriving in cool 12–24°C air, 50% shade, and pH 5.5–6.5 pine bark. Grow only nursery-propagated divisions.",
      "botanical_details": {
          "family": "Orchidaceae (Ho Phong Lan)",
          "native_range": "Dac huu 100% Viet Nam — Cao nguyen Lam Vien / Langbiang (Lam Dong)",
          "active_compounds": [
              "Natural phenanthrenes & stilbenoids",
              "Sweet floral monoterpenes",
              "Pseudobulb polysaccharides"
          ],
          "soil_ph": "5.5 - 6.5",
          "ideal_temp": "12°C - 24°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Source legal Da Lat nursery divisions",
              "instruction": "Widely propagated ex-situ in Da Lat; never buy wild-stripped clumps from Bidoup forests."
          },
          {
              "step": 2,
              "title": "Pot in medium aerated pine bark",
              "instruction": "Use 1–2cm pine bark with pumice for rapid drainage and healthy pseudobulbs."
          },
          {
              "step": 3,
              "title": "Cool humidity & slight winter rest",
              "instruction": "Maintain 65–80% humidity and cooler night drops (12–16°C) to trigger pure-white fragrant spikes."
          }
      ],
      "faqs": [
          {
              "question": "Can Coelogyne mooreana bloom in hot tropical cities?",
              "answer": "It prefers cool highland nights (12–18°C) and struggles in prolonged >30°C urban heat without cooling mist."
          },
          {
              "question": "What distinguishes its flowers?",
              "answer": "Upright racemes of pristine snow-white petals contrasting with a vivid golden-orange lip throat."
          }
      ],
      "seasonality": {
          "north": "Trong tot vao mua thu–dong–xuan, mua he can che mat va thong gio manh.",
          "central": "Hop vung nui cao mat am Tay Nguyen.",
          "south": "Vung ban dia dac huu tai cao nguyen Lam Vien – Bidoup (Lam Dong).",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Khong khai thac mau rung tu nhien trong VQG Bidoup – Nui Ba; tranh nhiet do nong >30°C keo dai lam thoi nhun gia hanh."
      },
      "tags": [
          "Strictly VN endemic",
          "Da Lat Langbiang",
          "Snow orchid",
          "Fragrant",
          "CITES II",
          "Kew POWO"
      ]
  },
  "endemic-15": {
      "common_name": "Tran Tuan's Dendrobium",
      "aliases": [
          "Lan Tran Tuan",
          "Hoang thao Tran Tuan",
          "Dendrobium trantuanii"
      ],
      "description": "A miniature epiphytic orchid strictly endemic to northwestern Vietnam named after Vietnamese botanist Tran Trong Tuan, famed for compressed silvery pseudobulbs bearing disproportionately large rose-lilac flowers.",
      "growth_time": "2–3 years (nursery stock)",
      "quick_answer": "Dendrobium trantuanii is strictly endemic to northwestern Vietnam forests (600–1,200m), thriving in 50% filtered sun and cool winter rest. Only cultivate legally propagated keikis or lab-raised seedlings.",
      "botanical_details": {
          "family": "Orchidaceae (Ho Phong Lan)",
          "native_range": "Dac huu 100% Viet Nam — Rung nui Tay Bac (Son La, Hoa Binh, Dien Bien)",
          "active_compounds": [
              "Trace dendrobine-type alkaloids",
              "Bibenzyls (Gigantol)",
              "Stem polysaccharides"
          ],
          "soil_ph": "5.5 - 6.5",
          "ideal_temp": "14°C - 28°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Select nursery-grown keikis or flasks",
              "instruction": "Readily propagated from stem keikis in cultivation; avoid wild-stripped forest plants."
          },
          {
              "step": 2,
              "title": "Mount on hardwood bark with bright filtered light",
              "instruction": "Attach to seasoned hardwood with minimal moss under 50% shade and brisk airflow."
          },
          {
              "step": 3,
              "title": "Provide a 4–6 week cool dry winter rest",
              "instruction": "Reduce watering during cool Nov–Dec nights (12–18°C) to induce abundant spring blossoms."
          }
      ],
      "faqs": [
          {
              "question": "What makes Dendrobium trantuanii distinctive?",
              "answer": "Its dwarf flattened grayish pseudobulbs contrast dramatically with 4–5cm waxy rose-purple blooms."
          },
          {
              "question": "Why might a healthy plant fail to bloom?",
              "answer": "Excess winter watering or lack of a cool dry rest period suppresses flower bud formation."
          }
      ],
      "seasonality": {
          "north": "Vung ban dia dac huu tai Tay Bac (Son La, Hoa Binh, Dien Bien, Lai Chau).",
          "central": "Trong thuan duoc o vung co mua dong se lanh.",
          "south": "Kho ra hoa tai vung nong quanh nam neu khong co nhiet do dem ha mat mua dong.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Thuoc Phu luc II CITES va nhom thuc vat rung can kiem soat; nghiem cam boc tach lan rung tu nhien."
      },
      "tags": [
          "Strictly VN endemic",
          "Northwest orchid",
          "CITES II",
          "Miniature Dendrobium",
          "Vietnamese namesake",
          "Kew POWO"
      ]
  },
  "endemic-16": {
      "common_name": "Vietnamese Ginseng (Ngoc Linh Ginseng)",
      "aliases": [
          "Sam Khu 5",
          "Sam dot truc",
          "Thuoc giau Xe Dang",
          "Quoc bao Viet Nam"
      ],
      "description": "Vietnam national medicinal treasure discovered on Mt. Ngoc Linh in 1973, containing uniquely high levels of Majonoside-R2 saponins; wild roots are strictly protected under Group IA.",
      "growth_time": "5–7 years under old-growth canopy",
      "quick_answer": "Vietnamese Ginseng (Panax vietnamensis var. vietnamensis) is strictly endemic to Mt. Ngoc Linh at 1,200–2,100m beneath 70–85% forest shade in acidic pH 4.8–6.0 humus. Wild extraction is banned under Group IA; use only legally cultivated canopy-grown roots.",
      "botanical_details": {
          "family": "Araliaceae (Ho Nhan Sam / Ngu Gia Bi)",
          "native_range": "Dac huu 100% Viet Nam — Nui Ngoc Linh (Kon Tum, Quang Nam)",
          "active_compounds": [
              "Majonoside-R2 (>50% total saponins)",
              "Ginsenosides Rb1, Rg1, Rd",
              "52+ Ocotillol & Dammarane saponins"
          ],
          "soil_ph": "4.8 - 6.0",
          "ideal_temp": "12°C - 22°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Strict old-growth forest canopy conditions",
              "instruction": "Requires >20cm forest leaf-litter humus, 70–85% shade, cool 12–22°C temperatures, and constant mountain humidity."
          },
          {
              "step": 2,
              "title": "Cultivation from licensed geographical-indication stock",
              "instruction": "Propagated legally from seed in Tu Mo Rong / Nam Tra My forest-floor plots for 5–7+ years before harvest."
          },
          {
              "step": 3,
              "title": "Verify origin & Majonoside-R2 testing",
              "instruction": "Purchase only certified canopy-cultivated ginseng; wild-dug roots are illegal under Group IA."
          }
      ],
      "faqs": [
          {
              "question": "What distinguishes Panax vietnamensis var. vietnamensis?",
              "answer": "This strict Ngoc Linh endemic variety is uniquely rich in ocotillol-type Majonoside-R2, unlike var. fuscidiscus found further north."
          },
          {
              "question": "Can it be grown in lowland pots?",
              "answer": "No. It requires >1,200m elevation, 12–22°C cool air, and undisturbed montane forest humus."
          }
      ],
      "seasonality": {
          "north": "Mien Bac co loai khac la Tam that hoang / Sam Lai Chau (var. fuscidiscus), khong phai thu var. vietnamensis.",
          "central": "Vung dac huu duy nhat tai khoi nui Ngoc Linh (Kon Tum & Quang Nam).",
          "south": "Khong phan bo tu nhien tai dong bang Nam Bo.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Sam Ngoc Linh tu nhien thuoc Nhom IA (Nghi dinh 84/2021): nghiem cam khai thac, buon ban sam rung; nguoi cao huyet ap hoac dang xuat huyet can hoi y kien bac si truoc khi dung."
      },
      "tags": [
          "Strictly VN endemic",
          "National treasure",
          "Group IA Protected",
          "Majonoside-R2",
          "Ngoc Linh",
          "Kew POWO"
      ]
  },
  "endemic-17": {
      "common_name": "Thorel's Pitcher Plant",
      "aliases": [
          "Cay nap am Thorel",
          "Binh nuoc Thorel",
          "Thorel's pitcher plant"
      ],
      "description": "A carnivorous pitcher plant strictly endemic to seasonally wet grasslands of Lo Go-Xa Mat National Park (Tay Ninh), rediscovered in 2011 after being feared extinct for over a century.",
      "growth_time": "2–3 years (tissue culture)",
      "quick_answer": "Nepenthes thorelii is strictly endemic to seasonally inundated acidic sandy grasslands (pH 4.2–5.5) in Tay Ninh under 6–8h sun. Protected under CITES Appendix II and national park rules after its 2011 rediscovery.",
      "botanical_details": {
          "family": "Nepenthaceae (Ho Nap Am)",
          "native_range": "Dac huu 100% Viet Nam — Trang co ngap mua VQG Lo Go – Xa Mat (Tay Ninh)",
          "active_compounds": [
              "Nepenthesin (protease enzyme)",
              "Plumbagin",
              "Tuber naphthoquinones"
          ],
          "soil_ph": "4.2 - 5.5",
          "ideal_temp": "24°C - 35°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognize fire-adapted underground tuber",
              "instruction": "Forms compact rosettes with a swollen rootstock that survives seasonal dry-season grassland droughts and fires."
          },
          {
              "step": 2,
              "title": "Never collect wild tubers in Tay Ninh",
              "instruction": "Drainage shifts and poaching severely threaten its sole remaining lowland habitat in Lo Go-Xa Mat."
          },
          {
              "step": 3,
              "title": "Cultivate only lab-flasked specimens",
              "instruction": "Grow in nutrient-poor sphagnum and quartz sand (pH 4.5–5.5) watered with pure rainwater."
          }
      ],
      "faqs": [
          {
              "question": "How was Nepenthes thorelii rediscovered after a century?",
              "answer": "Botanical expeditions in 2011 relocated true N. thorelii populations in Lo Go-Xa Mat National Park, resolving decades of taxonomic confusion."
          },
          {
              "question": "Why does it trap insects?",
              "answer": "Nutrient-poor acidic sandy soils lack nitrogen, so modified pitcher leaves digest insects to supply essential nutrients."
          }
      ],
      "seasonality": {
          "north": "Khong phan bo tu nhien; mua dong lanh can giu am tren 16°C neu nuoi trong nha kinh.",
          "central": "Khong phan bo tu nhien tai mien Trung.",
          "south": "Vung phan bo duy nhat tren the gioi tai tinh Tay Ninh (VQG Lo Go – Xa Mat).",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Tung suyt tuyet chung trong 100 nam; tuyet doi khong khai thac mau tu nhien. Cay an thit khong duoc bon phan truc tiep vao goc keo chay re."
      },
      "tags": [
          "Strictly VN endemic",
          "Rediscovered 2011",
          "Carnivorous plant",
          "Tay Ninh",
          "CITES II",
          "Kew POWO"
      ]
  },
  "endemic-18": {
      "common_name": "Lock's Wax Plant",
      "aliases": [
          "Lan cam cu Lock",
          "Cam cu Bach Ma",
          "Hoya lockii"
      ],
      "description": "A critically rare epiphytic wax plant strictly endemic to Thua Thien Hue rainforests, described in 2012 in honor of Prof. Phan Ke Loc and famed for porcelain-white fragrant umbels.",
      "growth_time": "1–2 years (nursery cutting)",
      "quick_answer": "Hoya lockii is strictly endemic to moist forests (500–900m) of Thua Thien Hue, preferring 50–60% filtered shade and airy pH 5.5–6.5 bark media. Critically Endangered in the wild; grow only nursery-propagated cuttings.",
      "botanical_details": {
          "family": "Apocynaceae (Ho Truc Dao / Thien Ly)",
          "native_range": "Dac huu 100% Viet Nam — Rung am Thua Thien Hue (vung Bach Ma – A Luoi)",
          "active_compounds": [
              "Latex triterpenes & beta-amyrin",
              "Waxy petal flavonoids",
              "Leaf polysaccharides"
          ],
          "soil_ph": "5.5 - 6.5",
          "ideal_temp": "18°C - 28°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Source only nursery-propagated cuttings",
              "instruction": "Wild populations in Hue are tiny; never purchase forest-collected vines."
          },
          {
              "step": 2,
              "title": "Pot in chunky epiphytic bark-and-husk mix",
              "instruction": "Use fine pine bark, coco chunks, and perlite for rapid root aeration."
          },
          {
              "step": 3,
              "title": "Preserve spent peduncles for repeat blooms",
              "instruction": "Water when top media dries; never snip old flower spurs as new umbels re-bloom from the same peduncle."
          }
      ],
      "faqs": [
          {
              "question": "Why is Hoya lockii prized among collectors?",
              "answer": "Its upright shrubby habit and porcelain-white reflexed fragrant umbels set it apart from vining Hoyas."
          },
          {
              "question": "Who was Hoya lockii named after?",
              "answer": "Renowned Vietnamese botanist Prof. Phan Ke Loc, following its formal description in 2012."
          }
      ],
      "seasonality": {
          "north": "Trong thuan trong gian mat, giu am tranh ret dam duoi 12°C vao mua dong.",
          "central": "Vung ban dia dac huu tai Thua Thien Hue (khoi rung am Bach Ma – Truong Son).",
          "south": "Thich nghi tot duoi luoi lan che nang 60% va thoang gio.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Nhua mu trang ho Truc dao co the gay kich ung nhe da nhay cam hoac thu cung neu nhai la; bao ve tuyet doi quan the rung Thua Thien Hue."
      },
      "tags": [
          "Strictly VN endemic",
          "Critically Endangered",
          "Thua Thien Hue",
          "Bach Ma NP",
          "Wax plant",
          "Kew POWO"
      ]
  },
  "endemic-19": {
      "common_name": "Nikolai's Cast-Iron Plant",
      "aliases": [
          "Toi rung Nikolai",
          "Lan toi re chong",
          "Aspidistra nikolaii"
      ],
      "description": "An extraordinary understory species strictly endemic to Thua Thien Hue Green Corridor, standing up to 1m on stilt roots and bearing mysterious deep violet-black bell flowers at ground level.",
      "growth_time": "1–2 years (nursery division)",
      "quick_answer": "Aspidistra nikolaii is strictly endemic to Thua Thien Hue shaded rainforests (75–90% shade, pH 5.5–6.8 humus). Noted for stilt roots and dark violet ground blooms, it adapts well to shaded patios from legal nursery divisions.",
      "botanical_details": {
          "family": "Asparagaceae (Ho Mang Tay)",
          "native_range": "Dac huu 100% Viet Nam — Hanh lang Xanh Thua Thien Hue",
          "active_compounds": [
              "Steroidal saponins",
              "Trace aspidistrin",
              "Rhizome polysaccharides"
          ],
          "soil_ph": "5.5 - 6.8",
          "ideal_temp": "18°C - 30°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Start with legal nursery rhizome divisions",
              "instruction": "Never dig wild rhizomes from Thua Thien Hue forest floors."
          },
          {
              "step": 2,
              "title": "Site in 75–90% shade away from direct sun",
              "instruction": "Thrives in shaded courtyards, north-facing patios, or bright indoor corners."
          },
          {
              "step": 3,
              "title": "Keep humus mix evenly moist & porous",
              "instruction": "Blend loam, leaf mold, and perlite; water 2–3 times weekly to support ground-level violet blooms."
          }
      ],
      "faqs": [
          {
              "question": "How are ground-level violet Aspidistra flowers pollinated?",
              "answer": "Their dark ground-hugging bell flowers attract tiny forest flies and litter-dwelling arthropods."
          },
          {
              "question": "Why is Vietnam famous for Aspidistra?",
              "answer": "Over the past two decades, Vietnam has yielded dozens of newly discovered, strictly endemic Aspidistra species."
          }
      ],
      "seasonality": {
          "north": "Trong tot trong nha kinh ram mat hoac hien nha kin gio mua dong.",
          "central": "Vung ban dia dac huu tai Thua Thien Hue (hanh lang rung am Truong Son).",
          "south": "Phat trien khoe duoi bong ram tan cay lon hoac trong nha.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Khong an la hay than re; giu nguyen moi truong rung Hanh lang Xanh de bao ve hang loat loai Aspidistra dac huu cua Viet Nam."
      },
      "tags": [
          "Strictly VN endemic",
          "Thua Thien Hue",
          "Deep shade",
          "Stilt roots",
          "Asparagaceae",
          "Kew POWO"
      ]
  },
  "endemic-20": {
      "common_name": "Sizemore's Whiskered Begonia",
      "aliases": [
          "Thu hai duong rau trang",
          "Begonia longiciliata",
          "Sizemore's begonia"
      ],
      "description": "A striking rhizomatous begonia strictly endemic to northern Vietnamese limestone karsts, famed for puckered velvet-green foliage covered in long white whisker-like trichomes.",
      "growth_time": "4–6 months (leaf cutting)",
      "quick_answer": "Begonia sizemoreae is strictly endemic to shaded northern Vietnamese limestone karsts, thriving in 70–85% shade, 65–80% humidity, and airy pH 6.2–7.5 media. Easily propagated legally from cultivated leaf cuttings.",
      "botanical_details": {
          "family": "Begoniaceae (Ho Thu Hai Duong)",
          "native_range": "Dac huu 100% Viet Nam — Vach da voi am Bac Bo",
          "active_compounds": [
              "Trace protective cucurbitacins",
              "Underside anthocyanins",
              "Natural oxalic acid"
          ],
          "soil_ph": "6.2 - 7.5",
          "ideal_temp": "18°C - 28°C"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Propagate legally via cultivated leaf wedges",
              "instruction": "Pin a healthy veined leaf section onto damp perlite or sphagnum moss to sprout new plantlets."
          },
          {
              "step": 2,
              "title": "Use airy limestone-friendly substrate",
              "instruction": "Blend sphagnum moss, perlite, fine bark, and a pinch of crushed limestone grit (pH 6.2–7.5)."
          },
          {
              "step": 3,
              "title": "Maintain 65–80% humidity without wetting foliage",
              "instruction": "Water at the soil line rather than misting the dense white leaf hairs to prevent rot."
          }
      ],
      "faqs": [
          {
              "question": "What purpose do the long white leaf whiskers serve?",
              "answer": "They trap microclimate moisture, diffuse sudden sunflecks, and deter tiny grazing insects on limestone cliffs."
          },
          {
              "question": "Should I mist the leaves daily?",
              "answer": "No—water trapped in the dense hairs invites fungal rot; provide ambient humidity around the pot instead."
          }
      ],
      "seasonality": {
          "north": "Phat trien ban dia tai cac khe da voi am mien Bac, tranh gio kho hanh mua dong.",
          "central": "Trong tot trong terrarium hoac hien am co che nang.",
          "south": "Thich nghi trong moi truong nha mat 20–28°C, do am on dinh.",
          "best_months": [
              2,
              3,
              4,
              10,
              11
          ],
          "warning": "Chua axit oxalic va cucurbitacin nhe trong than la — khong an va tranh xa tam gam cua cho meo; khong khai thac mau tu vach da voi tu nhien."
      },
      "tags": [
          "Strictly VN endemic",
          "Karst begonia",
          "Terrarium plant",
          "Leaf propagation",
          "Northern karst",
          "Kew POWO"
      ]
  },
  "endemic-21": {
      "common_name": "Ha Long Fan Palm",
      "aliases": [
          "Co Ha Long",
          "Co quat Ha Long",
          "Ha Long fan palm"
      ],
      "description": "A fan palm that grows wild only in crevices of limestone cliffs on the islands of Ha Long Bay; first collected in 1999 and described as a new species in 2000.",
      "growth_time": "Long-lived wild palm; no published growth data",
      "quick_answer": "Livistona halongensis is a fan palm endemic to Vietnam, recorded only on the limestone islands of Ha Long Bay, where it roots in rock crevices. It reaches about 10 m tall with a stem about 20 cm across, leaves up to 77 cm long, yellow flowers and green fruit. Nguyen Tien Hiep and Ruth Kiew described it in 2000; no IUCN assessment has been published so far.",
      "botanical_details": {
          "family": "Arecaceae (Palm family)",
          "native_range": "Endemic to Vietnam — limestone islands of Ha Long Bay (Quang Ninh) and nearby islands",
          "ecological_features": ["Solitary stem up to ~10 m tall, ~20 cm across", "Fan-shaped leaves up to 77 cm long", "Yellow flowers, green fruit", "Roots in crevices of island limestone cliffs"],
          "pot_size": "Not for pots — a wild species of a natural heritage site"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Spot a solitary fan palm on the cliffs",
              "instruction": "A single-stemmed palm up to about 10 m tall with a stem about 20 cm across and fan-shaped leaves up to 77 cm long; flowers are yellow and young fruit green."
          },
          {
              "step": 2,
              "title": "Understand its limestone-crevice habitat",
              "instruction": "It roots in cracks on the islands' limestone cliffs where soil is very thin, so populations are easily harmed when cliffs are disturbed."
          },
          {
              "step": 3,
              "title": "Observe responsibly inside the heritage site",
              "instruction": "Watch from boats or permitted paths; do not climb cliffs or take leaves, fruit or seedlings. Research collecting requires permission from the bay's management board."
          }
      ],
      "faqs": [
          {
              "question": "Why was a 10 m palm only named in 2000?",
              "answer": "The flora of Ha Long's limestone islands is hard to reach and was long under-surveyed. The first specimen was collected in 1999 and the species was published in 2000 in the Gardens' Bulletin Singapore."
          },
          {
              "question": "Can I buy a Ha Long fan palm to plant?",
              "answer": "No commercial seed source has been published. Never collect seed or seedlings inside the heritage site; growers need a legal source with clear provenance."
          }
      ],
      "seasonality": {
          "north": "Grows wild only on the limestone islands of Ha Long Bay (Quang Ninh) and nearby islands such as Cat Ba (Hai Phong).",
          "central": "Not native here.",
          "south": "Not native here.",
          "best_months": [],
          "warning": "A narrow endemic of a World Heritage site; do not climb cliffs or take leaves, fruit or seedlings."
      },
      "tags": [
          "VN endemic",
          "Fan palm",
          "Limestone islands",
          "Ha Long Bay",
          "UNESCO heritage",
          "Described 2000"
      ]
  },
  "endemic-22": {
      "common_name": "Drake's Primulina (Ha Long Cliff Violet-flower)",
      "aliases": [
          "Chirita drakei",
          "Chirita bracteosa"
      ],
      "description": "A small woody shrub of the Gesneriaceae with violet flowers, found only on rocks, cliffs and scree of the Ha Long Bay islands from sea level to about 100 m.",
      "growth_time": "Perennial shrub; no published growth data",
      "quick_answer": "Primulina drakei (formerly in Chirita) is a shrub endemic to Vietnam, found only on the islands of Ha Long Bay. It grows up to about 100 cm tall and 60 cm wide with a woody trunk up to 4 cm across, bearing 2–3 violet flowers per inflorescence. It grows on rocks, cliffs and scree from sea level to about 100 m; IUCN rates it Least Concern (assessed 2012).",
      "botanical_details": {
          "family": "Gesneriaceae (Gesneriad family)",
          "native_range": "Endemic to Vietnam — limestone islands of Ha Long Bay and nearby islands",
          "ecological_features": ["Shrub up to ~100 cm tall and ~60 cm wide", "Woody trunk up to 4 cm across", "2–3 violet flowers per inflorescence", "Grows on rocks, cliffs and scree from 0–100 m"],
          "pot_size": "Not for pots — a wild species of a natural heritage site"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Identify the violet-flowered cliff shrub",
              "instruction": "A bushy plant with a woody trunk up to 4 cm across and up to about 100 cm tall; each inflorescence carries 2–3 tubular violet flowers."
          },
          {
              "step": 2,
              "title": "Understand its coastal limestone habitat",
              "instruction": "It lives on rock faces, cliffs and scree from sea level to about 100 m on the islands, rooting in thin humus in rock crevices."
          },
          {
              "step": 3,
              "title": "Enjoy the flowers without uprooting",
              "instruction": "Photograph from paths or boats only; do not break stems or pull plants off the rock. Plants torn from crevices usually lose their roots and die."
          }
      ],
      "faqs": [
          {
              "question": "Is Primulina drakei endangered?",
              "answer": "No. IUCN assessed it as Least Concern in 2012. Still, it grows only in Ha Long Bay, so any damage to the island cliffs affects its entire range."
          },
          {
              "question": "Why did its name change from Chirita to Primulina?",
              "answer": "Molecular studies reorganised the genus Chirita; this species was moved to Primulina as Primulina drakei (B.L.Burtt) Mich.Möller & A.Weber. Chirita drakei is now a synonym."
          }
      ],
      "seasonality": {
          "north": "Grows wild only on the limestone islands of Ha Long Bay (Quang Ninh) and nearby islands such as Cat Ba (Hai Phong).",
          "central": "Not native here.",
          "south": "Not native here.",
          "best_months": [],
          "warning": "Never remove plants from cliffs; the species lives only in Ha Long Bay and nearby islands."
      },
      "tags": [
          "VN endemic",
          "Gesneriad",
          "Limestone cliffs",
          "Ha Long Bay",
          "IUCN LC",
          "Violet flowers"
      ]
  },
  "endemic-23": {
      "common_name": "Cat Tien Pinanga Palm",
      "aliases": [
          "Cau chuot Cat Tien",
          "Cau rung Cat Tien",
          "Cat Tien pinanga palm"
      ],
      "description": "A small clustering palm forming dense clumps under seasonally flooded forest in Cat Tien National Park; described in 2008 from a specimen collected beside the Dong Nai River.",
      "growth_time": "Perennial clumping palm; no published growth data",
      "quick_answer": "Pinanga cattienensis is a small palm endemic to Vietnam, so far known only from Cat Tien National Park in seasonally flooded lowland tropical forest. It forms dense clumps of stems usually about 0.5 m tall (sometimes 1.5 m), lacks a crownshaft, and bears ellipsoid fruit 18–20 mm long that ripen red-pink. Henderson, Ban and Dung published it in 2008.",
      "botanical_details": {
          "family": "Arecaceae (Palm family)",
          "native_range": "Endemic to Vietnam — seasonally flooded forest of Cat Tien National Park (Dong Nai)",
          "ecological_features": ["Clustered stems ~0.5 m tall (sometimes 1.5 m) with reddish-brown scales", "No crownshaft; inflorescences push through old leaf sheaths", "Spirally arranged flower triads; 9–13 pinnae per side", "Ellipsoid fruit 18–20 mm, red-pink when ripe"],
          "pot_size": "Not for pots — a wild species of a national park"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognise a low clumping palm without a crownshaft",
              "instruction": "Clustered stems about 20 mm across with reddish-brown scales; leaf sheaths are open and form no crownshaft. Petioles are 0.87–1.16 m long and the rachis 90–95 cm with 9–13 pinnae per side."
          },
          {
              "step": 2,
              "title": "Look for inflorescences pushing through old sheaths",
              "instruction": "Unlike other Vietnamese Pinanga, its inflorescences push through the disintegrating old leaf sheaths instead of sitting below the leaves; fruits are ellipsoid, 18–20 mm long and red-pink when ripe."
          },
          {
              "step": 3,
              "title": "Observe along national park trails",
              "instruction": "It grows beneath seasonally flooded lowland forest; watch only from permitted trails and never dig plants or collect fruit in Cat Tien National Park."
          }
      ],
      "faqs": [
          {
              "question": "Where was the Cat Tien pinanga discovered?",
              "answer": "The type specimen was collected by Henderson and colleagues on 27 May 2007 beside a road along the Dong Nai River in Cat Tien National Park, at about 150 m. The species was published in the journal Palms in 2008."
          },
          {
              "question": "How does it differ from Pinanga humilis?",
              "answer": "According to the original description, P. cattienensis has spirally (not distichously) arranged flower triads, a 900–950 mm rachis (versus 380–390 mm) and 9–13 pinnae per side (versus 5–7)."
          }
      ],
      "seasonality": {
          "north": "Not native here.",
          "central": "Not native here.",
          "south": "So far recorded only in seasonally flooded lowland forest of Cat Tien National Park (Dong Nai).",
          "best_months": [],
          "warning": "A recently described species with a very narrow known range; do not dig plants or collect fruit in the national park."
      },
      "tags": [
          "VN endemic",
          "Forest palm",
          "Seasonally flooded forest",
          "Cat Tien NP",
          "Dong Nai",
          "Described 2008"
      ]
  },
  "endemic-24": {
      "common_name": "Fansipan Fir",
      "aliases": [
          "Van sam Fansipan",
          "Van sam phan si pang",
          "Abies fansipanensis"
      ],
      "description": "A fir found only on the eastern flank of Mt Fansipan (Lao Cai) in a narrow band at 2,600–2,800 m; described in 1997 and assessed as Critically Endangered by IUCN.",
      "growth_time": "Long-lived large tree; almost no natural regeneration seen for over 25 years",
      "quick_answer": "The Fansipan fir (Abies delavayi subsp. fansipanensis) is a conifer endemic to Vietnam, found only on the eastern flank of Mt Fansipan at 2,600–2,800 m. Trees reach 15–20 m; needles are 1.5–3 cm with two chalk-white bands beneath, and seed cones are 8–10 cm long, pale pruinose purple to blue. Only about 200–400 mature trees remain, with almost no seedlings. IUCN lists it as Critically Endangered (2011); it is in Group IA.",
      "botanical_details": {
          "family": "Pinaceae (Pine family)",
          "native_range": "Endemic to Vietnam — eastern flank of Mt Fansipan, Hoang Lien Son range (Lao Cai)",
          "ecological_features": [
              "Tree 15–20 m tall, trunk about 1 m across; crown pyramidal when young, umbrella-shaped when old",
              "Needles 1.5–3 cm, glossy dark green above with two chalk-white stomatal bands beneath",
              "Seed cones barrel-shaped, 8–10 (–14) cm long and 4–6 cm wide, pale pruinose purple to blue",
              "Emergent tree in montane evergreen forest with over 3,500 mm of rain a year and occasional snow",
              "Grows with Borinda bamboo, Tsuga dumosa, Acer, Sorbus and Rhododendron"
          ],
          "pot_size": "Not for pots — a Critically Endangered wild species inside a national park"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Spot the emergent fir",
              "instruction": "On the high slopes, old trees with straight trunks and umbrella-shaped crowns rise well above the maples, Sorbus and rhododendrons. Short needles show two white bands beneath; purple-blue seed cones stand upright on the branches."
          },
          {
              "step": 2,
              "title": "Understand why it is Critically Endangered",
              "instruction": "The whole population sits on one mountain, covering under 4 km². Lower parts of the stand burned in the 1970s–1980s, and almost no seedlings have appeared for over 25 years."
          },
          {
              "step": 3,
              "title": "Climb Fansipan responsibly",
              "instruction": "The main summit trail runs through the fir forest. Stay on the trail, never light fires, and do not break branches or take cones or seed."
          }
      ],
      "faqs": [
          {
              "question": "Why does the Fansipan fir have almost no seedlings?",
              "answer": "Conservation sources record no natural regeneration for about 25 years but have not published a specific cause. The small population (about 200–400 mature trees), together with fire risk and tourism, leaves the subspecies highly vulnerable."
          },
          {
              "question": "Can I buy Fansipan fir seedlings?",
              "answer": "Better not. It is in Group IA of Decree 84/2021, which bans commercial exploitation from the wild. A few trees grown from seed collected in 1993–1994 live in botanic collections in the UK, but no legal source of planting stock has been published in Vietnam."
          }
      ],
      "seasonality": {
          "north": "Found only on the eastern flank of Mt Fansipan (Hoang Lien Son range, Lao Cai), inside Hoang Lien National Park; surveys elsewhere in the range found no other stands.",
          "central": "Not native here.",
          "south": "Not native here.",
          "best_months": [],
          "warning": "Critically Endangered, Group IA: no fires, no breaking branches, no collecting cones or seed in the forest."
      },
      "tags": [
          "VN endemic",
          "Conifer",
          "Mt Fansipan",
          "Hoang Lien NP",
          "IUCN CR",
          "Group IA"
      ]
  },
  "endemic-25": {
      "common_name": "Lindström's Cycad",
      "aliases": [
          "Tue Lindstrom",
          "Epicycas lindstromii"
      ],
      "description": "A cycad with an underground stem, endemic to the dry coastal belt of southern Vietnam; described in 1997 from Tuy Phong (Binh Thuan) and assessed as Endangered by IUCN.",
      "growth_time": "Slow-growing perennial; no published growth data",
      "quick_answer": "Cycas lindstromii is a cycad endemic to southern Vietnam, recorded in Ba Ria – Vung Tau, Binh Thuan, Khanh Hoa and Ninh Thuan (province names as in the sources). It is close to Cycas siamensis but has an underground stem, shorter keeled leaves and longer megasporophylls. The type was collected in 1994 at Tuy Phong, at about 25 m. IUCN lists it as Endangered (2010).",
      "botanical_details": {
          "family": "Cycadaceae (Cycad family)",
          "native_range": "Endemic to Vietnam — coastal Ba Ria – Vung Tau, Binh Thuan, Ninh Thuan and Khanh Hoa",
          "ecological_features": [
              "Stem underground; only the crown of leaves rises from the soil",
              "Pinnate leaves shorter than in Cycas siamensis, with a keeled midrib",
              "Megasporophylls (female seed-bearing organs) longer than in related species",
              "Type collected in coastal lowland at about 25 m"
          ],
          "pot_size": "Not for pots — an Endangered wild species"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognise an underground-stemmed cycad",
              "instruction": "Unlike cycads with a columnar trunk, Lindström's cycad keeps its stem below ground; above the soil you see only a crown of pinnate leaves with a clearly keeled midrib."
          },
          {
              "step": 2,
              "title": "Tell it apart from Cycas siamensis",
              "instruction": "The two are close relatives. C. lindstromii has an underground stem, shorter leaves and longer megasporophylls; reliable identification needs an expert and fertile material."
          },
          {
              "step": 3,
              "title": "Never dig cycads from the wild",
              "instruction": "All Cycas species are in Group IIA (Decree 84/2021) and CITES Appendix II. Digging plants or collecting seed for the ornamental trade is one cause of cycad decline."
          }
      ],
      "faqs": [
          {
              "question": "Where does the name 'Lindström' come from?",
              "answer": "It honours Anders Lindström of Sweden, cycad curator at Nong Nooch Tropical Garden (Thailand), who helped with its discovery. S.L. Yang, K.D. Hill and Nguyen Tien Hiep published the species in 1997 in the journal Novon."
          },
          {
              "question": "Can I buy Lindström's cycad as an ornamental?",
              "answer": "Only buy plants from documented, legally propagated stock. The species is in Group IIA and CITES Appendix II, so taking, trading or transporting wild plants needs official permits."
          }
      ],
      "seasonality": {
          "north": "Not native here.",
          "central": "Recorded in Ninh Thuan and Khanh Hoa (province names as in the sources).",
          "south": "Recorded in Binh Thuan and Ba Ria – Vung Tau (province names as in the sources); the type comes from Tuy Phong, Binh Thuan.",
          "best_months": [],
          "warning": "Endangered: do not dig plants or collect seed from the wild."
      },
      "tags": [
          "VN endemic",
          "Cycad",
          "Underground stem",
          "Southern coast",
          "IUCN EN",
          "CITES II"
      ]
  },
  "endemic-26": {
      "common_name": "Hai Van Cycad",
      "aliases": [
          "Thien tue Hai Van",
          "Cycas aculeata K.D.Hill & T.H.Nguyen"
      ],
      "description": "An underground-stemmed cycad known from a single site on the southern slopes of the Hai Van Pass; new leaves are orange and the petioles bear sharp spines. Described in 2004 and assessed as Endangered by IUCN.",
      "growth_time": "Slow-growing perennial; no published growth data",
      "quick_answer": "Cycas aculeata is a cycad endemic to Vietnam, known only from one site on the southern slopes of the Hai Van Pass. Its stem is underground and carries 6–23 leaves 1.8–2.5 m long; new leaves are covered in orange hairs and turn glossy dark green. The name 'aculeata' (prickly) refers to the sharp spines on the petiole. Published in 2004; IUCN lists it as Endangered (reassessed 2023).",
      "botanical_details": {
          "family": "Cycadaceae (Cycad family)",
          "native_range": "Endemic to Vietnam — one site on the southern slopes of the Hai Van Pass (Thua Thien Hue – Da Nang border)",
          "ecological_features": [
              "Underground stem 15–18 cm across",
              "6–23 pinnate leaves 1.8–2.5 m long, each with 100–150 leaflets 35–52 cm long",
              "New leaves covered in orange hairs, later glossy dark green",
              "Petioles with prominent sharp spines; male cones 15–20 cm long, female cones not yet described",
              "Grows in deep loam over granite in forest"
          ],
          "pot_size": "Not for pots — an Endangered wild species"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Look for orange new leaves",
              "instruction": "The plant has no visible trunk; leaves up to 2.5 m long rise straight from the ground. New leaves carry a striking orange coat of hairs, and the petioles have a row of short sharp spines."
          },
          {
              "step": 2,
              "title": "Understand its granite forest habitat",
              "instruction": "It grows in forest on deep loam over granite on the southern slopes of the Hai Van Pass. This is its only known site, so any impact on the forest affects the entire species."
          },
          {
              "step": 3,
              "title": "Never dig or buy wild plants",
              "instruction": "All Cycas species are in Group IIA (Decree 84/2021) and CITES Appendix II. Do not dig plants or collect seed; report any harvesting to the forest rangers."
          }
      ],
      "faqs": [
          {
              "question": "Why is it called aculeata?",
              "answer": "In Latin, aculeatus means 'prickly'. The name refers to the prominent sharp spines on the petiole, a feature that helps distinguish the species."
          },
          {
              "question": "Was the species affected by the war?",
              "answer": "Some sources suggest that herbicide spraying and bombing during the war may have disturbed its habitat and killed many plants, but this has not been quantified."
          }
      ],
      "seasonality": {
          "north": "Not native here.",
          "central": "Known from one site on the southern slopes of the Hai Van Pass (the type label says Phu Loc, Thua Thien Hue; databases list Da Nang).",
          "south": "Not native here.",
          "best_months": [],
          "warning": "Endangered and known from one site: do not dig plants or collect seed."
      },
      "tags": [
          "VN endemic",
          "Cycad",
          "Underground stem",
          "Hai Van Pass",
          "IUCN EN",
          "CITES II"
      ]
  },
  "endemic-27": {
      "common_name": "Ba Na Agarwood Tree",
      "aliases": [
          "Do Ba Na",
          "Tram Ba Na",
          "Aquilaria banaense",
          "Aquilaria banaensae"
      ],
      "description": "A dwarf tree 2–3 m tall in the agarwood genus Aquilaria, found only in the hills of Ba Na, western Quang Nam and Thua Thien Hue; described by Pham Hoang Ho in 1986 and assessed as Vulnerable by IUCN.",
      "growth_time": "Long-lived dwarf tree; no published growth data",
      "quick_answer": "Aquilaria banaensis is an agarwood tree endemic to Vietnam, restricted to the hills of Ba Na, western Quang Nam and Thua Thien Hue. It is a dwarf tree 2–3 m tall with narrow leaves 5–10 cm long pointed at both ends, axillary inflorescences usually of 3–4 flowers, and an elongated fruit about 2.5 cm long. Pham Hoang Ho described it in 1986; IUCN lists it as Vulnerable (2018).",
      "botanical_details": {
          "family": "Thymelaeaceae (Daphne family)",
          "native_range": "Endemic to Vietnam — hills of Ba Na, western Quang Nam and Thua Thien Hue",
          "ecological_features": [
              "Dwarf tree 2–3 m tall with slender branches, sparsely hairy when young",
              "Simple alternate leaves, narrow and pointed at both ends, 5–10 cm long and 1.6–3.5 cm wide, without coarse hairs",
              "Axillary inflorescences usually bearing 3–4 flowers",
              "Elongated fruit about 2.5 cm long and 1.2 cm wide, brown shell about 1 mm thick, one seed",
              "Recorded in Sao La Nature Reserve (Hue)"
          ],
          "pot_size": "Not for pots — a Vulnerable wild species"
      },
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognise a dwarf agarwood tree",
              "instruction": "Unlike Aquilaria crassna, a large timber tree, the Ba Na species grows only 2–3 m tall with slender branches and narrow leaves 5–10 cm long pointed at both ends. It looks much like other Aquilaria species, so identification usually needs an expert."
          },
          {
              "step": 2,
              "title": "Understand why it is threatened",
              "instruction": "Aquilaria produces valuable agarwood, so many species are overharvested. The Ba Na agarwood tree has a small range in the central Truong Son, leaving it highly sensitive to harvesting and forest loss."
          },
          {
              "step": 3,
              "title": "Do not fell or 'inoculate' wild trees",
              "instruction": "Do not cut wild trees or drill and inoculate them to induce agarwood. All Aquilaria species are in CITES Appendix II, so international trade needs permits."
          }
      ],
      "faqs": [
          {
              "question": "Does the Ba Na agarwood tree produce agarwood?",
              "answer": "It belongs to Aquilaria, the genus famous for agarwood. However, no published study has assessed the agarwood quality of this species specifically; current research mainly covers its chloroplast genome and the antimicrobial activity of leaf and stem extracts."
          },
          {
              "question": "Is the correct name banaensis or banaense?",
              "answer": "Sources use Aquilaria banaensis, A. banaense and A. banaensae. World Flora Online uses A. banaensis, first published in 1986 in the Bulletin du Museum National d'Histoire Naturelle (Paris)."
          }
      ],
      "seasonality": {
          "north": "Not native here.",
          "central": "Hills of Ba Na (Da Nang), western Quang Nam and Thua Thien Hue (province names as in the sources, before the 2025 administrative merger).",
          "south": "Not native here.",
          "best_months": [],
          "warning": "Vulnerable: do not fell trees or induce agarwood on wild trees."
      },
      "tags": [
          "VN endemic",
          "Aquilaria",
          "Ba Na",
          "Truong Son",
          "IUCN VU",
          "CITES II"
      ]
  },
  // === PRESERVATION (Bao Quan Rau - Cu - Qua) ===
  "pres-01": {
      "common_name": "Keeping Leafy Greens Crisp for 10–14 Days (Lettuce, Mustard Greens, Water Spinach)",
      "aliases": [
          "Leafy greens storage",
          "Crisp lettuce protocol",
          "Post-harvest leafy storage"
      ],
      "description": "Science-based post-harvest protocol for keeping leafy greens (lettuce, bok choy, mustard greens, water spinach) crisp for 10–14 days per UC Davis Postharvest Center & FAO: trim damaged leaves, wash and spin completely dry, line airtight containers with paper towels at 0–2°C, and isolate from ethylene emitters.",
      "quick_answer": "Keep leafy greens crisp for 10–14 days by trimming bruised leaves, spinning completely dry after washing, lining a food-grade container with 2 layers of paper towel at 0–2°C (95–98% RH), and isolating from ethylene-producing fruits.",
      "growth_time": "10–14 days shelf life at 0–2°C",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Trim bruised and yellowing leaves",
              "instruction": "Remove any damaged or slimy leaves immediately, as ruptured cells trigger Erwinia soft rot across the entire batch within 24 hours."
          },
          {
              "step": 2,
              "title": "Quick cool-water rinse",
              "instruction": "If soil is present, rinse briefly in cool potable water (10–15°C) and lift out within 5 minutes to prevent vitamin C leaching and tissue waterlogging."
          },
          {
              "step": 3,
              "title": "Spin 100% surface-dry",
              "instruction": "Use a salad spinner or pat dry on a clean towel. Surface water droplets cause localized anoxia and rapid slime formation."
          },
          {
              "step": 4,
              "title": "Line container with absorbent towels",
              "instruction": "Place a dry paper towel on the bottom and top of a rigid container; pack greens loosely without crushing stems."
          },
          {
              "step": 5,
              "title": "Store at 2–4°C away from ethylene",
              "instruction": "Place in the high-humidity crisper drawer away from apples, bananas, avocados, and tomatoes. Swap damp towels every 4–5 days."
          }
      ],
      "faqs": [
          {
              "question": "Should I wash leafy greens before refrigerating?",
              "answer": "Clean homegrown greens last longest unwashed in towel-lined containers. If muddy, wash thoroughly and spin 100% dry before storing."
          },
          {
              "question": "Why does water spinach blacken at 2°C?",
              "answer": "Unlike temperate lettuce or spinach, tropical water spinach (Ipomoea aquatica) suffers chilling injury below 7–10°C. Store it in a warmer fridge zone (7–10°C) for 4–5 days."
          },
          {
              "question": "Are rigid containers better than tied plastic bags?",
              "answer": "Yes. Rigid containers prevent mechanical bruising while paper towels buffer condensation caused by fridge compressor cycles."
          }
      ],
      "monetization_tips": [
          "Small urban growers combining hydro-cooling, spin-drying, and micro-perforated bags cut leafy green post-harvest shrink from 25% to under 5%."
      ],
      "tags": [
          "Leafy greens",
          "UC Davis",
          "Post-harvest",
          "Cold storage",
          "Zero waste"
      ]
  },
  "pres-02": {
      "common_name": "Storing Fresh Culinary Herbs Without Blackening (Basil, Perilla, Scallions, Cilantro)",
      "aliases": [
          "Fresh herb storage",
          "Keep basil green",
          "Cilantro bouquet method"
      ],
      "description": "Temperature-segregated herb storage guide per UC Davis Postharvest Center: separate cold-tolerant herbs (0–4°C: cilantro, scallions, dill, mint, rosemary) from chilling-sensitive tropical herbs (10–12°C+: sweet basil, perilla) to prevent blackening and essential-oil loss.",
      "quick_answer": "Split herbs by cold tolerance: stand cilantro, scallions, dill, and mint in 2–3 cm of water loosely tented in the fridge at 2–4°C for 10–14 days; keep sweet basil at room temperature (18–22°C) in water out of direct sun because it blackens below 10–12°C.",
      "growth_time": "7–14 days fresh depending on group",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Sort into 3 physiological groups",
              "instruction": "Group 1 cold-tolerant tender herbs (cilantro, scallions, dill, mint); Group 2 chilling-sensitive tropical herbs (basil, perilla); Group 3 woody herbs (rosemary, thyme)."
          },
          {
              "step": 2,
              "title": "Trim stems and strip lower leaves",
              "instruction": "Snip 1 cm off the stem ends at an angle and remove all leaves along the bottom 4 cm so no foliage sits in water."
          },
          {
              "step": 3,
              "title": "Bouquet method for tender cold-tolerant herbs",
              "instruction": "Stand cilantro, mint, or scallions in a jar with 2–3 cm of clean water, tent loosely with a vented bag, and refrigerate at 2–4°C."
          },
          {
              "step": 4,
              "title": "Keep basil out of the cold zone",
              "instruction": "Place basil in a water jar on a cool shaded counter (18–22°C) and change water every 24–48 hours."
          },
          {
              "step": 5,
              "title": "Slightly damp towel roll for woody herbs",
              "instruction": "Roll rosemary or thyme loosely in a barely damp paper towel inside a zip bag at 2–4°C for 2–3 weeks."
          }
      ],
      "faqs": [
          {
              "question": "Why does sweet basil turn black overnight in the fridge?",
              "answer": "Basil is highly chilling-sensitive (threshold 10–12°C). Fridge temperatures of 2–4°C rupture cell membranes and trigger rapid enzymatic browning."
          },
          {
              "question": "Can scallions be frozen?",
              "answer": "Yes. Wash, dry thoroughly, chop finely, and freeze in a dry airtight bottle or container at -18°C for 3–6 months of free-flowing soup garnish."
          },
          {
              "question": "Should I wash herbs before storing?",
              "answer": "Avoid wetting leaves until ready to eat; rinse only muddy roots/stems to preserve delicate essential oil glands."
          }
      ],
      "monetization_tips": [
          "Retail herb packs should separate basil from cold-tolerant herbs so chilled display cases (2–4°C) do not ruin basil appearance."
      ],
      "tags": [
          "Culinary herbs",
          "Basil storage",
          "Chilling injury",
          "UC Davis",
          "Post-harvest"
      ]
  },
  "pres-03": {
      "common_name": "Storing Fresh Mushrooms, Microgreens & Bean Sprouts Without Slime",
      "aliases": [
          "Fresh mushroom storage",
          "Bean sprout safety",
          "Microgreens post-harvest"
      ],
      "description": "High-respiration produce—fresh mushrooms (oyster, enoki, king oyster), bean sprouts, and microgreens—turn slimy within 48 hours if sealed wet. Follow USDA/FDA & UC Davis protocols: unwashed paper-bag storage for mushrooms, rapid cooling to 0–2°C, and strict microbial safety for sprouts.",
      "quick_answer": "Never wash fresh mushrooms before storing; wipe stems dry and store in a breathable brown paper bag at 0–2°C for 5–7 days. Keep bean sprouts and microgreens thoroughly drained in towel-lined boxes at 1–3°C and consume within 3–4 days.",
      "growth_time": "5–7 days (mushrooms) | 3–5 days (sprouts & microgreens)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Remove airtight plastic wrap immediately",
              "instruction": "Mushrooms respire 5–10x faster than typical greens; sealed plastic traps condensation and triggers bacterial slime within 24 hours."
          },
          {
              "step": 2,
              "title": "Dry-brush only; wash right before cooking",
              "instruction": "Brush off substrate debris with a soft cloth or dry paper towel. Never soak mushrooms ahead of storage."
          },
          {
              "step": 3,
              "title": "Store in a brown paper bag at 0–2°C",
              "instruction": "Paper absorbs excess moisture while maintaining breathability. Note: tropical paddy straw mushrooms (Volvariella) chill-injure below 10°C and should be blanched and frozen if kept beyond 24h."
          },
          {
              "step": 4,
              "title": "Drain sprouts and microgreens dry",
              "instruction": "Remove dark hulls, drain completely, store in a towel-lined container at 1–3°C, and cook sprouts thoroughly within 3–4 days."
          }
      ],
      "faqs": [
          {
              "question": "Why do paddy straw mushrooms turn watery in the fridge?",
              "answer": "Paddy straw mushrooms suffer chilling injury below 10°C. Use within 24 hours or blanch for 2 minutes in salted boiling water and freeze."
          },
          {
              "question": "Is submerging bean sprouts in water safe?",
              "answer": "Only if you change potable cold water daily and cook sprouts thoroughly before eating; stagnant water accelerates bacterial growth."
          },
          {
              "question": "Should homegrown microgreens be harvested before storage?",
              "answer": "Keep them growing on the tray until needed. Once cut, store dry in a towel-lined box at 2–4°C for up to 5 days."
          }
      ],
      "monetization_tips": [
          "Small mushroom and microgreen growers using breathable clamshells or MAP films with rapid pre-cooling double retail shelf life."
      ],
      "tags": [
          "Fresh mushrooms",
          "Bean sprouts",
          "Microgreens",
          "Food safety",
          "FDA USDA"
      ]
  },
  "pres-04": {
      "common_name": "Post-Harvest Field Heat Removal (Hydro-Cooling) for Urban & Small Farms",
      "aliases": [
          "Field heat removal",
          "Small-scale hydro-cooling",
          "Rapid produce cooling"
      ],
      "description": "By the Q10 post-harvest respiration law (UC Davis & FAO), every 10°C rise doubles or triples produce aging. Hydro-cooling removes field heat within 5–15 minutes on rooftop gardens or small farms, locking in crunch, sweetness, and weight.",
      "quick_answer": "Harvest at 5–7 AM when field heat is lowest, immerse tolerant produce in clean 4–10°C water (12–15°C for tropical fruits) for 5–10 minutes, spin dry, and refrigerate immediately—every hour of delay at 35°C costs 1–2 days of shelf life.",
      "growth_time": "Extends freshness 2–3x over warm storage",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Harvest at dawn (5–7 AM)",
              "instruction": "Pick when tissue turgor is highest and ambient heat is lowest; keep baskets shaded immediately."
          },
          {
              "step": 2,
              "title": "Prepare temperature-matched potable water",
              "instruction": "Keep clean water at 4–8°C for leafy greens, carrots, and broccoli, or 12–15°C for cucumbers, tomatoes, and mangoes."
          },
          {
              "step": 3,
              "title": "Submerge and gently agitate for 5–10 minutes",
              "instruction": "Water transfers heat 15x faster than air, achieving 7/8 cooling of leafy produce in minutes."
          },
          {
              "step": 4,
              "title": "Drain rapidly and transfer to cold storage",
              "instruction": "Spin or fan-dry surface droplets and refrigerate immediately to prevent re-warming."
          }
      ],
      "faqs": [
          {
              "question": "Why not put sun-warmed greens straight into the fridge?",
              "answer": "Home refrigerators cool slowly by air (4–6 hours), causing heavy condensation inside boxes and warming nearby food."
          },
          {
              "question": "Which produce should NOT be hydro-cooled?",
              "answer": "Strawberries, delicate berries, mushrooms, table grapes, dry onions/garlic, and potatoes/sweet potatoes should be air-cooled instead."
          },
          {
              "question": "How can small farms hydro-cool without a chiller?",
              "answer": "Use insulated tubs of clean potable water chilled with sealed frozen water jugs (6–10°C) and replace water every 2–3 batches."
          }
      ],
      "monetization_tips": [
          "Small farms using on-site hydro-cooling deliver noticeably crisper produce 24–48 hours later, cutting urban delivery rejections."
      ],
      "tags": [
          "Hydro-cooling",
          "Pre-cooling",
          "FAO",
          "UC Davis",
          "Post-harvest"
      ]
  },
  "pres-05": {
      "common_name": "Ethylene (C₂H₄) Compatibility Chart for Home Refrigerators & Cold Rooms",
      "aliases": [
          "Ethylene compatibility chart",
          "Fridge produce zoning",
          "Prevent bitter carrots"
      ],
      "description": "Ethylene (C₂H₄) is a natural ripening hormone emitted by apples, bananas, avocados, mangoes, and tomatoes. Storing emitters alongside sensitive greens, broccoli, cucumbers, or carrots triggers yellowing, softening, and bitter isocoumarin in carrots. Use this UC Davis compatibility map to zone your fridge.",
      "quick_answer": "Split your 0–4°C fridge into 2 zones: Drawer 1 (90–95% RH, vent closed) for ethylene-sensitive greens, broccoli, cucumbers, and carrots; Drawer 2 (80–85% RH, vent open) for ethylene-emitting apples, pears, ripe avocados, and tomatoes.",
      "growth_time": "Immediate setup — cuts spoilage by 40–60%",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Identify HIGH ethylene emitters",
              "instruction": "Apples, pears, ripe bananas, avocados, mangoes, papayas, passion fruit, ripe tomatoes, peaches, and plums must be isolated from greens."
          },
          {
              "step": 2,
              "title": "Identify ethylene-SENSITIVE produce",
              "instruction": "Lettuce, leafy greens, herbs, broccoli, cucumbers, carrots (turn bitter), okra, green beans, and potatoes (sprout faster)."
          },
          {
              "step": 3,
              "title": "Configure crisper drawer vents",
              "instruction": "Set the High-Humidity drawer (vent closed) for sensitive vegetables and the Low-Humidity drawer (vent open) for ethylene-emitting fruits so C₂H₄ vents away."
          },
          {
              "step": 4,
              "title": "Harness ethylene intentionally for ripening",
              "instruction": "Place unripe avocado or mango in a brown paper bag with one ripe banana or apple at room temperature to speed ripening by 1–2 days."
          }
      ],
      "faqs": [
          {
              "question": "Why should potatoes and onions never be stored together?",
              "answer": "Gases and moisture exchanged between them cause potatoes to sprout prematurely and onions to rot faster."
          },
          {
              "question": "Do ethylene absorber sachets work?",
              "answer": "Potassium permanganate or activated carbon sachets help in sealed cold rooms, but proper two-drawer zoning solves ~80% of home issues for free."
          },
          {
              "question": "Do citrus fruits and berries emit high ethylene?",
              "answer": "No. Non-climacteric fruits (citrus, strawberries, grapes, pineapple, watermelon) produce very little ethylene."
          }
      ],
      "monetization_tips": [
          "Fresh produce shops that separate apple/avocado displays from leafy vegetable chillers immediately cut shrinkage from yellowing greens."
      ],
      "tags": [
          "Ethylene chart",
          "Fridge zoning",
          "UC Davis",
          "USDA Handbook 66",
          "Food waste"
      ]
  },
  "pres-06": {
      "common_name": "Curing & Storing Sweet Potatoes and Potatoes for 3–6 Months Without Sprouting",
      "aliases": [
          "Sweet potato curing",
          "Potato dark storage",
          "Solanine safety"
      ],
      "description": "Keep sweet potatoes honey-sweet and potatoes firm for 3–6 months without refrigeration using UC Davis & FAO curing protocols: form a protective suberin skin layer after harvest, store in cool darkness (never in the fridge), and prevent toxic Solanine greening.",
      "quick_answer": "Never wash or refrigerate (< 10°C) raw potatoes or sweet potatoes. Cure sweet potatoes for 5–7 days at 28–30°C (85% RH) and potatoes for 10–14 days at 15–20°C in the dark, then store in ventilated dark baskets at 12–16°C for 3–6 months.",
      "growth_time": "3–6 months shelf life after curing",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Harvest gently and do not wash",
              "instruction": "Brush off loose dry soil only; washing drives fungal spores into micro-abrasions."
          },
          {
              "step": 2,
              "title": "Cure to heal skins",
              "instruction": "Sweet potatoes: 5–7 days at 28–30°C, 85% RH to form suberin and convert starch to sugar. Potatoes: 10–14 days at 15–20°C in darkness."
          },
          {
              "step": 3,
              "title": "Cull damaged tubers",
              "instruction": "Eat bruised or cut tubers within a week; store only blemish-free roots long-term."
          },
          {
              "step": 4,
              "title": "Store in ventilated total darkness",
              "instruction": "Use bamboo baskets, paper sacks, or perforated boxes in a cool dark spot far from onions and apples."
          }
      ],
      "faqs": [
          {
              "question": "Why should potatoes and sweet potatoes stay out of the fridge?",
              "answer": "Cold below 10°C causes hardcore chilling injury in sweet potatoes and cold-induced sweetening in potatoes (leading to dark burning and acrylamide when fried)."
          },
          {
              "question": "Why do cured sweet potatoes taste sweeter?",
              "answer": "Natural amylase enzymes convert starch into maltose sugars during curing."
          },
          {
              "question": "Is slightly sprouted potato safe?",
              "answer": "Firm, non-green potatoes with tiny buds can be deeply pared; discard any shriveled, green-skinned, or heavily sprouted tubers due to heat-stable Solanine."
          }
      ],
      "monetization_tips": [
          "Small farms curing sweet potatoes for 7 days before packing achieve higher natural sweetness and 20–30% better retail pricing."
      ],
      "tags": [
          "Curing",
          "Sweet potato",
          "Potato storage",
          "Solanine",
          "FAO UC Davis"
      ]
  },
  "pres-07": {
      "common_name": "Storing Dry Onions, Garlic, Fresh Ginger & Turmeric in Humid Tropical Climates",
      "aliases": [
          "Dry onion garlic storage",
          "Humid climate allium storage",
          "Fresh ginger freezing"
      ],
      "description": "Humid tropical weather quickly causes black mold (Aspergillus niger), shriveling, and sprouting in onions and garlic. Follow UC Davis & VIAEP neck-curing and airflow methods for dry alliums alongside 13°C storage for fresh ginger and turmeric to preserve spices for 4–8 months.",
      "quick_answer": "Cure dry onions and garlic in shaded airflow for 10–14 days until necks seal, then hang in mesh bags at 65–70% RH (never in plastic bags or 4°C fridges). Store unpeeled ginger/turmeric in paper-lined zip bags at 12–13°C or freeze whole for year-round grating.",
      "growth_time": "4–8 months (onions/garlic) | 1–3 months (fresh ginger)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Shade-cure necks for 10–14 days",
              "instruction": "Air-dry freshly harvested bulbs in breezy shade (avoid scorching sun) until necks tighten and outer skins turn papery."
          },
          {
              "step": 2,
              "title": "Hang in mesh bags or open baskets",
              "instruction": "Suspend alliums in breathable mesh in a dry kitchen corner; never trap them in sealed plastic."
          },
          {
              "step": 3,
              "title": "Manage monsoon humidity",
              "instruction": "When RH exceeds 85%, line dry stoneware crocks with dry newsprint or food-grade desiccant and cull soft bulbs biweekly."
          },
          {
              "step": 4,
              "title": "Keep ginger and turmeric fresh or frozen",
              "instruction": "Wrap unpeeled dry rhizomes in paper towels inside a zip bag at 10–13°C for 4–6 weeks, or freeze whole at -18°C to grate straight from frozen."
          }
      ],
      "faqs": [
          {
              "question": "Why does garlic sprout faster in the refrigerator?",
              "answer": "Chilling at 4–10°C with high humidity mimics vernalization and breaks bulb dormancy within 1–2 weeks."
          },
          {
              "question": "Is sprouted garlic toxic?",
              "answer": "Unlike potatoes, sprouted garlic is not toxic, though cloves become pithy and slightly sharper."
          },
          {
              "question": "Should I peel ginger before storing?",
              "answer": "No—keep the papery skin intact to prevent moisture loss and mold."
          }
      ],
      "monetization_tips": [
          "Small garlic and shallot farms using gentle 35–38°C warm-air neck curing and 65% RH dry storage capture 40–60% higher off-season prices."
      ],
      "tags": [
          "Onion garlic storage",
          "Ginger turmeric",
          "Humidity control",
          "UC Davis",
          "Botulism safety"
      ]
  },
  "pres-08": {
      "common_name": "Storing Whole Winter Squash, Wax Gourd & Mature Gourds 4–6 Months Without Refrigeration",
      "aliases": [
          "Winter squash storage",
          "Wax gourd ambient storage",
          "Zero-electricity storage"
      ],
      "description": "Mature winter squash (Cucurbita moschata) and wax gourd (Benincasa hispida) are premier zero-electricity storage crops. Following UC Davis & FAO protocols—leaving a 3–5 cm stem, preserving natural epicuticular wax, and curing 10 days—keeps whole fruits sound for 4–6 months.",
      "quick_answer": "Harvest fully mature squash/wax gourd with a 3–5 cm stem intact (preserve the white waxy bloom), cure for 7–10 days at 24–28°C, then store single-layer on dry wooden shelves at 12–20°C (55–70% RH) for 4–6 months without refrigeration.",
      "growth_time": "4–6 months whole at cool room temperature",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Harvest mature with a 3–5 cm stem",
              "instruction": "Ensure rinds resist fingernail pressure and wax gourds have a full white bloom. Cut leaving a 3–5 cm stem and never lift by the handle."
          },
          {
              "step": 2,
              "title": "Keep natural wax intact",
              "instruction": "Do not scrub wax gourds—the white bloom is a natural moisture barrier. Wipe squash gently with diluted vinegar (1:10) only if soiled, then dry completely."
          },
          {
              "step": 3,
              "title": "Cure for 7–10 days",
              "instruction": "Hold in a warm, breezy shaded space (24–28°C) until stems dry corky and rinds harden."
          },
          {
              "step": 4,
              "title": "Store single-layer off damp floors",
              "instruction": "Space fruits 2–3 cm apart on dry wood slats or cardboard away from ethylene emitters, rotating monthly."
          }
      ],
      "faqs": [
          {
              "question": "Why do stemless squash rot faster?",
              "answer": "A snapped stem exposes spongy tissue directly to fungal entry. Use stemless fruits within 1–2 weeks."
          },
          {
              "question": "Does winter squash lose nutrition during storage?",
              "answer": "Starch converts to sweeter sugars and beta-carotene levels remain stable or increase slightly during the first 1–2 months."
          },
          {
              "question": "How do I store cut squash?",
              "answer": "Scoop out seeds and pulp, pat dry, wrap tightly, and refrigerate at 2–4°C for 4–5 days (or cube and freeze for 6 months)."
          }
      ],
      "monetization_tips": [
          "Growers who cure wax gourds and pumpkins with stems intact sell into off-season windows at 1.5–2x harvest prices."
      ],
      "tags": [
          "Winter squash",
          "Wax gourd",
          "Ambient storage",
          "UC Davis",
          "FAO"
      ]
  },
  "pres-09": {
      "common_name": "Damp Sand Clamp Storage for Carrots, Radishes & Ginger Without Electricity",
      "aliases": [
          "Sand storage carrots",
          "Zero-energy root cellar",
          "Ecological clamp storage"
      ],
      "description": "An FAO-recognized zero-energy ecological storage technique: trim tops cleanly and bury carrots, daikon radishes, beets, or ginger in slightly damp clean sand. Sand buffers humidity at 90–95% RH, prevents shriveling and pithiness, and blocks ethylene exposure.",
      "quick_answer": "Trim leafy tops to 1–2 cm, brush off loose soil without washing, and layer unblemished carrots, radishes, or ginger non-touching inside clean, barely damp sand (holds shape loosely without dripping) in a shaded corner for 4–8 weeks.",
      "growth_time": "4–8 weeks crisp without electricity",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Twist or cut off leafy tops",
              "instruction": "Leave 1–2 cm of crown; attached greens draw moisture out of roots and cause wilting within 48 hours."
          },
          {
              "step": 2,
              "title": "Prepare sanitized barely-damp sand",
              "instruction": "Wash river sand, sun-dry to sanitize, then mist lightly until it barely clumps when squeezed with zero dripping water."
          },
          {
              "step": 3,
              "title": "Layer roots without touching",
              "instruction": "Spread 5 cm of sand in a vented bin, place roots 2–3 cm apart, cover with 4–5 cm sand, and repeat."
          },
          {
              "step": 4,
              "title": "Store in the coolest shaded corner",
              "instruction": "Keep away from direct sun and heat; pull roots from the top layer as needed and re-cover."
          }
      ],
      "faqs": [
          {
              "question": "Can sawdust or coco coir replace sand?",
              "answer": "Yes—untreated natural sawdust or rinsed coco coir lightly misted works on the same moisture-buffering principle."
          },
          {
              "question": "Should I wash carrots before burying in sand?",
              "answer": "For homegrown roots, brush off soil dry; if store-bought and pre-washed, air-dry skins completely first."
          },
          {
              "question": "What is the refrigerator alternative?",
              "answer": "Trim tops and submerge carrots in a covered container of clean water at 2–4°C, refreshing water every 3 days."
          }
      ],
      "monetization_tips": [
          "Organic ginger and carrot growers use shaded sand clamps to extend fresh off-season sales with zero cold-room electricity costs."
      ],
      "tags": [
          "Sand storage",
          "Carrots",
          "Zero energy",
          "FAO",
          "Root crops"
      ]
  },
  "pres-10": {
      "common_name": "Hermetic & Natural Weevil-Free Storage for Dry Beans, Corn & Seeds (< 12% Moisture)",
      "aliases": [
          "Weevil-free bean storage",
          "Hermetic seed storage",
          "Aflatoxin prevention"
      ],
      "description": "Bean weevils (Callosobruchus) and Aflatoxin-producing molds (Aspergillus flavus) are the top threats to stored legumes, peanuts, corn, and garden seeds in humid tropics. Combine drying below 12% moisture, a 48-hour freeze-kill cycle, and FAO/IRRI hermetic sealing for 1–2 years of chemical-free storage.",
      "quick_answer": "Dry grains/beans below 12% moisture (< 9% for peanuts), freeze edible legumes at -18°C for 48–72 hours to eliminate hidden weevil eggs, warm to room temperature sealed before opening, and store in gasketed airtight jars with dry bay leaves or dried chilies.",
      "growth_time": "12–24 months pest-free & mold-free",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Sort and dry below 12% moisture",
              "instruction": "Remove cracked or moldy seeds; dry gently in mild sun on breathable trays until kernels snap cleanly."
          },
          {
              "step": 2,
              "title": "Freeze-kill hidden weevil eggs (48–72h)",
              "instruction": "For culinary beans and grains, seal in a zip bag and freeze at -18°C for 48–72 hours to kill eggs and larvae without chemicals."
          },
          {
              "step": 3,
              "title": "Equilibrate sealed to room temperature",
              "instruction": "Let the sealed bag warm for 4–6 hours before opening so ambient moisture does not condense on cold seeds."
          },
          {
              "step": 4,
              "title": "Seal hermetically with dry botanicals",
              "instruction": "Transfer to gasket-sealed glass jars or thick PET bottles with 2–3 dried bay leaves or whole dried chilies."
          }
      ],
      "faqs": [
          {
              "question": "Does freezing harm garden seeds?",
              "answer": "Seeds above 8% moisture can suffer ice-crystal embryo damage. Store thoroughly dried garden seeds with silica gel in the fridge (4–8°C) instead."
          },
          {
              "question": "How can I test grain dryness without a meter?",
              "answer": "Use the IRRI Salt Jar Test: shake dry salt with grain in a sealed dry jar for 1 minute; if salt sticks to the glass after 15 minutes, grain moisture exceeds 15% and needs more drying."
          },
          {
              "question": "Should I put fresh garlic cloves in bean jars?",
              "answer": "No—fresh garlic releases moisture that causes mold. Use only completely dry bay leaves, star anise, or dried chilies."
          }
      ],
      "monetization_tips": [
          "Small farms adopting hermetic PICS/SuperGrain bags or vacuum jars guarantee weevil-free organic beans and heirloom seeds year-round."
      ],
      "tags": [
          "Hermetic storage",
          "Dry beans",
          "Seed saving",
          "Aflatoxin",
          "FAO IRRI"
      ]
  },
  "pres-11": {
      "common_name": "Ripening Control & Cold Storage for Avocados, Bananas, Mangoes & Papayas",
      "aliases": [
          "Avocado ripening",
          "Tropical fruit cold storage",
          "Prevent chilling injury"
      ],
      "description": "Avocados, bananas, mangoes, and papayas are climacteric tropical fruits highly susceptible to chilling injury below 12–13°C. Refrigerating unripe fruit permanently stalls ripening and causes gray, rubbery flesh. Follow the UC Davis & FAO two-stage protocol: ripen at ambient temperature first, then cold-brake once ripe.",
      "quick_answer": "Use the 2-stage tropical rule: (1) Keep unripe avocados, bananas, mangoes, and papayas out of the fridge at 20–25°C until softly yielding; (2) Once ripe, move to 4–7°C to brake further ripening for 4–7 extra days.",
      "growth_time": "Extends ripe eating window by 5–10 days",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Test ripeness gently at the stem end",
              "instruction": "Press softly near the stem rather than squeezing the body; gentle give signals peak ripeness."
          },
          {
              "step": 2,
              "title": "Speed ripening in a brown paper bag",
              "instruction": "Pair unripe fruit with a ripe banana or apple in a breathable paper bag (not plastic) to concentrate ethylene without trapping mold-inducing moisture."
          },
          {
              "step": 3,
              "title": "Slow banana ripening by wrapping crowns",
              "instruction": "Wrap banana stem crowns tightly with plastic wrap or foil to slow ethylene diffusion by 2–3 days."
          },
          {
              "step": 4,
              "title": "Refrigerate only after ripe",
              "instruction": "Move ripe avocados, mangoes, and papayas to 4–7°C away from leafy greens. Ripe banana peels darken in the cold, but the flesh stays sweet for 4–5 days."
          }
      ],
      "faqs": [
          {
              "question": "How do I stop cut avocado from browning?",
              "answer": "Brush exposed flesh with lemon/lime juice, press plastic wrap directly onto the surface, and refrigerate for 24–48 hours."
          },
          {
              "question": "Are black-skinned refrigerated bananas still safe to eat?",
              "answer": "Yes—if they were already ripe before chilling, only the peel pigments darken while the interior stays firm and sweet."
          },
          {
              "question": "Is ripening avocados in rice bins recommended?",
              "answer": "A clean brown paper bag is safer and avoids transferring fruit moisture or rot spores into dry rice."
          }
      ],
      "monetization_tips": [
          "Direct-to-consumer avocado and mango farms including a Do-not-refrigerate-until-soft card cut customer complaints about rubbery fruit by 70%."
      ],
      "tags": [
          "Avocado",
          "Mango",
          "Banana",
          "Ripening control",
          "UC Davis"
      ]
  },
  "pres-12": {
      "common_name": "Storing Tomatoes, Cucumbers, Bell Peppers & Okra at Optimal 10–13°C",
      "aliases": [
          "Tomato flavor storage",
          "Crisp cucumber storage",
          "Warm-season veggie storage"
      ],
      "description": "Warm-season fruiting vegetables (tomatoes, cucumbers, bell peppers, okra, eggplant) suffer chilling injury below 7–10°C: tomatoes refrigerated at 4°C lose up to 60% of aroma volatiles and turn mealy (UC Davis), while cucumbers pit and waterlog. Learn how to hold them in the 10–13°C zone at home.",
      "quick_answer": "Keep ripe tomatoes stem-side down at 18–22°C for 3–5 days for peak aroma (refrigerate only when dead-ripe). Store dry cucumbers, bell peppers, and okra wrapped in paper towels in the warmest fridge zone (door/top shelf, 8–12°C) away from tomatoes.",
      "growth_time": "7–14 days crisp and flavorful",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Tomatoes: stem-side down at room temperature",
              "instruction": "Place single-layer in shaded airflow with stem scars facing down to slow moisture loss. Refrigerate only if overripe."
          },
          {
              "step": 2,
              "title": "Cucumbers: dry-wrap in the warmest fridge zone",
              "instruction": "Wipe completely dry, wrap in paper towels inside a vented bag on the top shelf or fridge door (8–12°C), far from tomatoes."
          },
          {
              "step": 3,
              "title": "Okra: keep strictly dry",
              "instruction": "Never wash okra before storing; moisture plus cold blackens pods. Hold dry in a paper bag at 8–10°C for 4–5 days."
          },
          {
              "step": 4,
              "title": "Bell peppers: dry with stems intact",
              "instruction": "Store unwashed in a towel-lined box at 7–10°C for 10–14 days of crunch."
          }
      ],
      "faqs": [
          {
              "question": "Does warming refrigerated tomatoes restore their flavor?",
              "answer": "Bringing them to room temperature for 24 hours improves texture and aroma partially, though cold-suppressed volatile genes do not fully recover."
          },
          {
              "question": "Why do refrigerated cucumbers develop sunken watery pits?",
              "answer": "Pitting is classic chilling injury from holding cucumbers at 1–4°C for more than 3 days."
          },
          {
              "question": "What is the best way to preserve fresh hot chilies?",
              "answer": "Wash, dry completely, remove stems, and freeze whole at -18°C for 6–12 months."
          }
      ],
      "monetization_tips": [
          "Greenhouse growers of baby cucumbers and cherry tomatoes should use a 10–12°C packing chiller rather than sharing a 2°C leafy-greens room."
      ],
      "tags": [
          "Tomatoes",
          "Cucumbers",
          "Bell peppers",
          "Chilling injury",
          "UC Davis"
      ]
  },
  "pres-13": {
      "common_name": "Keeping Citrus Fruits (Oranges, Limes, Pomelo, Kumquats) Juicy for 1–3 Months",
      "aliases": [
          "Citrus storage",
          "Pomelo curing",
          "Keep limes juicy"
      ],
      "description": "Citrus fruits (oranges, limes, pomelos, kumquats) are non-climacteric with protective oil-rich rinds. Keeping the calyx intact, sealing dry stems, and preventing desiccation per UC Davis & VIAEP lets pomelos cure sweeter for 2–4 months and limes stay juicy for 4–6 weeks.",
      "quick_answer": "Pick intact citrus with the calyx attached. Dab clean slaked lime on pomelo stem cuts and rack in a cool dry room for 2–4 months. Store dry limes, oranges, and kumquats in towel-lined vented boxes at 6–10°C to stay juicy for 4–6 weeks.",
      "growth_time": "4–6 weeks (limes/oranges) | 2–4 months (pomelos)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Double-clip stems cleanly",
              "instruction": "Clip stems flush with the calyx so sharp stubs do not puncture neighboring fruits in baskets."
          },
          {
              "step": 2,
              "title": "Seal pomelo stems against stem-end rot",
              "instruction": "Wipe rinds dry, dab a tiny touch of food-grade slaked lime onto the cut stem to deter Diplodia rot, and air-cure 2–3 days."
          },
          {
              "step": 3,
              "title": "Wrap and rack pomelos in cool air",
              "instruction": "Wrap individually in clean paper and place on dry shelves at 12–16°C; slight rind shriveling concentrates sweetness."
          },
          {
              "step": 4,
              "title": "Store dry limes and oranges at 6–10°C",
              "instruction": "Place thoroughly dry fruit in a towel-lined container with 2–3 pinholes in the crisper drawer for 4–6 weeks."
          }
      ],
      "faqs": [
          {
              "question": "Does wrinkled pomelo skin mean it went bad?",
              "answer": "No—gentle rind dehydration makes pomelo segments juicier, less bitter, and noticeably sweeter."
          },
          {
              "question": "Can I freeze fresh lime juice?",
              "answer": "Yes. Strain out seeds, freeze in ice cube trays at -18°C, and bag the cubes for 4–6 months."
          },
          {
              "question": "Is submerging whole limes in water safe?",
              "answer": "Dry towel-lined storage is safer microbiologically and lasts longer (4–6 weeks) without needing frequent water changes."
          }
      ],
      "monetization_tips": [
          "Pomelo and specialty orange orchards using flush clipping and stem sealing extend sales past Lunar New Year with under 5% loss."
      ],
      "tags": [
          "Citrus storage",
          "Pomelo",
          "Limes",
          "UC Davis",
          "VIAEP"
      ]
  },
  "pres-14": {
      "common_name": "Preventing Rapid Mold on Strawberries, Grapes, Lychees, Longans & Guavas",
      "aliases": [
          "Berry mold prevention",
          "Lychee red peel storage",
          "Vinegar berry wash"
      ],
      "description": "Thin-skinned, sugar-rich fruits (strawberries, grapes, lychees, longans, plums) succumb to gray mold (Botrytis cinerea) and lychee pericarp browning within 24–48 hours. Use UC Davis & USDA protocols: cull bruised berries, optional 1:3 vinegar-water rinse with thorough drying, and single-layer storage at 0–2°C.",
      "quick_answer": "Cull damaged fruit immediately. For strawberries, dip 60 seconds in 1:3 white vinegar-to-water, rinse lightly, fan-dry 100%, and store single-layer in a towel-lined box at 0–2°C for 5–7 days. Keep trimmed lychees/longans in high-humidity sealed boxes at 2–4°C for 10–14 days.",
      "growth_time": "5–7 days (berries) | 10–14 days (grapes, lychees, guavas)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Sort strictly and cull bruised fruit",
              "instruction": "Spread fruit gently on a tray and remove any cracked, soft, or moldy berries before chilling."
          },
          {
              "step": 2,
              "title": "Optional 1:3 vinegar wash & 100% drying",
              "instruction": "Swish berries for 60 seconds in 1 part white vinegar + 3 parts water to reduce mold spores, rinse briefly, and dry completely on a clean towel."
          },
          {
              "step": 3,
              "title": "Store single-layer at 0–2°C",
              "instruction": "Place berries in one unstacked layer in a towel-lined container with a slightly vented lid at 0–2°C."
          },
          {
              "step": 4,
              "title": "Prevent lychee & longan pericarp browning",
              "instruction": "Clip fruits leaving a 0.5–1 cm stem, store in a sealed container lined with a barely damp towel at 2–4°C to stop rapid peel desiccation."
          }
      ],
      "faqs": [
          {
              "question": "Will berries taste like vinegar?",
              "answer": "No—a brief cold-water rinse after the 60-second dip removes all vinegar taste."
          },
          {
              "question": "Should I wash the white bloom off grapes before storing?",
              "answer": "No. The natural waxy bloom protects grapes from dehydration; store unwashed on stems at 0–2°C and rinse just before eating."
          },
          {
              "question": "Why do lychee shells turn brown in a single day?",
              "answer": "Rapid peel desiccation ruptures cells and lets PPO enzymes oxidize red anthocyanins. High-humidity cold storage (2–4°C) keeps them bright red."
          }
      ],
      "monetization_tips": [
          "Strawberry and lychee farms combining vented clamshells with forced-air cooling to 2°C within 2 hours of harvest cut spoilage by up to 80%."
      ],
      "tags": [
          "Strawberries",
          "Lychees",
          "Grapes",
          "Botrytis control",
          "UC Davis"
      ]
  },
  "pres-15": {
      "common_name": "Post-Harvest Hot Water Treatment (50–55°C) Against Anthracnose on Tropical Fruits",
      "aliases": [
          "Hot water treatment",
          "Organic anthracnose control",
          "Mango dragon fruit HWT"
      ],
      "description": "Latent anthracnose (Colletotrichum gloeosporioides) hides invisibly in green mangoes, papayas, and dragon fruit, erupting into black rot spots upon ripening. Post-harvest Hot Water Treatment (HWT) per FAO, UC Davis, and VIAEP eliminates fungal spores physically at 50–55°C without synthetic fungicides.",
      "quick_answer": "Immerse clean, desapped unripe fruit in thermometer-verified clean water: Mango 52–55°C for 3–5 min; Dragon fruit 50–52°C for 2–3 min; Papaya 52°C for 3 min. Immediately hydro-cool in 20–25°C water and fan-dry 100%.",
      "growth_time": "Cuts anthracnose decay 80–90%; extends shelf life 2–3 weeks",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Desap and pre-wash intact green fruit",
              "instruction": "Drain mango sap stem-down for 30 minutes and wash off field soil before heat immersion."
          },
          {
              "step": 2,
              "title": "Stabilize bath temperature (±0.5°C)",
              "instruction": "Heat clean potable water to exact target (Mango 52–55°C; Dragon fruit 50–52°C) verified with a digital probe thermometer."
          },
          {
              "step": 3,
              "title": "Time immersion precisely",
              "instruction": "Submerge fruit completely for 2–5 minutes depending on species using a stopwatch—never guess by hand."
          },
          {
              "step": 4,
              "title": "Cool immediately and fan-dry completely",
              "instruction": "Transfer into 20–25°C clean water for 3–5 minutes to halt core heating, then fan-dry completely before packing."
          }
      ],
      "faqs": [
          {
              "question": "Does a 52–55°C dip cook the fruit or destroy Vitamin C?",
              "answer": "No. The brief 2–5 minute dip heats only the outer 1–2 mm peel where latent fungal spores reside."
          },
          {
              "question": "Can home gardeners do HWT in a kitchen pot?",
              "answer": "Yes, provided you use an accurate digital thermometer to hold exactly 52°C for 3 minutes."
          },
          {
              "question": "Why is complete drying mandatory after HWT?",
              "answer": "Residual surface moisture invites secondary mold spores inside shipping cartons."
          }
      ],
      "monetization_tips": [
          "Organic mango and dragon fruit cooperatives replacing chemical fungicides with HWT meet strict export and GlobalGAP standards with 80–90% less rot."
      ],
      "tags": [
          "Hot water treatment",
          "Anthracnose",
          "VIAEP",
          "FAO",
          "Organic post-harvest"
      ]
  },
  "pres-16": {
      "common_name": "Blanching & Flash-Freezing Vegetables to Lock Color & Nutrients for 6–12 Months",
      "aliases": [
          "Vegetable blanching",
          "Home IQF freezing",
          "USDA freezing guide"
      ],
      "description": "Freezing preserves peak-harvest nutrients better than canning or drying, but freezing raw vegetables leaves Peroxidase and Catalase enzymes active—causing browning, tough fibers, and grassy off-flavors. Follow USDA/NCHFP blanching times and tray flash-freezing for 8–12 months of vibrant veggies.",
      "quick_answer": "Blanch evenly cut veggies in vigorously boiling water per USDA times (green beans/peas 2–3 min, broccoli/sliced carrots 3 min, okra 3–4 min), plunge into an ice bath for the same duration, pat completely dry, tray-freeze 2 hours, and seal air-free at -18°C.",
      "growth_time": "8–12 months storage at -18°C retaining 85–95% nutrients",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Cut to uniform pieces",
              "instruction": "Even sizing ensures heat inactivates enzymes uniformly without overcooking smaller pieces."
          },
          {
              "step": 2,
              "title": "Blanch in abundant boiling water",
              "instruction": "Use at least 4 liters of boiling water per 500 g vegetables: green beans/corn 2–3 min; broccoli florets/carrot coins 3 min; whole okra 3–4 min."
          },
          {
              "step": 3,
              "title": "Shock in ice water & pat completely dry",
              "instruction": "Plunge immediately into ice water for the exact blanch time to lock bright green color, then drain and blot thoroughly dry."
          },
          {
              "step": 4,
              "title": "Tray flash-freeze (Home IQF) & pack airtight",
              "instruction": "Freeze in a single layer on a parchment-lined tray for 2 hours until solid, then pack into heavy freezer bags with all air pressed out and label the date."
          }
      ],
      "faqs": [
          {
              "question": "Which produce does NOT need blanching before freezing?",
              "answer": "Bell peppers, hot chilies, scallions, onions, tomatoes (for sauces), and most fruits (mango, berries, banana) can be frozen raw."
          },
          {
              "question": "Should frozen blanched vegetables be thawed before cooking?",
              "answer": "No—cook directly from frozen in boiling water, steam, or a hot pan for the crispest texture."
          },
          {
              "question": "Is freezer-burned food unsafe?",
              "answer": "No, it is safe to eat, though dry and bland. Prevent it by pressing all air out of thick freezer bags."
          }
      ],
      "monetization_tips": [
          "Small local kitchens offering pre-blanched IQF vegetable medleys capture high margins while eliminating harvest-peak waste."
      ],
      "tags": [
          "Blanching",
          "Freezing vegetables",
          "USDA NCHFP",
          "Home IQF",
          "Nutrient retention"
      ]
  },
  "pres-17": {
      "common_name": "Air Drying, Convection & Low-Temp Dehydration for Produce & Herbs at Home",
      "aliases": [
          "Home food dehydration",
          "Herb drying protocol",
          "Fruit conditioning"
      ],
      "description": "Dehydration shrinks produce volume by 80% and extends ambient shelf life to 6–12 months by lowering water activity (Aw < 0.60). Follow NCHFP & FAO temperature guidelines (herbs 35–45°C, vegetables 50–55°C, fruits 55–60°C) plus the crucial 7-day conditioning step to prevent hidden jar mold.",
      "quick_answer": "Dry at group-specific temperatures: herbs 35–45°C (4–8h), blanched veggies 50–55°C (6–10h), sliced fruits 55–60°C (8–14h). Cool completely and condition dried fruit in sealed jars for 7 days (shaking daily) before long-term dark storage.",
      "growth_time": "6–12 months shelf-stable without refrigeration",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Pre-treat for bright color",
              "instruction": "Slice evenly to 3–5 mm. Dip browning-prone fruits in lemon water (1 tbsp juice per 250 ml) for 2 minutes; blanch dense vegetables 2 minutes."
          },
          {
              "step": 2,
              "title": "Dehydrate at the right temperature",
              "instruction": "Herbs 35–45°C (preserves essential oils), vegetables 50–55°C until brittle, fruits 55–60°C until leathery with no moisture beads when torn."
          },
          {
              "step": 3,
              "title": "Cool completely before jarring",
              "instruction": "Wait 30–60 minutes until room temperature so residual warmth does not condense inside containers."
          },
          {
              "step": 4,
              "title": "Condition dried fruit for 7 days (NCHFP)",
              "instruction": "Pack jars two-thirds full, seal, and shake daily for 7 days to equalize moisture. Re-dry immediately if any condensation appears on the glass."
          }
      ],
      "faqs": [
          {
              "question": "How does heat-pump (cold) drying differ from convection drying?",
              "answer": "Heat-pump dryers dehumidify at 25–45°C, preserving chlorophyll, Vitamin C, and delicate herb aromas far better than 60°C hot-air dryers."
          },
          {
              "question": "Can an air fryer dehydrate herbs?",
              "answer": "Yes, if it goes down to 45–60°C; weigh light leaves down with a stainless mesh rack so they do not blow into the heating element."
          },
          {
              "question": "Should I use silica gel or oxygen absorbers?",
              "answer": "Use food-grade silica gel for crispy herbs/veggies and oxygen absorbers for chewy dried fruits to prevent browning."
          }
      ],
      "monetization_tips": [
          "Small farms investing in 20–50 kg heat-pump dryers turn harvest-peak mangoes, dragon fruit, and herbs into 3–5x higher-value shelf-stable products."
      ],
      "tags": [
          "Dehydration",
          "Dried fruit",
          "Herb drying",
          "NCHFP",
          "FAO"
      ]
  },
  "pres-18": {
      "common_name": "Safe Lacto-Fermentation (Pickled Mustard Greens, Eggplant & Kimchi) at 2–3% Salt",
      "aliases": [
          "Lacto-fermentation",
          "Safe vegetable pickling",
          "Nitrite control pickles"
      ],
      "description": "Lacto-fermentation preserves surplus vegetables while generating beneficial Lactobacillus probiotics. However, wrong salinity or eating under-fermented pickles (days 1–2) risks elevated nitrites or spoilage. Follow FAO & NCHFP standards: 2–3% salt by total weight, full brine submersion, and pH < 4.6.",
      "quick_answer": "Use 2–3% non-iodized salt by total weight of vegetables plus water (20–30 g per kg), keep solids 100% submerged in glass or stoneware at 20–25°C, wait until fully golden and tangy (days 4–7, pH < 4.2) so nitrites drop, then refrigerate at 4°C for 2–6 months.",
      "growth_time": "Ready in 3–7 days; keeps 2–6 months refrigerated",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Lightly wilt greens & sanitize glass/crocks",
              "instruction": "Sun-wilt washed mustard greens for 2–3 hours for crunch; scald glass jars and fermentation weights with boiling water."
          },
          {
              "step": 2,
              "title": "Weigh 2–3% pure salt accurately",
              "instruction": "Use additive-free sea salt (no iodine/anti-caking agents) at 2.5% of combined vegetable + water weight, plus 0.5–1% sugar if desired."
          },
          {
              "step": 3,
              "title": "Submerge completely under brine",
              "instruction": "Weigh vegetables at least 2 cm below the brine surface to maintain anaerobic conditions and block surface molds."
          },
          {
              "step": 4,
              "title": "Chill once golden and tangy",
              "instruction": "When pickles turn bright yellow and pleasantly sour (pH < 4.2, days 3–7), transfer to 2–4°C cold storage for 2–6 months."
          }
      ],
      "faqs": [
          {
              "question": "Is thin white film on brine dangerous mold?",
              "answer": "Flat white film is usually harmless Kahm yeast (skim off and re-submerge), whereas fuzzy green, black, or pink mold requires discarding the entire batch."
          },
          {
              "question": "Why avoid eating quick-pickled greens on day 1–2?",
              "answer": "Nitrite levels peak during the first 24–48 hours before lactic acid bacteria lower pH below 4.5 and break nitrites down."
          },
          {
              "question": "Should I use boiled cooled water?",
              "answer": "Yes—filtered or boiled-and-cooled water removes tap chlorine that inhibits beneficial Lactobacillus."
          }
      ],
      "monetization_tips": [
          "Small-batch lacto-fermented mustard greens, kimchi, and chili bamboo shoots in glass jars with verified pH < 4.2 command strong year-round demand."
      ],
      "tags": [
          "Lacto-fermentation",
          "Probiotics",
          "Kimchi",
          "FAO",
          "NCHFP"
      ]
  },
  "pres-19": {
      "common_name": "Fruit Jam Preservation, Syrup Packing & Boiling Water-Bath Canning (pH < 4.6)",
      "aliases": [
          "Water-bath canning",
          "Home fruit jam preservation",
          "High-acid canning"
      ],
      "description": "When mulberries, strawberries, passion fruit, mangoes, or plums peak, cooking high-acid fruit jams combined with USDA/NCHFP Boiling Water-Bath Canning creates a natural vacuum seal that stays shelf-stable for 6–12 months with zero chemical preservatives.",
      "quick_answer": "Use Boiling Water-Bath Canning (100°C) strictly for high-acid fruits (pH < 4.6). Ladle hot jam into sterilized jars leaving 6 mm headspace, tighten heat-safe lids, boil submerged under 2.5 cm water for 10–15 minutes, and verify concave vacuum seals after 12–24 hours.",
      "growth_time": "6–12 months shelf-stable unopened",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Sterilize jars and heat-safe lids",
              "instruction": "Boil clean glass jars for 10 minutes; use fresh heat-safe plastisol or two-piece canning lids."
          },
          {
              "step": 2,
              "title": "Cook jam with adequate sugar & lemon juice",
              "instruction": "Use 40–60% sugar by fruit weight and add 2–3 tbsp lemon juice per kg for sweeter fruits (mango, dragon fruit) to guarantee pH < 4.2 and pectin set."
          },
          {
              "step": 3,
              "title": "Hot-fill leaving 6 mm headspace",
              "instruction": "Ladle boiling jam into hot jars, wipe rims spotless with a clean damp cloth, and apply lids fingertip-tight."
          },
          {
              "step": 4,
              "title": "Process in boiling water 10–15 min & test seals",
              "instruction": "Submerge jars on a rack under at least 2.5 cm boiling water for 10–15 minutes; cool undisturbed 12–24 hours and press lid centers to confirm firm concave seals."
          }
      ],
      "faqs": [
          {
              "question": "Is flipping hot jars upside down as safe as water-bath canning?",
              "answer": "No. USDA and NCHFP advise against inversion sealing because it creates weak seals and fails to destroy surface mold spores reliably."
          },
          {
              "question": "How long do low-sugar jams last?",
              "answer": "Low-sugar jams (20–30%) have higher water activity and should be refrigerated (2–3 months) or frozen even after sealing."
          },
          {
              "question": "How do I check jam gel set without a Brix meter?",
              "answer": "Use the cold-plate wrinkle test: spoon a drop onto a freezer-chilled plate for 1 minute; if it wrinkles when nudged, it is set."
          }
      ],
      "monetization_tips": [
          "Artisan garden fruit jams processed via boiling water-bath canning achieve 6–12 month preservative-free shelf life ideal for premium gifting."
      ],
      "tags": [
          "Water-bath canning",
          "Fruit jam",
          "USDA NCHFP",
          "High-acid foods",
          "Preservative-free"
      ]
  },
  "pres-20": {
      "common_name": "Home Produce Preservation Food Safety Guide (Botulinum, Aflatoxin, Solanine & Nitrite)",
      "aliases": [
          "Home preservation safety",
          "Botulism prevention",
          "Aflatoxin & Solanine guide"
      ],
      "description": "Improper home preservation can create four serious biological hazards: anaerobic Clostridium botulinum (homemade garlic-in-oil, low-acid canning), Aflatoxin (moldy peanuts/corn), Solanine (green/sprouted potatoes), and peak Nitrites (under-fermented pickles). Master FDA, USDA, and WHO safety barriers.",
      "quick_answer": "Follow 4 golden home safety rules: (1) Hold refrigerators at <= 4°C and isolate raw produce above raw meat; (2) Never leave low-acid (pH >= 4.6) oil infusions or vacuum-packed fresh veggies at room temperature; (3) Discard moldy nuts/grains (Aflatoxin) and green/sprouted potatoes (Solanine); (4) When in doubt, throw it out without tasting.",
      "growth_time": "Essential safety standard for every kitchen",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Block Clostridium botulinum",
              "instruction": "Never store fresh garlic or herbs in oil at room temperature (refrigerate <= 4°C for max 4 days or freeze). Never boiling-water-can low-acid vegetables (pH >= 4.6)."
          },
          {
              "step": 2,
              "title": "Eliminate Aflatoxin & Patulin molds",
              "instruction": "Discard moldy peanuts, corn, beans, and rotten soft fruits completely—heat-stable mycotoxins penetrate beyond visible mold."
          },
          {
              "step": 3,
              "title": "Control Solanine & Nitrites",
              "instruction": "Keep potatoes strictly dark and discard green/heavily sprouted tubers; let lacto-fermented pickles mature to pH < 4.2 (days 4–7) before eating."
          },
          {
              "step": 4,
              "title": "Apply WHO Five Keys in the fridge",
              "instruction": "Verify fridge temp at 1–4°C, store ready-to-eat produce above sealed raw meats, and refrigerate cut produce within 2 hours (1 hour above 32°C)."
          }
      ],
      "faqs": [
          {
              "question": "Does boiling or roasting destroy Aflatoxin in moldy peanuts?",
              "answer": "NO. Aflatoxin survives above 250°C; discard moldy nuts and grains completely."
          },
          {
              "question": "Can I cut mold off soft produce and eat the rest?",
              "answer": "Per USDA, discard moldy high-moisture produce (tomatoes, berries, cucumbers) entirely; only firm low-moisture veggies (carrots, cabbage, bell peppers) can be trimmed at least 2.5 cm around the spot."
          },
          {
              "question": "Is vacuum-sealing fresh vegetables at room temperature safe?",
              "answer": "NO. Oxygen-free vacuum bags above 4°C create ideal conditions for C. botulinum on soil-grown produce; always refrigerate <= 4°C or freeze."
          }
      ],
      "monetization_tips": [
          "Clean-food kitchens and farms documenting temperature, pH, and cross-contamination controls earn unmatched trust from health-conscious urban buyers."
      ],
      "tags": [
          "Food safety",
          "Botulism",
          "Aflatoxin",
          "Solanine",
          "FDA USDA WHO"
      ]
  },
  // === ENDEMIC BATCH 2 (endemic-28..37) ===
  "endemic-28": {
      "common_name": "Hoa Binh Karst Cycad (Cycas hoabinhensis)",
      "aliases": [
          "Hoa Binh cycad",
          "Northern Vietnam karst cycad"
      ],
      "description": "A dwarf karst cycad 100% endemic to northern Vietnam limestone hills (Hoa Binh, Ha Nam, Ninh Binh, Hanoi), growing in shaded limestone crevices at 50–300 m elevation. Assessed as Endangered (EN) on the IUCN Red List due to ornamental poaching and habitat loss.",
      "quick_answer": "Cycas hoabinhensis is a dwarf cycad strictly endemic to northern Vietnam karst forests (50–300 m elevation), with short trunks (10–40 cm) and glossy pinnate fronds (50–120 cm). Listed as IUCN Endangered (EN), Vietnam Decree 84 Group IIA, and CITES Appendix II.",
      "growth_time": "Slow-growing perennial living decades on limestone cliffs",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognize the dwarf karst habit",
              "instruction": "Trunks rarely exceed 40 cm, anchoring into shaded limestone fissures with soft, glossy dark-green pinnate leaves."
          },
          {
              "step": 2,
              "title": "Refuse wild-collected cycads",
              "instruction": "All Cycas species are regulated under Vietnam Decree 84/2021 Group IIA and CITES Appendix II; never purchase wild-dug plants."
          },
          {
              "step": 3,
              "title": "Licensed ex-situ conservation care",
              "instruction": "In permitted botanical gardens, provide fast-draining limestone grit media, 40–60% filtered shade, and moderate watering."
          }
      ],
      "faqs": [
          {
              "question": "How does Cycas hoabinhensis differ from Ha Long cycad (C. tropophylla)?",
              "answer": "C. hoabinhensis inhabits inland karst hills of Hoa Binh, Ha Nam, and Ninh Binh with a shorter trunk and softer leaflets, whereas C. tropophylla occurs on coastal limestone islands of Ha Long and Cat Ba."
          },
          {
              "question": "Is wild collection allowed for bonsai?",
              "answer": "No. It is IUCN Endangered and protected under Group IIA (Decree 84/2021); wild collection is strictly illegal."
          }
      ],
      "tags": [
          "VN endemic",
          "Karst cycad",
          "Hoa Binh",
          "IUCN EN",
          "CITES II"
      ]
  },
  "endemic-29": {
      "common_name": "Con Dao Island Cycad (Cycas condaoensis)",
      "aliases": [
          "Con Dao cycad",
          "Con Son island cycad"
      ],
      "description": "An arborescent coastal cycad 100% endemic to the Con Dao archipelago (Con Dao National Park, southern Vietnam), adapted to salt-laden sea breezes and sandy granite hillslopes. Described by K.D. Hill & S.L. Yang in 2004 and safeguarded within Con Dao National Park.",
      "quick_answer": "Cycas condaoensis is a coastal cycad strictly endemic to the Con Dao islands (10–250 m elevation), forming 1.5–2.5 m trunks tolerant of salt wind and drought. Protected inside Con Dao National Park (IUCN LC), it remains under Decree 84 Group IIA and CITES Appendix II.",
      "growth_time": "Slow-growing arborescent cycad reaching 1.5–2.5 m",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Observe responsibly on eco-trails",
              "instruction": "View wild specimens along designated trails in Con Dao National Park without disturbing fronds or cones."
          },
          {
              "step": 2,
              "title": "Respect CITES and Decree 84 protections",
              "instruction": "All Cycas species fall under Group IIA (Decree 84/2021) and CITES Appendix II; never collect wild seeds or offsets."
          },
          {
              "step": 3,
              "title": "Support island wildfire prevention",
              "instruction": "Protecting coastal forest buffers against dry-season fires is vital to sustaining this island endemic."
          }
      ],
      "faqs": [
          {
              "question": "Why is Cycas condaoensis listed as Least Concern despite its small island range?",
              "answer": "Most of its population lies securely within Con Dao National Park with stable mature stands."
          },
          {
              "question": "How does it differ from Cycas elongata?",
              "answer": "C. condaoensis is an island endemic of Con Dao with distinct megasporophyll morphology, whereas C. elongata grows on mainland south-central coastal hills."
          }
      ],
      "tags": [
          "VN endemic",
          "Con Dao",
          "Island cycad",
          "IUCN LC",
          "CITES II"
      ]
  },
  "endemic-30": {
      "common_name": "Swollen-Stem Cycad (Cycas pachypoda)",
      "aliases": [
          "Swollen-base cycad",
          "Binh Thuan cycad"
      ],
      "description": "One of the most threatened cycads on Earth (IUCN Critically Endangered — CR), 100% endemic to arid coastal granite scrubland of Binh Thuan and Ninh Thuan provinces in Vietnam. Uniquely characterized by a strongly swollen, bulbous stem base (pachypoda) evolved to store water through prolonged drought.",
      "quick_answer": "Cycas pachypoda is strictly endemic to dry coastal granite hills of Binh Thuan and Ninh Thuan (20–150 m elevation), distinguished by a bulbous water-storing stem base and stiff bluish-green fronds. Listed as IUCN Critically Endangered (CR), Decree 84 Group IIA, and CITES Appendix II.",
      "growth_time": "Extremely slow-growing arid-zone perennial",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognize the bulbous pachycaul base",
              "instruction": "Its epithet pachypoda refers to the distinctly swollen woody trunk base adapted to survive severe coastal drought."
          },
          {
              "step": 2,
              "title": "Strict protection for wild stands (IUCN CR)",
              "instruction": "With very few mature individuals left in the wild, any poaching or trade of wild plants threatens immediate extinction and violates Decree 84/2021."
          },
          {
              "step": 3,
              "title": "Support institutional ex-situ recovery",
              "instruction": "Botanical gardens conduct controlled hand-pollination and seed banking to safeguard its genetic lineage."
          }
      ],
      "faqs": [
          {
              "question": "Why is Cycas pachypoda Critically Endangered?",
              "answer": "Its tiny coastal range in Binh Thuan and Ninh Thuan faces severe habitat conversion and illegal ornamental collection."
          },
          {
              "question": "When was Cycas pachypoda scientifically described?",
              "answer": "It was formally described by Australian cycad specialist K.D. Hill in 2004."
          }
      ],
      "tags": [
          "VN endemic",
          "Cycad",
          "IUCN CR",
          "CITES II",
          "Arid flora"
      ]
  },
  "endemic-31": {
      "common_name": "Da Lat Golden Camellia (Camellia dalatensis)",
      "aliases": [
          "Da Lat yellow camellia",
          "Langbiang golden camellia"
      ],
      "description": "A golden-flowered camellia 100% endemic to the Da Lat Plateau (Lam Dong, Vietnam), published by Vietnamese–Japanese botanists (V.D. Luong, T. Ninh & N. Hakoda) in 2012. With an Extent of Occurrence under 100 km² in shrinking montane cloud forests, it is assessed as Critically Endangered (IUCN CR).",
      "quick_answer": "Camellia dalatensis is strictly endemic to Da Lat highland evergreen forests (1,400–1,700 m elevation), bearing glossy serrated elliptic leaves and waxy golden-yellow blooms (4–5 cm wide). Due to its tiny range (< 100 km²), it is assessed as IUCN Critically Endangered (CR).",
      "growth_time": "Evergreen understory small tree; winter–spring blooming",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Source only legal nursery cuttings",
              "instruction": "Never buy wild-dug plants; choose only legally propagated cuttings from licensed Da Lat conservation nurseries."
          },
          {
              "step": 2,
              "title": "Replicate cool highland humidity (16–24°C)",
              "instruction": "Provide 50–60% filtered shade and good airflow, shielding from harsh midday heat."
          },
          {
              "step": 3,
              "title": "Use airy acidic leaf-mold substrate (pH 5.0–5.8)",
              "instruction": "Blend composted leaf mold, fine pine bark, and perlite for steady moisture with rapid drainage."
          }
      ],
      "faqs": [
          {
              "question": "Can Camellia dalatensis grow in hot lowland cities?",
              "answer": "It struggles in lowland heat because it evolved in 1,400–1,700 m cool montane forests; highland or climate-controlled shade houses are best."
          },
          {
              "question": "Who described Camellia dalatensis?",
              "answer": "Vietnamese and Japanese botanists V.D. Luong (Da Lat University), T. Ninh, and N. Hakoda published the species in 2012."
          }
      ],
      "tags": [
          "VN endemic",
          "Golden camellia",
          "Da Lat",
          "IUCN CR",
          "Theaceae"
      ]
  },
  "endemic-32": {
      "common_name": "Dormoy Golden Camellia (Camellia dormoyana)",
      "aliases": [
          "Thea dormoyana",
          "Dong Nai yellow camellia"
      ],
      "description": "One of the earliest yellow-flowered camellias ever discovered (type collected in southern Vietnam in the 1870s by J.B.L. Pierre), 100% endemic to lowland and mid-elevation evergreen forests of Dong Nai and Lam Dong. A shade-loving understory shrub bearing delicate creamy-yellow to soft golden blossoms.",
      "quick_answer": "Camellia dormoyana is a historic yellow camellia strictly endemic to southern Vietnam (Dong Nai, Lam Dong) along shaded forest streams at 100–900 m elevation. More heat-tolerant than montane golden camellias, it is IUCN Vulnerable (VU) due to lowland habitat loss.",
      "growth_time": "Understory evergreen shrub/small tree",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Use only legally propagated cuttings",
              "instruction": "Acquire cuttings or air-layers from conservation nurseries rather than wild-collected plants."
          },
          {
              "step": 2,
              "title": "Provide 50–70% dappled shade & high humidity",
              "instruction": "Mimic humid streamside forest understories and shield foliage from harsh afternoon sun."
          },
          {
              "step": 3,
              "title": "Plant in acidic well-drained organic media",
              "instruction": "Use airy leaf-mold, rinsed coco coir, and fine bark (pH 5.2–6.0) with light organic feeding every 2 months."
          }
      ],
      "faqs": [
          {
              "question": "What is the historical significance of Camellia dormoyana?",
              "answer": "It was among the earliest yellow camellias ever collected in Vietnam during the 1870s by French botanist J.B.L. Pierre."
          },
          {
              "question": "Can it grow in warmer southern Vietnam climates?",
              "answer": "Yes—because it is native to 100–900 m forests in Dong Nai and Lam Dong, nursery stock adapts better to warm humid gardens than alpine species."
          }
      ],
      "tags": [
          "VN endemic",
          "Yellow camellia",
          "Dong Nai",
          "IUCN VU",
          "Theaceae"
      ]
  },
  "endemic-33": {
      "common_name": "Red-Column Cymbidium (Cymbidium erythrostylum)",
      "aliases": [
          "Red Column Cymbidium",
          "Da Lat white cymbidium"
      ],
      "description": "A celebrated Cymbidium orchid 100% endemic to the Langbiang / Da Lat highlands (Lam Dong, Vietnam), prized worldwide for crystalline snow-white petals contrasting with a vivid crimson column (erythrostylum). It is a foundational parent of early-blooming white hybrid Cymbidiums globally.",
      "quick_answer": "Cymbidium erythrostylum is strictly endemic to Da Lat highland forests (1,200–1,500 m elevation), producing snow-white flowers with a crimson column in autumn (Sep–Nov). Protected under CITES Appendix II; grow only lab-propagated stock.",
      "growth_time": "Perennial highland orchid; autumn blooming (Sep–Nov)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Choose lab-flasked or legal divisions",
              "instruction": "Never purchase wild-collected orchids from Langbiang; tissue-cultured plants are vigorous and disease-free."
          },
          {
              "step": 2,
              "title": "Provide airy bark mix and cool nights",
              "instruction": "Pot in medium pine bark with perlite/charcoal; cool night temperatures (14–18°C) trigger autumn flower spikes."
          },
          {
              "step": 3,
              "title": "Give 50% bright filtered light",
              "instruction": "Water thoroughly as media begins to dry and reduce nitrogen fertilizer in late summer to promote blooming."
          }
      ],
      "faqs": [
          {
              "question": "Why is Cymbidium erythrostylum famous in orchid breeding?",
              "answer": "Its pure white petals, bright red column, and early autumn bloom made it a key parent of modern white hybrid Cymbidiums."
          },
          {
              "question": "Is it protected under CITES?",
              "answer": "Yes—all Orchidaceae species are listed on CITES Appendix II."
          }
      ],
      "tags": [
          "VN endemic",
          "Cymbidium",
          "Da Lat",
          "CITES II",
          "Orchidaceae"
      ]
  },
  "endemic-34": {
      "common_name": "Vietnam Vanda Orchid (Vanda vietnamica / Christensonia vietnamica)",
      "aliases": [
          "Christensonia vietnamica",
          "Vietnamese Vanda"
      ],
      "description": "A miniature monopodial orchid 100% endemic to Vietnam, originally described as the monotypic endemic genus Christensonia vietnamica (Haager, 1993) before molecular phylogenetics transferred it to Vanda vietnamica. Bears charming chartreuse-green petals with a crisp white lip and thrives from legal lab-raised stock.",
      "quick_answer": "Vanda vietnamica (syn. Christensonia vietnamica) is a compact monopodial orchid strictly endemic to dry lowland forests of central and southern Vietnam (50–700 m). Blooming chartreuse-green with a white lip in May–July, it is CITES Appendix II listed and thrives from legal lab-raised stock.",
      "growth_time": "Compact perennial orchid; summer blooming (May–July)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Choose legal lab-flasked seedlings",
              "instruction": "Select nursery-raised seedlings to eliminate poaching pressure on wild dry-forest stands."
          },
          {
              "step": 2,
              "title": "Mount on hardwood or open slatted baskets",
              "instruction": "Aerial roots must dry rapidly after watering; avoid dense moisture-retaining moss."
          },
          {
              "step": 3,
              "title": "Provide bright morning sun (60–70%)",
              "instruction": "Grow in breezy bright light and water in the morning so roots dry before nightfall."
          }
      ],
      "faqs": [
          {
              "question": "Are Christensonia vietnamica and Vanda vietnamica the same species?",
              "answer": "Yes. Published in 1993 as the monotypic genus Christensonia vietnamica, DNA studies in 2012 placed it within Vanda as Vanda vietnamica (accepted by POWO Kew)."
          },
          {
              "question": "Is it suitable for urban balconies?",
              "answer": "Yes—legal lab-raised plants stay compact (10–25 cm) and bloom reliably on bright, breezy balconies."
          }
      ],
      "tags": [
          "VN endemic",
          "Vanda vietnamica",
          "Christensonia",
          "CITES II",
          "Orchidaceae"
      ]
  },
  "endemic-35": {
      "common_name": "Braian Magnolia (Magnolia braianensis)",
      "aliases": [
          "Michelia braianensis",
          "Di Linh magnolia"
      ],
      "description": "An endangered evergreen timber and flowering tree in the Magnolia family 100% endemic to Mount Braian, Di Linh, and Langbiang montane forests (Lam Dong, Vietnam), bearing glossy leathery leaves and sculptural fragrant creamy-white blossoms. Assessed as IUCN Endangered (EN) due to montane forest fragmentation.",
      "quick_answer": "Magnolia braianensis is an evergreen montane forest tree strictly endemic to Mount Braian, Di Linh, and Langbiang (Lam Dong) at 1,000–1,800 m elevation, growing 15–25 m tall with fragrant creamy-white waxy blooms. Assessed as IUCN Endangered (EN).",
      "growth_time": "Long-lived evergreen canopy tree (15–25 m)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognize Magnolia diagnostic traits",
              "instruction": "Alternate leathery glossy leaves with stipular bud scars and large fragrant creamy-white waxy spring blossoms."
          },
          {
              "step": 2,
              "title": "Prioritize in-situ watershed conservation",
              "instruction": "Safeguarding intact highland forests around Di Linh, Bidoup–Nui Ba, and Langbiang is critical for this IUCN EN tree."
          },
          {
              "step": 3,
              "title": "Sow recalcitrant seeds fresh in forestry nurseries",
              "instruction": "Magnolia seeds lose viability rapidly if dried; conservation forestry stations must sow ripe seeds immediately."
          }
      ],
      "faqs": [
          {
              "question": "Where does the name \"braianensis\" come from?",
              "answer": "It honors Mount Braian in Di Linh (Lam Dong), where the type specimen was collected by Eugene Poilane and published by F. Gagnepain in 1938."
          },
          {
              "question": "Can Braian Magnolia grow in apartment pots?",
              "answer": "No—it is a 15–25 m montane canopy tree requiring deep forest soil and cool highland climate."
          }
      ],
      "tags": [
          "VN endemic",
          "Magnolia",
          "Lam Dong",
          "IUCN EN",
          "Magnoliaceae"
      ]
  },
  "endemic-36": {
      "common_name": "Ba Na Rainforest Palm (Nenga banaensis)",
      "aliases": [
          "Pinanga banaensis",
          "Ba Na understory palm"
      ],
      "description": "A graceful understory rainforest palm 100% endemic to central Vietnam (type from Ba Na Hills, Da Nang, extending along the central Annamites), prized for slender ringed green cane stems, arching glossy pinnate fronds, and pendant clusters of bright reddish-orange ovoid fruits.",
      "quick_answer": "Nenga banaensis (basionym Pinanga banaensis) is an understory palm strictly endemic to central Vietnam montane rainforests (400–1,400 m around Ba Na Hills and the central Annamites), growing 2–4 m tall with ringed green canes and bright reddish-orange fruit clusters.",
      "growth_time": "Moderate-growing understory palm (2–4 m)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognize its accepted taxonomy",
              "instruction": "Originally described as Pinanga banaensis (1930), POWO Kew currently accepts Nenga banaensis (Magalon) Burret."
          },
          {
              "step": 2,
              "title": "Conserve humid central rainforest canopies",
              "instruction": "This shade-loving palm depends on intact moist mountain forests across Ba Na and Bach Ma."
          },
          {
              "step": 3,
              "title": "Cultivate legal seed-grown plants in shade",
              "instruction": "Grow nursery-raised stock in humid, shaded gardens with humus-rich acidic soil (pH 5.0–6.0) away from harsh sun."
          }
      ],
      "faqs": [
          {
              "question": "Is Nenga banaensis the same as Pinanga banaensis?",
              "answer": "Yes—Nenga banaensis is the accepted name on POWO Kew, while Pinanga banaensis is its original basionym."
          },
          {
              "question": "How does it differ from Pinanga cattienensis?",
              "answer": "Nenga banaensis inhabits montane rainforests of central Vietnam (400–1,400 m), whereas P. cattienensis grows in seasonally flooded lowland forests of Cat Tien."
          }
      ],
      "tags": [
          "VN endemic",
          "Rainforest palm",
          "Ba Na",
          "Arecaceae",
          "Annamites"
      ]
  },
  "endemic-37": {
      "common_name": "Pu Huong Lady Palm (Rhapis puhuongensis)",
      "aliases": [
          "Pu Huong dwarf lady palm",
          "Nghe An lady palm"
      ],
      "description": "A dwarf clustering lady palm 100% endemic to Vietnam, scientifically described in 2008 from Pu Huong Nature Reserve (Nghe An province) by M.S. Trudgen, Tran Phuong Anh, and A.J. Henderson. Distinguished by slender fiber-sheathed stems and glossy dark-green palmate leaves split into 4–7 narrow ribbed segments.",
      "quick_answer": "Rhapis puhuongensis is a dwarf clustering lady palm strictly endemic to Pu Huong Nature Reserve (Nghe An) at 300–700 m elevation. Reaching 1–2 m tall with glossy 4–7-segmented fan leaves, it thrives in deep shade and holds promise for legal ex-situ conservation.",
      "growth_time": "Slow-clustering dwarf palm (1–2 m)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Distinguish from common lady palm (Rhapis excelsa)",
              "instruction": "R. puhuongensis is more compact with finer fiber sheaths and fewer narrow leaf segments (4–7), native exclusively to Pu Huong."
          },
          {
              "step": 2,
              "title": "Safeguard wild stands in Pu Huong Nature Reserve",
              "instruction": "Never harvest wild clumps from Nghe An protected forests."
          },
          {
              "step": 3,
              "title": "Grow legal ex-situ stock in bright shade",
              "instruction": "Use airy humus-rich soil (pH 5.8–6.8) in shaded indoor or patio spots with steady moderate moisture."
          }
      ],
      "faqs": [
          {
              "question": "When was Rhapis puhuongensis discovered?",
              "answer": "It was formally published in 2008 in the journal Palms by M.S. Trudgen, Tran Phuong Anh, and Andrew Henderson."
          },
          {
              "question": "Is Vietnam rich in endemic Rhapis palms?",
              "answer": "Yes—Vietnam is a key Southeast Asian diversity center for lady palms, with R. puhuongensis uniquely tied to Pu Huong."
          }
      ],
      "tags": [
          "VN endemic",
          "Lady palm",
          "Pu Huong",
          "Nghe An",
          "Arecaceae"
      ]
  },
  // === ENDEMIC BATCH 3 (endemic-38..43) ===
  "endemic-38": {
      "common_name": "Phu Tho Subterranean Cycad (Cycas fugax)",
      "aliases": [
          "Phu Tho cycad",
          "Northern Vietnam subterranean cycad"
      ],
      "description": "A subterranean-stemmed cycad 100% endemic to low hills of Phu Tho Province and adjacent Hanoi in northern Vietnam, published by K.D. Hill, T.H. Nguyen, and P.K. Loc in 2004. Assessed as Critically Endangered (IUCN CR) due to severe lowland hill habitat conversion and overcollection.",
      "quick_answer": "Cycas fugax is a subterranean-stemmed cycad strictly endemic to low hills of Phu Tho and adjacent Hanoi (50–200 m elevation), sending 1.5–2 m slender pinnate fronds straight from the soil. Listed as IUCN Critically Endangered (CR), Decree 84 Group IIA, and CITES Appendix II.",
      "growth_time": "Very slow-growing subterranean perennial",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognize the trunkless hill habit",
              "instruction": "Unlike cliff-dwelling karst cycads, C. fugax keeps its stem entirely underground in red-brown hillside loam."
          },
          {
              "step": 2,
              "title": "Strictly prohibit wild digging or seed collection",
              "instruction": "Protected as IUCN CR, Decree 84 Group IIA, and CITES Appendix II; wild extraction risks immediate extinction."
          },
          {
              "step": 3,
              "title": "Support institutional ex-situ conservation",
              "instruction": "Botanical gardens maintain controlled seed propagation programs to reinforce surviving Phu Tho stands."
          }
      ],
      "faqs": [
          {
              "question": "Why is it named Cycas fugax?",
              "answer": "Latin \"fugax\" means fleeting or disappearing—chosen in 2004 to highlight the alarming loss of its lowland hill habitat."
          },
          {
              "question": "Can Cycas fugax be bought as an ornamental?",
              "answer": "Never purchase wild plants; all Cycas species are regulated under Vietnam Decree 84/2021 Group IIA and CITES Appendix II."
          }
      ],
      "tags": [
          "VN endemic",
          "Phu Tho",
          "Cycad",
          "IUCN CR",
          "CITES II"
      ]
  },
  "endemic-39": {
      "common_name": "Ba Be Short-Spined Cycad (Cycas brachycantha)",
      "aliases": [
          "Bac Kan cycad",
          "Short-spined cycad"
      ],
      "description": "A karst limestone cycad 100% endemic to northern Vietnam, centered in Bac Kan Province (especially Ba Be National Park). Named for the notably short spines along its petioles (brachycantha), it anchors on mossy limestone boulders under evergreen forest canopy and is listed as IUCN Vulnerable (VU).",
      "quick_answer": "Cycas brachycantha is a karst cycad strictly endemic to Bac Kan limestone forests (Ba Be National Park, 150–600 m), with compact 30–80 cm stems and short petiole spines. Listed as IUCN Vulnerable (VU), Decree 84 Group IIA, and CITES Appendix II.",
      "growth_time": "Slow-growing karst perennial",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognize the short petiole spines",
              "instruction": "Petiole margins carry conspicuously short spines compared to related karst cycads, paired with glossy arching leaflets."
          },
          {
              "step": 2,
              "title": "Respect Ba Be National Park protection",
              "instruction": "All Cycas species are Decree 84 Group IIA and CITES Appendix II protected; never disturb wild plants or seeds."
          },
          {
              "step": 3,
              "title": "Practice low-impact eco-tourism",
              "instruction": "Observe specimens from designated trails in Ba Be National Park without trampling limestone understory flora."
          }
      ],
      "faqs": [
          {
              "question": "When was Cycas brachycantha described?",
              "answer": "Published in 2004 by K.D. Hill, Nguyen Tien Hiep, and Phan Ke Loc."
          },
          {
              "question": "Why is Ba Be National Park vital for this species?",
              "answer": "It protects the core limestone habitat of C. brachycantha against poaching and habitat disturbance."
          }
      ],
      "tags": [
          "VN endemic",
          "Ba Be",
          "Karst cycad",
          "IUCN VU",
          "CITES II"
      ]
  },
  "endemic-40": {
      "common_name": "Eberhardt Coelogyne Orchid (Coelogyne eberhardtii)",
      "aliases": [
          "Eberhardt coelogyne",
          "Da Lat white coelogyne"
      ],
      "description": "A prized montane epiphytic orchid 100% endemic to the Langbiang / Da Lat highlands (Lam Dong, Vietnam), published by F. Gagnepain in 1931 from specimens collected by Philippe Eberhardt. Produces luminous pure-white blooms accented by a vivid golden-orange keeled lip; CITES Appendix II listed.",
      "quick_answer": "Coelogyne eberhardtii is an epiphytic cloud-forest orchid strictly endemic to Da Lat highlands (1,200–1,800 m), featuring clustered green pseudobulbs and pure-white racemes with a golden-orange lip blotch. CITES Appendix II protected; grow only legal nursery stock.",
      "growth_time": "Perennial highland epiphyte; spring blooming (Mar–May)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Select legal lab-raised or divided stock",
              "instruction": "Never buy wild-stripped orchids from Lam Dong; nursery divisions adapt cleanly and stay disease-free."
          },
          {
              "step": 2,
              "title": "Replicate cool breezy cloud-forest moisture",
              "instruction": "Pot in fine pine bark, pumice, and light sphagnum with 65–80% humidity and filtered shade."
          },
          {
              "step": 3,
              "title": "Provide a mild cool dry rest before spring bloom",
              "instruction": "Ease watering slightly during cool winter months without shriveling pseudobulbs, then resume as spikes emerge."
          }
      ],
      "faqs": [
          {
              "question": "How does Coelogyne eberhardtii compare to C. mooreana?",
              "answer": "Both are iconic Da Lat endemics, separated by lip keel architecture and inflorescence morphology in the Flora of Vietnam."
          },
          {
              "question": "Who does the name honor?",
              "answer": "French botanist Philippe Eberhardt, who extensively surveyed Indochinese flora in the early 20th century."
          }
      ],
      "tags": [
          "VN endemic",
          "Coelogyne",
          "Da Lat",
          "CITES II",
          "Orchidaceae"
      ]
  },
  "endemic-41": {
      "common_name": "Ba Na Cymbidium Orchid (Cymbidium banaense)",
      "aliases": [
          "Ba Na cymbidium",
          "Central Vietnam cymbidium"
      ],
      "description": "A graceful Cymbidium orchid 100% endemic to central Vietnam, described by F. Gagnepain in 1951 from type material collected on Ba Na Hills (Da Nang). Features slender strap-like dark-green foliage and elegant pale greenish-cream star-shaped flowers flushed with rose-maroon markings on the lip; CITES Appendix II listed.",
      "quick_answer": "Cymbidium banaense is strictly endemic to central Vietnam montane rainforests (Ba Na Hills, Da Nang, 700–1,500 m elevation), bearing pale greenish-cream blooms with rose-maroon lip markings. Protected under CITES Appendix II; grow only legal nursery stock.",
      "growth_time": "Perennial central rainforest orchid",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Acquire only legally propagated divisions",
              "instruction": "Refuse wild-harvested orchids from Ba Na or Bach Ma to protect sparse native stands."
          },
          {
              "step": 2,
              "title": "Maintain humid airflow under 50–60% shade",
              "instruction": "Use airy medium bark and pumice in deep ventilated pots with steady air movement."
          },
          {
              "step": 3,
              "title": "Water consistently without waterlogging",
              "instruction": "Allow the top layer to dry slightly between waterings to keep roots and pseudobulbs healthy."
          }
      ],
      "faqs": [
          {
              "question": "How does Cymbidium banaense differ from C. erythrostylum?",
              "answer": "C. banaense is endemic to central Vietnam (Ba Na) with greenish-cream flowers, while C. erythrostylum is endemic to Da Lat with pure-white petals and a crimson column."
          },
          {
              "question": "What other Ba Na endemics are in this database?",
              "answer": "See also Aquilaria banaensis (endemic-27) and Nenga banaensis (endemic-36)."
          }
      ],
      "tags": [
          "VN endemic",
          "Cymbidium",
          "Ba Na",
          "CITES II",
          "Orchidaceae"
      ]
  },
  "endemic-42": {
      "common_name": "Kon Tum Rhododendron (Rhododendron kontumense)",
      "aliases": [
          "Ngoc Linh rhododendron",
          "Central Highlands rhododendron"
      ],
      "description": "A montane cloud-forest rhododendron 100% endemic to Kon Tum (Ngoc Linh mountain massif, Central Highlands of Vietnam), published by Ericaceae specialist H.O. Sleumer in 1958. Forms a compact evergreen shrub with glossy leathery leaves and luminous clusters of bell-shaped pale pink-to-white blossoms.",
      "quick_answer": "Rhododendron kontumense is an evergreen montane shrub strictly endemic to Kon Tum cloud forests (Ngoc Linh massif, 1,500–2,400 m elevation), blooming in soft pink-to-white bell trusses each spring. Requires cool humid montane protection in-situ.",
      "growth_time": "Slow-growing montane evergreen shrub",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Protect intact Ngoc Linh cloud forests",
              "instruction": "This species relies on cool 12–20°C misty ridges and acidic humus rich in ericoid mycorrhizal fungi."
          },
          {
              "step": 2,
              "title": "Never dig wild highland rhododendrons for bonsai",
              "instruction": "Wild-dug plants almost always perish in hot lowlands due to heat stress and loss of root mycorrhizae."
          },
          {
              "step": 3,
              "title": "Highland conservation propagation only",
              "instruction": "Specialized highland stations propagate semi-hardwood cuttings in acidic sphagnum-bark media (pH 4.5–5.2)."
          }
      ],
      "faqs": [
          {
              "question": "Can Kon Tum Rhododendron grow in lowland cities?",
              "answer": "No—it requires cool montane temperatures (1,500–2,400 m) and very acidic mossy soils (pH 4.5–5.5)."
          },
          {
              "question": "Who described Rhododendron kontumense?",
              "answer": "German botanist Hermann Otto Sleumer formally published it in 1958 from Kon Tum mountain collections."
          }
      ],
      "tags": [
          "VN endemic",
          "Rhododendron",
          "Kon Tum",
          "Ngoc Linh",
          "Ericaceae"
      ]
  },
  "endemic-43": {
      "common_name": "Robinson Fan Palm (Licuala robinsoniana)",
      "aliases": [
          "Robinson licuala",
          "Central Vietnam fan palm"
      ],
      "description": "A sculptural understory fan palm 100% endemic to central and south-central Vietnam, published by Italian palm specialist Odoardo Beccari in 1913 from specimens collected by C.B. Robinson near Nha Trang (Khanh Hoa). Prized for deeply pleated, wedge-segmented circular glossy palmate leaves.",
      "quick_answer": "Licuala robinsoniana is an understory fan palm strictly endemic to humid evergreen forests of south-central Vietnam (Khanh Hoa, Phu Yen, 100–800 m elevation), growing 1–2.5 m tall with glossy circular pleated palmate leaves adapted to deep shade.",
      "growth_time": "Slow-growing understory fan palm (1–2.5 m)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognize the wedge-segmented fan leaves",
              "instruction": "Circular pleated blades divide into blunt-tipped toothed wedges characteristic of Licuala understory palms."
          },
          {
              "step": 2,
              "title": "Refuse wild-dug forest palms",
              "instruction": "Protect narrow native stands in Khanh Hoa and Hon Ba by avoiding wild-harvested seedlings."
          },
          {
              "step": 3,
              "title": "Grow legal seed-raised stock in humid shade",
              "instruction": "Thrives in sheltered patios or bright indoor atriums with humus-rich acidic soil (pH 5.2–6.2) and high humidity."
          }
      ],
      "faqs": [
          {
              "question": "Who does the name \"robinsoniana\" honor?",
              "answer": "Botanist Charles Budd Robinson, who collected the type specimen near Nha Trang in 1911 before O. Beccari published it in 1913."
          },
          {
              "question": "Is it suitable for shaded indoor gardens?",
              "answer": "Yes—legally seed-grown plants stay compact and tolerate low light well when given high humidity."
          }
      ],
      "tags": [
          "VN endemic",
          "Licuala",
          "Fan palm",
          "Khanh Hoa",
          "Arecaceae"
      ]
  },
  // === ENDEMIC BATCH 4 (endemic-44..47) ===
  "endemic-44": {
      "common_name": "Krempf Golden Camellia (Camellia krempfii)",
      "aliases": [
          "Hon Ba yellow camellia",
          "Thea krempfii"
      ],
      "description": "A rare golden-flowered camellia 100% endemic to central-highland Vietnam (notably Hon Ba Nature Reserve in Khanh Hoa and adjacent Lam Dong), named for botanist Armand Krempf. Distinguished by remarkably large, long glossy oblong-elliptic leaves and waxy golden-yellow blooms in misty montane rainforest.",
      "quick_answer": "Camellia krempfii is a golden camellia strictly endemic to Hon Ba (Khanh Hoa) and adjacent Lam Dong at 600–1,500 m elevation, notable for large 20–35 cm glossy leaves and waxy yellow flowers. Listed as IUCN Data Deficient (DD).",
      "growth_time": "Evergreen understory shrub/small tree",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Recognize the oversized oblong-elliptic leaves",
              "instruction": "Leaves reach 20–35 cm long with crisp venation and fine serrations, adapted to low understory light."
          },
          {
              "step": 2,
              "title": "Protect Hon Ba wild stands",
              "instruction": "Never collect wild plants or cuttings from Hon Ba Nature Reserve."
          },
          {
              "step": 3,
              "title": "Grow legal nursery stock in cool humid shade",
              "instruction": "Provide 50–60% shade, airy acidic humus-bark substrate (pH 5.0–5.8), and steady humidity."
          }
      ],
      "faqs": [
          {
              "question": "Why does it share the epithet \"krempfii\" with Pinus krempfii?",
              "answer": "Both Vietnamese endemics honor French biologist Armand Krempf, who surveyed the Nha Trang, Hon Ba, and Langbiang flora in the early 1900s."
          },
          {
              "question": "Why is it listed as IUCN Data Deficient (DD)?",
              "answer": "Known from very few specimens and localized stands in Hon Ba, it lacks comprehensive wild population trend data."
          }
      ],
      "tags": [
          "VN endemic",
          "Golden camellia",
          "Hon Ba",
          "IUCN DD",
          "Theaceae"
      ]
  },
  "endemic-45": {
      "common_name": "Langbiang Golden Camellia (Camellia langbianensis)",
      "aliases": [
          "Dankia langbianensis",
          "Langbiang yellow camellia"
      ],
      "description": "A storied golden camellia once considered lost for decades before being rediscovered on the Langbiang Plateau (Da Lat, Lam Dong, Vietnam), originally published as Dankia langbianensis (Gagnep., 1939). 100% endemic to the Langbiang highlands with luminous pale-to-golden yellow cup-shaped blooms.",
      "quick_answer": "Camellia langbianensis (syn. Dankia langbianensis) is strictly endemic to the Langbiang Plateau (Lam Dong, 1,300–1,800 m elevation) and was rediscovered after decades without records. Baseline IUCN status is Data Deficient (DD), with recent surveys emphasizing urgent protection.",
      "growth_time": "Evergreen highland understory small tree",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Safeguard rediscovered Langbiang stands",
              "instruction": "Never collect wild cuttings or plants around Dankia and Langbiang; use only licensed conservation nursery stock."
          },
          {
              "step": 2,
              "title": "Maintain cool highland temperatures (15–23°C)",
              "instruction": "Provide 50–60% filtered shade and protect from prolonged hot dry air above 30°C."
          },
          {
              "step": 3,
              "title": "Plant in acidic airy leaf-mold substrate",
              "instruction": "Mix leaf mold, loam, and fine pine bark (pH 5.0–5.8) with steady non-waterlogged moisture."
          }
      ],
      "faqs": [
          {
              "question": "Why was it originally called Dankia langbianensis?",
              "answer": "F. Gagnepain erected the genus Dankia in 1939 based on specimens from Dankia (Da Lat); later taxonomy united it into Camellia."
          },
          {
              "question": "Is it distinct from Camellia dalatensis?",
              "answer": "Yes—both are distinct Da Lat endemics differing in leaf, pedicel, sepal, and ovary traits."
          }
      ],
      "tags": [
          "VN endemic",
          "Golden camellia",
          "Langbiang",
          "IUCN DD",
          "Theaceae"
      ]
  },
  "endemic-46": {
      "common_name": "Ha Long Limestone Balsam (Impatiens halongensis)",
      "aliases": [
          "Ha Long balsam",
          "Ha Long Bay impatiens"
      ],
      "description": "A micro-endemic limestone balsam 100% restricted to the karst islands of Ha Long Bay UNESCO World Heritage Site (Quang Ninh, Vietnam), published by Ruth Kiew and Nguyen Tien Hiep in 2000. Clings to damp shaded limestone crevices with succulent stems and spurred pale-pink to lavender-white flowers.",
      "quick_answer": "Impatiens halongensis is a micro-endemic succulent balsam restricted exclusively to shaded limestone crevices on Ha Long Bay islands (5–150 m elevation). Strictly protected inside Ha Long Bay World Heritage Site.",
      "growth_time": "Perennial succulent karst herb",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Respect Ha Long Bay World Heritage protections",
              "instruction": "Picking flowers or digging plants on Ha Long Bay limestone islands is strictly prohibited."
          },
          {
              "step": 2,
              "title": "Appreciate its maritime karst niche",
              "instruction": "Grows in mossy shaded cave entrances and damp limestone fissures sheltered from direct salt spray."
          },
          {
              "step": 3,
              "title": "Institutional research conservation only",
              "instruction": "Ex-situ botanical collections use fast-draining limestone grit with leaf mold (pH 7.0–7.8) and high humidity."
          }
      ],
      "faqs": [
          {
              "question": "What other Ha Long Bay endemics are documented here?",
              "answer": "See also Cycas tropophylla (endemic-04), Livistona halongensis (endemic-21), and Primulina drakei (endemic-22)."
          },
          {
              "question": "When was Impatiens halongensis published?",
              "answer": "Described in 2000 by Ruth Kiew and Nguyen Tien Hiep in Gardens’ Bulletin Singapore."
          }
      ],
      "tags": [
          "VN endemic",
          "Ha Long Bay",
          "Impatiens",
          "Karst flora",
          "Balsaminaceae"
      ]
  },
  "endemic-47": {
      "common_name": "Bach Ma Rattan Palm (Calamus bachmaensis)",
      "aliases": [
          "Bach Ma rattan",
          "Central Vietnam rattan"
      ],
      "description": "A clustering rattan palm 100% endemic to central Vietnam, discovered and published in 2008 by Andrew Henderson, Ninh Khac Ban, and Nguyen Quoc Dung from Bach Ma National Park (Thua Thien Hue). Forms slender climbing spiny-sheathed canes in Vietnam’s wettest montane rainforests.",
      "quick_answer": "Calamus bachmaensis is a clustering rattan palm strictly endemic to Bach Ma National Park and adjacent central Vietnam rainforests (200–1,200 m elevation). Described in 2008, it requires strict in-situ protection against wild rattan harvesting.",
      "growth_time": "Perennial climbing rainforest rattan",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Protect wild populations inside Bach Ma National Park",
              "instruction": "Never cut wild canes inside protected forests; rely on certified sustainably farmed rattan species in buffer zones."
          },
          {
              "step": 2,
              "title": "Recognize its hyper-humid rainforest niche",
              "instruction": "Thrives under heavy central Vietnam rainfall (3,000–4,000 mm/yr) climbing mid-story trees via spiny tendrils."
          },
          {
              "step": 3,
              "title": "Support WWF / forestry sustainable rattan alternatives",
              "instruction": "Use common cultivated rattan species for handicrafts to relieve harvesting pressure on rare endemics."
          }
      ],
      "faqs": [
          {
              "question": "How was Calamus bachmaensis discovered?",
              "answer": "Identified during the joint IEBR–New York Botanical Garden survey of Vietnamese palms and published in 2008."
          },
          {
              "question": "What other Bach Ma – Hai Van endemics are covered?",
              "answer": "Explore Cycas aculeata (endemic-26), Aquilaria banaensis (endemic-27), Nenga banaensis (endemic-36), and Cymbidium banaense (endemic-41)."
          }
      ],
      "tags": [
          "VN endemic",
          "Rattan",
          "Bach Ma",
          "Arecaceae",
          "Rainforest"
      ]
  },
  // === ENDEMIC BATCH 5 (endemic-48..57) ===
  "endemic-48": {
      "common_name": "Vu Quang Golden Camellia (Camellia vuquangensis)",
      "aliases": [
          "Vu Quang yellow camellia",
          "Ha Tinh golden camellia"
      ],
      "description": "A golden-flowered camellia 100% endemic to Vu Quang National Park (Ha Tinh, Vietnam), published by V.D. Luong, T. Ninh, and L.T. Nguyen in 2016. Known from very few mature individuals beneath northern Annamite rainforest canopies and evaluated as Endangered to Critically Endangered under IUCN criteria.",
      "quick_answer": "Camellia vuquangensis is strictly endemic to Vu Quang National Park (Ha Tinh, 300–900 m elevation), bearing glossy serrated leaves and waxy golden-yellow winter blooms. Evaluated as Endangered (EN) due to tiny wild populations.",
      "growth_time": "Evergreen understory small tree",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Protect wild populations inside Vu Quang National Park",
              "instruction": "Never collect wild plants, cuttings, or flowers from Vu Quang protected forests."
          },
          {
              "step": 2,
              "title": "Source only licensed conservation cuttings",
              "instruction": "Acquire propagated plants solely from authorized botanical nurseries."
          },
          {
              "step": 3,
              "title": "Grow in 50–65% dappled shade and acidic humus",
              "instruction": "Use airy leaf-mold and fine bark media (pH 5.0–5.8) with steady moisture."
          }
      ],
      "faqs": [
          {
              "question": "When was Camellia vuquangensis published?",
              "answer": "Published in 2016 in the Korean Journal of Plant Taxonomy by V.D. Luong, T. Ninh, and L.T. Nguyen."
          },
          {
              "question": "Why is Vu Quang National Park biodiverse?",
              "answer": "Its wet northern Annamite forests harbor iconic endemics from the Saola to rare Camellia species."
          }
      ],
      "tags": [
          "VN endemic",
          "Golden camellia",
          "Vu Quang",
          "IUCN EN",
          "Theaceae"
      ]
  },
  "endemic-49": {
      "common_name": "Ninh Golden Camellia (Camellia ninhii)",
      "aliases": [
          "Ninh yellow camellia",
          "Southern Lam Dong golden camellia"
      ],
      "description": "A golden camellia 100% endemic to southern Lam Dong Province (Cat Tien area, Vietnam), named in honor of Prof. Tran Ninh—a leading authority on Vietnamese Camellia taxonomy. Due to an extremely restricted area of occupancy, botanical assessments classify it as Critically Endangered (CR).",
      "quick_answer": "Camellia ninhii is strictly endemic to southern Lam Dong evergreen forests (Cat Tien area, 150–600 m elevation), tolerating warmer humid climates better than alpine golden camellias. Evaluated as Critically Endangered (CR).",
      "growth_time": "Evergreen understory shrub",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Refuse wild-dug plants from southern Lam Dong",
              "instruction": "Choose only legally propagated cuttings from conservation nurseries."
          },
          {
              "step": 2,
              "title": "Provide 50–70% dappled shade and humidity",
              "instruction": "Shield glossy leaves from harsh afternoon sun."
          },
          {
              "step": 3,
              "title": "Plant in acidic well-drained organic mix",
              "instruction": "Use loam, rinsed coco coir, and fine bark (pH 5.2–6.0) with light organic feeding."
          }
      ],
      "faqs": [
          {
              "question": "How does it differ from Camellia cattienensis?",
              "answer": "Both occur in the Cat Tien region but are distinct species separated by floral, calyx, and stamen traits."
          },
          {
              "question": "Does it tolerate warmer southern climates?",
              "answer": "Yes—native to 150–600 m elevations, legal nursery stock adapts better to warm gardens than 1,500 m highland camellias."
          }
      ],
      "tags": [
          "VN endemic",
          "Golden camellia",
          "Lam Dong",
          "IUCN CR",
          "Theaceae"
      ]
  },
  "endemic-50": {
      "common_name": "O'Connor Golden Camellia (Camellia oconoriana)",
      "aliases": [
          "Oconor golden camellia",
          "Lam Dong yellow camellia"
      ],
      "description": "A striking golden camellia 100% endemic to Lam Dong highlands (Vietnam), published in 2013 by George Orel, Anthony Curry, and Luu Hong Truong. Distinguished by multi-petaled bright waxy yellow blossoms and leathery strongly veined dark-green leaves in Central Highlands cloud forests.",
      "quick_answer": "Camellia oconoriana is strictly endemic to Lam Dong montane forests (1,000–1,500 m elevation), published in 2013 by Orel, Curry & Luu. Noted for multi-petaled bright waxy yellow flowers and bold veined leaves; grow only legal nursery cuttings.",
      "growth_time": "Evergreen montane understory shrub",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Choose legally propagated cuttings only",
              "instruction": "Never purchase wild-dug plants from Lam Dong; source cuttings from authorized conservation collections."
          },
          {
              "step": 2,
              "title": "Keep cool (16–25°C) under 50–60% shade",
              "instruction": "Ideal for highland gardens or mist-cooled shade houses."
          },
          {
              "step": 3,
              "title": "Use acidic airy forest substrate (pH 5.0–5.8)",
              "instruction": "Blend leaf mold, light loam, and fine pine bark with rapid drainage."
          }
      ],
      "faqs": [
          {
              "question": "Why does Lam Dong host so many endemic golden camellias?",
              "answer": "Isolated mountain massifs and varied elevation microclimates drove remarkable local speciation across the genus Camellia."
          },
          {
              "question": "When was Camellia oconoriana described?",
              "answer": "Published in 2013 in the Edinburgh Journal of Botany by G. Orel, A. Curry, and Luu Hong Truong."
          }
      ],
      "tags": [
          "VN endemic",
          "Golden camellia",
          "Lam Dong",
          "Theaceae"
      ]
  },
  "endemic-51": {
      "common_name": "Luong Golden Camellia (Camellia luongii)",
      "aliases": [
          "Dinh Hoa yellow camellia",
          "Thai Nguyen golden camellia"
      ],
      "description": "A golden camellia 100% endemic to northeastern Vietnam (Dinh Hoa District, Thai Nguyen Province), published in 2015 by Tran Ninh and Le Nguyet Hai Ninh honoring Vietnamese Camellia researcher Luong Van Dung. Blooms in rich waxy golden-yellow during cool northern winters.",
      "quick_answer": "Camellia luongii is strictly endemic to Dinh Hoa forests (Thai Nguyen, 200–700 m elevation), published in 2015. Cold-hardy in northern winters with rich golden blooms from November to February; grow only legal nursery stock.",
      "growth_time": "Evergreen subtropical understory shrub",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Select legal northern nursery cuttings",
              "instruction": "Never buy wild-dug plants from Thai Nguyen forests."
          },
          {
              "step": 2,
              "title": "Provide 50–60% shade from summer heat",
              "instruction": "Cold-hardy in winter, yet appreciates overhead shade during hot northern summers."
          },
          {
              "step": 3,
              "title": "Grow in acidic well-drained hillside loam",
              "instruction": "Use aerated hill loam with leaf mold and charred rice hulls (pH 5.0–5.8)."
          }
      ],
      "faqs": [
          {
              "question": "Is Thai Nguyen only famous for green tea (Camellia sinensis)?",
              "answer": "Beyond its famed green tea, Thai Nguyen’s natural forests also shelter rare wild endemic yellow camellias such as Camellia luongii."
          },
          {
              "question": "Can it grow in Hanoi or northern midland gardens?",
              "answer": "Yes—legally propagated plants adapt well to northern midland climates when given 50–60% shade and airy acidic soil."
          }
      ],
      "tags": [
          "VN endemic",
          "Golden camellia",
          "Thai Nguyen",
          "Theaceae"
      ]
  },
  "endemic-52": {
      "common_name": "Chiba Miniature Moth Orchid (Phalaenopsis chibae)",
      "aliases": [
          "Chiba moth orchid",
          "Vietnamese miniature Phalaenopsis"
      ],
      "description": "A miniature moth orchid 100% endemic to Da Lat highland forests (Lam Dong, Vietnam), published by Japanese botanist Tomohisa Yukawa in 1996. Produces charming golden-yellow blossoms barred with rich mahogany-brown and a white-and-purple lip; CITES Appendix II listed and successfully lab-propagated.",
      "quick_answer": "Phalaenopsis chibae is a miniature moth orchid strictly endemic to Lam Dong forests (400–1,000 m elevation), featuring compact 8–12 cm leaves and golden mahogany-barred blooms. CITES Appendix II protected; grow only legal lab-flasked seedlings.",
      "growth_time": "Miniature perennial epiphyte; blooms spring–summer",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Select legal lab-flasked seedlings",
              "instruction": "Widely propagated in orchid labs; never buy wild-collected plants from Lam Dong."
          },
          {
              "step": 2,
              "title": "Mount on wood or pot in airy fine bark",
              "instruction": "Provide rapid root drying with a thin moss pad or small clay pot."
          },
          {
              "step": 3,
              "title": "Give 40–50% bright shade & morning misting",
              "instruction": "Maintain 65–80% humidity with gentle airflow to prevent crown rot."
          }
      ],
      "faqs": [
          {
              "question": "Is Phalaenopsis chibae used in breeding?",
              "answer": "Yes—its miniature stature and unique yellow-brown barred petals make it prized in novelty miniature Phalaenopsis hybrids."
          },
          {
              "question": "Can lab-raised plants grow on shaded balconies?",
              "answer": "Yes—compact and tidy, blooming for 4–6 weeks in bright humid shade."
          }
      ],
      "tags": [
          "VN endemic",
          "Phalaenopsis",
          "Da Lat",
          "CITES II",
          "Orchidaceae"
      ]
  },
  "endemic-53": {
      "common_name": "Vietnamese Ochre Dendrobium (Dendrobium ochraceum)",
      "aliases": [
          "Ochre dendrobium",
          "Kon Ha Nung dendrobium"
      ],
      "description": "An epiphytic Dendrobium orchid 100% endemic to Vietnam, published by E. De Wildeman in 1906 from northern Vietnam material and also documented in Central Highlands forests (Gia Lai / Kon Ha Nung). Bears vibrant clusters of warm ochre-yellow to golden-orange flowers with fine reddish-brown lip veining; CITES Appendix II listed.",
      "quick_answer": "Dendrobium ochraceum is an epiphytic cane orchid strictly endemic to northern Vietnam mountains and Gia Lai (Kon Ha Nung, 600–1,500 m), blooming in warm ochre-yellow clusters each spring. Protected under CITES Appendix II.",
      "growth_time": "Perennial cane orchid; spring blooming (Feb–May)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Acquire legal keikis or lab seedlings",
              "instruction": "Never buy wild-stripped orchids from northern Vietnam or Kon Ha Nung."
          },
          {
              "step": 2,
              "title": "Mount on wood or airy bark baskets",
              "instruction": "Use medium pine bark and charcoal so roots dry swiftly after watering."
          },
          {
              "step": 3,
              "title": "Give a cool drier rest in winter",
              "instruction": "Reduce water once canes mature in late autumn under 60% bright light to trigger spring blooms."
          }
      ],
      "faqs": [
          {
              "question": "What does \"ochraceum\" mean?",
              "answer": "Latin for warm ochre-yellow—describing the rich golden-orange tone of its blossoms."
          },
          {
              "question": "Why is Kon Ha Nung important for this orchid?",
              "answer": "The Kon Ha Nung Biosphere Reserve preserves intact montane forest corridors essential for Central Highlands epiphytes."
          }
      ],
      "tags": [
          "VN endemic",
          "Dendrobium",
          "Gia Lai",
          "CITES II",
          "Orchidaceae"
      ]
  },
  "endemic-54": {
      "common_name": "Bidoup Magnolia (Magnolia bidoupensis)",
      "aliases": [
          "Bidoup–Nui Ba magnolia",
          "Langbiang magnolia"
      ],
      "description": "An endangered evergreen magnolia tree 100% endemic to Bidoup–Nui Ba National Park (Lam Dong, Vietnam), published by Vietnamese botanist Vu Quang Nam in 2011. Grows 15–20 m tall in misty highland cloud forests with sculptural fragrant creamy-white blossoms; assessed as Endangered (IUCN EN).",
      "quick_answer": "Magnolia bidoupensis is an evergreen cloud-forest tree strictly endemic to Bidoup–Nui Ba National Park (Lam Dong, 1,400–2,000 m), reaching 15–20 m tall with fragrant creamy-white waxy blooms. Assessed as IUCN Endangered (EN).",
      "growth_time": "Evergreen montane canopy tree (15–20 m)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Safeguard Bidoup–Nui Ba core cloud forests",
              "instruction": "Maintaining intact highland forest cover is essential for this IUCN Endangered tree."
          },
          {
              "step": 2,
              "title": "Sow fresh seeds in highland forestry nurseries",
              "instruction": "Clean red arils and sow immediately, as Magnolia seeds lose viability when dried."
          },
          {
              "step": 3,
              "title": "Restore native Langbiang buffer zones",
              "instruction": "Outplant nursery seedlings into degraded montane sites above 1,400 m."
          }
      ],
      "faqs": [
          {
              "question": "How does Magnolia bidoupensis differ from M. braianensis?",
              "answer": "Published in 2011 from Bidoup–Nui Ba, M. bidoupensis differs in leaf indumentum, bud scales, and gynoecium traits from M. braianensis (Di Linh, 1938)."
          },
          {
              "question": "Is it inside a UNESCO Biosphere Reserve?",
              "answer": "Yes—Bidoup–Nui Ba forms the core zone of the UNESCO Langbiang Biosphere Reserve."
          }
      ],
      "tags": [
          "VN endemic",
          "Magnolia",
          "Bidoup",
          "IUCN EN",
          "Magnoliaceae"
      ]
  },
  "endemic-55": {
      "common_name": "Tam Dao Violet Primulina (Primulina tamiana)",
      "aliases": [
          "Chirita tamiana",
          "Deinostigma tamianum",
          "Tam Dao mini gesneriad"
      ],
      "description": "A world-famous miniature Gesneriad prized in terrariums, 100% endemic to Tam Dao National Park (Vinh Phuc, Vietnam). Forms a tidy rosette of velvety dark-green leaves with a silvery midvein and crisp white tubular flowers marked by two bold violet throat stripes; easily propagated from legal leaf cuttings.",
      "quick_answer": "Primulina tamiana (syn. Chirita tamiana) is a miniature velvety rosette plant strictly endemic to Tam Dao National Park (700–1,100 m), blooming year-round with white violet-striped flowers. Easily propagated from legal leaf cuttings for terrariums.",
      "growth_time": "Perennial miniature rosette; near year-round blooms",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Use legal leaf-propagated stock only",
              "instruction": "Never collect wild plants from Tam Dao National Park; nursery stock is abundant."
          },
          {
              "step": 2,
              "title": "Grow in bright indirect light or terrariums",
              "instruction": "Use airy 50% perlite + 50% fine peat/sphagnum mix (pH 6.0–6.8) under 8–10h indirect light."
          },
          {
              "step": 3,
              "title": "Water at the base to keep velvety leaves dry",
              "instruction": "Bottom-water when the top dries slightly to prevent leaf spotting."
          }
      ],
      "faqs": [
          {
              "question": "Are Primulina tamiana and Chirita tamiana the same species?",
              "answer": "Yes—originally named Chirita tamiana for Tam Dao, later transferred to Primulina (and also treated under Deinostigma tamianum)."
          },
          {
              "question": "Can it be propagated from a single leaf?",
              "answer": "Yes—insert a mature leaf petiole into damp perlite-sphagnum in a clear humid box; plantlets emerge in 4–6 weeks."
          }
      ],
      "tags": [
          "VN endemic",
          "Tam Dao",
          "Primulina",
          "Terrarium",
          "Gesneriaceae"
      ]
  },
  "endemic-56": {
      "common_name": "Black-Bullae Limestone Begonia (Begonia melanobullata)",
      "aliases": [
          "Black bullae begonia",
          "Northern Vietnam karst begonia"
      ],
      "description": "One of the world’s most sculptural foliage begonias, 100% endemic to northern Vietnam limestone karst caves and cliffs, published by Ching-I Peng and Che-Wei Lin in 2015. Vibrant chartreuse-green leaves are dramatically studded with raised conical jet-black bullae (melanobullata).",
      "quick_answer": "Begonia melanobullata is a rhizomatous karst begonia strictly endemic to northern Vietnam limestone hills (100–600 m), published in 2015. Famous for chartreuse leaves covered in spiky jet-black cones; easily propagated from legal leaf wedges in 70–85% RH terrariums.",
      "growth_time": "Perennial rhizomatous foliage begonia",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Source legal leaf-propagated plants",
              "instruction": "Widely propagated in specialty terrarium nurseries; never buy wild-collected karst begonias."
          },
          {
              "step": 2,
              "title": "Maintain 70–85% humidity in a terrarium",
              "instruction": "High humidity prevents crisping leaf margins; use soft LED light away from direct sun."
          },
          {
              "step": 3,
              "title": "Use airy limestone-amended substrate",
              "instruction": "Blend sphagnum, perlite, pumice, and crushed limestone (pH 6.8–7.5) with zero standing water."
          }
      ],
      "faqs": [
          {
              "question": "How does it differ from Begonia ferox?",
              "answer": "B. ferox is native to Guangxi (China), whereas B. melanobullata is strictly endemic to northern Vietnam with distinct floral and conical bullae traits."
          },
          {
              "question": "Why does it have black spikes on bright green leaves?",
              "answer": "Botanists suggest the textured cones may help capture dim cave light and deter herbivorous insects."
          }
      ],
      "tags": [
          "VN endemic",
          "Begonia",
          "Karst flora",
          "Terrarium",
          "Begoniaceae"
      ]
  },
  "endemic-57": {
      "common_name": "Central Vietnam Pinanga Palm (Pinanga annamensis)",
      "aliases": [
          "Annam pinanga",
          "Central Vietnam understory palm"
      ],
      "description": "A graceful understory rainforest palm 100% endemic to central Vietnam (Annam region), scientifically described by M. Magalon in 1930. Forms slender ringed green cane clusters with arching glossy pinnate leaves and pendant clusters of bright red-orange ovoid fruits beneath humid Annamite canopies.",
      "quick_answer": "Pinanga annamensis is an understory rainforest palm strictly endemic to central Vietnam (300–1,200 m elevation), described in 1930. Reaching 2–4 m tall with ringed green canes and red-orange fruit clusters, it thrives in shaded humid forests.",
      "growth_time": "Moderate-growing understory palm (2–4 m)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Distinguish from Nenga banaensis & P. cattienensis",
              "instruction": "P. annamensis inhabits central Annamite rainforests with distinct Pinanga floral structure."
          },
          {
              "step": 2,
              "title": "Conserve central Vietnam rainforest understories",
              "instruction": "Never dig wild palms from central protected forests."
          },
          {
              "step": 3,
              "title": "Grow legal seed-raised plants in humid shade",
              "instruction": "Use airy acidic leaf-mold soil (pH 5.0–6.0) in sheltered shaded gardens."
          }
      ],
      "faqs": [
          {
              "question": "What does \"annamensis\" refer to?",
              "answer": "It refers to Annam (central Vietnam), where M. Magalon described the species in 1930."
          },
          {
              "question": "How many endemic Vietnamese palms are covered here?",
              "answer": "Seven strictly endemic palms now feature in the Endemic Palms subcategory."
          }
      ],
      "tags": [
          "VN endemic",
          "Pinanga",
          "Central Vietnam",
          "Arecaceae",
          "Rainforest palm"
      ]
  },
  // === FOREST & ECO-RESERVES BATCH (forest-23..30) ===
  "forest-23": {
      "common_name": "Chu Mom Ray National Park (Indochina Crossroads ASEAN Heritage Park)",
      "aliases": [
          "Chu Mom Ray NP",
          "Kon Tum Primeval Forest",
          "ASEAN Heritage Park Chu Mom Ray"
      ],
      "description": "Spanning 56,621 ha across Sa Thay and Ngoc Hoi (Kon Tum), Chu Mom Ray is Vietnam's only national park bordering the Vietnam–Laos–Cambodia tri-border. Designated an ASEAN Heritage Park in 2004, it anchors Central Highlands biodiversity with over 1,890 plant species and 1,000 wildlife species.",
      "growth_time": "Primeval tropical evergreen & semi-deciduous forest formed over millennia",
      "quick_answer": "Chu Mom Ray National Park covers 56,621 ha in Kon Tum as an ASEAN Heritage Park (2004) at the Vietnam–Laos–Cambodia tri-border. It protects evergreen rainforests, Dak Ro Gia grasslands, gaur, and red-shanked doucs; the dry season from November to April is best for eco-surveys.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Safeguard the transboundary Indochina biodiversity corridor",
              "instruction": "Maintain ecological connectivity between Chu Mom Ray (Vietnam), Virachey National Park (Cambodia), and Dong Am Pham (Laos) for large-mammal migration."
          },
          {
              "step": 2,
              "title": "Patrol Dak Ro Gia grasslands and Ya Book valley mineral licks",
              "instruction": "Protect natural grazing meadows and salt licks supporting wild gaur, giant muntjac, and deer while removing illegal snares."
          },
          {
              "step": 3,
              "title": "Rescue, rehabilitate, and release native wildlife",
              "instruction": "Operate the Chu Mom Ray Biodiversity Conservation and Rescue Center to rehabilitate confiscated primates and turtles back into the wild."
          },
          {
              "step": 4,
              "title": "Partner with indigenous Gia Rai and Ro Mam communities",
              "instruction": "Deploy Payments for Forest Environmental Services (PFES) and community ecotourism to reduce pressure on core forest resources."
          }
      ],
      "faqs": [
          {
              "question": "What makes Chu Mom Ray unique among Vietnam's national parks?",
              "answer": "It is the only Vietnamese national park bordering the tri-junction of Vietnam, Laos, and Cambodia, uniting diverse forest types and high concentrations of threatened large mammals."
          },
          {
              "question": "When is the best time to visit Chu Mom Ray National Park?",
              "answer": "The Central Highlands dry season from November to April offers clear trails for forest trekking, waterfall viewing, and visiting the wildlife rescue center."
          }
      ],
      "tags": [
          "Chu Mom Ray NP",
          "ASEAN Heritage Park",
          "Kon Tum",
          "Central Highlands",
          "Wildlife corridor"
      ]
  },
  "forest-24": {
      "common_name": "Vu Quang National Park (ASEAN Heritage Park & Birthplace of the Saola)",
      "aliases": [
          "Vu Quang NP",
          "Ha Tinh Rainforest",
          "Saola Discovery Sanctuary"
      ],
      "description": "Covering 55,029 ha in the Northern Truong Son range of Ha Tinh, Vu Quang National Park made zoological history in 1992 with the discovery of the Saola (Pseudoryx nghetinhensis) and Giant Muntjac (Muntiacus vuquangensis). Designated an ASEAN Heritage Park in 2019, it safeguards primeval watershed forests along the Ngan Truoi – Ngan Sau basin.",
      "growth_time": "Ancient Northern Truong Son primeval rainforest watershed",
      "quick_answer": "Vu Quang National Park covers 55,029 ha in Ha Tinh as an ASEAN Heritage Park (2019), famed for the landmark 1992 discovery of the Saola and Giant Muntjac in the Northern Truong Son range. Home to 1,820+ plant species and 94 mammal species, dry months from March to August are best for visiting.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Conduct SMART patrols and snare removal for Truong Son ungulates",
              "instruction": "Coordinate rangers and dedicated snare-removal teams year-round to protect endemic ungulates including Saola and Giant Muntjac."
          },
          {
              "step": 2,
              "title": "Conserve endemic Northern Truong Son flora and medicinal plants",
              "instruction": "Protect newly described endemics such as Camellia vuquangensis, wild orchids, and highland Fokienia conifers above 1,000m elevation."
          },
          {
              "step": 3,
              "title": "Regulate watershed flows for the Ngan Truoi – Cam Trang reservoir",
              "instruction": "Maintain over 90% natural forest cover to prevent erosion, stabilize irrigation supply, and buffer Ha Tinh lowlands against flash floods."
          },
          {
              "step": 4,
              "title": "Support buffer-zone livelihoods and conservation education",
              "instruction": "Promote organic Vu Quang citrus, sustainable forest beekeeping, and school biodiversity programs across buffer communities."
          }
      ],
      "faqs": [
          {
              "question": "Why is Vu Quang National Park globally famous in biological science?",
              "answer": "In 1992, Vietnamese scientists and WWF discovered the Saola (Pseudoryx nghetinhensis) here — the first large mammal new to science in over 50 years, followed by the Giant Muntjac."
          },
          {
              "question": "Is Ngan Truoi Lake connected to the Vu Quang National Park ecosystem?",
              "answer": "Yes, Ngan Truoi reservoir borders the park's primeval core forest, forming a dramatic mountain-lake landscape and vital irrigation watershed for Ha Tinh."
          }
      ],
      "tags": [
          "Vu Quang NP",
          "ASEAN Heritage Park",
          "Saola",
          "Ha Tinh",
          "Northern Truong Son"
      ]
  },
  "forest-25": {
      "common_name": "Kon Ka Kinh National Park (ASEAN Heritage Park & Kon Ha Nung UNESCO Core)",
      "aliases": [
          "Kon Ka Kinh NP",
          "Roof of Gia Lai",
          "Kon Ha Nung Biosphere"
      ],
      "description": "Covering 41,780 ha in Gia Lai around the 1,748m Kon Ka Kinh peak, Kon Ka Kinh National Park is an ASEAN Heritage Park (2003) and the primary core zone of the UNESCO Kon Ha Nung Plateau Biosphere Reserve (2021). It protects unique broadleaf–conifer Fokienia forests, Grey-shanked Doucs, and the endemic Chestnut-eared Laughingthrush.",
      "growth_time": "Subtropical montane mixed broadleaf–conifer forest formed over millennia",
      "quick_answer": "Kon Ka Kinh National Park spans 41,780 ha in Gia Lai (peak 1,748m) as an ASEAN Heritage Park (2003) and core zone of the UNESCO Kon Ha Nung Biosphere Reserve (2021). It shelters critically endangered Grey-shanked Doucs and the endemic Chestnut-eared Laughingthrush; November to April is best to visit.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Protect a global stronghold of the Grey-shanked Douc (Pygathrix cinerea)",
              "instruction": "Maintain camera-trap monitoring and unbroken forest canopies essential for critically endangered Grey-shanked Douc troops."
          },
          {
              "step": 2,
              "title": "Preserve Vietnam's rare montane broadleaf–conifer mixed forest",
              "instruction": "Strictly prohibit logging of ancient Fokienia hodginsii and Dalbergia trees between 1,200m and 1,748m that regulate the Ba River headwaters."
          },
          {
              "step": 3,
              "title": "Conserve endemic Central Highlands montane birdlife",
              "instruction": "Manage low-impact birdwatching trails to safeguard nesting habitats of the endemic Chestnut-eared Laughingthrush (Ianthocincla konkakinhensis)."
          },
          {
              "step": 4,
              "title": "Build green livelihoods with indigenous Ba Na buffer communities",
              "instruction": "Combine PFES payments, shade-grown medicinal plants, and Ba Na cultural ecotourism to sustain long-term forest stewardship."
          }
      ],
      "faqs": [
          {
              "question": "What role does Kon Ka Kinh play in the UNESCO Kon Ha Nung Biosphere Reserve?",
              "answer": "Together with Kon Chu Rang Nature Reserve, Kon Ka Kinh forms the strictly protected core zone of the 413,000+ ha Kon Ha Nung Plateau Biosphere Reserve designated by UNESCO in 2021."
          },
          {
              "question": "Where else does the Chestnut-eared Laughingthrush live?",
              "answer": "First described from Kon Ka Kinh in 1999, Ianthocincla konkakinhensis is a range-restricted endemic confined to a few high mountain massifs in Vietnam's Northern Central Highlands."
          }
      ],
      "tags": [
          "Kon Ka Kinh NP",
          "Kon Ha Nung",
          "UNESCO Biosphere",
          "Grey-shanked Douc",
          "Gia Lai"
      ]
  },
  "forest-26": {
      "common_name": "Pu Luong Nature Reserve (Limestone Karst Forest & Terraced Valleys)",
      "aliases": [
          "Pu Luong Reserve",
          "Pu Luong Thanh Hoa",
          "Karst Valley Sanctuary"
      ],
      "description": "Spanning 17,662 ha across Ba Thuoc and Quan Hoa (Thanh Hoa), Pu Luong Nature Reserve (established 1999) safeguards the largest lowland-to-montane limestone karst forest in North-Central Vietnam, forming a biodiversity corridor with Cuc Phuong. Famous for its 1,700m peak and terraced valleys, it shelters the critically endangered Delacour's langur.",
      "growth_time": "Ancient limestone karst forest and centuries-old terraced valleys",
      "quick_answer": "Pu Luong Nature Reserve covers 17,662 ha in Thanh Hoa, protecting primeval limestone karst forest linked ecologically to Cuc Phuong National Park and sheltering the endemic Delacour's langur. The most scenic periods for ecotourism are the golden rice harvests in May–June and September–October.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Maintain the Pu Luong – Ngoc Son – Cuc Phuong karst corridor",
              "instruction": "Keep northwestern limestone forest corridors connected to ensure genetic exchange for endangered karst primates and endemic flora."
          },
          {
              "step": 2,
              "title": "Protect primary karst canopy and Kho Muong bat caves",
              "instruction": "Regulate cave visitor numbers and strictly ban logging of ironwood (Excentrodendron tonkinense), poaching, and stalactite damage."
          },
          {
              "step": 3,
              "title": "Advance Thai and Muong community-based ecotourism",
              "instruction": "Encourage low-impact bamboo stilt ecolodges, traditional waterwheels, and heritage terraced rice landscapes."
          },
          {
              "step": 4,
              "title": "Support buffer-zone organic agroforestry",
              "instruction": "Develop heirloom upland sticky rice, Co Lung duck, sustainable bamboo shoots, and medicinal herbs to protect core forest boundaries."
          }
      ],
      "faqs": [
          {
              "question": "Is Pu Luong ecologically connected to Cuc Phuong National Park?",
              "answer": "Yes, Pu Luong sits along the same northwest limestone karst belt stretching through Ngoc Son – Ngo Luong to Cuc Phuong, forming a vital northern karst conservation corridor."
          },
          {
              "question": "When is the best time to see Pu Luong's terraced fields and Hieu Waterfall?",
              "answer": "Late May to early June and late September to October coincide with golden rice harvests, mild weather, and clear flowing streams at Hieu Waterfall."
          }
      ],
      "tags": [
          "Pu Luong",
          "Thanh Hoa",
          "Limestone karst",
          "Delacour's langur",
          "Ecotourism"
      ]
  },
  "forest-27": {
      "common_name": "Dong Nai Culture and Nature Reserve (Ma Da Forest & Tri An Lake UNESCO Core)",
      "aliases": [
          "Dong Nai Reserve",
          "Ma Da Forest",
          "Dong Nai Biosphere",
          "Tri An Lake"
      ],
      "description": "Spanning 100,571 ha (68,051 ha of Ma Da forest and 32,520 ha of Tri An Reservoir), Dong Nai Culture and Nature Reserve joins Cat Tien National Park as the core zone of the UNESCO Dong Nai World Biosphere Reserve (2011). It is one of Vietnam's last strongholds for wild Asian elephants alongside over 1,500 plant species.",
      "growth_time": "Lowland dipterocarp rainforest and Tri An freshwater wetland",
      "quick_answer": "Dong Nai Culture and Nature Reserve spans 100,571 ha (including Ma Da forest and 32,520 ha of Tri An Lake) as a core zone of the UNESCO Dong Nai World Biosphere Reserve (2011). It protects wild Asian elephants, gaur, and lowland dipterocarp forests; December to April is ideal for visiting.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Maintain soft electric fences to protect Asian elephant corridors",
              "instruction": "Operate safe solar-powered electric fencing and rapid-response teams to prevent human–elephant conflict along buffer farmlands."
          },
          {
              "step": 2,
              "title": "Safeguard the Ma Da dipterocarp core linked to Cat Tien",
              "instruction": "Preserve contiguous lowland Dipterocarpus and Hopea forest corridors while strictly preventing land conversion and unmanaged road cuts."
          },
          {
              "step": 3,
              "title": "Manage Tri An Reservoir water quality and fisheries sustainably",
              "instruction": "Enforce seasonal spawning closures and pollution controls to protect drinking water for millions across Dong Nai, Binh Duong, and Ho Chi Minh City."
          },
          {
              "step": 4,
              "title": "Pair War Zone D heritage with low-emission forest ecotourism",
              "instruction": "Promote guided cycling through Ma Da forest, heritage visits, and hands-on biodiversity education for students."
          }
      ],
      "faqs": [
          {
              "question": "How is Dong Nai Nature Reserve connected to Cat Tien National Park?",
              "answer": "Both sit adjacent to each other and jointly form the 171,759 ha core conservation zone of the UNESCO Dong Nai World Biosphere Reserve designated in 2011."
          },
          {
              "question": "Is Tri An Reservoir part of the reserve?",
              "answer": "Yes, over 32,520 ha of Tri An Lake and its forested islands (including O Island and Dong Truong Island) are an integral wetland component of the reserve."
          }
      ],
      "tags": [
          "Dong Nai Reserve",
          "Ma Da Forest",
          "Tri An Lake",
          "UNESCO Biosphere",
          "Asian Elephant"
      ]
  },
  "forest-28": {
      "common_name": "Son Tra Nature Reserve (Da Nang Coastal Forest & Red-shanked Douc Stronghold)",
      "aliases": [
          "Son Tra Peninsula",
          "Son Tra Reserve",
          "Red-shanked Douc Sanctuary"
      ],
      "description": "Covering 4,370 ha right inside Da Nang City, Son Tra Nature Reserve is a rare urban coastal-mountain tropical forest. Acting as Da Nang's green lung and storm shield, it protects over 1,000 plant species, coastal coral reefs, and one of the world's most accessible wild populations of the critically endangered Red-shanked Douc langur (Pygathrix nemaeus).",
      "growth_time": "Coastal peninsula tropical forest with 800-year heritage banyan trees",
      "quick_answer": "Son Tra Nature Reserve covers 4,370 ha in Da Nang as a rare coastal-mountain tropical forest harboring critically endangered Red-shanked Douc langurs and over 1,000 plant species. The dry season from March to August offers the best visibility for responsible wildlife viewing.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Protect forest canopies and wildlife crossings for Red-shanked Doucs",
              "instruction": "Maintain unbroken natural forest cover and safe arboreal crossing points so langur troops can forage safely across patrol roads."
          },
          {
              "step": 2,
              "title": "Practice ethical wildlife viewing with binoculars",
              "instruction": "Observe from at least 30–50m away, wear muted colors, keep silent, avoid drones near troops, and never feed wild monkeys."
          },
          {
              "step": 3,
              "title": "Safeguard coastal coral reefs and seagrass beds",
              "instruction": "Eliminate marine plastic waste and prohibit illegal coral harvesting around Bai Nam, Bai Rang, and Hon Sup."
          },
          {
              "step": 4,
              "title": "Engage citizens in urban forest conservation",
              "instruction": "Collaborate with local conservation groups to run public wildlife education walks that build long-term civic stewardship in Da Nang."
          }
      ],
      "faqs": [
          {
              "question": "Why is the Red-shanked Douc called the 'Queen of Primates'?",
              "answer": "Pygathrix nemaeus displays vivid five-colored fur and is listed as Critically Endangered (IUCN CR); Son Tra is one of the very few places on Earth where it can be observed near a major city."
          },
          {
              "question": "Why is feeding wild macaques strictly prohibited on Son Tra Peninsula?",
              "answer": "Feeding processed food destroys natural foraging instincts, draws monkeys onto steep roads where traffic accidents occur, increases aggression, and risks disease transmission."
          }
      ],
      "tags": [
          "Son Tra Peninsula",
          "Red-shanked Douc",
          "Da Nang",
          "Primate conservation",
          "Coastal forest"
      ]
  },
  "forest-29": {
      "common_name": "Van Long Wetland Nature Reserve (Vietnam's 9th Ramsar Site & Delacour's Langur)",
      "aliases": [
          "Van Long Wetland",
          "Van Long Ramsar Site",
          "Waveless Bay Ninh Binh"
      ],
      "description": "Spanning 2,484 ha in Gia Vien (Ninh Binh), Van Long is the largest inland karst wetland nature reserve in the Red River Delta and Vietnam's 9th Ramsar Wetland of International Importance (2019, Site #2360). Known as the 'waveless bay', its sheer limestone cliffs harbor the world's largest viable wild population of Delacour's langur (Trachypithecus delacouri).",
      "growth_time": "Inland limestone karst wetland formed along the Day River dike system",
      "quick_answer": "Van Long Wetland Nature Reserve spans 2,484 ha in Ninh Binh as Vietnam's 9th Ramsar Wetland (2019) and the largest inland karst wetland in the Northern Delta. It protects the world's largest wild population of endemic Delacour's langurs; November–April (migratory birds) and May–June (lotus) are best.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Keep ecotourism 100% engine-free with hand-rowed sampans",
              "instruction": "Operate quiet locally rowed bamboo boats so mirror-still waters remain undisturbed for waterbirds and cliff-dwelling langurs."
          },
          {
              "step": 2,
              "title": "Monitor and safeguard the world's largest Delacour's langur population",
              "instruction": "Partner rangers, primate conservation NGOs, and seven buffer communes to stop poaching and prevent limestone quarrying near core cliffs."
          },
          {
              "step": 3,
              "title": "Control invasive aquatic weeds and regulate marsh water levels",
              "instruction": "Periodically clear water hyacinth and manage hydrology to sustain submerged aquatic vegetation feeding thousands of migratory waterbirds."
          },
          {
              "step": 4,
              "title": "Share Ramsar ecotourism benefits equitably with local households",
              "instruction": "Connect boat-rowing cooperatives, traditional embroidery crafts, and clean buffer-zone agriculture to long-term wetland stewardship."
          }
      ],
      "faqs": [
          {
              "question": "Why is Van Long called the 'Waveless Bay' and designated a Ramsar Site?",
              "answer": "Sheltered by dikes and limestone peaks, its still surface reflects cliffs like a giant mirror; Ramsar designated it Vietnam's 9th international wetland in 2019 for its karst wetland ecology and Delacour's langur stronghold."
          },
          {
              "question": "What time of day is best to spot Delacour's langurs at Van Long?",
              "answer": "Between 3:30 PM and 5:30 PM, troops frequently descend onto lower limestone ledges near the water to forage before roosting, visible via binoculars from quiet rowboats."
          }
      ],
      "tags": [
          "Van Long Wetland",
          "Ramsar Site",
          "Ninh Binh",
          "Delacour's langur",
          "Karst wetland"
      ]
  },
  "forest-30": {
      "common_name": "Lang Sen Wetland Reserve (Vietnam's 7th Ramsar Site & Dong Thap Muoi Melaleuca)",
      "aliases": [
          "Lang Sen Reserve",
          "Lang Sen Ramsar Site",
          "Miniature Dong Thap Muoi"
      ],
      "description": "Covering 5,030 ha in Tan Hung (Long An), Lang Sen Wetland Reserve was designated Vietnam's 7th Ramsar Wetland of International Importance in 2015 (Site #2227). Preserving the original character of Dong Thap Muoi, it combines Melaleuca forests, ancient riverbeds, lotus swamps, seasonal sedge grasslands, wild rice (Oryza rufipogon), and vital habitat for the Sarus crane.",
      "growth_time": "Seasonally inundated acid-sulfate Melaleuca wetland of Dong Thap Muoi",
      "quick_answer": "Lang Sen Wetland Reserve covers 5,030 ha in Long An as Vietnam's 7th Ramsar Site (2015), preserving pristine Dong Thap Muoi Melaleuca forests, seasonal grasslands, native wild rice, and Sarus crane habitat. The Mekong flood season from August to November is its most vibrant period.",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Regulate hydrology to mirror natural Mekong flood–dry cycles",
              "instruction": "Operate sluice gates to welcome nutrient-rich floodwaters and wild fish in August–November while draining seasonally to regenerate Eleocharis tubers for cranes."
          },
          {
              "step": 2,
              "title": "Conserve wild rice (Oryza rufipogon) and native Melaleuca stands",
              "instruction": "Protect native wild rice populations carrying vital flood- and acid-sulfate-tolerance genes for climate-resilient rice breeding."
          },
          {
              "step": 3,
              "title": "Prevent dry-season peat fires and invasive Mimosa pigra spread",
              "instruction": "Maintain 24/7 dry-season fire watchtowers, firebreaks, and manual removal of invasive giant sensitive plant across grasslands."
          },
          {
              "step": 4,
              "title": "Promote nature-based flood-season livelihoods in Tan Hung",
              "instruction": "Support rice–fish models, Melaleuca blossom honey, sustainable lotus harvesting, and low-impact wetland ecotourism."
          }
      ],
      "faqs": [
          {
              "question": "How does Lang Sen differ from Tram Chim National Park?",
              "answer": "Both are flagship Dong Thap Muoi Ramsar sites, but Lang Sen features intact ancient river channels, expansive wild lotus swamps, rich wild rice stands, and lower mass-tourism pressure."
          },
          {
              "question": "Why are wild rice populations in Lang Sen scientifically important?",
              "answer": "Oryza rufipogon is the wild ancestor of cultivated Asian rice and holds valuable genetic traits for pest resistance, acid-sulfate tolerance, and deep-flood adaptation."
          }
      ],
      "tags": [
          "Lang Sen",
          "Ramsar Site",
          "Long An",
          "Dong Thap Muoi",
          "Sarus crane",
          "Melaleuca forest"
      ]
  },
  // === ENDEMIC BATCH 6 (endemic-58..67) ===
  "endemic-58": {
      "common_name": "Lovely Vietnamese Dendrobium (Dendrobium amabile)",
      "aliases": [
          "Kieu Tim orchid",
          "Lovely dendrobium"
      ],
      "description": "One of Vietnam’s most celebrated native orchids, endemic to central Vietnam and the Central Highlands (originally published by J. de Loureiro in 1790 in Flora Cochinchinensis). Produces cascading pendulous trusses of luminous rose-lilac blossoms with a rich golden-orange throat; CITES Appendix II listed.",
      "quick_answer": "Dendrobium amabile (Kieu Tim) is an iconic orchid endemic to central Vietnam and the Central Highlands (400–1,400 m elevation), producing cascading rose-lilac clusters with golden-orange throats in April–June. CITES Appendix II protected; grow only legal nursery stock.",
      "growth_time": "Perennial cane orchid; blooms April–June",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Choose lab-raised or nursery-divided plants",
              "instruction": "Widely propagated in nurseries; never buy wild-stripped central Vietnam plants."
          },
          {
              "step": 2,
              "title": "Pot in airy medium bark and charcoal",
              "instruction": "Provide 50–60% filtered sun and rapid drainage."
          },
          {
              "step": 3,
              "title": "Give a drier bright winter rest",
              "instruction": "Reduce watering mildly from December to February to trigger abundant spring flower trusses."
          }
      ],
      "faqs": [
          {
              "question": "Is Dendrobium amabile suitable for city balconies?",
              "answer": "Yes—nursery-acclimated plants thrive on breezy balconies with 3–4 hours of morning light."
          },
          {
              "question": "How does it differ from Dendrobium thyrsiflorum?",
              "answer": "D. amabile has rose-lilac tinted petals and angled canes, whereas D. thyrsiflorum has pure white petals."
          }
      ],
      "tags": [
          "VN endemic",
          "Dendrobium",
          "Kieu Tim",
          "CITES II",
          "Orchidaceae"
      ]
  },
  "endemic-59": {
      "common_name": "Sander Cymbidium Orchid (Cymbidium sanderae)",
      "aliases": [
          "Sander cymbidium",
          "Da Lat crimson-lip cymbidium"
      ],
      "description": "A legendary highland orchid 100% endemic to the Da Lat Plateau (Lam Dong, Vietnam), collected by Wilhelm Micholitz in 1904 and published in 1905. Luminous waxy white petals contrast dramatically with bold deep crimson-magenta bars on the lip—a foundational parent of modern hybrid Cymbidiums.",
      "quick_answer": "Cymbidium sanderae is strictly endemic to Da Lat highland forests (1,200–1,600 m), celebrated since 1904 for waxy white petals and bold crimson lip bars. CITES Appendix II protected; grow only legal lab-propagated stock.",
      "growth_time": "Perennial highland orchid; spring blooming (Feb–Apr)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Select legal mericlones or nursery divisions",
              "instruction": "Never acquire wild-collected plants from Lam Dong."
          },
          {
              "step": 2,
              "title": "Provide cool highland nights (14–22°C)",
              "instruction": "Day–night temperature drops trigger reliable spring spikes."
          },
          {
              "step": 3,
              "title": "Pot in airy medium bark under 50–60% light",
              "instruction": "Keep roots well-aerated and ease nitrogen before blooming."
          }
      ],
      "faqs": [
          {
              "question": "How does it differ from Cymbidium erythrostylum?",
              "answer": "C. sanderae blooms in spring with bold crimson lip bars, while C. erythrostylum blooms in autumn with a vivid red column."
          },
          {
              "question": "Who does \"sanderae\" honor?",
              "answer": "It honors the historic Sander & Sons nursery, which sponsored the 1904 expedition."
          }
      ],
      "tags": [
          "VN endemic",
          "Cymbidium",
          "Da Lat",
          "CITES II",
          "Orchidaceae"
      ]
  },
  "endemic-60": {
      "common_name": "Phan Golden Camellia (Camellia phanii)",
      "aliases": [
          "Tam Dao Phan camellia",
          "Phan yellow camellia"
      ],
      "description": "A golden camellia 100% endemic to Tam Dao National Park (northern Vietnam), published in 2007 by Naotoshi Hakoda and Tran Ninh honoring Vietnamese botanist Prof. Phan Ke Loc. Bears glossy oblong-elliptic leaves and luminous waxy golden-yellow blooms in misty northern mountain winters.",
      "quick_answer": "Camellia phanii is strictly endemic to Tam Dao National Park (400–1,000 m elevation), published in 2007. Cold-hardy in northern winters with bright golden blooms from November to February; grow only legal nursery cuttings.",
      "growth_time": "Evergreen montane understory shrub",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Select legal buffer-zone nursery cuttings",
              "instruction": "Never collect wild plants inside Tam Dao National Park."
          },
          {
              "step": 2,
              "title": "Provide 50–60% shade from summer midday sun",
              "instruction": "Cold-tolerant in winter yet requires filtered light during hot summers."
          },
          {
              "step": 3,
              "title": "Use acidic airy loam-humus media (pH 5.0–5.8)",
              "instruction": "Ensure brisk drainage with steady moderate moisture."
          }
      ],
      "faqs": [
          {
              "question": "How does it differ from Camellia tamdaoensis?",
              "answer": "Both are Tam Dao endemics separated by leaf dimensions, ovary indumentum, and stamen structure."
          },
          {
              "question": "Can it grow in northern midlands?",
              "answer": "Yes—legally propagated stock adapts well with 50–60% shade and airy acidic soil."
          }
      ],
      "tags": [
          "VN endemic",
          "Golden camellia",
          "Tam Dao",
          "Theaceae"
      ]
  },
  "endemic-61": {
      "common_name": "Son Thai Golden Camellia (Camellia sonthaiensis)",
      "aliases": [
          "Son Thai yellow camellia",
          "Khanh Hoa golden camellia"
      ],
      "description": "A golden camellia 100% endemic to Khanh Hoa Province (Son Thai, Khanh Vinh District along the humid mountain corridor linking Nha Trang and Da Lat), published in 2015 by Luu Hong Truong, Luong Van Dung et al. Thrives beneath humid montane forests with luminous waxy yellow flowers.",
      "quick_answer": "Camellia sonthaiensis is strictly endemic to Son Thai montane forests (Khanh Hoa, 500–1,000 m), published in 2015. Requires watershed forest protection and legal nursery propagation only.",
      "growth_time": "Evergreen understory small tree",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Safeguard Khanh Vinh watershed forests",
              "instruction": "Never collect wild plants along the Son Thai – Khanh Le corridor."
          },
          {
              "step": 2,
              "title": "Maintain 50–65% shade and humid airflow",
              "instruction": "Mimic cool humid coastal mountain understories."
          },
          {
              "step": 3,
              "title": "Grow in acidic airy leaf-mold substrate",
              "instruction": "Use light loam, leaf mold, and fine bark (pH 5.0–5.8)."
          }
      ],
      "faqs": [
          {
              "question": "Where was Camellia sonthaiensis discovered?",
              "answer": "In Son Thai Commune, Khanh Vinh District, Khanh Hoa Province, published in Annales Botanici Fennici in 2015."
          },
          {
              "question": "Are there other endemic golden camellias in Khanh Hoa?",
              "answer": "Yes—Camellia krempfii from Hon Ba Nature Reserve (endemic-44)."
          }
      ],
      "tags": [
          "VN endemic",
          "Golden camellia",
          "Khanh Hoa",
          "Theaceae"
      ]
  },
  "endemic-62": {
      "common_name": "Pu Hoat Golden Camellia (Camellia puhoatensis)",
      "aliases": [
          "Pu Hoat yellow camellia",
          "Nghe An golden camellia"
      ],
      "description": "A golden camellia 100% endemic to Pu Hoat Nature Reserve (Que Phong District, Nghe An Province, within the Western Nghe An UNESCO Biosphere Reserve), published in 2017 by Ly Ngoc Sam, Luong Van Dung et al. A flagship endemic of north-central Vietnam’s montane forests.",
      "quick_answer": "Camellia puhoatensis is strictly endemic to Pu Hoat Nature Reserve (Nghe An, 400–1,000 m), published in 2017. Protected inside the Western Nghe An UNESCO Biosphere Reserve; grow only legal nursery cuttings.",
      "growth_time": "Evergreen understory shrub",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Refuse wild-harvested Pu Hoat plants",
              "instruction": "Source cuttings solely from authorized local conservation nurseries."
          },
          {
              "step": 2,
              "title": "Shade 50–65% against dry summer winds",
              "instruction": "Mulch root zones and shelter from hot Foehn winds."
          },
          {
              "step": 3,
              "title": "Grow in acidic humus-rich well-drained soil",
              "instruction": "Use aerated loam with leaf mold (pH 5.0–5.8)."
          }
      ],
      "faqs": [
          {
              "question": "Is it inside a UNESCO Biosphere Reserve?",
              "answer": "Yes—Pu Hoat Nature Reserve is a core zone of the Western Nghe An Biosphere Reserve."
          },
          {
              "question": "What other Nghe An endemic is featured?",
              "answer": "See Rhapis puhuongensis (endemic-37) from Pu Huong Nature Reserve."
          }
      ],
      "tags": [
          "VN endemic",
          "Golden camellia",
          "Pu Hoat",
          "Nghe An",
          "Theaceae"
      ]
  },
  "endemic-63": {
      "common_name": "Vietnamese Giant Elephant Ear (Alocasia vietnamensis)",
      "aliases": [
          "Vietnamese alocasia",
          "Ruffled leaf alocasia"
      ],
      "description": "A dramatic ornamental aroid 100% endemic to central Vietnam rainforests, published in 2013 by Vietnamese aroid specialist Nguyen Van Du and R. de Kok. Prized globally among aroid collectors for large glossy dark-green sagittate leaves with deeply ruffled wavy margins and bold pale veins.",
      "quick_answer": "Alocasia vietnamensis is an ornamental elephant-ear aroid strictly endemic to central Vietnam rainforests (100–700 m), published in 2013. Famous for glossy ruffled arrow-shaped leaves; easily grown from legal corms (sap contains irritating calcium oxalate—do not ingest).",
      "growth_time": "Perennial corm-forming aroid; matures in 6–12 months",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Source legal nursery corms or divisions",
              "instruction": "Never dig wild tubers from central Vietnam forests."
          },
          {
              "step": 2,
              "title": "Use chunky airy aroid mix",
              "instruction": "Blend 40% pine bark, 25% perlite/pumice, 25% coco chunks, and 10% worm castings (pH 5.8–6.5)."
          },
          {
              "step": 3,
              "title": "Grow in 50–60% bright shade & handle sap safely",
              "instruction": "Wear gloves when pruning—sap contains calcium oxalate crystals irritating to skin and pets."
          }
      ],
      "faqs": [
          {
              "question": "Is Alocasia vietnamensis toxic if ingested?",
              "answer": "Yes—like all Alocasia species, calcium oxalate crystals irritate skin and mouths; keep away from children and pets."
          },
          {
              "question": "How do I propagate it at home?",
              "answer": "Sprout harvested underground corms in damp sphagnum moss inside a bright clear container (3–5 weeks)."
          }
      ],
      "tags": [
          "VN endemic",
          "Alocasia",
          "Aroids",
          "Central Vietnam",
          "Araceae"
      ]
  },
  "endemic-64": {
      "common_name": "Ta Dung Begonia (Begonia tadungensis)",
      "aliases": [
          "Dak Nong begonia",
          "Ta Dung forest begonia"
      ],
      "description": "A shade-loving forest begonia 100% endemic to Ta Dung National Park (Dak Nong Province, Central Highlands of Vietnam), described by Vietnamese botanist Do Van Truong. Clings to mossy streamside rocks beneath highland cloud forests with glossy dark-green red-backed leaves and delicate pale pink-to-white blossoms.",
      "quick_answer": "Begonia tadungensis is strictly endemic to mossy streamside rocks in Ta Dung National Park (Dak Nong, 900–1,500 m elevation). Strictly protected inside Ta Dung National Park.",
      "growth_time": "Perennial cloud-forest understory herb",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Protect Ta Dung streamside microhabitats",
              "instruction": "Never collect wild plants or leaves inside Ta Dung National Park."
          },
          {
              "step": 2,
              "title": "Research ex-situ conservation in cool terrariums",
              "instruction": "Permitted institutions maintain stock at 18–25°C, 75–85% RH in airy sphagnum-perlite media."
          },
          {
              "step": 3,
              "title": "Avoid direct sun and waterlogged roots",
              "instruction": "Provide dim filtered light and light even moisture."
          }
      ],
      "faqs": [
          {
              "question": "Where is Ta Dung National Park?",
              "answer": "Located in Dak Nong Province in the southern Central Highlands, featuring misty montane forests up to nearly 2,000 m."
          },
          {
              "question": "How does it differ from Begonia melanobullata?",
              "answer": "B. tadungensis has smooth glossy leaves on acidic highland streamside rocks, whereas B. melanobullata has black-spiked leaves on northern karst limestone."
          }
      ],
      "tags": [
          "VN endemic",
          "Begonia",
          "Ta Dung",
          "Dak Nong",
          "Begoniaceae"
      ]
  },
  "endemic-65": {
      "common_name": "Hanh Wax Plant (Hoya hanhiae)",
      "aliases": [
          "Hanh hoya",
          "Central Vietnam wax plant"
      ],
      "description": "A stunning epiphytic wax plant 100% endemic to central Vietnam humid forests, published in 2012 by Pham Van The and Leonid Averyanov. Produces hemispherical umbels of velvety star-shaped pale-pink to creamy-white blossoms surrounding a jewel-like ruby-red corona; easily propagated from legal cuttings.",
      "quick_answer": "Hoya hanhiae is an epiphytic wax vine strictly endemic to central Vietnam (200–900 m), published in 2012. Famous for fragrant velvety pink-white umbels with a ruby-red corona; thrives in hanging balcony pots from legal cuttings.",
      "growth_time": "Perennial succulent vine; blooms spring–autumn",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Acquire legal nursery stem cuttings",
              "instruction": "Widely propagated by Hoya growers; never collect wild forest vines."
          },
          {
              "step": 2,
              "title": "Pot in ultra-chunky hanging basket media",
              "instruction": "Mix fine bark, coco husk chips, and perlite (4:4:2, pH 6.0–6.8) for fast drainage."
          },
          {
              "step": 3,
              "title": "Give 3–4h morning sun & never cut old peduncles",
              "instruction": "Leave bare flower spurs intact after blooming—future umbels rebloom from the exact same peduncle."
          }
      ],
      "faqs": [
          {
              "question": "How does it differ from Hoya lockii?",
              "answer": "Hoya lockii has reflexed pure-white flowers on shrubby stems, while Hoya hanhiae is a trailing vine with velvety pink-white blooms and a ruby-red center."
          },
          {
              "question": "Why keep bare flower peduncles?",
              "answer": "Hoyas repeatedly rebloom from the same peduncles over multiple seasons."
          }
      ],
      "tags": [
          "VN endemic",
          "Hoya",
          "Wax plant",
          "Balcony",
          "Apocynaceae"
      ]
  },
  "endemic-66": {
      "common_name": "Xuan Son Cast-Iron Plant (Aspidistra xuansonensis)",
      "aliases": [
          "Xuan Son aspidistra",
          "Phu Tho cast-iron plant"
      ],
      "description": "A shade-tolerant cast-iron plant 100% endemic to Xuan Son National Park (Phu Tho Province, northern Vietnam), described by botanist Nikolay Vislobokov in 2016. Forms lush dark-green lanceolate foliage in deep limestone forest shade and produces intriguing purple-maroon star-lobed ground-level blossoms.",
      "quick_answer": "Aspidistra xuansonensis is a shade-loving rhizomatous plant strictly endemic to Xuan Son National Park (Phu Tho, 300–700 m), published in 2016. Noted for purple-maroon star-shaped flowers emerging right at the mossy soil surface.",
      "growth_time": "Long-lived deep-shade perennial",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Protect wild stands in Xuan Son National Park",
              "instruction": "Never dig wild rhizomes inside Xuan Son protected limestone forests."
          },
          {
              "step": 2,
              "title": "Grow legal divisions in deep indoor shade",
              "instruction": "Thrives in low light with airy humus-rich soil (pH 6.2–7.2) and moderate watering."
          },
          {
              "step": 3,
              "title": "Keep rhizome crown unburied for ground-level blooms",
              "instruction": "Avoid heavy gravel mulch so purple-maroon flowers can emerge cleanly at soil level."
          }
      ],
      "faqs": [
          {
              "question": "Why does Vietnam have so many localized endemic Aspidistra species?",
              "answer": "Ground-level flowers and short-range seed dispersal isolate populations on separate limestone massifs, driving high local endemism."
          },
          {
              "question": "What other Phu Tho endemic is featured?",
              "answer": "See Cycas fugax (endemic-38), the Critically Endangered Phu Tho subterranean cycad."
          }
      ],
      "tags": [
          "VN endemic",
          "Aspidistra",
          "Xuan Son",
          "Phu Tho",
          "Asparagaceae"
      ]
  },
  "endemic-67": {
      "common_name": "Bidoup Mountain Fan Palm (Licuala bidoupensis)",
      "aliases": [
          "Bidoup licuala",
          "Highland fan palm"
      ],
      "description": "A compact montane understory fan palm 100% endemic to Bidoup–Nui Ba National Park (Lam Dong, Central Highlands of Vietnam), published in 2008 by Andrew Henderson, Ninh Khac Ban, and Nguyen Quoc Dung. Bears circular deeply pleated glossy dark-green palmate leaves adapted to cool misty highland cloud forests.",
      "quick_answer": "Licuala bidoupensis is a cool-adapted understory fan palm strictly endemic to Bidoup–Nui Ba National Park (Lam Dong, 1,400–1,800 m), published in 2008. Strictly protected inside the Langbiang UNESCO Biosphere Reserve.",
      "growth_time": "Slow-growing montane fan palm (1–2 m)",
      "how_to_grow_steps": [
          {
              "step": 1,
              "title": "Protect Bidoup cloud-forest understories",
              "instruction": "Never dig wild palms or cut fronds inside Bidoup–Nui Ba National Park."
          },
          {
              "step": 2,
              "title": "Distinguish from Licuala robinsoniana",
              "instruction": "L. bidoupensis inhabits cool 1,400–1,800 m highland cloud forests, whereas L. robinsoniana grows at 100–800 m in Khanh Hoa."
          },
          {
              "step": 3,
              "title": "Highland botanical garden cultivation only",
              "instruction": "Legal seed-grown stock requires cool humid 60–70% shade and acidic humus soil (pH 4.8–5.8)."
          }
      ],
      "faqs": [
          {
              "question": "Who discovered Licuala bidoupensis?",
              "answer": "Andrew Henderson (NYBG), Ninh Khac Ban, and Nguyen Quoc Dung (IEBR) published it in 2008."
          },
          {
              "question": "What other Bidoup endemics are featured?",
              "answer": "Explore Pinus krempfii (endemic-01), Coelogyne mooreana (endemic-14), and Magnolia bidoupensis (endemic-54)."
          }
      ],
      "tags": [
          "VN endemic",
          "Licuala",
          "Bidoup",
          "Lam Dong",
          "Arecaceae"
      ]
  },
  // === ENDEMIC BATCH 7 (endemic-68..77) ===
  "endemic-68": {
    common_name: "Vietnamese Renanthera Orchid (Renanthera vietnamensis)",
    aliases: ["Vietnamese crimson renanthera", "Northern karst renanthera"],
    growth_time: "Slow-climbing monopodial orchid; branching crimson sprays in late spring to early summer",
    description: "A strictly Vietnam-endemic monopodial orchid (described by L. Averyanov & R. Rice in 2002) native to steep limestone karst cliffs in northern Vietnam (Ha Giang, Cao Bang, Phu Tho). Celebrated for its compact stature and branching sprays of intense crimson-red blossoms; CITES Appendix II listed.",
    quick_answer: "Renanthera vietnamensis is a northern Vietnam limestone-karst endemic orchid (600–1,200 m) bearing intense crimson-red flowers in April–June. CITES Appendix II listed; grow only legally lab-raised stock in bright airy mounts.",
    botanical_details: {
      family: "Orchidaceae (Orchid Family)",
      native_range: "Endemic to Vietnam — northern limestone karst ranges (Ha Giang, Cao Bang, Tuyen Quang, Phu Tho)",
      soil_ph: "Driftwood mount or open slatted basket with coarse pine bark and limestone chips, water pH 6.0–7.0",
      ecological_features: [
        "Formally described by L. Averyanov & R. Rice in 2002 in The Oasis",
        "Compact monopodial stems with thick leathery distichous leaves adapted to exposed karst cliffs",
        "Branching 30–60 cm inflorescences carrying dozens of velvety crimson flowers lasting 4–6 weeks",
        "CITES Appendix II listed; wild populations are narrow and vulnerable to poaching"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Source only legally lab-raised seedlings", instruction: "Never buy wild-collected karst orchids; choose legally propagated asymbiotic seedlings with healthy aerial roots." },
      { step: 2, title: "Mount on driftwood or open airy baskets", instruction: "Provide bright morning-to-midday light (30–40% shade) and brisk airflow so aerial roots dry rapidly between waterings." },
      { step: 3, title: "Feed lightly and offer cool winter nights", instruction: "Apply weak balanced fertilizer weekly during active growth; cooler, slightly drier winter rests trigger rich April–June blooms." }
    ],
    faqs: [
      { question: "How does Renanthera vietnamensis differ from Renanthera coccinea?", answer: "R. vietnamensis is far more compact (typically 30–70 cm instead of 2–3 m), tolerates cooler mountain temperatures, and carries deeper crimson-velvet blossoms." },
      { question: "Can Renanthera vietnamensis grow in southern Vietnam?", answer: "It grows vegetatively in bright breezy mounts, though flowering is sparser without cool winter nights." }
    ],
    seasonality: {
      north: "Native to northern limestone karsts; cool winters promote abundant April–June flowering.",
      central: "Adaptable to breezy foothill gardens with bright morning light, sheltered from hot dry winds.",
      south: "Grows steadily when mounted airily, but benefits from cooler night microclimates to initiate spikes.",
      best_months: [4, 5, 6],
      warning: "CITES Appendix II listed: never harvest wild plants from limestone cliffs."
    },
    tags: ["Vietnam Endemic", "Renanthera", "Karst Orchid", "CITES II", "Orchidaceae"]
  },
  "endemic-69": {
    common_name: "Phan Ke Loc’s Coelogyne (Coelogyne lockii)",
    aliases: ["Lock’s coelogyne", "Northern cloud-forest coelogyne"],
    growth_time: "Perennial pseudobulbous orchid; luminous white blooms with golden-brown lip keels in late winter–spring",
    description: "A strictly Vietnam-endemic highland orchid described by L. Averyanov in 2000 in honor of Vietnamese botanist Prof. Phan Ke Loc. Growing as an epiphyte or lithophyte on mossy cloud-forest trees and limestone outcrops at 1,100–1,600 m in Lao Cai and Ha Giang, it produces luminous ivory-white blossoms accented with warm golden-brown lip keels; CITES Appendix II listed.",
    quick_answer: "Coelogyne lockii is a northern Vietnam cloud-forest endemic orchid (Lao Cai, Ha Giang, 1,100–1,600 m) blooming ivory-white in February–April. CITES Appendix II listed; thrives in cool humid 15–24°C conditions.",
    botanical_details: {
      family: "Orchidaceae (Orchid Family)",
      native_range: "Endemic to Vietnam — montane evergreen and mossy limestone forests of Lao Cai (Sa Pa) and Ha Giang",
      soil_ph: "Fine pine bark mixed with sphagnum moss and perlite for airy moisture retention, pH 5.5–6.2",
      ecological_features: [
        "Described in 2000 in honor of eminent Vietnamese botanist Prof. Phan Ke Loc",
        "Clustered glossy ovoid pseudobulbs each bearing two pleated lance-shaped leaves",
        "Simultaneous late-winter to spring blooms with translucent white tepals and golden-brown lip keels",
        "Highly specialized for cool 1,100–1,600 m cloud forests and sensitive to prolonged lowland heat"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Grow legal nursery stock in cool highland climates", instruction: "Best suited to cool regions such as Da Lat, Sa Pa, Tam Dao, or climate-controlled greenhouses kept below 26°C." },
      { step: 2, title: "Use shallow pots with airy moisture-retentive bark", instruction: "Blend fine pine bark, sphagnum, and pumice; avoid burying pseudobulb bases or disturbing roots frequently." },
      { step: 3, title: "Keep 70–85% humidity with a mild cool rest", instruction: "Water evenly with soft water through summer–autumn, then ease off slightly in cool winter months to initiate flower spikes." }
    ],
    faqs: [
      { question: "Can Coelogyne lockii tolerate hot lowland cities?", answer: "Rarely; prolonged temperatures above 30°C stress pseudobulbs and inhibit flower bud initiation." },
      { question: "Why avoid dividing Coelogyne lockii into tiny pieces?", answer: "Divisions need at least 4–5 mature pseudobulbs linked along the rhizome to re-establish smoothly." }
    ],
    seasonality: {
      north: "Native to high mountains of Lao Cai and Ha Giang; peaks in bloom from February to April.",
      central: "Suitable only for cool highland microclimates above 1,200 m.",
      south: "Unsuitable for hot lowlands; maintain ex situ only in cool highland gardens like Da Lat.",
      best_months: [2, 3, 4],
      warning: "CITES Appendix II listed; do not collect wild orchids from protected cloud forests."
    },
    tags: ["Vietnam Endemic", "Coelogyne", "Cloud Forest", "CITES II", "Orchidaceae"]
  },
  "endemic-70": {
    common_name: "Di Linh Golden Camellia (Camellia dilinhensis)",
    aliases: ["Di Linh yellow camellia", "Lam Dong golden camellia"],
    growth_time: "Evergreen understory woody shrub; bright yellow cupped flowers in late autumn–winter",
    description: "A strictly Vietnam-endemic golden camellia native solely to the Di Linh Plateau in Lam Dong Province (described by Tran Ninh & Luong Van Dung in 2013). Growing in humid evergreen forest understories at 900–1,100 m, it bears luminous cupped yellow blossoms against glossy dark-green serrated foliage. Assessed as Endangered (EN) on the IUCN Red List due to its narrow range and limited natural regeneration.",
    quick_answer: "Camellia dilinhensis is an Endangered (IUCN EN) golden camellia endemic exclusively to the Di Linh Plateau (Lam Dong). It requires shaded humid forest microclimates and acidic humus-rich soil (pH 4.8–5.8).",
    botanical_details: {
      family: "Theaceae (Tea Family)",
      native_range: "Endemic to Vietnam — restricted to evergreen forest remnants of the Di Linh Plateau, Lam Dong Province",
      soil_ph: "Acidic humus-rich basalt or forest loam with strong drainage, pH 4.8–5.8",
      ecological_features: [
        "Described in 2013 by Tran Ninh & Luong Van Dung from Di Linh (Lam Dong)",
        "Assessed as Endangered (EN) on the IUCN Red List due to tiny fragmented range and weak regeneration",
        "Luminous golden-yellow cupped flowers with dense yellow stamens blooming November–February",
        "Glossy dark-green finely serrated evergreen leaves thriving under 50–70% canopy shade"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Use legally propagated nursery cuttings or seedlings", instruction: "Never dig wild shrubs from Di Linh forests; select legally propagated plants established in acidic pots." },
      { step: 2, title: "Grow under 50–70% shade in acidic humus-rich media", instruction: "Mix light loam, composted pine bark, vermicompost, and leaf mold (pH 5.0–5.5); avoid lime or alkaline water." },
      { step: 3, title: "Mulch lightly and prevent waterlogging", instruction: "Keep feeder roots cool and evenly moist with leaf mulch while ensuring fast drainage against root rot." }
    ],
    faqs: [
      { question: "Why is Camellia dilinhensis listed as Endangered (EN)?", answer: "Its wild range is restricted to small fragmented forest patches on the Di Linh Plateau with low natural seedling recruitment." },
      { question: "Can Camellia dilinhensis be grown in containers?", answer: "Yes, in large well-drained pots with acidic humus-rich soil under filtered shade away from harsh midday sun." }
    ],
    seasonality: {
      north: "Grows well ex situ under 60% shade cloth; cool winters align with its natural flowering cycle.",
      central: "Native to the Di Linh Plateau (Lam Dong); blooms peak from November through February.",
      south: "Requires deeply shaded humid gardens or misted cool microclimates during dry hot months.",
      best_months: [11, 12, 1, 2],
      warning: "IUCN Endangered (EN): never harvest wild trees from forest remnants."
    },
    tags: ["Vietnam Endemic", "Golden Camellia", "Di Linh", "IUCN EN", "Theaceae"]
  },
  "endemic-71": {
    common_name: "Que Phong Golden Camellia (Camellia quephongensis)",
    aliases: ["Que Phong yellow camellia", "Nghe An golden camellia"],
    growth_time: "Evergreen streamside small tree; bright waxy yellow flowers in winter",
    description: "A strictly Vietnam-endemic golden camellia native to Que Phong District in Nghe An Province (North-Central Vietnam), described by N. Hakoda & Tran Ninh in 2009. Growing along shaded mountain stream banks in humid subtropical forests, it features large leathery oblong leaves with impressed venation and bright waxy golden-yellow flowers.",
    quick_answer: "Camellia quephongensis is a golden camellia endemic to Que Phong (Nghe An), described in 2009. It thrives along shaded humid stream banks in acidic humus-rich soil (pH 4.8–5.8) and blooms in winter (November–January).",
    botanical_details: {
      family: "Theaceae (Tea Family)",
      native_range: "Endemic to Vietnam — streamside subtropical evergreen forests of Que Phong District (Pu Hoat area), Nghe An Province",
      soil_ph: "Acidic humus-rich alluvial forest soil with steady drainage, pH 4.8–5.8",
      ecological_features: [
        "Described in 2009 by N. Hakoda & Tran Ninh from Que Phong, Nghe An",
        "Small evergreen tree 3–6 m tall with large leathery dark-green leaves and deeply impressed veins",
        "Waxy bright golden-yellow flowers blooming November–January along cool mountain streams",
        "Wild stands face pressure from unregulated flower harvesting and sapling digging"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Select legal nursery-propagated saplings", instruction: "Source air-layered or cutting-grown saplings from legal local agroforestry nurseries rather than wild-dug plants." },
      { step: 2, title: "Plant under 60% canopy shade with wind protection", instruction: "Shield foliage from intense midday sun and hot dry foehn winds." },
      { step: 3, title: "Feed with composted organic matter and maintain even moisture", instruction: "Top-dress with leaf mold and organic compost at the start and end of the rainy season." }
    ],
    faqs: [
      { question: "Is Camellia quephongensis the same as Camellia puhoatensis?", answer: "No, both occur in Nghe An but are distinct species separated by leaf morphology, pedicel traits, and ovary structure." },
      { question: "When does Camellia quephongensis bloom?", answer: "Flower buds form in late autumn and open peak golden blooms during cool winter months (November–January)." }
    ],
    seasonality: {
      north: "Adapts well to shaded humid hillside gardens with acidic soil in northern midlands.",
      central: "Native to North-Central Vietnam (Que Phong, Nghe An); peak blooms occur November–January.",
      south: "Challenging in prolonged hot dry lowlands; suitable only for shaded humid collections.",
      best_months: [11, 12, 1],
      warning: "Do not harvest flowers or dig wild saplings inside protected Que Phong forests."
    },
    tags: ["Vietnam Endemic", "Golden Camellia", "Que Phong", "Nghe An", "Theaceae"]
  },
  "endemic-72": {
    common_name: "Phan Ke Loc’s Karst Begonia (Begonia locii)",
    aliases: ["Loc’s limestone begonia", "Lang Son silver-banded begonia"],
    growth_time: "Perennial rhizomatous herb; year-round variegated silver-banded foliage, pale pink blooms in summer–autumn",
    description: "A strictly Vietnam-endemic rhizomatous limestone begonia native to karst cliffs and cave entrances in Lang Son and Cao Bang provinces (described by C.-I Peng, C.W. Lin & H.Q. Nguyen in 2015 in honor of Prof. Phan Ke Loc). Prized for its asymmetric peltate dark olive-green leaves patterned with crisp radiating silver-white bands and burgundy undersides.",
    quick_answer: "Begonia locii is a northern Vietnam limestone-karst endemic begonia (Lang Son, Cao Bang) famed for its dark olive leaves with radiating silver bands. It prefers 70–85% humidity, deep shade, and airy mineral-rich limestone substrates (pH 6.8–7.8).",
    botanical_details: {
      family: "Begoniaceae (Begonia Family)",
      native_range: "Endemic to Vietnam — shaded damp limestone cliffs and cave entrances of Lang Son and Cao Bang",
      soil_ph: "Airy slightly alkaline mineral mix (pumice, limestone grit, moss, fine bark), pH 6.8–7.8",
      ecological_features: [
        "Described in 2015 in Botanical Studies by a Taiwan–Vietnam botanical team",
        "Asymmetric peltate leaves featuring striking radiating silver-white bands over dark olive-green blades",
        "Adapted to humid shaded limestone crevices requiring instant root drainage",
        "Readily conserved ex situ through clean leaf-cutting propagation in terrariums"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Use a gritty airy limestone-based mix", instruction: "Blend 40% pumice/limestone grit, 30% fine pine bark, 20% chopped moss, and 10% vermicompost to mimic natural karst crevices." },
      { step: 2, title: "Provide diffused low light and high humidity", instruction: "Avoid direct sunlight that scorches silver markings; keep in an airy terrarium or shaded corner at 20–26°C and 70–85% humidity." },
      { step: 3, title: "Water at the root zone and keep leaves dry overnight", instruction: "Maintain light even moisture without soggy soil, avoiding standing water droplets on foliage at night." }
    ],
    faqs: [
      { question: "Why does Begonia locii rot quickly in regular garden soil?", answer: "Heavy soil suffocates its limestone-adapted rhizomes; an ultra-airy mineral mix is essential." },
      { question: "Can Begonia locii be propagated from a leaf cutting?", answer: "Yes, a healthy leaf wedge with a main vein placed on clean damp moss under gentle light produces plantlets in 4–6 weeks." }
    ],
    seasonality: {
      north: "Native to Lang Son and Cao Bang karsts; flourishes in mild spring and autumn.",
      central: "Best maintained indoors in cool terrariums sheltered from hot dry winds.",
      south: "Grows nicely in air-conditioned rooms or LED-lit terrariums kept below 27°C.",
      best_months: [3, 4, 9, 10],
      warning: "Never collect wild plants from northeastern limestone caves and cliffs."
    },
    tags: ["Vietnam Endemic", "Karst Begonia", "Terrarium", "Variegated Foliage", "Begoniaceae"]
  },
  "endemic-73": {
    common_name: "Tam Dao Wax Plant (Hoya tamdaoensis)",
    aliases: ["Tam Dao hoya", "Vinh Phuc wax vine"],
    growth_time: "Perennial climbing vine; pendulous creamy-white pubescent flower umbels in summer–early autumn",
    description: "A strictly Vietnam-endemic climbing wax plant discovered in Tam Dao National Park (Vinh Phuc Province) and described by Michele Rodda & Tran The Bach in 2012. Thriving in misty montane evergreen forests, it produces graceful pendulous umbels of creamy-white pubescent star-shaped flowers with a pale yellow-tinted corona.",
    quick_answer: "Hoya tamdaoensis is a climbing wax plant endemic to Tam Dao National Park (Vinh Phuc), described in 2012. It bears pendulous umbels of fuzzy creamy-white flowers and thrives in bright filtered shade with airy bark media.",
    botanical_details: {
      family: "Apocynaceae (Dogbane Family)",
      native_range: "Endemic to Vietnam — misty montane evergreen forests of Tam Dao National Park (Vinh Phuc)",
      soil_ph: "Airy epiphyte mix of fine pine bark, perlite, buffered coco husk, and light vermicompost, pH 5.8–6.5",
      ecological_features: [
        "Described in 2012 by Michele Rodda (Singapore Botanic Gardens) and Tran The Bach",
        "Slender climbing stems with glossy mildly succulent elliptic leaves suited to misty mountains",
        "Pendulous umbels of 15–25 star-shaped creamy-white pubescent blossoms",
        "Retained peduncles re-bloom season after season and should never be pruned off"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Pot tightly in an airy hanging basket", instruction: "Use a snug pot filled with 50% fine pine bark, 30% pumice/perlite, and 20% rinsed coco coir chips." },
      { step: 2, title: "Offer bright filtered light and gentle airflow", instruction: "Hang under 50–60% shade cloth or an east-facing balcony with soft morning sun." },
      { step: 3, title: "Keep spent flower spurs and dry slightly between waterings", instruction: "Never cut old peduncles after flowering; water thoroughly and let the top layer dry before watering again." }
    ],
    faqs: [
      { question: "Is Hoya tamdaoensis easy to propagate from nursery stock?", answer: "Yes, 2–3 node stem cuttings root readily in damp moss or perlite within 2–3 weeks in bright shade." },
      { question: "Why should old flower stalks not be removed?", answer: "Hoya peduncles retain active meristems that produce new flower clusters in subsequent blooming cycles." }
    ],
    seasonality: {
      north: "Native to Tam Dao (Vinh Phuc); grows vigorously and blooms from May through September.",
      central: "Thrives in shaded breezy porches away from scorching midday sun.",
      south: "Grows well in shaded humid balconies or orchid houses with good ventilation.",
      best_months: [5, 6, 7, 8, 9],
      warning: "Do not collect wild vines inside Tam Dao National Park."
    },
    tags: ["Vietnam Endemic", "Hoya", "Tam Dao", "Wax Plant", "Apocynaceae"]
  },
  "endemic-74": {
    common_name: "Truong’s Cast-Iron Plant (Aspidistra truongii)",
    aliases: ["Hon Ba aspidistra", "Khanh Hoa cast-iron plant"],
    growth_time: "Perennial forest-floor foliage herb; evergreen arching leaves and ground-level burgundy bell flowers in rainy–autumn season",
    description: "A strictly Vietnam-endemic forest-floor perennial discovered in Hon Ba Nature Reserve (Khanh Hoa Province) and described by L. Averyanov & H.-J. Tillich in 2013 in honor of Vietnamese botanist Truong Ba Vuong. Distinguished by its lush arching dark-green leaves and unusually large nodding bell-shaped flowers in deep burgundy-purple resting near the humus floor.",
    quick_answer: "Aspidistra truongii is a deep-shade understory herb endemic to Hon Ba Nature Reserve (Khanh Hoa, 800–1,500 m), described in 2013. Famous for its large nodding burgundy-purple ground-level flowers, it excels in humus-rich pots (pH 5.5–6.5), watered 2–3 times weekly.",
    botanical_details: {
      family: "Asparagaceae (Asparagus Family)",
      native_range: "Endemic to Vietnam — humid montane evergreen forests of Hon Ba Nature Reserve, Khanh Hoa Province",
      soil_ph: "Loose humus-rich forest leaf-mold blend with strong drainage, pH 5.5–6.5",
      ecological_features: [
        "Described in 2013 from Hon Ba Nature Reserve (Khanh Hoa) by L. Averyanov & H.-J. Tillich",
        "Large nodding bell-shaped flowers resting near forest humus with deep burgundy-purple fleshy lobes",
        "Pollinated by small ground-dwelling rainforest floor insects",
        "Exceptionally tolerant of deep shade, making it resilient for low-light botanical collections"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Pot in humus-rich well-drained shade mix", instruction: "Blend light loam, leaf mold, buffered coco coir, and perlite (3:3:2:2) and place in low to medium indirect light." },
      { step: 2, title: "Avoid direct sun and overwatering", instruction: "Keep foliage out of direct harsh sun to prevent tip burn; water 2–3 times weekly once the top soil feels slightly dry." },
      { step: 3, title: "Keep soil surface clear to spot ground-level blooms", instruction: "Avoid thick gravel top-dressing that hides nodding flowers at the base; divide rhizomes only when clumps fill the pot." }
    ],
    faqs: [
      { question: "Does Aspidistra truongii thrive indoors with low light?", answer: "Yes, its rainforest-floor origin makes it well-suited to shaded rooms or covered balconies with indirect light." },
      { question: "Why do Aspidistra truongii flowers nod close to the soil?", answer: "Ground-level nodding bells attract tiny litter-dwelling insects that act as its natural pollinators." }
    ],
    seasonality: {
      north: "Grows reliably as a shaded indoor container plant; protect from cold winter drafts.",
      central: "Native to Hon Ba (Khanh Hoa); flowering typically peaks during the cool rainy season (August–November).",
      south: "Stays lush year-round on shaded patios or beneath dense garden canopies.",
      best_months: [8, 9, 10, 11],
      warning: "Never dig wild rhizomes from Hon Ba Nature Reserve."
    },
    tags: ["Vietnam Endemic", "Aspidistra", "Hon Ba", "Deep Shade", "Asparagaceae"]
  },
  "endemic-75": {
    common_name: "Langbiang Rhododendron (Rhododendron langbianense)",
    aliases: ["Langbiang azalea", "Lam Vien highland rhododendron"],
    growth_time: "Slow-growing montane woody shrub; luminous rose-pink flower clusters in spring",
    description: "A strictly Vietnam-endemic montane rhododendron native to the Langbiang and Bidoup-Nui Ba highlands of Lam Dong Province (described by A. Chevalier ex P. Dop in 1930). Inhabiting misty elfin forests and highland ridges at 1,600–2,200 m, it bears terminal clusters of funnel-bell-shaped pale pink to rose-blushed blossoms in spring.",
    quick_answer: "Rhododendron langbianense is a highland flowering shrub endemic to Langbiang and Bidoup-Nui Ba (Lam Dong, 1,600–2,200 m). It requires cool 12–22°C mountain climates and acidic humus-rich soil (pH 4.5–5.5).",
    botanical_details: {
      family: "Ericaceae (Heath Family)",
      native_range: "Endemic to Vietnam — highland ridges of Langbiang and Bidoup-Nui Ba National Park, Lam Dong Province",
      soil_ph: "Acidic pine-bark, peat moss, and montane humus soil with crisp drainage, pH 4.5–5.5",
      ecological_features: [
        "Formally published in 1930 in Flore Generale de l’Indo-Chine",
        "Woody shrub or small tree 1.5–4 m tall with leathery whorled leaves resilient to mountain mist and wind",
        "Terminal trusses of 5–10 funnel-bell-shaped pale pink to rose blossoms peaking in February–April",
        "Key ecological indicator species of Lam Vien Plateau mossy elfin forests"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Restrict cultivation to cool highland regions", instruction: "Best kept in cool mountain towns (Da Lat, Sa Pa, Tam Dao) or temperature-controlled conservation greenhouses at 14–22°C." },
      { step: 2, title: "Use dedicated acidic ericaceous media", instruction: "Combine 50% composted pine bark/peat moss, 30% acidic forest soil, and 20% pumice; avoid alkaline water or lime." },
      { step: 3, title: "Water with soft water and protect shallow roots", instruction: "Mulch lightly with pine needles to keep fine surface roots cool and avoid deep soil cultivation." }
    ],
    faqs: [
      { question: "How does Rhododendron langbianense differ from Rhododendron kontumense?", answer: "R. langbianense is restricted to the Lam Vien Plateau (Lam Dong) with distinct calyx and foliage traits compared to R. kontumense from Ngoc Linh (Kon Tum)." },
      { question: "Why do rhododendron leaves turn yellow with green veins?", answer: "Soil pH above 6.0 locks out iron uptake; irrigate with rainwater or soft water and maintain acidic organic mulch." }
    ],
    seasonality: {
      north: "Suitable only for cool mountain areas like Sa Pa or Tam Dao; intolerant of hot humid lowland summers.",
      central: "Native to Langbiang and Bidoup (Lam Dong); blooms peak in February–April.",
      south: "Unsuitable for hot southern lowlands.",
      best_months: [2, 3, 4],
      warning: "Strictly avoid breaking branches or digging wild shrubs in Bidoup-Nui Ba and Langbiang."
    },
    tags: ["Vietnam Endemic", "Rhododendron", "Langbiang", "Bidoup", "Ericaceae"]
  },
  "endemic-76": {
    common_name: "Cat Tien Magnolia (Magnolia cattienensis)",
    aliases: ["Cat Tien evergreen magnolia", "Lowland Vietnamese magnolia"],
    growth_time: "Evergreen mid-to-canopy forest tree; fragrant solitary creamy-white flowers in spring–early rainy season",
    description: "A strictly Vietnam-endemic evergreen magnolia tree discovered in Cat Tien National Park (southern Vietnam) and described by Vu Quang Nam in 2011. Reaching 12–20 m in lowland tropical evergreen forests, it displays glossy elliptic-oblong foliage and solitary fragrant creamy-white cup-shaped blossoms with thick waxy tepals.",
    quick_answer: "Magnolia cattienensis is a 12–20 m evergreen magnolia tree endemic to Cat Tien National Park (150–600 m), described in 2011. It bears fragrant creamy-white waxy blossoms in March–May, preferring deep fertile soil (pH 5.2–6.5) and 50% seedling shade.",
    botanical_details: {
      family: "Magnoliaceae (Magnolia Family)",
      native_range: "Endemic to Vietnam — lowland tropical evergreen forests of Cat Tien National Park (Dong Nai, Lam Dong)",
      soil_ph: "Deep fertile basalt or old alluvial forest soil with good drainage, pH 5.2–6.5",
      ecological_features: [
        "Discovered and described in 2011 by Dr. Vu Quang Nam (Vietnam National University of Forestry)",
        "Evergreen tree reaching 12–20 m adapted to warm humid lowland tropical forests (150–600 m)",
        "Solitary terminal creamy-white flowers with thick waxy tepals and sweet fragrance pollinated by beetles",
        "High conservation value for native lowland reforestation in southeastern Vietnam"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Sow fresh seeds immediately after fruit dehiscence", instruction: "Magnolia seeds lose viability rapidly when dried; rinse off the red aril from legally collected seeds and sow promptly in moist sand." },
      { step: 2, title: "Shade seedlings by 50% for the first 1–2 years", instruction: "Young trees thrive under nurse shade before transitioning to full canopy sun once over 1.2 m tall." },
      { step: 3, title: "Plant in deep well-drained open ground", instruction: "Enrich planting pits with aged compost and irrigate through the first two dry seasons; minimize heavy pruning." }
    ],
    faqs: [
      { question: "Can Magnolia cattienensis grow in warm tropical lowlands?", answer: "Yes, unlike highland magnolias (M. bidoupensis, M. braianensis), it is naturally adapted to warm humid southern lowlands." },
      { question: "Is Magnolia cattienensis suitable for balcony pots?", answer: "No; as a 12–20 m forest tree, it belongs in spacious botanical gardens, eco-parks, or native forest restoration sites." }
    ],
    seasonality: {
      north: "Can be trialed in sheltered warm pockets, protecting young saplings from cold winter winds.",
      central: "Suited to South-Central and lower Central Highlands valleys below 700 m.",
      south: "Native to Cat Tien National Park (Dong Nai–Lam Dong); flowers appear March–May.",
      best_months: [3, 4, 5],
      warning: "Never cut trees or dig wild saplings inside Cat Tien National Park."
    },
    tags: ["Vietnam Endemic", "Magnolia", "Cat Tien", "Native Forest Tree", "Magnoliaceae"]
  },
  "endemic-77": {
    common_name: "Arid-Forest Wild Turmeric (Curcuma arida)",
    aliases: ["Nui Chua wild ginger", "Ninh Thuan arid turmeric"],
    growth_time: "Dry-season dormant rhizomatous ginger; pastel pink-and-green inflorescences emerge at the onset of seasonal rains",
    description: "A strictly Vietnam-endemic wild ginger adapted to the semi-arid coastal scrub forests of south-central Vietnam (notably Nui Chua National Park, Ninh Thuan and Khanh Hoa), described by J. Leong-Skornickova & N.S. Ly in 2015. Its subterranean rhizomes stay dormant through scorching dry months before bursting into delicate green-and-pastel-pink inflorescences at the onset of seasonal rains.",
    quick_answer: "Curcuma arida is a wild ginger endemic to the semi-arid coastal scrub of Nui Chua National Park (Ninh Thuan, Khanh Hoa, 50–400 m), described in 2015. Dormant in the dry season (Dec–Apr), it blooms pastel pink-lavender in May–August in gritty sandy soil (pH 6.0–7.2).",
    botanical_details: {
      family: "Zingiberaceae (Ginger Family)",
      native_range: "Endemic to Vietnam — semi-arid coastal scrub forests of Nui Chua National Park (Ninh Thuan) and adjacent Khanh Hoa",
      soil_ph: "Gritty sandy-gravelly mineral soil with ultra-fast drainage, pH 6.0–7.2",
      ecological_features: [
        "Described in 2015 by J. Leong-Skornickova (Singapore Botanic Gardens) and Dr. Ly Ngoc Sam",
        "Remarkably adapted to Vietnam’s driest coastal semi-arid scrub ecosystem at Nui Chua",
        "Strictly seasonal two-phase cycle: complete dry-season dormancy followed by rapid early-monsoon flowering",
        "Overlapping pale green lower bracts topped by pastel pink-lavender coma bracts and creamy-yellow flowers"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Use a gritty sandy-mineral potting mix", instruction: "Combine 40% coarse sand/pumice, 40% light loam, and 20% aged compost; avoid heavy clay that rots dormant rhizomes." },
      { step: 2, title: "Water steadily during the active rainy season", instruction: "From May to October keep in bright sun to light shade and water regularly while leaves and flower spikes actively grow." },
      { step: 3, title: "Withhold water completely during winter–dry dormancy", instruction: "Once foliage naturally yellows in late autumn, keep pots bone-dry from December to April until new monsoon shoots stir." }
    ],
    faqs: [
      { question: "Why do Curcuma arida leaves die back completely at year-end?", answer: "Complete dieback is its natural dry-season dormancy; keep the rhizome dry and resting until the next rainy season." },
      { question: "Is Curcuma arida used as culinary turmeric?", answer: "No; it is a rare endemic conservation species without established food or medicinal safety profiles and should not be harvested for consumption." }
    ],
    seasonality: {
      north: "Grow in sunny pots and keep rhizomes completely dry through cold winters to prevent rot.",
      central: "Native to South-Central coastal dry forests (Nui Chua, Ninh Thuan–Khanh Hoa); blooms May–August.",
      south: "Adapts naturally to distinct wet/dry seasons; stop watering during dry-season dormancy.",
      best_months: [5, 6, 7, 8],
      warning: "Never dig wild rhizomes inside Nui Chua National Park."
    },
    tags: ["Vietnam Endemic", "Curcuma", "Nui Chua", "Dry Forest", "Zingiberaceae"]
  },
  // === ENDEMIC BATCH 8 (endemic-78..87) ===
  "endemic-78": {
    common_name: "Sa Huynh Wild Turmeric (Curcuma sahuynhensis)",
    aliases: ["Sa Huynh curcuma", "Quang Ngai wild ginger"],
    growth_time: "Dry-season dormant rhizome; vivid green-and-rose-magenta spikes bloom in May–August",
    description: "A strictly Vietnam-endemic wild ginger described by J. Leong-Skornickova & N.S. Ly in 2015 from coastal Sa Huynh in Quang Ngai Province. Assessed as Endangered (EN) on the IUCN Red List due to its narrow coastal range and habitat loss, it produces vivid green-and-rose-magenta inflorescences at the start of the rainy season.",
    quick_answer: "Curcuma sahuynhensis is an Endangered (IUCN EN) wild turmeric endemic to Quang Ngai (20–300 m), blooming vivid rose-magenta in May–August. It requires gritty sandy soil (pH 5.8–6.8) and bone-dry dormancy from December to April.",
    botanical_details: {
      family: "Zingiberaceae (Ginger Family)",
      native_range: "Endemic to Vietnam — coastal lowlands of Sa Huynh (Quang Ngai) and adjacent South-Central sites",
      soil_ph: "Fast-draining sandy-gravelly soil with light organic matter, pH 5.8–6.8",
      ecological_features: [
        "Described in 2015 by J. Leong-Skornickova and Dr. Ly Ngoc Sam",
        "Assessed as Endangered (EN) on the IUCN Red List under criteria B1ab(i,iii)+2ab(ii,iii)",
        "Erect spike with bright green fertile bracts topped by vivid rose-magenta coma bracts",
        "Rhizomes rest completely dormant during coastal dry seasons and sprout rapidly with early rains"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Use gritty sandy potting media", instruction: "Blend 40% coarse sand/pumice, 40% light loam, and 20% aged compost to prevent rhizome rot." },
      { step: 2, title: "Water evenly during active rainy-season growth", instruction: "Provide 4–6 hours of bright sun and steady moisture from May to October for vibrant blooms." },
      { step: 3, title: "Withhold water completely during dry dormancy", instruction: "Keep pots bone-dry from December through April once foliage naturally dies back." }
    ],
    faqs: [
      { question: "Why is Curcuma sahuynhensis Endangered (EN)?", answer: "Its natural range is tightly restricted to coastal Sa Huynh (Quang Ngai), facing land conversion and wild harvesting pressure." },
      { question: "How does it differ from Curcuma arida?", answer: "C. sahuynhensis occurs in Quang Ngai with deeper rose-magenta coma bracts, whereas C. arida inhabits drier coastal scrub in Ninh Thuan." }
    ],
    seasonality: {
      north: "Grow in sunny summer pots; store rhizomes completely dry indoors during cold damp winters.",
      central: "Native to Quang Ngai; peaks in bloom from May to August.",
      south: "Suited to distinct wet/dry seasons; withhold water during dry dormancy.",
      best_months: [5, 6, 7, 8],
      warning: "IUCN Endangered (EN): never dig wild rhizomes from natural habitats."
    },
    tags: ["Vietnam Endemic", "Curcuma", "Sa Huynh", "IUCN EN", "Zingiberaceae"]
  },
  "endemic-79": {
    common_name: "Vu Quang Wild Ginger (Zingiber vuquangense)",
    aliases: ["Vu Quang forest ginger", "Ha Tinh wild zingiber"],
    growth_time: "Perennial understory forest ginger; ground-hugging crimson-tinged cone spikes in summer–autumn",
    description: "A strictly Vietnam-endemic forest ginger discovered in Vu Quang National Park (Ha Tinh Province, North-Central Vietnam) and published by N.S. Ly et al. in 2017. Growing along damp shaded forest streams in the Northern Truong Son range, it produces ground-level cone-shaped inflorescences with crimson-tinged bracts and cream-yellow flowers.",
    quick_answer: "Zingiber vuquangense is a streamside ginger endemic to Vu Quang National Park (Ha Tinh, 150–600 m), published in 2017. It thrives under 50–70% canopy shade in moist humus soil (pH 5.2–6.2), blooming July–October.",
    botanical_details: {
      family: "Zingiberaceae (Ginger Family)",
      native_range: "Endemic to Vietnam — shaded streamside evergreen forests of Vu Quang National Park, Ha Tinh Province",
      soil_ph: "Moist humus-rich forest loam with steady drainage, pH 5.2–6.2",
      ecological_features: [
        "Discovered and described in 2017 by Vietnamese botanists (N.S. Ly et al.)",
        "Cone-shaped inflorescences emerging directly at ground level with overlapping crimson-pink bracts",
        "Arching glossy dark-green leafy stems 1–1.5 m tall stabilizing damp Truong Son stream banks",
        "Highlights the extraordinary endemism of Vu Quang ASEAN Heritage Park"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Grow in shaded humus-rich forest mix", instruction: "Blend light loam, leaf mold, rinsed coco coir, and perlite under 60% canopy shade." },
      { step: 2, title: "Maintain steady moisture through summer–autumn", instruction: "Water 3–4 times weekly in warm weather and mulch with dry leaves to keep rhizomes cool." },
      { step: 3, title: "Ease watering during cool winters", instruction: "Reduce irrigation in cold months to keep dormant rhizomes free from rot." }
    ],
    faqs: [
      { question: "Is Zingiber vuquangense used as culinary ginger?", answer: "No; it is a recently discovered endemic conservation species and should not be harvested for food." },
      { question: "Can it grow in tropical shade gardens?", answer: "Yes, legally propagated divisions make lush foliage accents in humid shaded gardens." }
    ],
    seasonality: {
      north: "Thrives spring–autumn in humid shade; shelter from severe winter frost.",
      central: "Native to Vu Quang National Park (Ha Tinh); blooms July–October.",
      south: "Grows smoothly year-round in shaded humid tropical gardens.",
      best_months: [7, 8, 9, 10],
      warning: "Never harvest wild rhizomes inside Vu Quang National Park."
    },
    tags: ["Vietnam Endemic", "Zingiber", "Vu Quang", "Ha Tinh", "Zingiberaceae"]
  },
  "endemic-80": {
    common_name: "Unusual Bidoup Camellia (Camellia inusitata)",
    aliases: ["Bidoupia camellia", "Bidoup white cloud-forest camellia"],
    growth_time: "Slow-growing highland cloud-forest shrub; delicate nodding ivory-white blossoms in winter–spring",
    description: "One of the most taxonomically extraordinary Camellia discoveries in Vietnam, strictly endemic to Bidoup-Nui Ba National Park (Lam Dong Province) and described by G. Orel, A.S. Curry & Luu Hong Truong in 2012. Its floral and staminal architecture is so distinctive that botanists erected a dedicated new section (Camellia sect. Bidoupia) for it.",
    quick_answer: "Camellia inusitata is a unique cloud-forest camellia endemic solely to Bidoup-Nui Ba National Park (Lam Dong, 1,500–1,900 m), representing its own section Bidoupia (IUCN DD). Requires cool 14–22°C mist, 60% shade, and acidic soil (pH 4.5–5.5).",
    botanical_details: {
      family: "Theaceae (Tea Family)",
      native_range: "Endemic to Vietnam — montane cloud forests of Bidoup-Nui Ba National Park, Lam Dong Province",
      soil_ph: "Acidic montane pine-bark and leaf-mold forest loam with good drainage, pH 4.5–5.5",
      ecological_features: [
        "Described in 2012 by G. Orel, A.S. Curry, and Dr. Luu Hong Truong",
        "Unique nodding ivory-white flower and stamen morphology warranting its own section (Bidoupia)",
        "Listed as Data Deficient (DD) on IUCN Red List with an extremely localized highland range",
        "Priceless evolutionary lineage for understanding Southeast Asian Theaceae phylogeny"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Prioritize in-situ and highland botanical garden care", instruction: "Suited primarily to cool mountain towns like Da Lat or climate-controlled conservation greenhouses." },
      { step: 2, title: "Plant in airy acidic forest humus", instruction: "Combine 50% composted pine bark, 30% acidic basalt loam, and 20% pumice (pH 4.8–5.5)." },
      { step: 3, title: "Provide 60% shade and soft water", instruction: "Protect from midday sun and dry wind; water evenly with rainwater or soft water." }
    ],
    faqs: [
      { question: "Why is it named Camellia inusitata?", answer: "Latin for 'unusual', reflecting its singular floral structure that led botanists to establish section Bidoupia." },
      { question: "Does Camellia inusitata have yellow flowers?", answer: "No, it produces delicate ivory-white nodding blossoms rather than golden-yellow blooms." }
    ],
    seasonality: {
      north: "Suitable only for cool highland research stations such as Sa Pa or Tam Dao.",
      central: "Native to Bidoup-Nui Ba (Lam Dong); blooms December–March.",
      south: "Unsuitable for hot southern lowlands.",
      best_months: [12, 1, 2, 3],
      warning: "Strictly prohibit wild collecting inside Bidoup-Nui Ba National Park."
    },
    tags: ["Vietnam Endemic", "Camellia", "Bidoupia", "IUCN DD", "Theaceae"]
  },
  "endemic-81": {
    common_name: "Rosmann’s Golden Camellia (Camellia rosmannii)",
    aliases: ["Yen Tu golden camellia", "Rosmann yellow camellia"],
    growth_time: "Evergreen woody shrub; deep golden waxy cupped flowers in winter",
    description: "A strictly Vietnam-endemic golden camellia of northern mountain forests (described by Tran Ninh in 1998 from northeastern Vietnam including the Yen Tu region, Quang Ninh). Assessed as Critically Endangered (CR) on the IUCN Red List due to its extremely restricted range and ongoing illegal horticultural poaching.",
    quick_answer: "Camellia rosmannii is a Critically Endangered (IUCN CR) golden camellia endemic to northeastern Vietnam (300–900 m). It prefers 50–70% shade, acidic humus soil (pH 4.8–5.6), and blooms golden-yellow in November–February.",
    botanical_details: {
      family: "Theaceae (Tea Family)",
      native_range: "Endemic to Vietnam — humid mountain evergreen forests of northeastern Vietnam (Yen Tu, Quang Ninh and nearby Vinh Phuc)",
      soil_ph: "Acidic humus-rich mountain forest loam with strong drainage, pH 4.8–5.6",
      ecological_features: [
        "Described in 1998 by Prof. Tran Ninh in honor of botanist J.C. Rosmann",
        "Critically Endangered (CR) on the IUCN Red List (B1ab(iii,v)) due to tiny wild populations",
        "Rich golden-yellow waxy cupped flowers blooming November–February against glossy dark leaves",
        "Legal nursery cutting propagation is vital to curb illegal wild digging"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Source exclusively legal nursery-propagated plants", instruction: "Never purchase wild-dug trees of this IUCN CR species; choose legally rooted nursery cuttings." },
      { step: 2, title: "Grow under 60% shade in acidic humus media", instruction: "Blend light loam, composted pine bark, organic compost, and rice-hull biochar (pH 4.8–5.6)." },
      { step: 3, title: "Keep roots evenly moist and well-drained", instruction: "Mulch lightly and ensure rapid drainage during heavy monsoon rains." }
    ],
    faqs: [
      { question: "Why is Camellia rosmannii Critically Endangered (CR)?", answer: "Its tiny wild range in northern Vietnam faces severe poaching for ornamental trade and flower harvesting." },
      { question: "Does it tolerate cool northern winters?", answer: "Yes, cool northeastern winters naturally trigger abundant, long-lasting golden blooms." }
    ],
    seasonality: {
      north: "Native to northeastern mountains (Quang Ninh); peak bloom November–February.",
      central: "Grows ex situ in cool shaded foothill gardens under 60% shade.",
      south: "Poorly suited to prolonged lowland heat; requires shaded cool microclimates.",
      best_months: [11, 12, 1, 2],
      warning: "Critically Endangered (IUCN CR): strictly never harvest wild plants."
    },
    tags: ["Vietnam Endemic", "Golden Camellia", "Yen Tu", "IUCN CR", "Theaceae"]
  },
  "endemic-82": {
    common_name: "Vietnamese Karst Begonia (Begonia vietnamensis)",
    aliases: ["Phong Nha limestone begonia", "Quang Binh karst begonia"],
    growth_time: "Perennial limestone herb; glossy asymmetric green foliage year-round, blush-pink blooms in summer–autumn",
    description: "Bearing Vietnam’s national epithet, this strictly endemic limestone begonia is native to the karst cliffs of Phong Nha-Ke Bang National Park (Quang Binh Province) and was described by H.Q. Nguyen & C.-I Peng in 2010. Assessed as Vulnerable (VU), it forms lush asymmetric glossy green foliage and delicate blush-pink flower clusters in shaded cavern-mouth crevices.",
    quick_answer: "Begonia vietnamensis is a Vulnerable (IUCN VU) limestone begonia endemic to Phong Nha-Ke Bang National Park (Quang Binh, 100–500 m). Thrives at 70–85% humidity in airy alkaline mineral mix (pH 6.8–7.6), watered 2–3 times weekly.",
    botanical_details: {
      family: "Begoniaceae (Begonia Family)",
      native_range: "Endemic to Vietnam — shaded damp limestone cliffs of Phong Nha-Ke Bang National Park, Quang Binh Province",
      soil_ph: "Airy slightly alkaline limestone mineral mix (pumice, limestone grit, fine bark, moss), pH 6.8–7.6",
      ecological_features: [
        "Described in 2010 by H.Q. Nguyen and C.-I Peng from Phong Nha-Ke Bang",
        "Assessed as Vulnerable (VU) due to specialized karst cave-mouth habitats",
        "Glossy asymmetric emerald-olive leaves with subtle reddish venation under diffused light",
        "Easily conserved ex situ through clean leaf-cutting propagation"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Use a gritty airy limestone substrate", instruction: "Mix 40% pumice/limestone grit, 30% fine bark, 20% chopped moss, and 10% vermicompost." },
      { step: 2, title: "Provide cool humid shade", instruction: "Maintain in an airy terrarium or shaded corner at 20–26°C and 70–85% humidity, out of direct sun." },
      { step: 3, title: "Water at the base and propagate from clean leaves", instruction: "Avoid overnight water droplets on blades; propagate legally from nursery leaf wedges." }
    ],
    faqs: [
      { question: "Does Begonia vietnamensis thrive in terrariums?", answer: "Yes, glass terrariums accurately mirror the humid, diffused-light cave entrances of Phong Nha-Ke Bang." },
      { question: "Why avoid misting leaves at night?", answer: "Standing water overnight in high humidity invites fungal spotting and petiole rot." }
    ],
    seasonality: {
      north: "Thrives in terrariums or shaded spots spring–autumn; protect from dry winter drafts.",
      central: "Native to Phong Nha-Ke Bang (Quang Binh); blooms June–October.",
      south: "Grows steadily in cool rooms or LED-lit terrariums kept below 27°C.",
      best_months: [6, 7, 8, 9, 10],
      warning: "Vulnerable (VU): never collect wild plants from Phong Nha-Ke Bang World Heritage Site."
    },
    tags: ["Vietnam Endemic", "Begonia", "Phong Nha", "IUCN VU", "Begoniaceae"]
  },
  "endemic-83": {
    common_name: "Ba Vi Mountain Begonia (Begonia baviensis)",
    aliases: ["Ba Vi woodland begonia", "Mount Tan begonia"],
    growth_time: "Perennial streamside herb; deeply veined dark-green foliage and pink-white flower clusters in summer–autumn",
    description: "A classic strictly Vietnam-endemic woodland begonia originally described by F. Gagnepain in 1919 from Mount Ba Vi (Hanoi). Inhabiting mossy shaded mountain stream banks in northern evergreen forests, it displays deeply veined asymmetric dark-green foliage and graceful pendulous clusters of soft pink-and-white flowers.",
    quick_answer: "Begonia baviensis is a montane streamside begonia endemic to Ba Vi National Park (Hanoi, 400–1,100 m), described in 1919. Prefers 60–75% shade, airy forest humus (pH 5.5–6.5), and blooms pink-white in June–October.",
    botanical_details: {
      family: "Begoniaceae (Begonia Family)",
      native_range: "Endemic to Vietnam — damp mossy mountain streamsides of Ba Vi National Park (Hanoi) and nearby northern hills",
      soil_ph: "Airy forest leaf-mold blend with fine pine bark and perlite, pH 5.5–6.5",
      ecological_features: [
        "Formally published in 1919 by F. Gagnepain from Mount Ba Vi specimens",
        "Deeply veined dark-green asymmetric leaves with finely toothed margins",
        "Pendulous clusters of soft pink-and-white flowers blooming during humid summer–autumn months",
        "Signature understory endemic of Ba Vi National Park"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Pot in airy acidic leaf-mold mix", instruction: "Combine 40% leaf mold, 30% fine pine bark, 20% perlite, and 10% vermicompost." },
      { step: 2, title: "Keep in cool shaded humidity", instruction: "Place on a north/east shaded patio or semi-open terrarium at 18–26°C away from direct midday sun." },
      { step: 3, title: "Water cleanly and groom spent leaves", instruction: "Water 2–3 times weekly at the root zone and remove aging leaves to keep airflow crisp." }
    ],
    faqs: [
      { question: "Is Begonia baviensis easier than karst begonias?", answer: "Slightly more forgiving because it thrives in standard airy acidic leaf-mold mix rather than strictly alkaline limestone grit." },
      { question: "How is Begonia baviensis propagated?", answer: "Stem or leaf cuttings from legal nursery stock root easily on damp moss in spring and autumn." }
    ],
    seasonality: {
      north: "Native to Ba Vi National Park (Hanoi); vigorous growth and blooms June–October.",
      central: "Grow in cool shaded corners or terrariums sheltered from hot dry winds.",
      south: "Maintains steady growth in cool indoor spaces or humid shade gardens.",
      best_months: [6, 7, 8, 9, 10],
      warning: "Do not collect wild plants inside Ba Vi National Park."
    },
    tags: ["Vietnam Endemic", "Begonia", "Ba Vi", "Hanoi", "Begoniaceae"]
  },
  "endemic-84": {
    common_name: "Bogner’s Cast-Iron Plant (Aspidistra bogneri)",
    aliases: ["Cuc Phuong aspidistra", "Ninh Binh cast-iron plant"],
    growth_time: "Perennial limestone forest-floor herb; evergreen arching leaves and ground-level maroon bell flowers in spring–summer",
    description: "A strictly Vietnam-endemic forest-floor perennial described by H.-J. Tillich in 2005 (honoring botanist Josef Bogner) from limestone forests in Cuc Phuong National Park (Ninh Binh). Exceptionally shade-tolerant, it forms arching glossy dark-green leaves with ground-level fleshy maroon-purple bell flowers speckled creamy-white inside.",
    quick_answer: "Aspidistra bogneri is a deep-shade forest herb endemic to Cuc Phuong National Park (Ninh Binh, 150–500 m), published in 2005. Thrives in humus-limestone mix (pH 6.0–7.2), watered 2–3 times weekly, blooming March–June.",
    botanical_details: {
      family: "Asparagaceae (Asparagus Family)",
      native_range: "Endemic to Vietnam — limestone evergreen forests of Cuc Phuong National Park (Ninh Binh) and nearby Hoa Binh",
      soil_ph: "Humus-rich forest leaf mold mixed with fine limestone grit/perlite, pH 6.0–7.2",
      ecological_features: [
        "Described in 2005 by H.-J. Tillich honoring tropical botanist Josef Bogner",
        "Fleshy ground-level bell flowers with deep maroon-purple exteriors and cream-speckled inner lobes",
        "Outstanding tolerance of low light, ideal for shaded ex-situ botanical collections",
        "Slow, steady rhizome growth with strong natural pest resistance"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Use loose humus mix in low indirect light", instruction: "Blend light loam, leaf mold, pumice, and light vermicompost; keep away from harsh direct sun." },
      { step: 2, title: "Water moderately when the surface dries", instruction: "Water 2–3 times weekly in warm months and 1–2 times weekly in cool weather without waterlogging." },
      { step: 3, title: "Keep rhizome crown clear to reveal blooms", instruction: "Avoid heavy gravel mulch so ground-level flowers emerge unobstructed in March–June." }
    ],
    faqs: [
      { question: "Does Aspidistra bogneri handle air-conditioned indoor rooms?", answer: "Yes, it is one of Vietnam’s toughest deep-shade foliage perennials, thriving with soft indirect light." },
      { question: "How does it differ from Aspidistra truongii?", answer: "A. bogneri is native to northern limestone forests (Cuc Phuong), whereas A. truongii is endemic to humid mountains of Hon Ba (Khanh Hoa)." }
    ],
    seasonality: {
      north: "Native to Cuc Phuong National Park (Ninh Binh); evergreen year-round, blooming March–June.",
      central: "Thrives indoors or on shaded breezy porches.",
      south: "Stays lush year-round under deep garden shade or covered balconies.",
      best_months: [3, 4, 5, 6],
      warning: "Never dig wild rhizomes inside Cuc Phuong National Park."
    },
    tags: ["Vietnam Endemic", "Aspidistra", "Cuc Phuong", "Deep Shade", "Asparagaceae"]
  },
  "endemic-85": {
    common_name: "Nui Chua Slender Palm (Pinanga nuichuensis)",
    aliases: ["Nui Chua pinanga", "Ninh Thuan clustering palm"],
    growth_time: "Slow-growing clustering understory palm (1.5–3 m); glossy red-to-purple-black fruit clusters in rainy season",
    description: "A strictly Vietnam-endemic slender clustering understory palm discovered in Nui Chua National Park (Ninh Thuan Province) and described by A. Henderson, Ninh Khac Ban & Bui Van Thanh in 2010. Sheltered in humid evergreen montane forest pockets on Nui Chua’s granite peaks, it bears graceful pinnate fronds and branched clusters of glossy red-to-purple-black fruits.",
    quick_answer: "Pinanga nuichuensis is a slender clustering palm endemic exclusively to Nui Chua National Park (Ninh Thuan, 600–1,000 m), published in 2010. Prefers 50–70% canopy shade and well-drained granite humus soil (pH 5.5–6.5).",
    botanical_details: {
      family: "Arecaceae (Palm Family)",
      native_range: "Endemic to Vietnam — humid montane granite forests of Nui Chua National Park, Ninh Thuan Province",
      soil_ph: "Gritty granite-derived humus soil with steady moisture and crisp drainage, pH 5.5–6.5",
      ecological_features: [
        "Described in 2010 by Andrew Henderson (NYBG), Ninh Khac Ban, and Bui Van Thanh",
        "Slender ringed clustering green stems 1.5–3 m tall with arching pinnate leaves",
        "Infrafoliar fruit clusters ripening from green to bright red and glossy purple-black",
        "Ecological indicator of the rare humid summit cloud belt above Nui Chua’s coastal dry scrub"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Sow fresh seeds from legal conservation trees", instruction: "Palm seeds lose viability quickly when dried; clean pulp from legally sourced seeds and germinate in damp sand." },
      { step: 2, title: "Grow in deep pots or shaded gardens under 60% canopy", instruction: "Use light loam, pine bark humus, coarse sand, and compost; shield foliage from harsh afternoon sun." },
      { step: 3, title: "Maintain steady moisture and mild organic feeding", instruction: "Water 3–4 times weekly in warm weather and top-dress lightly with organic fertilizer every two months." }
    ],
    faqs: [
      { question: "How does a humid-forest palm survive in arid Nui Chua?", answer: "Nui Chua’s steep elevation gradient creates cloud-fed humid evergreen islands at 600–1,000 m directly above the coastal dry scrub." },
      { question: "Can Pinanga nuichuensis be grown in large indoor planters?", answer: "Yes, nursery-grown specimens make graceful accent palms in bright shaded lobbies with moderate humidity." }
    ],
    seasonality: {
      north: "Grow in shaded pots spring–autumn; protect indoors from severe winter chill.",
      central: "Native to Nui Chua summit forests (Ninh Thuan); flowers and fruits June–November.",
      south: "Thrives year-round in shaded humid tropical landscapes.",
      best_months: [6, 7, 8, 9, 10, 11],
      warning: "Never harvest wild seeds or dig clumps inside Nui Chua Biosphere Reserve."
    },
    tags: ["Vietnam Endemic", "Pinanga", "Nui Chua", "Ninh Thuan", "Arecaceae"]
  },
  "endemic-86": {
    common_name: "Phan Ke Loc’s Bulbophyllum (Bulbophyllum lockii)",
    aliases: ["Lock’s bulbophyllum", "Hoa Binh miniature orchid"],
    growth_time: "Slow-creeping miniature epiphyte; amber-yellow veined flowers in autumn–winter",
    description: "A strictly Vietnam-endemic miniature epiphytic orchid recorded from northern Vietnam (Hoa Binh limestone highlands) and described by L. Averyanov & A. Averyanova in 2003 in honor of Prof. Phan Ke Loc. Its tiny glossy ovoid pseudobulbs creep over mossy bark, bearing upright scapes with amber-yellow blossoms intricately veined in reddish-brown; CITES Appendix II listed.",
    quick_answer: "Bulbophyllum lockii is a miniature limestone-forest orchid endemic to northern Vietnam (Hoa Binh, 700–1,200 m), CITES Appendix II listed. Prefers 70–85% humidity, 50–60% shade, mossy wood mounts (water pH 5.5–6.2), blooming October–January.",
    botanical_details: {
      family: "Orchidaceae (Orchid Family)",
      native_range: "Endemic to Vietnam — damp montane limestone evergreen forests of Hoa Binh and adjacent northern hills",
      soil_ph: "Driftwood or cork mount padded with a thin layer of live moss, soft water pH 5.5–6.2",
      ecological_features: [
        "Described in 2003 by L. Averyanov & A. Averyanova honoring Prof. Phan Ke Loc",
        "Compact creeping rhizomes with tiny glossy single-leafed pseudobulbs",
        "Slender upright scapes carrying finely veined amber-yellow and reddish-brown blossoms",
        "CITES Appendix II listed; highly sensitive to low humidity and harsh sun"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Mount legal lab-raised plants on mossy bark", instruction: "Never buy wild-collected orchids; attach nursery-raised divisions onto driftwood with a light moss pad." },
      { step: 2, title: "Keep 70–85% humidity with gentle airflow", instruction: "Ideal for cool shade houses or ventilated orchidariums maintained at 16–25°C." },
      { step: 3, title: "Mist daily with soft water and ultra-dilute feed", instruction: "Use rainwater or RO water to protect fine roots; feed quarter-strength fertilizer biweekly." }
    ],
    faqs: [
      { question: "Can Bulbophyllum lockii grow in regular potting soil?", answer: "No; as a mossy-bark epiphyte, it requires cork/wood mounts or ultra-airy fine-bark baskets." },
      { question: "Why do miniature Bulbophyllum pseudobulbs shrivel?", answer: "Low air humidity (below 55%) or root burn from overly concentrated fertilizers are the main causes." }
    ],
    seasonality: {
      north: "Native to northern highlands (Hoa Binh); blooms late autumn to winter (October–January).",
      central: "Suitable only for cool mountain microclimates or climate-controlled orchidariums.",
      south: "Maintain in cooled humid orchidariums kept below 26°C.",
      best_months: [10, 11, 12, 1],
      warning: "CITES Appendix II listed: never harvest wild orchids from forests."
    },
    tags: ["Vietnam Endemic", "Bulbophyllum", "Miniature Orchid", "CITES II", "Orchidaceae"]
  },
  "endemic-87": {
    common_name: "Vietnamese Dendrobium (Dendrobium vietnamense)",
    aliases: ["Vietnam dendrobium", "Vietnamese highland dendrobium"],
    growth_time: "Perennial epiphytic cane orchid; creamy-white blush-rose blossoms with golden throat in spring–early summer",
    description: "Bearing Vietnam’s name in its epithet, this strictly endemic epiphytic orchid was formally described by L. Averyanov in 2005. Forming tidy leafy cane clusters on mossy highland forest branches at 600–1,400 m, it bears delicate creamy-white to blush-rose blossoms accented by a warm golden-orange throat; CITES Appendix II listed.",
    quick_answer: "Dendrobium vietnamense is an epiphytic orchid endemic to Vietnam’s mountain forests (600–1,400 m), described in 2005 and CITES Appendix II listed. Thrives under 50% shade in airy pine bark (pH 5.5–6.2), blooming March–May.",
    botanical_details: {
      family: "Orchidaceae (Orchid Family)",
      native_range: "Endemic to Vietnam — mid-elevation montane evergreen forests of northern and north-central Vietnam",
      soil_ph: "Driftwood mount or slatted basket with medium pine bark and charcoal, water pH 5.5–6.2",
      ecological_features: [
        "Described in 2005 by Prof. Leonid Averyanov bearing Vietnam’s name",
        "Slender clustered leafy canes thriving on airy mid-canopy mossy branches",
        "Delicate creamy-white to pastel-rose tepals paired with a warm golden-orange throat",
        "CITES Appendix II listed; best conserved through asymbiotic laboratory seed propagation"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Select legal lab-raised or nursery-divided stock", instruction: "Avoid wild-collected canes; choose established nursery seedlings grown in clean bark." },
      { step: 2, title: "Mount airily or pot in slatted baskets under 50% shade", instruction: "Provide 3–4 hours of gentle morning sun and rapid root drying after watering." },
      { step: 3, title: "Give a mild cool dry rest in winter", instruction: "Reduce watering and stop high-nitrogen feeds from December to February to trigger March–May flowering." }
    ],
    faqs: [
      { question: "Can Dendrobium vietnamense grow on apartment balconies?", answer: "Yes, bright breezy east- or southeast-facing balconies suit legally propagated nursery plants well." },
      { question: "Why reduce winter watering for highland Dendrobium?", answer: "A mild cool rest mimics mountain seasonality, ripening canes for stronger spring blooms." }
    ],
    seasonality: {
      north: "Well-suited to northern climates; cool winters stimulate abundant March–May flowering.",
      central: "Grows steadily in airy 50%-shaded gardens sheltered from hot dry winds.",
      south: "Produces healthy canes in breezy shade; ease watering in the dry season to encourage spikes.",
      best_months: [3, 4, 5],
      warning: "CITES Appendix II listed: never harvest wild orchids from forests."
    },
    tags: ["Vietnam Endemic", "Dendrobium", "Orchid", "CITES II", "Orchidaceae"]
  },
  // === ENDEMIC BATCH 9 (endemic-88..97) ===
  "endemic-88": {
    common_name: "Chevalier’s Cycad (Cycas chevalieri)",
    aliases: ["Truong Son cycad", "North-Central Vietnam cycad"],
    growth_time: "Very slow-growing understory cycad; branching subterranean stems with glossy pinnate fronds year-round",
    description: "A strictly Vietnam-endemic understory cycad native to the North-Central Truong Son forests (Nghe An, Ha Tinh, Quang Binh, Quang Tri), formally described by J. Leandri in 1931 in honor of botanist Auguste Chevalier. Forming subterranean branching stems topped by lush glossy pinnate fronds, it is listed as Near Threatened (IUCN NT) and CITES Appendix II.",
    quick_answer: "Cycas chevalieri is a North-Central Vietnam endemic cycad (100–700 m), IUCN Near Threatened (NT) and CITES Appendix II listed. Prefers 40–60% shade, fast-draining sandy-humus soil (pH 5.5–6.5), and light watering 1–2 times weekly.",
    botanical_details: {
      family: "Cycadaceae (Cycad Family)",
      native_range: "Endemic to Vietnam — evergreen hill forests of Nghe An, Ha Tinh, Quang Binh, and Quang Tri",
      soil_ph: "Fast-draining sandy-gravelly forest loam, pH 5.5–6.5",
      ecological_features: [
        "Described in 1931 by J. Leandri honoring botanist Auguste Chevalier",
        "Assessed as Near Threatened (IUCN NT) and CITES Appendix II listed",
        "Branching subterranean stems supporting arching 1.2–2 m glossy pinnate fronds",
        "Coralloid roots host nitrogen-fixing cyanobacteria adapted to lean hillside soils"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Use only legally seed-grown nursery plants", instruction: "Never purchase wild-dug cycads from North-Central forests; choose documented seed-grown stock." },
      { step: 2, title: "Plant in fast-draining gritty mix under filtered shade", instruction: "Blend 40% coarse sand/pumice, 40% light loam, and 20% aged compost under 40–50% shade." },
      { step: 3, title: "Water sparingly and feed gently before new flushes", instruction: "Water 1–2 times weekly once soil dries; apply light organic fertilizer at early monsoon." }
    ],
    faqs: [
      { question: "How does Cycas chevalieri differ from Cycas revoluta?", answer: "C. chevalieri is 100% native to Vietnam’s Truong Son forests, forming branching subterranean stems with higher shade tolerance." },
      { question: "Is Cycas chevalieri safe around pets and children?", answer: "No; all Cycas species contain cycasin toxins in seeds and young tissues—place safely away from children and pets." }
    ],
    seasonality: {
      north: "Thrives in large well-drained pots or hillside gardens; new leaf flushes emerge April–June.",
      central: "Native to North-Central Vietnam (Nghe An–Quang Tri); active growth peaks early rainy season.",
      south: "Adapts smoothly to bright filtered tropical gardens with crisp drainage.",
      best_months: [4, 5, 6, 7],
      warning: "IUCN NT & CITES Appendix II: strictly prohibit wild cycad collection."
    },
    tags: ["Vietnam Endemic", "Cycad", "IUCN NT", "CITES II", "Cycadaceae"]
  },
  "endemic-89": {
    common_name: "Bu Gia Map Golden Camellia (Camellia bugiamapensis)",
    aliases: ["Bu Gia Map yellow camellia", "Binh Phuoc golden camellia"],
    growth_time: "Evergreen streamside small tree; bright waxy golden flowers in cool dry season",
    description: "A strictly Vietnam-endemic golden camellia discovered in Bu Gia Map National Park (Binh Phuoc Province, southeastern Vietnam) and published by G. Orel, A.S. Curry, Luu Hong Truong & Nguyen Quoc Dat in 2014. With fewer than 50 mature wild trees estimated along shaded streamside slopes, it is assessed as Critically Endangered (CR).",
    quick_answer: "Camellia bugiamapensis is a Critically Endangered (IUCN CR) golden camellia endemic exclusively to Bu Gia Map National Park (Binh Phuoc, 300–800 m). Thrives under 50–70% canopy shade in acidic basalt soil (pH 4.8–5.8), blooming November–February.",
    botanical_details: {
      family: "Theaceae (Tea Family)",
      native_range: "Endemic to Vietnam — streamside evergreen forests of Bu Gia Map National Park, Binh Phuoc Province",
      soil_ph: "Acidic humus-rich basalt streamside loam with steady drainage, pH 4.8–5.8",
      ecological_features: [
        "Published in 2014 by G. Orel, A.S. Curry, Luu Hong Truong, and Nguyen Quoc Dat",
        "Critically Endangered (CR) with fewer than 50 mature wild individuals estimated",
        "Small evergreen tree up to 6–7 m adapted to warm lowland humid forests of southeastern Vietnam",
        "Luminous golden-yellow waxy cupped flowers blooming November–February"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Protect wild stands and source only legal conservation stock", instruction: "Never acquire wild-dug plants; support controlled nursery cutting propagation programs." },
      { step: 2, title: "Grow under 60% shade in acidic basalt humus", instruction: "Blend basalt/light loam, composted pine bark, vermicompost, and leaf mold (pH 5.0–5.6)." },
      { step: 3, title: "Mulch roots and keep evenly moist through dry season", instruction: "Water 3–4 times weekly in dry heat while maintaining crisp root drainage." }
    ],
    faqs: [
      { question: "Does Camellia bugiamapensis tolerate warm southern climates?", answer: "Better than highland camellias because it originates at 300–800 m in Binh Phuoc, provided it receives 60% shade and steady root moisture." },
      { question: "Why is it Critically Endangered (CR)?", answer: "Its entire wild population is confined to a few streamside pockets inside Bu Gia Map National Park with under 50 mature trees." }
    ],
    seasonality: {
      north: "Grow ex situ in shaded greenhouses; shield from cold snaps below 10°C.",
      central: "Suitable for shaded lower Central Highlands and southern coastal foothill gardens.",
      south: "Native to Bu Gia Map National Park (Binh Phuoc); blooms peak November–February.",
      best_months: [11, 12, 1, 2],
      warning: "Critically Endangered (CR): strictly never disturb wild trees in Bu Gia Map."
    },
    tags: ["Vietnam Endemic", "Golden Camellia", "Bu Gia Map", "IUCN CR", "Theaceae"]
  },
  "endemic-90": {
    common_name: "Nghe An Golden Camellia (Camellia ngheanensis)",
    aliases: ["Nghe An yellow camellia", "Western Nghe An camellia"],
    growth_time: "Evergreen woody shrub; multi-petaled bright yellow flowers in winter",
    description: "A strictly Vietnam-endemic golden camellia native to western Nghe An Province (North-Central Vietnam), described by Vietnamese botanists N.D. Do, V.D. Luong, N.S. Ly, T.H. Le & D.H. Nguyen in 2019. Inhabiting humid mountain evergreen forest understories, it bears luminous multi-petaled yellow flowers framed by large leathery leaves.",
    quick_answer: "Camellia ngheanensis is a golden camellia endemic to western Nghe An (400–1,000 m), published in 2019. Prefers 50–70% forest shade and acidic humus soil (pH 4.8–5.6), blooming golden-yellow in November–February.",
    botanical_details: {
      family: "Theaceae (Tea Family)",
      native_range: "Endemic to Vietnam — humid mountain evergreen forests of western Nghe An Province",
      soil_ph: "Acidic humus-rich forest loam with crisp drainage, pH 4.8–5.6",
      ecological_features: [
        "Described in 2019 by Vietnamese botanists N.D. Do, V.D. Luong, N.S. Ly, T.H. Le & D.H. Nguyen",
        "Bright multi-petaled bowl-shaped golden blossoms opening during cool winter months",
        "Large glossy leathery leaves with prominent lower venation thriving in deep forest shade",
        "Part of Nghe An’s remarkable endemic golden camellia diversity alongside C. puhoatensis and C. quephongensis"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Choose legally rooted nursery cuttings", instruction: "Select established nursery-propagated saplings in acidic pots rather than wild-dug plants." },
      { step: 2, title: "Shelter under 60% shade away from hot dry winds", instruction: "Provide humid microclimates and windbreaks during dry summer foehn winds." },
      { step: 3, title: "Feed organically and mulch the root zone", instruction: "Apply aged compost at monsoon transitions and water 2–3 times weekly without waterlogging." }
    ],
    faqs: [
      { question: "How many endemic Nghe An golden camellias are featured here?", answer: "Three distinct Nghe An endemics are documented: C. puhoatensis (endemic-62), C. quephongensis (endemic-71), and C. ngheanensis (endemic-90)." },
      { question: "What water quality is best for potted golden camellias?", answer: "Rainwater or soft dechlorinated water (pH 5.5–6.5) prevents alkaline soil drift." }
    ],
    seasonality: {
      north: "Thrives in shaded humid hillside gardens of northern midlands.",
      central: "Native to western Nghe An; peak blooms occur November–February.",
      south: "Requires deeply shaded humid microclimates with 65% shade cloth.",
      best_months: [11, 12, 1, 2],
      warning: "Do not harvest wild flowers or dig saplings in protected Nghe An forests."
    },
    tags: ["Vietnam Endemic", "Golden Camellia", "Nghe An", "Theaceae"]
  },
  "endemic-91": {
    common_name: "Dak Lak Dendrobium (Dendrobium daklakense)",
    aliases: ["Dak Lak orchid", "Central Highlands Formosae dendrobium"],
    growth_time: "Compact epiphytic cane orchid; long-lasting waxy white blooms with orange lip in spring–early summer",
    description: "A strictly Vietnam-endemic epiphytic orchid native to Dak Lak Province in the Central Highlands, described by Nguyen Thien Tich, A. Schuiteman & J.J. Vermeulen in 2010. Compact in stature, it bears crisp waxy white blossoms dramatically contrasted by a vivid golden-orange lip; CITES Appendix II listed.",
    quick_answer: "Dendrobium daklakense is an epiphytic orchid endemic to Dak Lak (600–1,200 m), published in 2010 and CITES Appendix II listed. Thrives under 50% shade in airy pine bark (water pH 5.5–6.2), blooming white-and-orange in March–May.",
    botanical_details: {
      family: "Orchidaceae (Orchid Family)",
      native_range: "Endemic to Vietnam — highland evergreen and semi-deciduous forests of Dak Lak Province",
      soil_ph: "Driftwood mount or small slatted basket with medium pine bark, water pH 5.5–6.2",
      ecological_features: [
        "Described in 2010 by Nguyen Thien Tich, A. Schuiteman & J.J. Vermeulen",
        "Member of section Formosae with thick waxy white tepals and a striking golden-orange lip",
        "Compact leafy canes thriving with brisk airflow and fast-drying aerial roots",
        "CITES Appendix II listed; propagate strictly via asymbiotic laboratory seed culture"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Acquire only legally lab-raised seedlings", instruction: "Never buy wild-stripped Central Highlands orchids; choose clean bark-established lab stock." },
      { step: 2, title: "Mount airily or pot tightly under 50% shade", instruction: "Offer 3–4 hours of gentle morning sun and brisk airflow; avoid oversized wet pots." },
      { step: 3, title: "Ease watering in winter to initiate spring spikes", instruction: "Water regularly in rainy growth months and reduce slightly December–February for March–May blooms." }
    ],
    faqs: [
      { question: "How long do Dendrobium daklakense flowers last?", answer: "Thick waxy Formosae petals stay fresh 3–5 weeks when kept dry from overhead misting." },
      { question: "Can it grow on urban balconies?", answer: "Yes, nursery-raised seedlings adapt nicely to bright breezy balconies with 50% shade." }
    ],
    seasonality: {
      north: "Grows well in ventilated shade houses sheltered from cold winter rain; blooms March–May.",
      central: "Native to Dak Lak (Central Highlands); peaks in bloom March–May.",
      south: "Thrives in airy orchid houses; ease watering late in the year to encourage spikes.",
      best_months: [3, 4, 5],
      warning: "CITES Appendix II listed: never harvest wild orchids from Dak Lak forests."
    },
    tags: ["Vietnam Endemic", "Dendrobium", "Dak Lak", "CITES II", "Orchidaceae"]
  },
  "endemic-92": {
    common_name: "Bach Ma Fan Palm (Licuala bachmaensis)",
    aliases: ["Bach Ma licuala", "Hue understory fan palm"],
    growth_time: "Slow-growing understory fan palm (1–2.5 m); circular pleated emerald fronds year-round",
    description: "A strictly Vietnam-endemic understory fan palm described in 2008 by Andrew Henderson, Ninh Khac Ban & Nguyen Quoc Dung from Bach Ma National Park (Thua Thien Hue, central Vietnam). Thriving in one of Vietnam’s wettest evergreen rainforests, it forms sculptural circular pleated emerald-green palmate fronds.",
    quick_answer: "Licuala bachmaensis is an understory fan palm endemic to Bach Ma National Park (Thua Thien Hue, 200–1,200 m), published in 2008. Prefers 60–75% shade, moist acidic forest humus (pH 5.0–6.0), and regular watering 3–4 times weekly.",
    botanical_details: {
      family: "Arecaceae (Palm Family)",
      native_range: "Endemic to Vietnam — wet evergreen rainforests of Bach Ma National Park (Thua Thien Hue) and adjacent Da Nang",
      soil_ph: "Moist acidic leaf-mold forest loam with steady drainage, pH 5.0–6.0",
      ecological_features: [
        "Published in 2008 by Andrew Henderson (NYBG), Ninh Khac Ban, and Nguyen Quoc Dung",
        "Sculptural circular deeply pleated emerald-green fan fronds on slender spiny petioles",
        "Adapted to Bach Ma’s high-rainfall mountain climate (>3,500 mm/year)",
        "Vital understory component stabilizing headwater soils in central Vietnam"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Germinate fresh seeds from legal conservation trees", instruction: "Sow cleaned fresh seeds in warm damp sand-humus (24–28°C); germination takes 2–4 months." },
      { step: 2, title: "Grow under 65–75% shade in airy humus soil", instruction: "Blend light loam, pine bark humus, rinsed coco coir, and perlite; shield from midday sun." },
      { step: 3, title: "Maintain high humidity and soft-water irrigation", instruction: "Water 3–4 times weekly in warm seasons and mist surrounding air if kept on shaded patios." }
    ],
    faqs: [
      { question: "How does Licuala bachmaensis differ from Licuala bidoupensis?", answer: "L. bachmaensis grows in warmer wet mid-elevation forests of Bach Ma (Hue), whereas L. bidoupensis is restricted to cool 1,400–1,800 m Bidoup cloud forests." },
      { question: "Why avoid harvesting wild fan-palm fronds?", answer: "Slow-growing understory palms recover poorly from defoliation, threatening localized endemic stands." }
    ],
    seasonality: {
      north: "Thrives in shaded humid pots spring–autumn; shelter from dry cold winter winds.",
      central: "Native to Bach Ma National Park (Thua Thien Hue); lush year-round.",
      south: "Adapts well beneath shaded humid tropical garden canopies.",
      best_months: [5, 6, 7, 8, 9, 10],
      warning: "Never cut fronds or dig wild palms inside Bach Ma National Park."
    },
    tags: ["Vietnam Endemic", "Licuala", "Bach Ma", "Fan Palm", "Arecaceae"]
  },
  "endemic-93": {
    common_name: "Dakrong Fan Palm (Licuala dakrongensis)",
    aliases: ["Dakrong licuala", "Quang Tri fan palm"],
    growth_time: "Slow-growing compact understory fan palm (1–2 m); pleated dark-green wedge-segmented leaves year-round",
    description: "A strictly Vietnam-endemic understory fan palm discovered in Dakrong Nature Reserve (Quang Tri Province, central Vietnam) and published by A. Henderson, Ninh Khac Ban & Bui Van Thanh in 2010. Forming compact rosettes of broad pleated fan-shaped dark-green leaves along shaded rocky stream ravines, it is a botanical jewel of the central Truong Son corridor.",
    quick_answer: "Licuala dakrongensis is a compact fan palm endemic to Dakrong Nature Reserve (Quang Tri, 200–700 m), published in 2010. Prefers 60–70% shade, moist acidic forest humus (pH 5.0–6.0), and watering 3 times weekly.",
    botanical_details: {
      family: "Arecaceae (Palm Family)",
      native_range: "Endemic to Vietnam — shaded rocky streamside forests of Dakrong Nature Reserve, Quang Tri Province",
      soil_ph: "Moist forest humus mixed with fine stream grit, pH 5.0–6.0",
      ecological_features: [
        "Published in 2010 by Andrew Henderson (NYBG), Ninh Khac Ban, and Bui Van Thanh",
        "Compact clustering habit with broad pleated wedge-segmented fan leaves",
        "Narrowly confined to the Dakrong–Phong Dien humid forest corridor",
        "Highly sensitive to canopy opening and dry winds"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Propagate legally from botanical-garden seeds", instruction: "Never dig wild rosettes from Dakrong Nature Reserve; sow fresh legal seeds in clean damp sand." },
      { step: 2, title: "Grow in deep shade sheltered from hot dry winds", instruction: "Maintain under 65% shade cloth or canopy trees in airy pine-bark humus and perlite." },
      { step: 3, title: "Keep evenly moist and feed gently", instruction: "Water 3 times weekly when surface dries slightly; top-dress with mild organic compost every 2–3 months." }
    ],
    faqs: [
      { question: "Can Licuala dakrongensis be kept indoors?", answer: "Legally grown specimens suit bright shaded lobbies with >60% humidity away from dry air-conditioning drafts." },
      { question: "Why is the Dakrong corridor botanically important?", answer: "It bridges Northern and Central Truong Son ecosystems, harboring numerous micro-endemic palms, camellias, gingers, and orchids." }
    ],
    seasonality: {
      north: "Thrives spring–autumn in humid shade; shield from dry winter chills.",
      central: "Native to Dakrong Nature Reserve (Quang Tri); grows strongest August–December.",
      south: "Flourishes year-round in shaded humid tropical gardens.",
      best_months: [8, 9, 10, 11, 12],
      warning: "Never harvest wild seeds or plants inside Dakrong Nature Reserve."
    },
    tags: ["Vietnam Endemic", "Licuala", "Dakrong", "Quang Tri", "Arecaceae"]
  },
  "endemic-94": {
    common_name: "Interrupted Karst Voodoo Lily (Amorphophallus interruptus)",
    aliases: ["Northern Vietnam amorphophallus", "Karst voodoo lily"],
    growth_time: "Winter-dormant tuberous arum; sculptural cream-and-maroon spathe blooms in late spring",
    description: "A strictly Vietnam-endemic tuberous arum native to limestone karst hills of northern Vietnam (Hanoi, Ha Nam, Ninh Binh), originally described by A. Engler & K. Gehrmann in 1911. Assessed as Critically Endangered (CR) on the IUCN Red List due to severe habitat loss from limestone quarrying and infrastructure expansion.",
    quick_answer: "Amorphophallus interruptus is a Critically Endangered (IUCN CR) karst arum endemic to northern Vietnam (50–400 m). Dormant in winter (Nov–Mar), it blooms in April–June and requires gritty alkaline limestone mix (pH 6.5–7.5).",
    botanical_details: {
      family: "Araceae (Arum Family)",
      native_range: "Endemic to Vietnam — low limestone karst forests of Hanoi (Huong Son), Ha Nam, and Ninh Binh",
      soil_ph: "Ultra-draining mineral-rich limestone crevice humus, pH 6.5–7.5",
      ecological_features: [
        "Published in 1911 by German botanists A. Engler & K. Gehrmann",
        "Critically Endangered (CR) on the IUCN Red List due to limestone quarrying and narrow range",
        "Sculptural pale cream-green spathe flushed maroon at the base surrounding a slender spadix",
        "Strict seasonal cycle: dry winter tuber dormancy followed by late-spring flowering before leaf emergence"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Protect wild karst hills and use only legal research offsets", instruction: "Never dig tubers of this IUCN CR species; conserve exclusively via botanical-garden offsets." },
      { step: 2, title: "Pot deeply in ultra-airy limestone grit mix", instruction: "Combine 40% pumice/limestone grit, 30% fine bark, 20% light loam, and 10% vermicompost." },
      { step: 3, title: "Keep completely dry during winter dormancy", instruction: "Stop watering once foliage dies down in November; store tubers dry and cool until April sprouting." }
    ],
    faqs: [
      { question: "Is Amorphophallus interruptus edible?", answer: "Absolutely not: it is Critically Endangered (CR) and raw Araceae tissues contain irritating calcium oxalate crystals." },
      { question: "Why is it named interruptus?", answer: "The epithet describes a characteristic sterile gap interrupting the male and female floral zones along the spadix." }
    ],
    seasonality: {
      north: "Native to northern limestone karsts; blooms April–June and rests dry November–March.",
      central: "Keep only in shaded mineral research pots with strict dry dormancy.",
      south: "Requires completely dry cool storage during dormancy to prevent tuber rot.",
      best_months: [4, 5, 6],
      warning: "Critically Endangered (IUCN CR): strictly never dig wild tubers."
    },
    tags: ["Vietnam Endemic", "Amorphophallus", "IUCN CR", "Karst", "Araceae"]
  },
  "endemic-95": {
    common_name: "Phu Yen Wild Turmeric (Curcuma pambrosima)",
    aliases: ["Phu Yen curcuma", "South-Central wild ginger"],
    growth_time: "Dry-season dormant rhizome; pale green and white-blush-pink inflorescences in early rainy season",
    description: "A strictly Vietnam-endemic wild ginger described by J. Leong-Skornickova & N.S. Ly in 2010 from Phu Yen Province in south-central Vietnam. Listed as Data Deficient (IUCN DD) pending further field surveys, it emerges in open forest edges with graceful pale-green bracts topped by white-and-blush-pink coma bracts.",
    quick_answer: "Curcuma pambrosima is a Data Deficient (IUCN DD) wild ginger endemic to Phu Yen (100–500 m), published in 2010. Prefers filtered sun, fast-draining sandy-humus soil (pH 5.8–6.8), blooming May–August with dry dormancy December–April.",
    botanical_details: {
      family: "Zingiberaceae (Ginger Family)",
      native_range: "Endemic to Vietnam — open forest margins and evergreen woodlands of Phu Yen Province",
      soil_ph: "Fast-draining sandy forest humus with moderate organic matter, pH 5.8–6.8",
      ecological_features: [
        "Described in 2010 by J. Leong-Skornickova and Dr. Ly Ngoc Sam",
        "Listed as Data Deficient (IUCN DD), needing further wild population assessments",
        "Graceful pale-green fertile bracts crowned by white-to-soft-blush coma bracts and yellow-marked white flowers",
        "Distinct dry-season rhizome dormancy followed by early-monsoon flowering"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Pot in fast-draining sandy-humus media", instruction: "Blend 35% coarse sand/pumice, 45% light loam, and 20% aged compost." },
      { step: 2, title: "Water evenly under 50% filtered sun in rainy months", instruction: "Irrigate 3 times weekly from May to October to support lush foliage and blooms." },
      { step: 3, title: "Keep completely dry during seasonal dormancy", instruction: "Withhold water from December to April after foliage naturally yellows." }
    ],
    faqs: [
      { question: "How does Curcuma pambrosima differ from Curcuma sahuynhensis?", answer: "C. pambrosima (Phu Yen) has white-to-soft-blush coma bracts, whereas C. sahuynhensis (Quang Ngai) displays vivid deep rose-magenta coma bracts." },
      { question: "Why is it listed as Data Deficient (DD)?", answer: "Discovered only in 2010 from a narrow area, its full wild population trend still requires field monitoring." }
    ],
    seasonality: {
      north: "Grow in bright summer pots and store dry indoors over cold winters.",
      central: "Native to Phu Yen Province; blooms peak May–August.",
      south: "Suited to wet/dry seasonality; withhold irrigation during dry dormancy.",
      best_months: [5, 6, 7, 8],
      warning: "Avoid digging wild rhizomes; support field conservation surveys."
    },
    tags: ["Vietnam Endemic", "Curcuma", "Phu Yen", "IUCN DD", "Zingiberaceae"]
  },
  "endemic-96": {
    common_name: "Thua Thien Hue Wax Plant (Hoya thuathienhuensis)",
    aliases: ["Hue hoya", "Annamite wax vine"],
    growth_time: "Perennial epiphytic vine; spherical creamy-white blush-pink waxy flower umbels in summer–autumn",
    description: "A strictly Vietnam-endemic epiphytic wax plant native to the Annamite mountain forests of Thua Thien Hue Province (described by Tran The Bach, Michele Rodda & N. Simonsson in 2011). Climbing mossy rainforest trunks, it bears spherical umbels of glossy star-shaped creamy-white to blush-pink waxy flowers.",
    quick_answer: "Hoya thuathienhuensis is an epiphytic wax vine endemic to Thua Thien Hue (500–1,200 m), published in 2011. Prefers 50–60% filtered shade and airy bark media (pH 5.8–6.5), blooming May–September.",
    botanical_details: {
      family: "Apocynaceae (Dogbane Family)",
      native_range: "Endemic to Vietnam — humid Annamite mountain evergreen forests of Thua Thien Hue Province",
      soil_ph: "Airy bark mix of fine pine bark, pumice/perlite, and rinsed coco chips, pH 5.8–6.5",
      ecological_features: [
        "Published in 2011 by Dr. Tran The Bach (IEBR), Michele Rodda, and N. Simonsson",
        "Slender climbing vine with glossy dark-green elliptic leaves adapted to central mountain rain",
        "Balanced spherical umbels of waxy creamy-white blush-pink star blossoms",
        "Old peduncles re-bloom repeatedly and must be left intact after flowering"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Grow snug in an airy hanging bark basket", instruction: "Blend 50% fine pine bark, 30% pumice/perlite, and 20% rinsed coco coir chips." },
      { step: 2, title: "Provide bright filtered shade and gentle breezes", instruction: "Hang under 50–60% shade cloth or an east-facing balcony shielded from harsh afternoon sun." },
      { step: 3, title: "Dry slightly between waterings and keep spent spurs", instruction: "Water 2–3 times weekly in warm months and never prune off old flower peduncles." }
    ],
    faqs: [
      { question: "Is Hoya thuathienhuensis easy to root from nursery cuttings?", answer: "Yes, 2–3 node cuttings from legal nursery plants root in damp moss or perlite within 2–3 weeks." },
      { question: "Are the flowers fragrant?", answer: "Like many Vietnamese rainforest Hoyas, blossoms emit a soft sweet fragrance strongest in the evening." }
    ],
    seasonality: {
      north: "Thrives in shaded hanging baskets spring–autumn; protect from cold winter winds.",
      central: "Native to Thua Thien Hue mountains; blooms peak May–September.",
      south: "Grows steadily in breezy 60%-shaded orchid houses.",
      best_months: [5, 6, 7, 8, 9],
      warning: "Do not collect wild vines from protected forests in Thua Thien Hue."
    },
    tags: ["Vietnam Endemic", "Hoya", "Thua Thien Hue", "Wax Plant", "Apocynaceae"]
  },
  "endemic-97": {
    common_name: "Phan Ke Loc’s Cast-Iron Plant (Aspidistra locii)",
    aliases: ["Quang Nam aspidistra", "Loc’s cast-iron plant"],
    growth_time: "Perennial shade foliage herb; glossy arching evergreen leaves and ground-level purple-brown star-bell flowers in spring–summer",
    description: "A strictly Vietnam-endemic forest-floor perennial native to Quang Nam and Da Nang mountains in central Vietnam, described by N. Arnautov & J. Bogner in 2004 in honor of Prof. Phan Ke Loc. Forming lush glossy dark-green tufts, it produces unusual ground-level fleshy star-bell flowers in deep purplish-brown with pale cream-yellow markings.",
    quick_answer: "Aspidistra locii is a deep-shade forest herb endemic to Quang Nam and Da Nang (300–1,000 m), published in 2004. Thrives in loose humus mix (pH 5.5–6.5), watered 2–3 times weekly, blooming near soil level in March–June.",
    botanical_details: {
      family: "Asparagaceae (Asparagus Family)",
      native_range: "Endemic to Vietnam — humid low-to-mid-elevation evergreen forests of Quang Nam and Da Nang",
      soil_ph: "Loose humus-rich forest leaf mold with crisp drainage, pH 5.5–6.5",
      ecological_features: [
        "Published in 2004 in Willdenowia by N. Arnautov & J. Bogner honoring Prof. Phan Ke Loc",
        "Ground-level fleshy purplish-brown star-bell flowers marked cream-yellow inside",
        "Outstanding low-light resilience suited to shaded indoor or courtyard containers",
        "Easily maintained ex situ via clean rhizome division from legal collections"
      ]
    },
    how_to_grow_steps: [
      { step: 1, title: "Pot in loose humus mix in indirect light", instruction: "Blend light loam, leaf mold, buffered coco coir, and perlite (3:3:2:2) out of harsh direct sun." },
      { step: 2, title: "Water moderately as topsoil dries", instruction: "Irrigate 2–3 times weekly in warm seasons and avoid standing water in saucers." },
      { step: 3, title: "Keep rhizome surface exposed for ground blooms", instruction: "Avoid thick gravel mulch so March–June flowers open clearly at soil level." }
    ],
    faqs: [
      { question: "Does Aspidistra locii thrive in low-light apartments?", answer: "Yes, its deep-shade rainforest origin makes it exceptionally tough in low-to-medium indirect light." },
      { question: "Why are several Vietnamese endemics named locii or lockii?", answer: "They honor Prof. Phan Ke Loc, a pioneering Vietnamese botanist who contributed greatly to documenting Vietnam’s flora." }
    ],
    seasonality: {
      north: "Reliable shaded indoor container plant year-round; shield from cold drafts.",
      central: "Native to Quang Nam and Da Nang; ground-level blooms peak March–June.",
      south: "Stays glossy and lush year-round under deep garden shade.",
      best_months: [3, 4, 5, 6],
      warning: "Never dig wild rhizomes from Quang Nam–Da Nang protected forests."
    },
    tags: ["Vietnam Endemic", "Aspidistra", "Quang Nam", "Deep Shade", "Asparagaceae"]
  }
};

/**
 * Ham dia phuong hoa du lieu cay trong:
 * - Khi lang === 'en': Thay thế toàn bộ dữ liệu văn bản bằng tiếng Anh chuẩn.
 * - Khi lang === 'vi': Giữ nguyên dữ liệu tiếng Việt gốc.
 */
export function localizePlant(plant: Plant, lang: 'vi' | 'en' | 'zh'): Plant {
  if (lang === 'vi') return plant;
  const base = localizePlantEnBase(plant);
  if (lang === 'en') return base;
  const zh = getZhPlant(plant.id);
  if (!zh) return base;
  return {
    ...base,
    common_name: zh.common_name || base.common_name,
    aliases: zh.aliases?.length ? zh.aliases : base.aliases,
    description: zh.description || base.description,
    quick_answer: zh.quick_answer || base.quick_answer,
    growth_time: zh.growth_time || base.growth_time,
    seasonality: zh.seasonality && base.seasonality ? {
      ...base.seasonality,
      north: zh.seasonality.north || base.seasonality.north,
      central: zh.seasonality.central || base.seasonality.central,
      south: zh.seasonality.south || base.seasonality.south,
      warning: zh.seasonality.warning || base.seasonality.warning,
    } : base.seasonality,
    medical_info: zh.medical_info && base.medical_info ? {
      ...base.medical_info,
      uses: zh.medical_info.uses?.length ? zh.medical_info.uses : base.medical_info.uses,
      folk_remedies: zh.medical_info.folk_remedies?.length ? zh.medical_info.folk_remedies : base.medical_info.folk_remedies,
      preparation: zh.medical_info.preparation?.length ? zh.medical_info.preparation : base.medical_info.preparation,
      toxicity_warning: zh.medical_info.toxicity_warning || base.medical_info.toxicity_warning,
      contraindications: zh.medical_info.contraindications?.length ? zh.medical_info.contraindications : base.medical_info.contraindications,
      drug_interactions: zh.medical_info.drug_interactions?.length ? zh.medical_info.drug_interactions : base.medical_info.drug_interactions,
      disclaimer: zh.medical_info.disclaimer || base.medical_info.disclaimer,
      confusion_risk: zh.medical_info.confusion_risk && base.medical_info.confusion_risk ? {
        confused_with: zh.medical_info.confusion_risk.confused_with || base.medical_info.confusion_risk.confused_with,
        distinguishing_features: zh.medical_info.confusion_risk.distinguishing_features || base.medical_info.confusion_risk.distinguishing_features,
      } : base.medical_info.confusion_risk,
    } : base.medical_info,
    botanical_details: zh.botanical_details && base.botanical_details ? {
      ...base.botanical_details,
      family: zh.botanical_details.family || base.botanical_details.family,
      native_range: zh.botanical_details.native_range || base.botanical_details.native_range,
      active_compounds: zh.botanical_details.active_compounds?.length ? zh.botanical_details.active_compounds : base.botanical_details.active_compounds,
      ecological_features: zh.botanical_details.ecological_features?.length ? zh.botanical_details.ecological_features : base.botanical_details.ecological_features,
      soil_ph: zh.botanical_details.soil_ph || base.botanical_details.soil_ph,
      ideal_temp: zh.botanical_details.ideal_temp || base.botanical_details.ideal_temp,
      pot_size: zh.botanical_details.pot_size || base.botanical_details.pot_size,
    } : base.botanical_details,
    how_to_grow_steps: zh.how_to_grow_steps?.length ? zh.how_to_grow_steps : base.how_to_grow_steps,
    faqs: zh.faqs?.length ? zh.faqs : base.faqs,
    monetization_tips: zh.monetization_tips?.length ? zh.monetization_tips : base.monetization_tips,
    tags: zh.tags?.length ? zh.tags : base.tags,
  };
}

const MEDICAL_SAFETY_EN_MAP: Record<string, { contraindications?: string[]; drug_interactions?: string[] }> = {
  'herb-68': {
    contraindications: ['Pregnant women', 'Individuals with active bleeding, menorrhagia, or bleeding gastric ulcers']
  },
  'herb-74': {
    contraindications: ['Pregnant women', 'Individuals with low blood pressure or cold-deficient constitution']
  },
  'herb-79': {
    contraindications: ['Pregnant women', 'Individuals with chronic kidney failure']
  },
  'herb-81': {
    contraindications: ['Pregnant women', 'Individuals with spleen-stomach deficiency-cold and diarrhea']
  },
  'herb-83': {
    contraindications: ['Patients with chronic kidney failure or hyperkalemia', 'Pregnant women', 'Individuals with low blood pressure']
  },
  'herb-84': {
    contraindications: ['Pregnant women', 'Individuals experiencing diarrhea or cold abdomen']
  },
  'herb-85': {
    contraindications: ['Pregnant women', 'Individuals with blood deficiency or yin deficiency with excess fire']
  },
  'herb-86': {
    contraindications: ['Do not consume the seeds', 'Individuals taking strong sedative medications']
  },
  'herb-87': {
    contraindications: ['Pregnant women and young children', 'Individuals operating machinery', 'Patients with liver failure']
  },
  'herb-88': {
    contraindications: ['Do not drink raw juice', 'Use caution in the first trimester if at risk of miscarriage']
  },
  'herb-89': {
    contraindications: ['Patients with oxalate kidney stones', 'Pregnant women', 'Individuals with spleen-stomach deficiency-cold']
  },
  'herb-90': {
    contraindications: ['Pregnant women', 'Do not combine arbitrarily with licorice']
  },
  'herb-95': {
    contraindications: ['Individuals with yin deficiency and internal heat']
  },
  'herb-96': {
    contraindications: ['Patients with liver or kidney failure', 'Pregnant women', 'Do not use raw without proper roasting/processing']
  }
};

function localizePlantEnBase(plant: Plant, lang: 'vi' | 'en' | 'zh' = 'en'): Plant {
  if (lang === 'vi') return plant;

  // 1. Kiểm tra nếu cây có dữ liệu dịch tự động ngầm từ Database MySQL
  const dbEn = typeof plant.translations_en === 'string'
    ? (() => { try { return JSON.parse(plant.translations_en); } catch { return null; } })()
    : plant.translations_en;

  if (dbEn && typeof dbEn === 'object') {
    return {
      ...plant,
      common_name: plant.common_name_en || dbEn.common_name || plant.scientific_name,
      description: plant.description_en || dbEn.description || plant.description,
      quick_answer: dbEn.quick_answer || plant.quick_answer,
      growth_time: dbEn.growth_time || plant.growth_time,
      medical_info: dbEn.medical_info ? { ...plant.medical_info, ...dbEn.medical_info } : plant.medical_info,
      how_to_grow_steps: dbEn.how_to_grow_steps || plant.how_to_grow_steps,
      faqs: dbEn.faqs || plant.faqs,
      monetization_tips: dbEn.monetization_tips || plant.monetization_tips,
      tags: dbEn.tags || plant.tags,
    };
  }

  // 2. Kiểm tra từ điển cây hạt giống có sẵn
  const enData = PLANT_ENGLISH_MAP[plant.id];
  if (!enData) {
    const safetyEn = MEDICAL_SAFETY_EN_MAP[plant.id];
    // Nếu không có bản dịch cụ thể, dùng tên tiếng Anh trong DB hoặc tên khoa học quốc tế
    return {
      ...plant,
      common_name: plant.common_name_en || plant.scientific_name,
      description: plant.description_en || plant.description,
      medical_info: safetyEn && plant.medical_info ? { ...plant.medical_info, ...safetyEn } : plant.medical_info,
    };
  }

  return {
    ...plant,
    common_name: enData.common_name,
    aliases: enData.aliases,
    description: enData.description,
    quick_answer: enData.quick_answer || plant.quick_answer,
    growth_time: enData.growth_time,
    seasonality: enData.seasonality
      ? {
          ...plant.seasonality,
          ...enData.seasonality,
        }
      : plant.seasonality,
    medical_info: enData.medical_info
      ? {
          ...plant.medical_info,
          ...enData.medical_info,
        }
      : plant.medical_info,
    botanical_details: enData.botanical_details
      ? {
          ...plant.botanical_details,
          ...enData.botanical_details,
        }
      : plant.botanical_details,
    how_to_grow_steps: enData.how_to_grow_steps || plant.how_to_grow_steps,
    faqs: enData.faqs || plant.faqs,
    monetization_tips: enData.monetization_tips || plant.monetization_tips,
    tags: enData.tags || plant.tags,
  };
}
