/*
 * Google Analytics 4 for worklynq.com.
 *
 * Every page loads this file from its <head>. The Measurement ID lives only
 * here, so changing it is a one-line edit. Visits show up in Google Analytics
 * and in Worklynq's own Marketing → SEO & website and dashboards
 * (source `web_analytics`).
 *
 * - Visitors in the EEA, UK and Switzerland start with analytics storage
 *   denied (Google Consent Mode v2): no cookies are set and Google only gets
 *   cookieless pings. Everyone else is measured normally.
 * - Ads storage and personalization are off everywhere; we don't run ads.
 * - Nothing is sent from localhost, so local checks don't count as visits.
 * - Pages can report events with window.wlqTrack(name, params). The demo
 *   form sends `generate_lead` with the "What would you like to see?" choice
 *   (no name or email).
 */
(function () {
  var GA_ID = 'G-FTDFP0S15R';

  var host = location.hostname;
  var isLocal = host === 'localhost' || host === '127.0.0.1' || host === '' || host === '[::1]';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  window.wlqTrack = function (name, params) {
    try { gtag('event', name, params || {}); } catch (_) {}
  };
  if (isLocal || GA_ID.indexOf('XXXX') !== -1) return;

  var EEA_UK_CH = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE',
    'IT', 'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'GB', 'CH'];
  var noAds = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  gtag('consent', 'default', Object.assign({ analytics_storage: 'denied', region: EEA_UK_CH }, noAds));
  gtag('consent', 'default', Object.assign({ analytics_storage: 'granted' }, noAds));

  gtag('js', new Date());
  gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
})();
