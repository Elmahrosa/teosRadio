# محفظة الصوت · Audio Placeholders

كل الملفات أدناه **مساحات مُعدّة ومُفصح عنها** لاستقبال تسجيلاتك. لا توجد ملفات صوتية مرفوعة حالياً، ولا تُستخدم أصوات بديلة أو مُولّدة.

**الصوت الوحيد المعتمد في هذه المرحلة: أيمن سيف** — لا توجد مذيعة أو مذيع آخر بعد.

ارفع كل ملف بالاسم والمسار المطابق تماماً؛ يعمل الموقع فوراً دون تعديل أي كود. الصيغة المفضّلة: `MP3` (أو `M4A`/`WAV` مع تحديث الامتداد في `assets/js/catalog.js`).

| المسار المطلوب | المحتوى | الصوت | الإفصاح |
| --- | --- | --- | --- |
| `idents/01-station-ident-elmahrosa.mp3` | أنتم تستمعون إلى تيوس راديو، صوت المحروسة | أيمن سيف | صوت بشري حقيقي |
| `idents/02-bulletin-intro-ayman-seif.mp3` | والآن مع نشرة المحروسة، يقدمها أيمن سيف | أيمن سيف | صوت بشري حقيقي |
| `idents/03-from-alexandria-to-the-world.mp3` | من الإسكندرية إلى مصر كلها، ومن مصر إلى العالم | أيمن سيف | صوت بشري حقيقي |
| `idents/04-law-over-code.mp3` | القانون فوق الكود | أيمن سيف | صوت بشري حقيقي |
| `bulletin/bulletin-001.mp3` | نشرة المحروسة — العدد الأول (قيد الإعداد) | أيمن سيف | لا أخبار منشورة بعد |
| `bulletin/bulletin-002.mp3` | نشرة المحروسة — العدد الثاني (قيد الإعداد) | أيمن سيف | لا أخبار منشورة بعد |
| `bulletin/bulletin-003.mp3` | نشرة المحروسة — العدد الثالث (قيد الإعداد) | أيمن سيف | لا أخبار منشورة بعد |
| `songs/sawt-elmahrosa.mp3` | صوت المحروسة | فكرة أيمن سيف | فكرة أيمن سيف، صياغة وموسيقى بالأداة |
| `songs/legacy-facing-the-gale.mp3` | Legacy Facing the Gale | فكرة وتوجيه أيمن سيف | فكرة وتوجيه أيمن سيف، صياغة وموسيقى بالأداة |

> عند رفع العدد الفعلي من «نشرة المحروسة»، حدّث العنوان والتاريخ والمدة في `index.html` و`assets/js/catalog.js` وسجّل الإنتاج في «سجل الثقة». لا تكتب أخباراً أو أسماء غير موثّقة.

When a placeholder is clicked before upload, the player displays the exact required path. Drop the file there and playback activates automatically — no JavaScript changes required.

## ربط البث المباشر والهوية البصرية · Stream & Visual
- رابط البث المباشر (HLS `.m3u8` أو MP3/AAC): `assets/js/config.js` ← `liveStreamUrl`
- صورة الهوية البصرية (cotton candy): `assets/img/cotton-candy-hero.png` ثم `heroImageUploaded: true` في `assets/js/config.js`
- النطاق العام: `radio.teosegypt.com` — إعداد النشر في `docs/DEPLOYMENT.md`
