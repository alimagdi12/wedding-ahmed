/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  WEDDING CONFIGURATION — the single place to edit everything about the event.
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Names   → couple.groom / couple.bride
 *  • Time    → event.time  ('HH:mm', 24-hour)          (TODO: set once confirmed)
 *  • Date    → event.date  (ISO 'YYYY-MM-DD') + the display strings below it
 *  • Venue   → venue.*
 *  • Photos  → media.hero / media.gallery   (files live in /public/assets/photos)
 *  • Video   → media.film                   (files live in /public/assets/video)
 *  • Music   → music.src                    (files live in /public/assets/music)
 */

export interface Bilingual {
  en: string;
  ar: string;
}

export interface Photo {
  /** path without extension — .webp and .jpg variants are expected */
  src: string;
  alt: Bilingual;
  caption?: Bilingual;
  /** intrinsic size, used to reserve layout space */
  width: number;
  height: number;
  /** gallery layout hint */
  span?: 'tall' | 'wide' | 'normal';
}

export const WEDDING = {
  couple: {
    groom: { en: 'Ahmed', ar: 'أحمد' } as Bilingual,
    bride: { en: 'Amira', ar: 'أميرة' } as Bilingual,
  },

  event: {
    title: { en: 'Our Wedding', ar: 'ليلة العمر' } as Bilingual,
    /** ISO date — Monday, January 25, 2027 */
    date: '2027-01-25',
    /**
     * ── TODO: set the ceremony time as 'HH:mm' (24-hour), e.g. '19:30'.
     * Leave as '' until confirmed: the countdown then targets midnight at the
     * start of the wedding day and the time row is hidden in the details card.
     */
    time: '' as string,
    /** Timezone of the venue. Egypt (Africa/Cairo) is UTC+2 in January. */
    timezoneOffset: '+02:00',
    dayName: { en: 'Monday', ar: 'الاثنين' } as Bilingual,
    dateLong: { en: 'January 25, 2027', ar: '٢٥ يناير ٢٠٢٧' } as Bilingual,
    dateFull: { en: 'Monday, January 25, 2027', ar: 'الاثنين، ٢٥ يناير ٢٠٢٧' } as Bilingual,
    /** Short numeric form used in the monogram and the intro. */
    dateNumeric: '25 · 01 · 2027',
  },

  venue: {
    name: { en: 'Garden Elnoras', ar: 'جاردن النوراس' } as Bilingual,
    city: { en: 'Port Said, Egypt', ar: 'بورسعيد، مصر' } as Bilingual,
    mapsUrl: 'https://maps.app.goo.gl/R9jJ4aX618Gpe5Ki9',
    /** Embedded map (no API key needed). Set showEmbeddedMap to false to hide it. */
    mapEmbedUrl: 'https://www.google.com/maps?q=31.2710586,32.3119387&z=16&output=embed',
    showEmbeddedMap: true,
  },

  media: {
    hero: {
      /** used on wide screens */
      landscape: '/assets/photos/couple-landscape',
      /** used on phones / portrait screens */
      portrait: '/assets/photos/couple-portrait',
      alt: { en: 'The bride and groom', ar: 'العروسان' } as Bilingual,
    },
    /** Wide photo behind the quote band between the gallery and the details. */
    interlude: '/assets/photos/couple-hands-wide',
    /** Add as many photos as you like — drop files in /public/assets/photos. */
    gallery: [
      {
        src: '/assets/photos/couple-portrait',
        alt: { en: 'The couple standing together', ar: 'العروسان معاً' },
        caption: { en: 'Together', ar: 'معاً' },
        width: 1400,
        height: 1866,
        span: 'tall',
      },
      {
        src: '/assets/photos/couple-closeup',
        alt: { en: 'Smiling together', ar: 'ابتسامة مشتركة' },
        caption: { en: 'That smile', ar: 'تلك الابتسامة' },
        width: 1400,
        height: 1120,
        span: 'wide',
      },
      {
        src: '/assets/photos/couple-detail',
        alt: { en: 'Holding hands', ar: 'يد بيد' },
        caption: { en: 'Hand in hand', ar: 'يداً بيد' },
        width: 900,
        height: 900,
        span: 'normal',
      },
    ] as Photo[],
    film: {
      /**
       * Set to true once your own video is in /public/assets/video.
       * The bundled clip was supplied with the first set of photos and does not
       * show the couple in the current photo, so the section is off by default.
       */
      enabled: false,
      src: '/assets/video/our-film.mp4',
      poster: '/assets/video/our-film-poster',
      width: 1024,
      height: 576,
    },
  },

  music: {
    /** Drop your own licensed track in /public/assets/music and point to it here. */
    src: '/assets/music/heartwarming.mp3',
    title: 'Heartwarming',
    /** Attribution required by the CC BY 4.0 license of the bundled track. */
    credit: '"Heartwarming" by Kevin MacLeod (incompetech.com) · CC BY 4.0',
    creditUrl: 'https://incompetech.com',
    /** Start the music when the guest taps "Open the Invitation" (a user gesture). */
    startOnOpen: true,
    volume: 0.55,
  },

  intro: {
    enabled: true,
  },

  copy: {
    kicker: { en: 'Our Wedding', ar: 'ليلة العمر' } as Bilingual,
    headline: { en: 'Two Hearts. One Story. Forever.', ar: 'قلبان، حكاية واحدة، وعمر من الحب.' } as Bilingual,
    lead: {
      en: 'We joyfully invite you to celebrate the beginning of our forever.',
      ar: 'بكل الحب والسعادة، ندعوكم لمشاركتنا أجمل لحظات العمر وبداية حكايتنا معاً.',
    } as Bilingual,
    invitationIntro: { en: 'Together with their families,', ar: 'بكل الحب والسعادة، يتشرف' } as Bilingual,
    invitationBody: {
      en: 'request the pleasure of your company as they celebrate their wedding.',
      ar: 'بدعوتكم لمشاركتهم فرحتهم في ليلة العمر.',
    } as Bilingual,
    countdownTitle: { en: 'Counting the Moments', ar: 'في انتظار اللحظة' } as Bilingual,
    countdownSub: { en: 'Until we say "forever".', ar: 'حتى نقول "إلى الأبد".' } as Bilingual,
    countdownDone: { en: 'The day is here. Tonight we celebrate!', ar: 'اليوم هو ليلة العمر، الليلة نحتفل!' } as Bilingual,
    galleryTitle: { en: 'Our Memories', ar: 'ذكرياتنا' } as Bilingual,
    gallerySub: { en: 'A few of the moments that brought us here.', ar: 'بعض اللحظات التي أوصلتنا إلى هنا.' } as Bilingual,
    filmTitle: { en: 'Our Film', ar: 'فيلمنا' } as Bilingual,
    filmSub: { en: 'A little piece of us, in motion.', ar: 'قطعة صغيرة منّا، بالحركة.' } as Bilingual,
    interlude: { en: 'And so, the story begins.', ar: 'وهكذا تبدأ الحكاية.' } as Bilingual,
    detailsTitle: { en: 'Wedding Details', ar: 'تفاصيل الحفل' } as Bilingual,
    detailsSub: { en: 'Everything you need to join us.', ar: 'كل ما تحتاجه لتكون معنا.' } as Bilingual,
    directions: { en: 'Get Directions', ar: 'احصل على الاتجاهات' } as Bilingual,
    timeLabel: { en: 'Time', ar: 'الموعد' } as Bilingual,
    dayLabel: { en: 'Day', ar: 'اليوم' } as Bilingual,
    dateLabel: { en: 'Date', ar: 'التاريخ' } as Bilingual,
    venueLabel: { en: 'Venue', ar: 'المكان' } as Bilingual,
    closingTitle: { en: 'Your presence is our greatest gift.', ar: 'حضوركم هو أجمل هدية.' } as Bilingual,
    closingBody: {
      en: 'We cannot wait to share this night with the people we love most. Come celebrate with us.',
      ar: 'بانتظاركم بفارغ الصبر لنشارك هذه الليلة مع أغلى الناس. تعالوا نحتفل معاً.',
    } as Bilingual,
    withLove: { en: 'With love,', ar: 'مع كل الحب،' } as Bilingual,
    openInvitation: { en: 'Open the Invitation', ar: 'افتح الدعوة' } as Bilingual,
    enterQuietly: { en: 'Enter without music', ar: 'الدخول بدون موسيقى' } as Bilingual,
    youAreInvited: { en: 'You are invited', ar: 'أنتم مدعوون' } as Bilingual,
    skip: { en: 'Skip', ar: 'تخطي' } as Bilingual,
    scroll: { en: 'Scroll', ar: 'مرّر للأسفل' } as Bilingual,
    musicOn: { en: 'Pause music', ar: 'إيقاف الموسيقى' } as Bilingual,
    musicOff: { en: 'Play music', ar: 'تشغيل الموسيقى' } as Bilingual,
    backToTop: { en: 'Back to top', ar: 'العودة للأعلى' } as Bilingual,
    playFilm: { en: 'Play our film', ar: 'شاهد فيلمنا' } as Bilingual,
    fullscreen: { en: 'Fullscreen', ar: 'ملء الشاشة' } as Bilingual,
    labels: {
      days: { en: 'Days', ar: 'يوم' } as Bilingual,
      hours: { en: 'Hours', ar: 'ساعة' } as Bilingual,
      minutes: { en: 'Minutes', ar: 'دقيقة' } as Bilingual,
      seconds: { en: 'Seconds', ar: 'ثانية' } as Bilingual,
    },
  },
} as const;

