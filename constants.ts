import type { LocationOption } from './types';
import type { OccasionOption } from './types';

export const LOCATION_OPTIONS: LocationOption[] = [
  { 
    id: 'jewellery_shop', 
    name: 'Jewellery Shop', 
    description: 'A luxurious, high-end jewellery store with polished glass display cases, soft, focused spotlights highlighting the decor, and a clean, elegant background with a shallow depth of field.' 
  },
  { 
    id: 'house_couch', 
    name: 'Cozy House Couch', 
    description: 'A sun-drenched, inviting living room. The scene features a plush, comfortable couch with soft pillows, warm ambient light filtering through a nearby window, and a tastefully decorated, slightly blurred background.' 
  },
  { 
    id: 'marriage_event', 
    name: 'Marriage Event', 
    description: 'A beautifully decorated wedding ceremony with intricate floral arrangements, soft ambient lighting, and elegant drapery. The setting feels festive and romantic, suitable for a memorable occasion.' 
  },
  { 
    id: 'bridal_marriage_event', 
    name: 'South Indian Bridal Event', 
    description: 'An authentic, vibrant South Indian marriage ceremony. The background features a richly decorated mandap with fresh jasmine and marigold flowers, traditional brass lamps (diyas), and silk drapery in auspicious colors like red and gold.' 
  },
  { 
    id: 'functional_hall', 
    name: 'Functional Hall', 
    description: 'A grand, modern event hall configured for a formal reception. Features include large chandeliers casting a warm glow, elegantly set banquet tables with crisp linens, and polished floors reflecting the ambient light.' 
  },
  { 
    id: 'bride_attire', 
    name: 'Bridal Attire Photoshoot', 
    description: 'A professional indoor photoshoot studio. The background is a clean, minimalist setup with professional softbox lighting to create a flattering, high-fashion look. The focus is entirely on the subject.' 
  },
];

export const OCCASION_OPTIONS: OccasionOption[] = [
  { 
    id: 'festival_house', 
    name: 'Festival at Home', 
    description: 'A woman in traditional South Indian attire celebrating a festival inside a beautifully decorated home.' 
  },
  { 
    id: 'bride_marriage', 
    name: 'As a Bride', 
    description: 'A bride in full South Indian bridal attire during her marriage event, in a vibrant, festive setting.' 
  },
  { 
    id: 'marriage_guest', 
    name: 'Wedding Guest', 
    description: 'A woman dressed as a guest attending a marriage function in an elegant function hall, with other people blurred in the background.' 
  },
  { 
    id: 'office_party', 
    name: 'Office Party', 
    description: 'A woman in professional yet festive office wear at a corporate party.' 
  },
];
