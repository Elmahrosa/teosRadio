# النشر والإتاحة العامة · Public Launch (`radio.teosegypt.com`)

الموقع جاهز للنشر كـ Static Site على GitHub Pages، مع ملف `CNAME` وWorkflow جاهز. **تفعيل النطاق يتطلب إعداداً في GitHub وDNS لدى مالك النطاق `teosegypt.com`**؛ لا يمكن تفعيله تلقائياً من المستودع وحده.

## 1. رفع المستودع
```powershell
git init
git add .
git commit -m "Launch TEOS Radio — صوت المحروسة | radio.teosegypt.com"
git branch -M main
git remote add origin https://github.com/Elmahrosa/teosRadio.git
git push -u origin main
```
اجعل المستودع **Public** من `Settings → General → Danger Zone` ليصبح الموقع متاحاً للعموم.

## 2. تفعيل GitHub Pages
`Settings → Pages → Build and deployment`:
- **Source:** `GitHub Actions` (يستخدم `.github/workflows/deploy-pages.yml`)
- **Custom domain:** `radio.teosegypt.com` ← يُملأ تلقائياً من ملف `CNAME`، ثم اضغط `Save`
- فعّل `Enforce HTTPS` بعد ظهور شهادة TLS.

## 3. إعداد DNS عند مالك نطاق `teosegypt.com`
أضف سجل CNAME واحداً:

| Type | Name / Host | Value | TTL |
| --- | --- | --- | --- |
| `CNAME` | `radio` | `elmahrosa.github.io` | `3600` |

> إذا كان النطاق مُداراً على Cloudflare، اترك proxy على **DNS only** (الرمز الرمادي) إلى أن تُصدر GitHub شهادة HTTPS بنجاح، ثم فعّل Proxy اختيارياً.

## 4. التحقق
بعد انتشار DNS (قد يستغرق حتى ٢٤ ساعة):
```powershell
Resolve-DnsName radio.teosegypt.com -Type CNAME
Invoke-WebRequest https://radio.teosegypt.com -Method Head
```
المتوقع: CNAME → `elmahrosa.github.io` واستجابة `200 OK`.

## 5. قبل الإعلان عن «بث مباشر»
- ارفع الملفات الصوتية وفق [`assets/audio/README.md`](../assets/audio/README.md).
- ضع صورة الهوية البصرية في `assets/img/cotton-candy-hero.png` واجعل `heroImageUploaded: true` في `assets/js/config.js`.
- أضف رابط بث مباشر حقيقياً في `liveStreamUrl` داخل `assets/js/config.js`. الصيغ المباشرة MP3/AAC هي الخيار المدعوم على نطاق أوسع. يعمل HLS (`.m3u8`) فقط في المتصفحات التي تدعم HLS أصلياً؛ الصفحة المنشورة حالياً لا تحمّل مكتبة `hls.js`.
- حدّث «سجل الثقة» بأي إنتاج جديد، ولا تُعلن عن بث مباشر قبل تشغيله فعلياً.

---
**Policy:** الفكرة والتوجيه بشري، والتنفيذ بالأداة، والإفصاح دايماً · Law Over Code.