export type WeddingConfig = typeof WEDDING;

/** Exact moment of the wedding as a Date, built from the config. */
export function weddingDateTime(): Date {
  const time = WEDDING.event.time || '00:00';
  return new Date(`${WEDDING.event.date}T${time}:00${WEDDING.event.timezoneOffset}`);
}

/** Formats the configured time (if set) for display, e.g. "7:30 PM" / "٧:٣٠ مساءً". */
export function formattedTime(): Bilingual | null {
  if (!WEDDING.event.time) return null;
  const [h, m] = WEDDING.event.time.split(':').map(Number);
  const suffixEn = h >= 12 ? 'PM' : 'AM';
  const suffixAr = h >= 12 ? 'مساءً' : 'صباحاً';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const mm = m.toString().padStart(2, '0');
  return { en: `${h12}:${mm} ${suffixEn}`, ar: `${toArabicDigits(`${h12}:${mm}`)} ${suffixAr}` };
}

export function toArabicDigits(value: string | number): string {
  const digits = '٠١٢٣٤٥٦٧٨٩';
  return String(value).replace(/\d/g, (d) => digits[Number(d)]);
}

/** First letters of the English names, for the monogram (e.g. "G & B"). */
export function initials(): { groom: string; bride: string } {
  const first = (s: string) => (s.trim()[0] ?? '').toUpperCase();
  return { groom: first(WEDDING.couple.groom.en), bride: first(WEDDING.couple.bride.en) };
}
