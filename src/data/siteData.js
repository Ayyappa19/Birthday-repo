/**
 * ============================================================================
 *  siteData.js — the only file you need to edit to personalise this website.
 * ============================================================================
 *
 *  Change the names, date, photos, letters, memories and wishes below.
 *  Layout, colours, stickers and animation timings are fixed in the components,
 *  so you do not need to touch them unless you want to redesign something.
 *
 *  Quick checklist when reusing this for someone else:
 *   1. Update `person` and `sender`.
 *   2. Replace the photo in `src/assets/orihime.jpg` (or change `person.photo`).
 *   3. Rewrite `littleLetter`, `bigLetter` and `loveNotes`.
 *   4. Edit `memories`, `timeline`, `reasons` and `wishes`.
 *   5. Optionally change `scrapbook.title` and `scrapbook.intro`.
 *
 *  Sticker / paper artwork lives in `public/stickers/`. If you replace those
 *  files, keep the same filenames and nothing else needs to change.
 * ============================================================================
 */

import portrait from '../assets/Alee_papa.jpeg';
import stamp from '../assets/love.png';
import heartLetter from '../assets/heart_letter.png';

/* ---------------------------------------------------------------------------
 * 1. The people
 * ------------------------------------------------------------------------ */

export const person = {
  name: 'Alekhya',
  shortName: 'Alee papa',
  age: 23,
  birthday: 'January 29',
  photo: portrait,
  photoAlt: 'A portrait of Alekhya',
};

export const sender = {
  name: 'Appa',
  signature: 'With love, Appa',
};

/* ---------------------------------------------------------------------------
 * 2. The little letter (the small animated envelope on the home page)
 * ------------------------------------------------------------------------ */

export const littleLetter = {
  from: 'Appa',
  date: '29 · 01 · 2027',
  greeting: 'Oyyy Pakodii.. 😁,',
  paragraphs: [
  'Happy 23rd birthday, Bujjamma! Ee chinna letter nee face meedha oka big smile thesthadhi ani anukuntunna — endhukante nee navvu chusthe naaku prapancham lo anni marchipoyina feeling vasthundhi.',
  'Konni sarlu words lo cheppadam kashtam kani, nuvvu naa life loki vachaka prathi roju chaala lighter ga, happier ga maaripoyindhi. Naa pichi eshalu bharisthu, eppudu nannu ardam chesukuntu pakkane unnanduku thank you.',
  'Ee kotha year nee life lo chaala peace, manchi memories, and nuvvu korukunna prathi happiness ni teeskuraavali. Ippatiki, eppatiki ilage kalisi undali — Happy Birthday, love you so muchh ❤️',
],
  closing: 'Always in your corner,',
  signature: 'Appa',
  stamp,
};

/* ---------------------------------------------------------------------------
 * 3. The big fold-out letter (opened with “Click Here …”)
 * ------------------------------------------------------------------------ */

export const bigLetter = {
  coverTo: `Dear ${person.name}`,
  coverTitle: 'Happy Birthday!',
  coverSubtitle: 'A purr-fect message just for you... 💌',
  heading: 'To You!',
  paragraphs: [
  'Happy Birthday, Bujjamma ❤️',
  'Nuvvu first time nee feelings cheppina roju, nannu "Bava" ani pilichina aa moment naku inka alage gurtundhi — appudu teliyadhu oka simple click mana whole story start chesthundhi ani. Manam officially relation loki vachaka first kalusukunna roju, traditional wear lo ninnu first time chusi inka ekkuva padipoyina roju, enni sarlu chat lo cheppina elaga cheppali ani practice chesi mari propose chesina aa roju... anni naa life lo best memories. Akki gadi marriage lo pose ivvadam rakapoina cute ga pic digadam, aa pakodi pilla eshalu, plan lekunda nee cheyyi pattukoni hours hours tirigadam, naa birthday ki cake surprise ivvadaniki nee kallallo kanipinchina aa glow — ivanni talchukunte ippatiki smile vasthundhi.',
  'And Gokarna trip ki manam vellinappudu neetho unna moments, aa bus journeys lo manam travel chesthunnappudu gadipina time... avi eppatiki marchipolenu. Mana madhya aa 6 months worst phase vachinappudu ninnu chala hurt chesa, sorry Bujjamma, kani malli ninnu chala baga chusukunta, aa situation malli raakunda chusukunta ani promise chesthunna. Ippudu kuda manam entha hard situation lo unna, nuvvu eppudu nannu odhaledhu.',
  'Ee roju nee birthday roju okkate cheppali anukuntunna: life lo enni kastalu vachina, em jarigina, nenu eppudu nee pakkane unta — naa Mardal pilla, naa Bujjamma, naa Kukka pilla. Thank you so much Bujjammaaa for always staying with me. Love you so muchh. Happy Birthday ❤️',
],
  signature: sender.signature,
};

