import { publicUrl } from '../utils/url';

export interface Segment {
  text: string;
  em?: boolean;
}

export interface BandPhoto {
  /* One srcSet per format, in the order <picture> reads them: the best savings
     first, the JPEG last, which is what an engine that knows neither finds. */
  avifSrcSet: string;
  webpSrcSet: string;
  src: string;
  srcSet: string;
  alt: string;
  venue: string;
  photographer: string;
  width: number;
  height: number;
}

export interface MusicLink {
  href: string;
  icon: string;
  alt: string;
  displayWidth: number;
  displayHeight: number;
}

/* `width` and `height` are the intrinsic box of the largest candidate that
   actually ships, not of the original files: they are the only aspect ratio
   the layout has before the photo arrives, and both the exposed frame and the
   thumbnails are width-forced by CSS, so every slide settles at its own ratio
   instead of all sliding to 1.5. */
const photo = (
  file: string,
  alt: string,
  venue: string,
  photographer: string,
  width: number,
  height: number,
  large: string,
): BandPhoto => {
  /* One stem builds all three sets, because the resample keeps every candidate
     at its source's pixel box: the AVIF of a width always exists where the
     JPEG of that width does. */
  const set = (ext: string) =>
    `${publicUrl(`band/${file}-640.${ext}`)} 640w, ${publicUrl(`band/${large}.${ext}`)} ${width}w`;

  return {
    avifSrcSet: set('avif'),
    webpSrcSet: set('webp'),
    src: publicUrl(`band/${file}-640.jpg`),
    srcSet: set('jpg'),
    alt,
    venue,
    photographer,
    width,
    height,
  };
};

export const BAND_PHOTOS: BandPhoto[] = [
  photo('1', 'pre-amplifest', '@ Post-Amplifest Session 2014', 'Photo by Maria do Carmo Louceiro', 800, 533, '1'),
  photo('2', 'amplifest', '@ Amplifest 2015', 'Photo by Lais Pereira', 1280, 853, '2'),
  photo('3', 'amplifest', '@ Amplifest 2015', 'Photo by Lais Pereira', 1600, 1059, '3-1600'),
  photo('4', 'barracuda', '@ Barracuda 2020', 'Photo by Pedro Sousa', 1600, 1067, '4-1600'),
  photo('5', 'ferro bar', '@ Ferro Bar 2019', 'Photo by David Madeira', 1600, 1067, '5-1600'),
];

const seg = (text: string, em?: boolean): Segment => ({ text, em });

export const MUSIC_DESCRIPTION: Segment[][] = [
  [
    seg(
      `I'm a founding member and guitarist of the Portuguese post-rock/metal
      band JUSEPH since 2010.`,
    ),
  ],
  [
    seg(`Over the years, my band released two studio albums — `),
    seg('Novae', true),
    seg(' (2013) and '),
    seg('Óreida', true),
    seg(
      ` (2019) — and played
      numerous live shows across the country, including the legendary music festival
      Amplifest in its 2015 edition.`,
    ),
  ],
  [
    seg(
      `JUSEPH is currently on an unannounced hiatus, having played
      their final show in 2020 during the pandemic; it was a livestream act at the
      now-defunct rock club Barracuda.`,
    ),
  ],
  [seg('Whether this ship will set sail on new sonic journeys remains uncertain, but we never know.')],
  [
    seg(
      `Today I'm challenging myself to play exploratory music, since I'm deeply into
      electronic music, effects and synthesizers. I'm trying to find a balance between my grounded area, post-rock, and ambient music, using an alter ego
      called `,
    ),
    seg('Sir Sun', true),
    seg('.'),
  ],
];

/* Each mark is exported at three times its display box, so the widest common
   device pixel ratio still resolves rather than upscales. Re-exporting at 1x
   would leave the logos soft on a phone. */
export const MUSIC_LINKS: MusicLink[] = [
  {
    href: 'https://jusephband.bandcamp.com/',
    icon: publicUrl('icons/bandcamp-logo.webp'),
    alt: 'bandcamp',
    displayWidth: 200,
    displayHeight: 58,
  },
  {
    href: 'https://open.spotify.com/artist/7vQVtlsTukTFCInKzmi1zd?si=b15KyNgKT4CwuLTGu_UI6g',
    icon: publicUrl('icons/spotify-logo.webp'),
    alt: 'spotify',
    displayWidth: 120,
    displayHeight: 33,
  },
  {
    href: 'https://www.instagram.com/jusephband/',
    icon: publicUrl('icons/ig-icon.png'),
    alt: 'instagram',
    displayWidth: 50,
    displayHeight: 50,
  },
];
