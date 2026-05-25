import {
  Droplet,
  FlaskConical,
  Gauge,
  Leaf,
  Sprout,
  Thermometer,
  Waves,
  Zap,
} from '../components/VectorIcons';

export const userProfile = {
  name: 'D-HydroQuack User',
  email: 'hydroquack@example.com',
  location: 'Indoor Hydroponics Unit',
};

export const sensorValues = [
  {
    id: 'temperature',
    title: 'Temperature',
    value: '26.4',
    unit: 'C',
    helper: 'Ideal range',
    status: 'Stable',
    icon: Thermometer,
  },
  {
    id: 'ph',
    title: 'pH Level',
    value: '6.2',
    unit: 'pH',
    helper: 'Balanced',
    status: 'Good',
    icon: FlaskConical,
  },
  {
    id: 'tds',
    title: 'TDS',
    value: '740',
    unit: 'ppm',
    helper: 'Nutrients active',
    status: 'Normal',
    icon: Gauge,
  },
  {
    id: 'water',
    title: 'Water Level',
    value: '82',
    unit: '%',
    helper: 'Reservoir full',
    status: 'Healthy',
    icon: Waves,
  },
];

export const systemStatus = [
  {
    id: 'pump',
    title: 'Pump Status',
    value: 'ON',
    helper: 'Circulating every 15 min',
    icon: Zap,
  },
  {
    id: 'nutrients',
    title: 'Nutrient Mix',
    value: 'Ready',
    helper: 'Solution strength is stable',
    icon: Droplet,
  },
  {
    id: 'growth',
    title: 'Growth Stage',
    value: 'Vegetative',
    helper: 'Leaf growth is active',
    icon: Leaf,
  },
];

export const nutrientValues = [
  {
    id: 'ph',
    title: 'pH',
    value: '6.2',
    unit: '',
    helper: 'Target: 5.8 - 6.5',
    icon: FlaskConical,
  },
  {
    id: 'tds',
    title: 'TDS',
    value: '740',
    unit: 'ppm',
    helper: 'Target: 650 - 850 ppm',
    icon: Gauge,
  },
  {
    id: 'water',
    title: 'Water',
    value: '82',
    unit: '%',
    helper: 'Refill soon below 35%',
    icon: Waves,
  },
  {
    id: 'nutrient',
    title: 'Nutrient',
    value: '64',
    unit: '%',
    helper: 'A/B solution remaining',
    icon: Droplet,
  },
];

export const recommendations = [
  {
    id: 'rec-1',
    title: 'Keep monitoring pH',
    body: 'The current pH is within the safe lettuce range.',
  },
  {
    id: 'rec-2',
    title: 'Top up water this week',
    body: 'Water level is healthy, but a light refill will keep the reservoir steady.',
  },
];

export const plants = [
  {
    id: 'lettuce',
    name: 'Romaine Lettuce',
    status: 'Healthy',
    stage: 'Vegetative',
    days: 'Day 18',
    image: require('../assets/plant1.png'),
  },
  {
    id: 'basil',
    name: 'Sweet Basil',
    status: 'Growing',
    stage: 'Seedling',
    days: 'Day 9',
    image: require('../assets/plant2.png'),
  },
  {
    id: 'bokchoy',
    name: 'Bok Choy',
    status: 'Needs light',
    stage: 'Early growth',
    days: 'Day 12',
    image: require('../assets/plant3.png'),
  },
];

export const setupCards = [
  {
    id: 'reservoir',
    title: 'Reservoir',
    value: '18 L',
    helper: 'Clean and oxygenated',
    icon: Waves,
  },
  {
    id: 'grow-bed',
    title: 'Grow Bed',
    value: '3 trays',
    helper: 'Leafy greens setup',
    icon: Sprout,
  },
  {
    id: 'cycle',
    title: 'Water Cycle',
    value: '15 min',
    helper: 'Static schedule preview',
    icon: Droplet,
  },
];