/* ---------------------------------------------------------------------------
 * 4. The floating notes page
 * ------------------------------------------------------------------------ */

export const loveNotes = [
  'Wish you the happiest birthday, Bujjamma ❤️',
  'Nee nunchi okka photo vasthe chaalu, naa motham roju mood maaripothundhi.',
  'Nee navvu vinte chaalu, entha tension lo unna ventane prashanthanga anipisthundhi.',
  'Phone lo nee peru screen meedha kanipinchina prathi sari, teliyakundane face meedha smile vasthundhi.',
  'Ordinary days kuda nuvvu pakkana unte special ga, marchipoleni memories la maaripothayi.',
  'Mana journey start aina roju nundi ippati varaku, naa life lo jarigina most beautiful thing nuvve.',
];

/* ---------------------------------------------------------------------------
 * 5. Home page labels
 * ------------------------------------------------------------------------ */

export const home = {
  greeting: `Dear ${person.name}`,
  date: person.birthday,
  letterButton: `Click Here ${person.name}`,
  notesButton: `From ${sender.name}`,
  scrapbookLabel: 'Our Scrapbook',
};

/* ---------------------------------------------------------------------------
 * 6. Scrapbook: memories
 * ------------------------------------------------------------------------ */

export const memories = [
  {
    title: 'Our first pic together',
    date: 'Where it all began',
    caption: 'Mana first photo idi. Pichi pichi faces, genuine navvulu... appudu teliyadu ee photo naa life lo intha special avthundani.',
    image: '/memories/first-pic-together.jpeg',
    imageAlt: 'Our very first selfie together',
    imageFit: 'cover',
    imagePosition: 'center 22%',
  },
  {
    title: 'Our first trip',
    date: 'Gokarna memories',
    caption: 'Mana first trip together. Aa boat lo kurchuni pakka pakkana ala navvukuntunte, prapancham mottam mana kosame aaginattu anipinchindi.',
    image: '/memories/first-trip.jpeg',
    imageAlt: 'Both of us smiling on a boat surrounded by palm trees in Gokarna',
    imageFit: 'cover',
    imagePosition: 'center 42%',
  },
  {
    title: 'You + me',
    date: 'Always us',
    caption: 'Ninnu ala etthukuni pichollala navvukunna moment. Ekkada unna sare, nuvvu naa pakkana unte ade naaku home laga anipisthundi.',
    image: '/memories/you-and-me.jpeg',
    imageAlt: 'Holding you up and laughing together beside a mossy fort wall',
    imageFit: 'cover',
    imagePosition: 'center 28%',
  },
  {
    title: 'Flowers for you',
    date: 'Just because',
    caption: 'Puvvulu ante neeku ishtam kada. Nuvvu vachaka naa life kuda alage colorful ayipoyindi. Idi just neekosam.',
    image: '/stickers/sticker-3.webp',
    imageAlt: 'Pressed flower bouquet sticker',
    imageFit: 'contain',
  },
  {
    title: 'The little things',
    date: 'Kept on purpose',
    caption: 'Mana songs, screenshots, late night jokes, chinna chinna godavalu... anni daachukunna endukante avi anni manavi kabatti.',
    image: heartLetter,
    imageAlt: 'A fabric heart with a stitched arrow',
    imageFit: 'cover',
  },
  {
    title: 'Your main-character era',
    date: 'Heroine vibes',
    caption: 'Aa cute filter, aa pichi expressions, aa dimple smile... asalu nuvvu em chesina muddugane untav. Ee year motham neede.',
    video: '/memories/main-character-era.mp4',
    imageAlt: 'Cute video of Alekhya smiling with glasses and puppy filter',
    imageFit: 'contain',
    imagePosition: 'center',
  },
];

