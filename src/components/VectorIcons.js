import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

function createIcon(Family, name) {
  return function VectorIcon({ size = 24, color, style }) {
    return <Family name={name} size={size} color={color} style={style} />;
  };
}

export const Activity = createIcon(Feather, 'activity');
export const Bell = createIcon(Feather, 'bell');
export const ChevronLeft = createIcon(Feather, 'chevron-left');
export const ChevronRight = createIcon(Feather, 'chevron-right');
export const CircleCheckBig = createIcon(Feather, 'check-circle');
export const Droplet = createIcon(Feather, 'droplet');
export const Droplets = createIcon(MaterialCommunityIcons, 'water');
export const FlaskConical = createIcon(MaterialCommunityIcons, 'flask-outline');
export const Gauge = createIcon(MaterialCommunityIcons, 'gauge');
export const Home = createIcon(Feather, 'home');
export const Info = createIcon(Feather, 'info');
export const KeyRound = createIcon(Feather, 'key');
export const Leaf = createIcon(MaterialCommunityIcons, 'leaf');
export const Lock = createIcon(Feather, 'lock');
export const LogOut = createIcon(Feather, 'log-out');
export const Mail = createIcon(Feather, 'mail');
export const Power = createIcon(Feather, 'power');
export const RefreshCcw = createIcon(Feather, 'refresh-ccw');
export const SlidersHorizontal = createIcon(Feather, 'sliders');
export const Sprout = createIcon(MaterialCommunityIcons, 'sprout');
export const Thermometer = createIcon(Feather, 'thermometer');
export const User = createIcon(Feather, 'user');
export const UserCircle = createIcon(Feather, 'user');
export const UserPen = createIcon(Feather, 'edit-3');
export const Waves = createIcon(MaterialCommunityIcons, 'waves');
export const Zap = createIcon(Feather, 'zap');
