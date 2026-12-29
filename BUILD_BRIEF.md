# الأمر النهائي للبيلدر · Final Builder Brief

> انسخ النص أدناه وأرسله إلى البيلدر لبناء الموقع الجديد على `radio.teosegypt.com`.

```text
Build the new TEOS Radio website at radio.teosegypt.com (repo: Elmahrosa/teosRadio) with the following specifications:

1. Design
   - Use the cotton candy-themed image as the main visual identity (slot: assets/img/cotton-candy-hero.png; set heroImageUploaded: true in assets/js/config.js once uploaded).
   - Incorporate the golden logo with Arabic and English text (assets/img/teos-logo-gold.svg: "تيوس راديو | TEOS RADIO | صوت المحروسة").
   - Keep the established dark navy and gold, dignified Egyptian identity, Arabic-first RTL with English accents.
   - Ensure a responsive design that adapts to different screen sizes.

2. Content
   - Home: station name TEOS Radio | تيوس راديو, tagline "من الإسكندرية إلى مصر كلها، ومن مصر إلى العالم", slogan "القانون فوق الكود | Law Over Code", large audio player.
   - Live Stream: live stream player + playlist of 4 station idents in Ayman Seif's real voice.
   - Al-Mahrousa Bulletin (نشرة المحروسة): playlist and episode cards (title, date, duration, play button), presented by Ayman Seif. No fabricated news or people.
   - Songs (أغاني المحروسة): "صوت المحروسة" — فكرة أيمن سيف، صياغة وموسيقى بالأداة; "Legacy Facing the Gale" — فكرة وتوجيه أيمن سيف، صياغة وموسيقى بالأداة.
   - Dark Web Corner (ركن الدارك ويب): cybersecurity awareness only (privacy/PII, unique passwords & 2FA, phishing/malware, incident response). No links or instructions for illegal activity.
   - Moderated Community Wall (جدار المحروسة) + Transparency Ledger (سجل الثقة) + About Us (عن المحروسة): Ayman Seif, station mission, and the policy "الفكرة والتوجيه بشري، والتنفيذ بالأداة، والإفصاح دايماً".

3. Features
   - Implement live streaming functionality: configurable HLS (.m3u8) / MP3 / AAC via assets/js/config.js → liveStreamUrl, graceful "قيد التجهيز" state until connected.
   - Create playlists for Al-Mahrousa Bulletin and Songs (plus station idents) with shared playback controls.
   - Integrate a moderation system for user-generated content: text + short voice submissions, automated first-pass PII screening, pending approval queue, human approve/reject, JSON export. Clearly disclose that no backend exists yet and approval by Ayman Seif is required before publication.

4. Launch
   - Make the website publicly accessible at radio.teosegypt.com (CNAME + GitHub Actions Pages workflow + docs/DEPLOYMENT.md; repo must be Public and DNS CNAME radio → elmahrosa.github.io configured).
   - Ensure all audio files are properly labeled and placeholders are ready for upload (assets/audio/README.md). Only Ayman Seif's real voice is approved; no female presenter yet; no synthetic or attributed voices.

Implement all updates according to previous design and functionality guidelines.
```