/* ---------------------------------------------------------------------------
 * 7. Scrapbook: timeline
 * ------------------------------------------------------------------------ */

export const timeline = [
  {
    date: 'Day one',
    title: 'The first hello',
    text: 'Just oka chinna message tho start ayindi. Aa message naa life ni intha change chesthundi ani appudu asalu expect cheyaledu.',
  },
  {
    date: 'Soon after',
    title: 'The first real laugh',
    text: 'Nuvvu aa roju manasara navvina navvu ippatiki gurthundi. Aa sound naaku chala ishtam, eppudu alage navvuthu undali anipisthundi.',
  },
  {
    date: 'Somewhere in between',
    title: 'The late-night calls',
    text: 'Nidra vasthunna phone pettakunda matladukune rojulu. Silly stories, repu matladudam ane promises... midnight kuda favorite time ayipoyindi.',
  },
  {
    date: 'A favourite chapter',
    title: 'The first “I love you”',
    text: 'Aa moodu matalu cheppina tarvata antha chala calm ga, warm ga anipinchindi. Naaku nenu dorikinattu anipinchindi.',
  },
  {
    date: person.birthday,
    title: `Today — your ${person.age}th birthday`,
    text: 'Eeroju nee birthday Bujjamma. Ee anni chinna moments kalisi ila manam ikkada varaku vacham. Eppudu ilage happy ga undu.',
    highlight: true,
  },
];

/* ---------------------------------------------------------------------------
 * 8. Scrapbook: reasons + wish jar
 * ------------------------------------------------------------------------ */

export const reasons = [
  {
    front: 'Your smile',
    back: 'Nuvvu em matladakunda just navvithe chaalu, naa roju motham set ayipothundi.',
  },
  {
    front: 'Your laugh',
    back: 'Konchem loud ga, konchem pichiga untundi... kani naaku telisina best sound ade.',
  },
  {
    front: 'Your kindness',
    back: 'Pakkanollaki em kavalo vallu adagakamunde ardham cheskuntav. Chala manchi manasu needi.',
  },
  {
    front: 'Your strength',
    back: 'Enni problems vachina agipokunda munduki velthav. Aa guts naaku chala nachuthayi.',
  },
  {
    front: 'Your presence',
    back: 'Nuvvu pakkana unte edho teliyani prashanthatha untundi. Anthe simple.',
  },
  {
    front: 'Your dreams',
    back: 'Nee dreams anni nijam avvali... and also naku konni chepe nenu neraverchesta 😁😁',
  },
];

export const wishes = [
  'gattiga oka Hug ivvali',
  'One Kiss',
  'A Hug and Kiss',
  'Lots of Hugs and Kisses',
  'Padha Bedroom loki',
  'Nuvvu andarni ela happy ga unchuthavo, life anta kuda nuvvu anthe happy ga undali.',
  'Happy birthday Bujjamma — ee year antha manasara navvukuntu, nuvvu anukunna prathi dream nijam avvali.',
];

/* ---------------------------------------------------------------------------
 * 9. Scrapbook: page copy
 * ------------------------------------------------------------------------ */

export const scrapbook = {
  title: 'Our Scrapbook',
  intro:
    'Mana gurinchi cheppali ante oka page saripodu. Idi just konni chinna memories, manchi moments, naa manasulo unna chinna wishes... anni okachota petta neeku gift laga.',
  footer: 'Konchem love, konchem code, mari chala memories tho chesa neekosam. Happy birthday Bujjamma.',
};
