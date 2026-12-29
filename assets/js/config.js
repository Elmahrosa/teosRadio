/* TEOS Radio — deployment & stream configuration.
   Fill LIVE_STREAM_URL when the station's live stream goes online.
   Supports HLS (.m3u8), direct MP3/AAC/ICY streams, or an empty string for placeholder mode. */
window.TEOS_CONFIG = {
  domain: "radio.teosegypt.com",
  liveStreamUrl: "",
  /* Examples once available:
     liveStreamUrl: "https://stream.teosegypt.com/teos-radio/stream.m3u8"
     liveStreamUrl: "https://stream.teosegypt.com/teos-radio.mp3" */
  heroImage: "assets/img/cotton-candy-hero.png",
  /* Set true after placing the cotton candy image at heroImage path. */
  heroImageUploaded: false,
  goldenLogo: "assets/img/teos-logo-gold.svg",
  hlsJsCdn: "https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js"
};
