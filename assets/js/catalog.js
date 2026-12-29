/* TEOS Radio — single source of truth for audio placeholders & disclosures.
   To publish an audio file, drop it at the exact `path` below. No JS edits needed. */
window.TEOS_CATALOG = {
  station: {
    ar: "تيوس راديو",
    en: "TEOS Radio",
    subtitle: "صوت المحروسة",
    tagline: "من الإسكندرية إلى مصر كلها، ومن مصر إلى العالم",
    sloganAr: "القانون فوق الكود",
    sloganEn: "Law Over Code",
    voice: "أيمن سيف",
    repo: "https://github.com/Elmahrosa/teosRadio"
  },

  /* Every entry is a clearly marked placeholder until the file is uploaded. */
  tracks: {
    "ident-01": {
      id: "ident-01",
      group: "ident",
      number: "٠١",
      ar: "أنتم تستمعون إلى تيوس راديو، صوت المحروسة",
      en: "You are listening to TEOS Radio, Voice of Elmahrosa",
      voice: "أيمن سيف",
      path: "assets/audio/idents/01-station-ident-elmahrosa.mp3",
      disclosure: "صوت بشري حقيقي لأيمن سيف",
      status: "بانتظار رفع الملف"
    },
    "ident-02": {
      id: "ident-02",
      group: "ident",
      number: "٠٢",
      ar: "والآن مع نشرة المحروسة، يقدمها أيمن سيف",
      en: "And now the Elmahrosa Bulletin, presented by Ayman Seif",
      voice: "أيمن سيف",
      path: "assets/audio/idents/02-bulletin-intro-ayman-seif.mp3",
      disclosure: "صوت بشري حقيقي لأيمن سيف",
      status: "بانتظار رفع الملف"
    },
    "ident-03": {
      id: "ident-03",
      group: "ident",
      number: "٠٣",
      ar: "من الإسكندرية إلى مصر كلها، ومن مصر إلى العالم",
      en: "From Alexandria to all of Egypt, and from Egypt to the world",
      voice: "أيمن سيف",
      path: "assets/audio/idents/03-from-alexandria-to-the-world.mp3",
      disclosure: "صوت بشري حقيقي لأيمن سيف",
      status: "بانتظار رفع الملف"
    },
    "ident-04": {
      id: "ident-04",
      group: "ident",
      number: "٠٤",
      ar: "القانون فوق الكود",
      en: "Law Over Code",
      voice: "أيمن سيف",
      path: "assets/audio/idents/04-law-over-code.mp3",
      disclosure: "صوت بشري حقيقي لأيمن سيف",
      status: "بانتظار رفع الملف"
    },
    "bulletin-001": {
      id: "bulletin-001",
      group: "bulletin",
      number: "٠١",
      ar: "نشرة المحروسة — العدد الأول",
      en: "Elmahrosa Bulletin — Issue 01",
      voice: "أيمن سيف",
      date: "يُعلن عند النشر",
      duration: "—",
      path: "assets/audio/bulletin/bulletin-001.mp3",
      disclosure: "تقديم أيمن سيف · لم يُنشر محتوى إخباري بعد",
      status: "قيد الإعداد — ملف غير مرفوع"
    },
    "bulletin-002": {
      id: "bulletin-002",
      group: "bulletin",
      number: "٠٢",
      ar: "نشرة المحروسة — العدد الثاني",
      en: "Elmahrosa Bulletin — Issue 02",
      voice: "أيمن سيف",
      date: "يُعلن عند النشر",
      duration: "—",
      path: "assets/audio/bulletin/bulletin-002.mp3",
      disclosure: "تقديم أيمن سيف · لم يُنشر محتوى إخباري بعد",
      status: "قيد الإعداد — ملف غير مرفوع"
    },
    "bulletin-003": {
      id: "bulletin-003",
      group: "bulletin",
      number: "٠٣",
      ar: "نشرة المحروسة — العدد الثالث",
      en: "Elmahrosa Bulletin — Issue 03",
      voice: "أيمن سيف",
      date: "يُعلن عند النشر",
      duration: "—",
      path: "assets/audio/bulletin/bulletin-003.mp3",
      disclosure: "تقديم أيمن سيف · لم يُنشر محتوى إخباري بعد",
      status: "قيد الإعداد — ملف غير مرفوع"
    },
    "song-01": {
      id: "song-01",
      group: "song",
      number: "٠١",
      ar: "صوت المحروسة",
      en: "Sawt Elmahrosa",
      voice: "أيمن سيف (فكرة)",
      path: "assets/audio/songs/sawt-elmahrosa.mp3",
      disclosure: "فكرة أيمن سيف، صياغة وموسيقى بالأداة",
      status: "بانتظار رفع الملف"
    },
    "song-02": {
      id: "song-02",
      group: "song",
      number: "٠٢",
      ar: "Legacy Facing the Gale",
      en: "Legacy Facing the Gale",
      voice: "أيمن سيف (فكرة وتوجيه)",
      path: "assets/audio/songs/legacy-facing-the-gale.mp3",
      disclosure: "فكرة وتوجيه أيمن سيف، صياغة وموسيقى بالأداة",
      status: "بانتظار رفع الملف"
    }
  },

  /* Ordered playlists — hero/prev-next uses `playlist`; tabs expose grouped lists. */
  playlist: ["ident-01", "ident-02", "ident-03", "ident-04"],
  playlists: {
    idents: ["ident-01", "ident-02", "ident-03", "ident-04"],
    bulletin: ["bulletin-001", "bulletin-002", "bulletin-003"],
    songs: ["song-01", "song-02"]
  },

  /* Transparency ledger — every production, who made it, what tool was used. */
  ledger: [
    {
      work: "التعريف بالمحطة: «أنتم تستمعون إلى تيوس راديو، صوت المحروسة»",
      human: "الفكرة والتوجيه: أيمن سيف · الأداء الصوتي: أيمن سيف",
      tool: "لا أداة صوتية — تسجيل صوتي بشري",
      disclosure: "صوت حقيقي لأيمن سيف",
      status: "ملف قيد الرفع"
    },
    {
      work: "الاستهلال: «والآن مع نشرة المحروسة، يقدمها أيمن سيف»",
      human: "الفكرة والتوجيه: أيمن سيف · الأداء الصوتي: أيمن سيف",
      tool: "لا أداة صوتية — تسجيل صوتي بشري",
      disclosure: "صوت حقيقي لأيمن سيف",
      status: "ملف قيد الرفع"
    },
    {
      work: "الشعار المنطوق: «من الإسكندرية إلى مصر كلها، ومن مصر إلى العالم»",
      human: "الفكرة والتوجيه: أيمن سيف · الأداء الصوتي: أيمن سيف",
      tool: "لا أداة صوتية — تسجيل صوتي بشري",
      disclosure: "صوت حقيقي لأيمن سيف",
      status: "ملف قيد الرفع"
    },
    {
      work: "الشعار المنطوق: «القانون فوق الكود»",
      human: "الفكرة والتوجيه: أيمن سيف · الأداء الصوتي: أيمن سيف",
      tool: "لا أداة صوتية — تسجيل صوتي بشري",
      disclosure: "صوت حقيقي لأيمن سيف",
      status: "ملف قيد الرفع"
    },
    {
      work: "نشرة المحروسة (الأعداد المُعدّة للإصدار)",
      human: "التقديم والتوجيه: أيمن سيف",
      tool: "لم يُنتج محتوى إخباري بعد",
      disclosure: "لا أخبار أو أسماء منشورة حالياً",
      status: "قيد الإعداد"
    },
    {
      work: "أغنية «صوت المحروسة»",
      human: "الفكرة: أيمن سيف",
      tool: "الصياغة والموسيقى بالأداة",
      disclosure: "فكرة أيمن سيف، صياغة وموسيقى بالأداة",
      status: "ملف قيد الرفع"
    },
    {
      work: "أغنية «Legacy Facing the Gale»",
      human: "الفكرة والتوجيه: أيمن سيف",
      tool: "الصياغة والموسيقى بالأداة",
      disclosure: "فكرة وتوجيه أيمن سيف، صياغة وموسيقى بالأداة",
      status: "ملف قيد الرفع"
    },
    {
      work: "موقع تيوس راديو (هذا الموقع)",
      human: "الفكرة والتوجيه والسياسة التحريرية: أيمن سيف",
      tool: "تنفيذ الواجهة والكود بالأداة",
      disclosure: "الفكرة والتوجيه بشري، والتنفيذ بالأداة",
      status: "منشور"
    },
    {
      work: "جدار المحروسة ونظام المراجعة",
      human: "إشراف ومراجعة: أيمن سيف · المحتوى: الزوار",
      tool: "فحص أولي محلي في المتصفح + تصدير للمراجعة البشرية، بلا خادم حالياً",
      disclosure: "لا تُنشر أي رسالة قبل مراجعة بشرية واعتماد",
      status: "مسودات محلية"
    },
    {
      work: "ركن الدارك ويب — التوعية الأمنية",
      human: "الفكرة والتوجيه التحريري: أيمن سيف",
      tool: "تنفيذ المحتوى والواجهة بالأداة",
      disclosure: "محتوى توعوي وقائي فقط، لا إرشادات اختراق أو أنشطة غير قانونية",
      status: "منشور"
    },
    {
      work: "البث المباشر / Live Stream",
      human: "التوجيه والإشراف: أيمن سيف",
      tool: "رابط بث قابل للضبط (HLS / MP3 / AAC) — لم يُفعّل بعد",
      disclosure: "لا يُعلن عن بث مباشر قبل تشغيله فعلياً",
      status: "قيد التجهيز"
    }
  ]
};
