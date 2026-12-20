export const WEDDING_ISO = "2027-02-12T19:00:00+05:30";
export const RECEPTION_ISO = "2027-02-14T18:30:00+05:30";

const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function formatDigits(value, lang, pad = 2) {
  const str = String(value).padStart(pad, "0");
  if (lang !== "bn") return str;
  return str.replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]);
}

const base = import.meta.env.BASE_URL;

export const PHOTOS = {
  couple: `${base}images/couple-together.png`,
  groom: `${base}images/groom-abhijit.png`,
  bride: `${base}images/bride-amrita.png`,
  groomFamily: `${base}images/family-groom.png`,
  brideFamily: `${base}images/family-bride.png`,
};

export const VENUE_CONFIG = {
  // Update these coordinates/query if your Sushama Bhavan is at a different branch
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3682.250657394172!2d88.3728627!3d22.644441199999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f89dbad61eeb71%3A0x988a558846113015!2sSushama%20Bhavan%2C%20Motilal%20Mullick%20Ln%2C%20Bonhoogly%2C%20Baranagar%2C%20West%20Bengal%20700036!5e0!3m2!1sen!2sin!4v1797718962404!5m2!1sen!2sin",
  directionsUrl:
    "https://www.google.com/maps/dir/22.648323,88.362442/Sushama+Bhavan,+Motilal+Mullick+Ln,+Bonhoogly,+Baranagar,+West+Bengal+700036/@22.6463551,88.3571836,15z/data=!3m1!4b1!4m19!1m8!3m7!1s0x39f89dbad61eeb71:0x988a558846113015!2sSushama+Bhavan,+Motilal+Mullick+Ln,+Bonhoogly,+Baranagar,+West+Bengal+700036!3b1!8m2!3d22.6444412!4d88.3728627!16s%2Fg%2F11m_51nf2h!4m9!1m1!4e1!1m5!1m1!1s0x39f89dbad61eeb71:0x988a558846113015!2m2!1d88.3728627!2d22.6444412!3e3?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
};

