export interface CelebrationEvent {
  id: 'sakharpuda' | 'haldi' | 'wedding';
  name: string;
  subtitle?: string;
  day: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  mapTitle: string;
  mapAddress: string;
  mapUrl: string;
  illustrationUrl?: string;
  illustrationAlt: string;
  butterflySide: 'left' | 'right';
}

export interface MomentPhoto {
  id: string;
  slotLabel: string;
  caption: string;
  isBlank: boolean;
  src?: string;
}

export interface ChapterItem {
  id: string;
  label: string;
}

export const WEDDING_TARGET_ISO = '2027-02-21T12:27:00+05:30';

export const WEDDING_AUDIO_SRC = '/assets/aistudio/wedding_theme_music.mp3';

export const COUPLE_DETAILS = {
  bride: {
    shortName: 'रुची',
    heroName: 'चि. सौ. कां रुची',
    fullName: 'चि. सौ. कां रुची सुभाष भोवड',
    parents: 'सुभाष गणपत भोवड व सुविधा सुभाष भोवड',
    address: 'मु. डुगवे, पो. कुरतडे, ता. जि. रत्नागिरी यांची ज्येष्ठ कन्या.',
  },
  groom: {
    shortName: 'शमिन',
    heroName: 'चि. शमिन',
    fullName: 'चि. शमिन मिलिंद चव्हाण',
    parents: 'मिलिंद प्रभाकर चव्हाण व मनाली मिलिंद चव्हाण',
    address: 'मु. पो. महान, ता. मालवण, जि. सिंधुदुर्ग यांचा ज्येष्ठ पुत्र.',
  },
  weddingDateDisplay: 'रविवार, दिनांक २१ फेब्रुवारी २०२७',
  weddingTimeDisplay: 'दुपारी १२ वा. २७ मि.',
  weddingVenueDisplay: 'श्री कुलस्वामिनी स्वामी समर्थ मंगल कार्यालय, टेंभे समर्थ नगर',
  hostsDisplay: 'निमंत्रक समस्त भोवड परिवार',
};

export const WEDDING_IMAGES = {
  palaceGarden: '/src/assets/images/udaipur_palace_garden_1796660831314.jpg',
  haldi: '/src/assets/images/haldi_ceremony_art_1796660833465.jpg',
  wedding: '/src/assets/images/wedding_mandap_art_1796660835115.jpg',
};

export const CELEBRATION_EVENTS: CelebrationEvent[] = [
  {
    id: 'sakharpuda',
    name: 'चहापाणी व साखरपुडा',
    subtitle: 'शुभमंगल साखरपुडा समारंभ',
    day: 'रविवार',
    date: 'दिनांक २७/१२/२०२६',
    time: 'सकाळी ११.०० वा. या शुभमुहूर्तावर करण्याचे योजिले आहे.',
    venue: 'श्री गणपत सूर्या भोवड',
    location: 'मु. डुगवे, श्री लोटेश्वर मंदिराजवळ, पो. कुरतडे, ता. रत्नागिरी, जिल्हा रत्नागिरी.',
    mapTitle: 'चहापाणी व साखरपुडा — स्थळ',
    mapAddress: 'श्री गणपत सूर्या भोवड, मु. डुगवे, श्री लोटेश्वर मंदिराजवळ, पो. कुरतडे, ता. रत्नागिरी, जिल्हा रत्नागिरी.',
    mapUrl: 'https://maps.app.goo.gl/hdVGxry9aSvBTX8e8',
    illustrationAlt: 'चहापाणी व साखरपुडा मंगल कलश व अंगठी ताट चित्र',
    butterflySide: 'left',
  },
  {
    id: 'haldi',
    name: 'हळदी',
    subtitle: 'मंगल हळदी समारंभ',
    day: 'शुक्रवार',
    date: 'दिनांक १९ फेब्रुवारी २०२७',
    time: 'रात्री ८ वाजता',
    venue: 'श्री गणपत सूर्या भोवड',
    location: 'मु. डुगवे, श्री लोटेश्वर मंदिराजवळ, पो. कुरतडे, ता. रत्नागिरी, जिल्हा रत्नागिरी.',
    mapTitle: 'हळदी समारंभ — स्थळ',
    mapAddress: 'श्री गणपत सूर्या भोवड, मु. डुगवे, श्री लोटेश्वर मंदिराजवळ, पो. कुरतडे, ता. रत्नागिरी, जिल्हा रत्नागिरी.',
    mapUrl: 'https://maps.app.goo.gl/hdVGxry9aSvBTX8e8',
    illustrationUrl: WEDDING_IMAGES.haldi,
    illustrationAlt: 'हळदी समारंभ पारंपरिक चित्र',
    butterflySide: 'right',
  },
  {
    id: 'wedding',
    name: 'शुभविवाह',
    subtitle: 'शुभमंगल विवाह सोहळा',
    day: 'रविवार',
    date: 'दिनांक २१ फेब्रुवारी २०२७',
    time: 'दुपारी १२ वा. २७ मि.',
    venue: 'श्री कुलस्वामिनी स्वामी समर्थ मंगल कार्यालय',
    location: 'टेंभे समर्थ नगर',
    mapTitle: 'शुभविवाह — श्री कुलस्वामिनी स्वामी समर्थ मंगल कार्यालय',
    mapAddress: 'श्री कुलस्वामिनी स्वामी समर्थ मंगल कार्यालय, टेंभे समर्थ नगर',
    mapUrl: 'https://share.google/ALk99l8lNzV68k4hx',
    illustrationUrl: WEDDING_IMAGES.wedding,
    illustrationAlt: 'शुभविवाह मंडप पारंपरिक चित्र',
    butterflySide: 'left',
  },
];

export const MOMENT_PHOTOS: MomentPhoto[] = [
  {
    id: 'moment-1',
    slotLabel: 'फोटो १',
    caption: 'जोडप्याचा फोटो १ (लवकरच जोडला जाईल)',
    isBlank: true,
  },
  {
    id: 'moment-2',
    slotLabel: 'फोटो २',
    caption: 'जोडप्याचा फोटो २ (लवकरच जोडला जाईल)',
    isBlank: true,
  },
  {
    id: 'moment-3',
    slotLabel: 'फोटो ३',
    caption: 'जोडप्याचा फोटो ३ (लवकरच जोडला जाईल)',
    isBlank: true,
  },
  {
    id: 'moment-4',
    slotLabel: 'फोटो ४',
    caption: 'जोडप्याचा फोटो ४ (लवकरच जोडला जाईल)',
    isBlank: true,
  },
];

export const BLESSING_QUOTES: string[] = [
  '"तुमच्या नवजीवनाचा प्रवास सुख, समृद्धी आणि अखंड प्रेमाने बहरत राहो."',
  '"सप्तपदीच्या प्रत्येक पावलावर आनंद, आरोग्य आणि सौख्याचा वर्षाव होवो."',
  '"रुची आणि शमिन यांच्या आयुष्यात सदैव गोडवा आणि स्नेह नांदो."',
];

export const CHAPTER_NAV_ITEMS: ChapterItem[] = [
  { id: 'hero', label: 'निमंत्रण' },
  { id: 'ganesha-card', label: 'शुभमंगल पत्रिका' },
  { id: 'scratch-section', label: 'लग्नाची शुभतारीख' },
  { id: 'celebrations', label: 'विवाह सोहळा' },
  { id: 'countdown', label: 'शुभमुहूर्त' },
  { id: 'moments', label: 'आमचे गोड क्षण' },
  { id: 'rsvp', label: 'उपस्थिती कळवा' },
  { id: 'footer', label: 'आशीर्वाद' },
];
