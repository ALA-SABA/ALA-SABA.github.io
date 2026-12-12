# Dental Technician — Personal Website

Open `index.html` to view. Everything you change is in **`site-config.js`**.

## Add your photos and videos
1. Copy photos into `media/photos/` and videos into `media/videos/`
   (short names, no spaces: `zirconia-bridge.jpg`, `denture-finishing.mp4`).
2. In `site-config.js`, add one line per file to `gallery`:
   ```js
   { type: "photo", category: "crowns", src: "media/photos/zirconia-bridge.jpg",
     caption: { en: "Zirconia bridge", ar: "جسر زيركونيا", tr: "Zirkonyum köprü" } },
   ```
   `category`: `dentures`, `partials`, `trays`, `crowns` or `implants`. `type`: `photo` or `video`.
   A filter button appears by itself once its category has a photo.
3. For the big top picture, set `hero.video` or `hero.image`. For the About photo, set `about.image`.

Tips: use web-sized photos (JPG or WEBP, about 2000px wide, under 1 MB), not the large PNG originals. Videos in MP4, under ~20 MB each.

## Name and contact
Set your `name` and `contact` (WhatsApp with country code, digits only, e.g. `905301234567`).

---

## إضافة الصور والفيديوهات
1. ضع الصور في `media/photos/` والفيديوهات في `media/videos/` (أسماء قصيرة بدون مسافات).
2. في ملف `site-config.js` أضف سطراً لكل ملف داخل `gallery` كما في المثال أعلاه.
3. الصورة أو الفيديو الكبير في أعلى الصفحة: `hero`. صورة قسم "عنّي": `about.image`.

الاسم ورقم الواتساب ووسائل التواصل كلها في `contact` داخل نفس الملف.