export const WEDDING_DATA = {
  bn: {
    langName: "বাংলা",
    nav: {
      brand: "অভিজিৎ ও অমৃতা",
      story: "পরিচিতি",
      invitation: "নিমন্ত্রণ",
      venue: "স্থান ও পথনির্দেশ",
      replayCurtain: "পর্দা দেখুন",
    },
    curtain: {
      invocation: "শ্রী শ্রী প্রজাপতয়ে নমঃ",
      subTitle: "শুভ বিবাহ ও বধূপরিচিতি",
      couple: "অভিজিৎ ও অমৃতা",
      dateLine: "১২ ও ১৪ ফেব্রুয়ারী, ২০২৭",
      monogram: "অ • অ",
      hint: "আমন্ত্রণপত্র উন্মোচন করতে স্পর্শ করুন বা স্ক্রল করুন",
      button: "শুভ সূচনা করুন",
    },
    hero: {
      invocation: "॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥",
      mantra: "“যদিদং হৃদয়ং মম, তদিদং হৃদয়ং তব”",
      eyebrow: "মঙ্গলময় শুভ পরিণয় ও প্রীতিভোজের সাদর নিমন্ত্রণ",
      groomName: "অভিজিৎ",
      ampersand: "ও",
      brideName: "অমৃতা",
      datesSummary:
        "শুভ বিবাহ: ২৮শে মাঘ, ১৪৩৩ (১২ই ফেব্রুয়ারী)  •  বধূপরিচিতি: ১লা ফাল্গুন, ১৪৩৩ (১৪ই ফেব্রুয়ারী)",
      ctaPrimary: "নিমন্ত্রণ পত্র পড়ুন",
      ctaSecondary: "অনুষ্ঠানস্থল দেখুন",
      scrollCue: "নিচে দেখুন",
    },
    countdown: {
      title: "শুভ লগ্নের প্রহর গণনা",
      subtitle: "শুভ বিবাহের পবিত্র মুহূর্তের অপেক্ষায়",
      days: "দিন",
      hours: "ঘণ্টা",
      minutes: "মিনিট",
      seconds: "সেকেন্ড",
      receptionNote:
        "বধূপরিচিতি ও প্রীতিভোজ: ১৪ই ফেব্রুয়ারী, ২০২৭ (রবিবার সন্ধ্যা)",
      celebratingWedding: "আজ শুভ বিবাহের পুণ্য লগ্ন!",
      celebratingReception:
        "শুভ বিবাহ সম্পন্ন! ১৪ই ফেব্রুয়ারী বধূপরিচিতিতে স্বাগতম।",
      celebrated: "নবদম্পতিকে আশীর্বাদ ও ভালোবাসার জন্য অশেষ ধন্যবাদ!",
    },
    people: {
      sectionTag: "পরিবার ও যুগল পরিচিতি",
      sectionTitle: "হৃদয়ের মেলবন্ধন ও দুই পরিবারের আনন্দ",
      sectionSubtitle:
        "দুই মনের মিলনের পাশাপাশি দুই পরিবারের স্নেহ, আশীর্বাদ ও ঐতিহ্যের এক মধুর উৎসব।",
      togetherBadge: "শুভ দৃষ্টি ও মালাবদল",
      togetherTitle: "অভিজিৎ ও অমৃতা",
      togetherCaption:
        "শঙ্খধ্বনি, উলুধ্বনি ও রজনীগন্ধার সুবাসে দুটি জীবনের এক অভিন্ন পথচলার শুভ সূচনা।",
      groomRole: "কল্যাণীয় পাত্র",
      groomName: "অভিজিৎ",
      groomDesc:
        "আমাদের পরিবারের স্নেহের একমাত্র পুত্র। শান্ত স্বভাব, স্নেহশীল হৃদয় এবং ঐতিহ্য ও আধুনিকতার সুন্দর মেলবন্ধনে বেড়ে ওঠা অভিজিৎ আজ নতুন জীবনের পথে পা বাড়াতে চলেছে।",
      brideRole: "কল্যাণীয়া পাত্রী",
      brideName: "অমৃতা",
      brideDesc:
        "নৈহাটী নিবাসী শ্রী শিবব্রত দাস ও শ্রীমতী রূপা দাস মারিকের স্নেহধন্যা কনিষ্ঠা কন্যা। মিষ্টি হাসি, শিল্পমনস্কতা ও উষ্ণ আন্তরিকতায় অমৃতা সবার মন জয় করে নেয়।",
      familiesHeading: "উভয় পরিবারের সাদর আমন্ত্রণ",
      groomFamilyTitle: "পাত্রের পরিবার",
      groomFamilySubtitle: "শ্রী অনুপ কুমার নায়ক ও শ্রীমতী ববিতা নায়ক",
      groomFamilyDesc:
        "সন্তানের জীবনের এই পরম শুভক্ষণে আপনাদের স্নেহ, শুভাশিস ও উজ্জ্বল উপস্থিতি আমাদের পরিবারের আনন্দকে বহুগুণ বাড়িয়ে তুলবে।",
      brideFamilyTitle: "পাত্রীর পরিবার",
      brideFamilySubtitle: "শ্রী শিবব্রত দাস ও শ্রীমতী রূপা দাস মারিক",
      brideFamilyDesc:
        "কন্যা সম্প্রদানের পুণ্য লগ্নে সকল আত্মীয়-স্বজন ও শুভানুধ্যায়ীদের আশীর্বাদ ও ভালোবাসা কামনা করি।",
      zoomHint: "বড় করে দেখতে ছবিতে ক্লিক করুন",
    },
    invitation: {
      sectionTag: "আনুষ্ঠানিক আমন্ত্রণপত্র",
      sectionTitle: "শুভ বিবাহের সাদর নিমন্ত্রণ",
      salutation: "মহাশয় / মহাশয়া,",
      paragraphs: [
        "মঙ্গলশঙ্খ ও মাঙ্গলিক সানাইয়ের সুরে সুর মিলিয়ে পবিত্র বেদমন্ত্র “যদিদং হৃদয়ং মম, তদিদং হৃদয়ং তব” উচ্চারণের মধ্য দিয়ে আগামী ২৮শে মাঘ, ১৪৩৩ (ইং ১২ই ফেব্রুয়ারী, ২০২৭) শুক্রবার আমাদের একমাত্র পুত্র কল্যাণীয় অভিজিৎ-এর সহিত নৈহাটী, উত্তর ২৪ পরগনা নিবাসী শ্রী শিবব্রত দাস মহাশয় ও শ্রীমতী রূপা দাস মারিক মহাশয়ার কনিষ্ঠা কন্যা কল্যাণীয়া অমৃতা-র শুভ পরিণয় সুসম্পন্ন হইবে।",
        "এতদুপলক্ষে আগামী ১লা ফাল্গুন, ১৪৩৩ (ইং ১৪ই ফেব্রুয়ারী, ২০২৭) রবিবার সন্ধ্যায় আপনি সবান্ধবে ‘সুষমা ভবনে’ আয়োজিত বধূপরিচিতি অনুষ্ঠানে উপস্থিত থাকিয়া প্রীতিভোজে যোগদান পূর্বক নবদম্পতিকে আশীর্বাদ করিয়া বাধিত করিবেন।",
      ],
      eventsTitle: "অনুষ্ঠানের শুভ সূচি",
      events: [
        {
          id: "wedding",
          badge: "শুভ পরিণয়",
          title: "শুভ বিবাহ",
          bengaliDate: "২৮শে মাঘ, ১৪৩৩ বঙ্গাব্দ",
          englishDate: "শুক্রবার, ১২ই ফেব্রুয়ারী, ২০২৭",
          time: "গোধূলি লগ্ন ও রাত্রি",
          highlights: [
            "শুভদৃষ্টি ও মালাবদল",
            "সাতপাক ও সম্প্রদান",
            "সিঁদুরদান ও বেদমন্ত্র",
          ],
          calendarTitle: "অভিজিৎ ও অমৃতার শুভ বিবাহ",
          calendarStart: "20270212T183000",
          calendarEnd: "20270212T233000",
          calendarLocation: "নৈহাটী, উত্তর ২৪ পরগনা",
        },
        {
          id: "reception",
          badge: "বধূবরণ ও ভোজ",
          title: "বধূপরিচিতি ও প্রীতিভোজ",
          bengaliDate: "১লা ফাল্গুন, ১৪৩৩ বঙ্গাব্দ",
          englishDate: "রবিবার, ১৪ই ফেব্রুয়ারী, ২০২৭",
          time: "সন্ধ্যা ৬:৩০ মিনিট হইতে",
          highlights: [
            "নববধূ আশীর্বাদ",
            "সানাই ও মঙ্গল উৎসব",
            "সাবেকি বাঙালি প্রীতিভোজ",
          ],
          calendarTitle: "অভিজিৎ ও অমৃতার বধূপরিচিতি (সুষমা ভবন)",
          calendarStart: "20270214T183000",
          calendarEnd: "20270214T230000",
          calendarLocation:
            "সুষমা ভবন, ১১/১ মতিলাল মল্লিক লেন, বনহুগলী, বরানগর, কলকাতা ৭০০০৩৫",
        },
      ],
      addToCalendar: "ক্যালেন্ডারে যুক্ত করুন",
    },
    venue: {
      sectionTag: "অনুষ্ঠানস্থল ও পথনির্দেশ",
      sectionTitle: "বধূপরিচিতি অনুষ্ঠানের ঠিকানা",
      venueName: "সুষমা ভবন",
      venueTag: "রিসেপশন ও প্রীতিভোজ প্রাঙ্গণ",
      addressLabel: "ঠিকানা",
      address:
        "১১/১, মতিলাল মল্লিক লেন (বরানগর মিউনিসিপ্যালিটির সন্নিকটে), বনহুগলী, বরানগর, পশ্চিমবঙ্গ - ৭০০০৩৫",
      dateReminder: "রবিবার, ১৪ই ফেব্রুয়ারী, ২০২৭ • সন্ধ্যা ৬:৩০ মিনিট হইতে",
      directionsTitle: "যাতায়াতের সহজ পথনির্দেশ",
      directions: [
        {
          mode: "মেট্রো ও রেলপথ",
          detail:
            "সবচেয়ে সুবিধাজনক স্টেশন দক্ষিণেশ্বর (মেট্রো ও রেল) এবং এরপর বরানগর রোড রেলওয়ে স্টেশন। সেখান থেকে অটো বা টোটোয় বরানগর মিউনিসিপ্যালিটি পর্যন্ত এসে মাত্র কয়েক মিনিট হাঁটলেই সুষমা ভবন।",
        },
        {
          mode: "বাস রুট",
          detail:
            "বি.টি. রোড ধরে দক্ষিণেশ্বর বা বনহুগলী বাস স্টপে নেমে বরানগর মিউনিসিপ্যালিটির দিকে আসুন; মিউনিসিপ্যালিটি থেকে মাত্র কয়েক মিনিটের হাঁটাপথেই অনুষ্ঠানস্থল।",
        },
        {
          mode: "ল্যান্ডমার্ক ও গাড়ি",
          detail:
            "মূল ল্যান্ডমার্ক: বরানগর মিউনিসিপ্যালিটি। মিউনিসিপ্যালিটির কাছ থেকেই মতিলাল মল্লিক লেনে প্রবেশ।",
        },
      ],
      openMap: "গুগল ম্যাপে দিকনির্দেশ দেখুন",
      mapTitle: "সুষমা ভবন অবস্থান মানচিত্র",
    },
    closing: {
      blessing: "“সদা সুখী হও, চির অটুট থাকুক ভালোবাসার বন্ধন”",
      title: "আপনাদের সাদর উপস্থিতি ও আশীর্বাদ একান্ত কাম্য",
      message:
        "দূরত্ব যতই হোক, আপনাদের স্নেহের স্পর্শ আর আশীর্বাদেই সম্পূর্ণ হবে অভিজিৎ ও অমৃতার নতুন জীবনের শুভ সূচনা। অনুগ্রহপূর্বক সবান্ধবে উপস্থিত থাকিয়া আমাদের আনন্দকে পূর্ণতা দান করিবেন।",
      signOffLabel: "ইতি — বিনীত",
      hosts: "পাত্র ও পাত্রীর উভয় পরিবারবর্গ",
      backToTop: "উপরে ফিরে যান",
      replayCurtain: "পুনরায় পর্দা দেখুন",
      footerNote: "অভিজিৎ ও অমৃতা • ১২ ও ১৪ ফেব্রুয়ারী, ২০২৭",
    },
  },
  en: {
    langName: "English",
    nav: {
      brand: "Abhijit & Amrita",
      story: "Couple & Families",
      invitation: "Invitation",
      venue: "Venue & Map",
      replayCurtain: "Replay Curtain",
    },
    curtain: {
      invocation: "Shree Shree Prajapataye Namah",
      subTitle: "Bengali Wedding & Reception",
      couple: "Abhijit & Amrita",
      dateLine: "12th & 14th February, 2027",
      monogram: "A • A",
      hint: "Tap, click, or scroll to unveil the invitation",
      button: "Unveil Invitation",
    },
    hero: {
      invocation: "॥ Shree Shree Prajapataye Namah ॥",
      mantra: "“Yadidam Hridayam Mama, Tadidam Hridayam Tava”",
      eyebrow: "Cordial Invitation to the Auspicious Wedding & Reception",
      groomName: "Abhijit",
      ampersand: "&",
      brideName: "Amrita",
      datesSummary:
        "Subho Bibaha: 12th February 2027 (Fri)  •  Reception: 14th February 2027 (Sun)",
      ctaPrimary: "Read the Invitation",
      ctaSecondary: "Reception Venue",
      scrollCue: "Scroll Down",
    },
    countdown: {
      title: "Counting Down to Forever",
      subtitle: "Until the sacred wedding vows of Subho Bibaha",
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      receptionNote:
        "Bodhuporichiti & Reception Feast: Sunday, 14th February 2027 (Evening)",
      celebratingWedding: "Today is the auspicious Wedding Day!",
      celebratingReception:
        "Happily Wedded! Join us for the Reception on 14th Feb.",
      celebrated:
        "Thank you for showering your love and blessings on the newlyweds!",
    },
    people: {
      sectionTag: "The Couple & Their Families",
      sectionTitle: "Two Hearts, Two Families, One Joyous Celebration",
      sectionSubtitle:
        "A sacred union woven with timeless Bengali traditions, parental blessings, and lifelong warmth.",
      togetherBadge: "Subho Drishti & Mala Badal",
      togetherTitle: "Abhijit & Amrita",
      togetherCaption:
        "Amidst the auspicious resonance of conch shells, ululation, and fragrant tuberoses, two souls begin a shared journey.",
      groomRole: "The Groom",
      groomName: "Abhijit",
      groomDesc:
        "Our beloved only son — warm-hearted, grounded in family values, and ready to embrace a radiant new chapter of life alongside his soulmate.",
      brideRole: "The Bride",
      brideName: "Amrita",
      brideDesc:
        "The cherished younger daughter of Sri Shibabrata Das & Smt. Rupa Das Marik of Naihati, North 24 Parganas — graceful, vibrant, and full of warmth.",
      familiesHeading: "United in Joy & Blessings",
      groomFamilyTitle: "The Groom's Family",
      groomFamilySubtitle: "Sri Anup Kumar Nayak & Smt. Babita Nayak",
      groomFamilyDesc:
        "With immense joy in our hearts, we eagerly await your gracious presence to bless our only son as he steps into married life.",
      brideFamilyTitle: "The Bride's Family",
      brideFamilySubtitle: "Sri Shibabrata Das & Smt. Rupa Das Marik",
      brideFamilyDesc:
        "Celebrating the auspicious union of our younger daughter Amrita with your love, warm wishes, and cherished blessings.",
      zoomHint: "Tap any portrait to view full size",
    },
    invitation: {
      sectionTag: "The Sacred Patrika",
      sectionTitle: "Cordial Wedding Invitation",
      salutation: "Dear Sir / Madam,",
      paragraphs: [
        "Harmonizing with the auspicious resonance of conch shells and ceremonial shehnai, and amidst the sacred Vedic chant “Yadidam Hridayam Mama, Tadidam Hridayam Tava” (Your heart is mine, and my heart is yours), the auspicious wedding of our only son, Kalyaniya Abhijit, with Kalyaniya Amrita, the younger daughter of Sri Shibabrata Das and Smt. Rupa Das Marik of Naihati, North 24 Parganas, will be solemnized on Friday, the 28th Magh, 1433 (12th February, 2027).",
        "On this joyous occasion, we cordially invite you, along with your family and friends, to grace the Bodhuporichiti (Reception) ceremony at “Sushama Bhavan” on the evening of Sunday, the 1st Falgun, 1433 (14th February, 2027), partake in the celebratory feast, and bless the newlywed couple.",
      ],
      eventsTitle: "Ceremony Dates & Schedule",
      events: [
        {
          id: "wedding",
          badge: "Subho Bibaha",
          title: "The Wedding Ceremony",
          bengaliDate: "28th Magh, 1433 BS",
          englishDate: "Friday, 12th February, 2027",
          time: "Godhuli Lagna & Evening",
          highlights: [
            "Subho Drishti & Mala Badal",
            "Saat Paak & Sampradan",
            "Sindoor Daan & Vedic Vows",
          ],
          calendarTitle: "Abhijit & Amrita — Subho Bibaha",
          calendarStart: "20270212T183000",
          calendarEnd: "20270212T233000",
          calendarLocation: "Naihati, North 24 Parganas, West Bengal",
        },
        {
          id: "reception",
          badge: "Bodhuporichiti",
          title: "Reception & Preetibhoj",
          bengaliDate: "1st Falgun, 1433 BS",
          englishDate: "Sunday, 14th February, 2027",
          time: "6:30 PM Onwards",
          highlights: [
            "Welcoming the Bride",
            "Shehnai & Blessings",
            "Traditional Bengali Feast",
          ],
          calendarTitle: "Abhijit & Amrita — Reception at Sushama Bhavan",
          calendarStart: "20270214T183000",
          calendarEnd: "20270214T230000",
          calendarLocation:
            "Sushama Bhavan, 11/1 Motilal Mullick Lane, Bonhoogly, Baranagar, Kolkata 700035",
        },
      ],
      addToCalendar: "Save to Calendar",
    },
    venue: {
      sectionTag: "Reception Venue & Map",
      sectionTitle: "Where We Celebrate Together",
      venueName: "Sushama Bhavan",
      venueTag: "Bodhuporichiti & Preetibhoj Venue",
      addressLabel: "Address",
      address:
        "11/1, Motilal Mullick Lane (Near Baranagar Municipality), Bonhoogly, Baranagar, West Bengal - 700035",
      dateReminder: "Sunday, 14th February, 2027 • 6:30 PM Onwards",
      directionsTitle: "How to Reach",
      directions: [
        {
          mode: "By Metro & Rail",
          detail:
            "The most convenient station is Dakshineswar (Metro & Rail), followed by Baranagar Road Railway Station. Take an auto or toto to Baranagar Municipality — Sushama Bhavan is just a few minutes' walk from there.",
        },
        {
          mode: "By Bus",
          detail:
            "Get down at Dakshineswar or Bonhoogly bus stop along BT Road and head to Baranagar Municipality, followed by a short 2–3 minute walk to the venue.",
        },
        {
          mode: "Landmark & By Car",
          detail:
            "Key landmark: Baranagar Municipality. Turn onto Motilal Mullick Lane near the municipality.",
        },
      ],
      openMap: "Open Directions in Google Maps",
      mapTitle: "Sushama Bhavan Location Map",
    },
    closing: {
      blessing:
        "“May this sacred bond flourish in eternal love, joy, and harmony”",
      title: "Your Presence & Blessings Mean Everything to Us",
      message:
        "As Abhijit and Amrita step into a lifetime together, no gift is greater than your smiling presence and heartfelt blessings. We look forward to welcoming you and celebrating an unforgettable evening together.",
      signOffLabel: "With Warmest Regards,",
      hosts: "Both Families of Abhijit & Amrita",
      backToTop: "Back to Top",
      replayCurtain: "Replay Curtain Intro",
      footerNote: "Abhijit & Amrita • 12th & 14th February, 2027",
    },
  },
};
