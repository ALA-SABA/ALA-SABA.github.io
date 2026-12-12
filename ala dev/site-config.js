/* =====================================================================
   SITE SETTINGS — edit this file only. No coding knowledge needed.
   إعدادات الموقع — عدّل هذا الملف فقط.
   Site ayarları — yalnızca bu dosyayı düzenleyin.
   ===================================================================== */

window.SITE = {
  // Your name in each language (shown in the header, About section and footer)
  name: { en: "Alaa Al-Saba", ar: "علاء السبأ", tr: "Alaa Al-Saba" },

  // "auto" = follow the visitor's browser language. Or "ar", "en", "tr".
  defaultLanguage: "auto",

  contact: {
    whatsapp: "905514917280",          // digits with country code (Türkiye +90)
    phone: "+90 551 491 72 80",
    email: "alamuhammed18.2004@gmail.com",
    instagram: "",       // username without @, e.g. "mydentallab"
    location: { en: "", ar: "", tr: "" },   // e.g. { en: "Istanbul, Türkiye", ... }
    mapUrl: "",          // Google Maps link (optional)
  },

  // Big picture or video at the top. Put files in media/ and write the path.
  hero: {
    video: "",           // e.g. "media/videos/hero.mp4"  (plays muted, looping)
    image: "media/photos/complete-dentures-front.webp",   // used if no video
  },

  // About section
  about: {
    image: "media/photos/dentures-articulator-front.webp",   // a photo of you at work fits here too
    text: {
      en: "I'm a dental technician working with dentists and clinics. Every case, from a single crown to a full denture, I design, make and finish myself, with care for fit, function and a natural look.",
      ar: "أنا فني أسنان أعمل مع الأطباء والعيادات. كل حالة، من تاج واحد إلى طقم كامل، أصممها وأصنعها وأُنهيها بنفسي، مع اهتمام بالدقة والوظيفة والمظهر الطبيعي.",
      tr: "Diş hekimleri ve kliniklerle çalışan bir diş teknisyeniyim. Tek bir kurondan tam proteze kadar her vakayı; uyum, fonksiyon ve doğal görünüme özen göstererek kendim tasarlar, üretir ve bitiririm.",
    },
  },

  /* Gallery — your photos and videos, shown in this order.
     category: "dentures" | "partials" | "trays" | "crowns" | "implants"
     type:     "photo"  | "video"
     A filter button only appears when it has at least one item.

     Video example:
     { type: "video", category: "dentures", src: "media/videos/denture-finishing.mp4",
       poster: "media/photos/complete-dentures-front.webp",
       caption: { en: "Finishing a complete denture", ar: "تشطيب طقم كامل", tr: "Tam protez bitirme" } },
  */
  gallery: [
    // Complete dentures
    { type: "photo", category: "dentures", src: "media/photos/complete-dentures-front.webp",
      caption: { en: "Complete dentures, front view", ar: "طقم كامل علوي وسفلي، منظر أمامي", tr: "Tam protez, önden görünüm" } },
    { type: "photo", category: "dentures", src: "media/photos/upper-denture-finished.webp",
      caption: { en: "Finished upper complete denture", ar: "طقم علوي كامل بعد التشطيب", tr: "Bitmiş üst tam protez" } },
    { type: "photo", category: "dentures", src: "media/photos/complete-dentures-side.webp",
      caption: { en: "Complete dentures, side view", ar: "طقم كامل، منظر جانبي", tr: "Tam protez, yandan görünüm" } },
    { type: "photo", category: "dentures", src: "media/photos/dentures-articulator-front.webp",
      caption: { en: "Complete dentures on the articulator", ar: "طقم كامل على المفصل", tr: "Artikülatörde tam protez" } },
    { type: "photo", category: "dentures", src: "media/photos/upper-denture-palatal.webp",
      caption: { en: "Upper denture, palatal view", ar: "طقم علوي، منظر من جهة الحنك", tr: "Üst protez, damak görünümü" } },
    { type: "photo", category: "dentures", src: "media/photos/lower-denture-occlusal.webp",
      caption: { en: "Lower denture, occlusal view", ar: "طقم سفلي، منظر إطباقي", tr: "Alt protez, okluzal görünüm" } },
    { type: "photo", category: "dentures", src: "media/photos/upper-denture-gum-detail.webp",
      caption: { en: "Upper denture, gum contour detail", ar: "طقم علوي، تفاصيل تشكيل اللثة", tr: "Üst protez, dişeti formu detayı" } },
    { type: "photo", category: "dentures", src: "media/photos/complete-dentures-occlusion.webp",
      caption: { en: "Complete dentures in occlusion", ar: "طقم كامل في وضع الإطباق", tr: "Kapanışta tam protez" } },
    { type: "photo", category: "dentures", src: "media/photos/dentures-articulator-angle.webp",
      caption: { en: "Dentures on the articulator, angled view", ar: "طقم على المفصل، منظر مائل", tr: "Artikülatörde protez, açılı görünüm" } },
    { type: "photo", category: "dentures", src: "media/photos/lower-dentures-on-models.webp",
      caption: { en: "Lower dentures on their models", ar: "طقمان سفليان على القوالب", tr: "Modeller üzerinde alt protezler" } },
    { type: "photo", category: "dentures", src: "media/photos/upper-dentures-on-models.webp",
      caption: { en: "Upper dentures on their models", ar: "طقمان علويان على القوالب", tr: "Modeller üzerinde üst protezler" } },
    { type: "photo", category: "dentures", src: "media/photos/teeth-arrangement-detail.webp",
      caption: { en: "Teeth arrangement detail", ar: "تفاصيل ترتيب الأسنان", tr: "Diş dizimi detayı" } },

    // Partial dentures
    { type: "photo", category: "partials", src: "media/photos/partial-denture-articulator.webp",
      caption: { en: "Partial denture with wire clasps on the articulator", ar: "طقم جزئي بمشابك سلكية على المفصل", tr: "Artikülatörde tel kroşeli parsiyel protez" } },
    { type: "photo", category: "partials", src: "media/photos/partial-denture-bite-rims.webp",
      caption: { en: "Lower partial base with bite rims and clasps", ar: "قاعدة طقم جزئي سفلي مع شمع الإطباق والمشابك", tr: "Kapanış mumu ve kroşeli alt parsiyel kaide" } },
    { type: "photo", category: "partials", src: "media/photos/partial-bite-rims-articulator.webp",
      caption: { en: "Upper and lower partial bite rims on the articulator", ar: "قواعد إطباق جزئية علوية وسفلية على المفصل", tr: "Artikülatörde üst ve alt parsiyel kapanış mumları" } },

    // Custom impression trays
    { type: "photo", category: "trays", src: "media/photos/custom-trays-upper-lower.webp",
      caption: { en: "Upper and lower custom trays", ar: "صواني طبع خاصة علوية وسفلية", tr: "Üst ve alt kişiye özel ölçü kaşıkları" } },
    { type: "photo", category: "trays", src: "media/photos/upper-custom-trays.webp",
      caption: { en: "Upper custom trays, perforated and plain", ar: "صواني طبع علوية، مثقّبة وعادية", tr: "Üst ölçü kaşıkları, delikli ve deliksiz" } },
    { type: "photo", category: "trays", src: "media/photos/perforated-tray-on-model.webp",
      caption: { en: "Perforated tray on the model", ar: "صينية طبع مثقّبة على القالب", tr: "Model üzerinde delikli ölçü kaşığı" } },
    { type: "photo", category: "trays", src: "media/photos/lower-custom-tray-on-model.webp",
      caption: { en: "Lower custom tray on the model", ar: "صينية طبع سفلية على القالب", tr: "Model üzerinde alt ölçü kaşığı" } },
    { type: "photo", category: "trays", src: "media/photos/lower-custom-tray.webp",
      caption: { en: "Lower custom tray", ar: "صينية طبع سفلية خاصة", tr: "Alt kişiye özel ölçü kaşığı" } },
    { type: "photo", category: "trays", src: "media/photos/lower-custom-tray-top.webp",
      caption: { en: "Lower custom tray, top view", ar: "صينية طبع سفلية، منظر علوي", tr: "Alt ölçü kaşığı, üstten görünüm" } },
    { type: "photo", category: "trays", src: "media/photos/custom-trays-and-model.webp",
      caption: { en: "Custom trays with the working model", ar: "صواني الطبع مع قالب العمل", tr: "Ölçü kaşıkları ve çalışma modeli" } },
  ],
};
