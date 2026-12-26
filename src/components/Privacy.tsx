import { useState } from 'react';

export default function Privacy() {
  const [analyticsDisabled, setAnalyticsDisabled] = useState(() => {
    try { return localStorage.getItem('site-analytics-disabled') === '1'; }
    catch { return true; }
  });
  const [analyticsError, setAnalyticsError] = useState('');
  const toggleAnalytics = () => {
    try {
      const next = !analyticsDisabled;
      if (next) localStorage.setItem('site-analytics-disabled', '1');
      else localStorage.removeItem('site-analytics-disabled');
      setAnalyticsDisabled(next);
      setAnalyticsError('');
    } catch {
      setAnalyticsError('Could not save a preference. You can also enable Do Not Track or Global Privacy Control in your browser.');
    }
  };
  return (
    <details id="privacy" className="legal">
      <summary>Privacy &amp; Credits</summary>
      <p><strong>Who runs this site.</strong> Syeda Zaidi. To ask about privacy or exercise your rights, email <a href="mailto:syeda@zaidi.dev">syeda@zaidi.dev</a>.</p>
      <p><strong>Visiting the site.</strong> This portfolio uses <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a> to understand aggregate visits and page views, including general location and device information. It uses no cookies and does not identify individual visitors or track them across websites. <a href="https://vercel.com/legal/privacy-notice">Vercel</a> also hosts the site and handles technical information such as IP addresses to deliver and protect it. Fonts and illustrations are served without third-party requests.</p>
      <p>Browser Do Not Track and Global Privacy Control are honoured. You can also opt out of counting future visits from this browser; a necessary local storage preference remembers your decision.</p>
      <button type="button" onClick={toggleAnalytics} aria-pressed={analyticsDisabled} style={{ textDecoration: 'underline', cursor: 'pointer' }}>{analyticsDisabled ? 'Allow aggregate analytics on future visits' : 'Opt out of visitor analytics'}</button>
      {analyticsDisabled && <p role="status">Visitor analytics are opted out on this browser.</p>}
      {analyticsError && <p role="status">{analyticsError}</p>}
      <p><strong>Getting in touch.</strong> If you email me, I use the address and message you share to reply and follow up. I keep routine enquiries for up to 12 months after our conversation ends.</p>
      <p><strong>Your rights.</strong> You can ask for access to your personal information, ask for it to be corrected or deleted, and object to certain uses. You can also <a href="https://ico.org.uk/make-a-complaint/">complain to the UK Information Commissioner’s Office</a>.</p>
      <p><strong>Credits.</strong> © {new Date().getFullYear()} Syeda Zaidi for original site and project writing. Copyright in third-party materials remains with the respective rights holders. Book titles and authors are credited on the reading shelf; project repositories have their own licence terms where stated. The Oxanium display font is distributed under the <a href="/fonts/Oxanium-OFL.txt">SIL Open Font License 1.1</a>.</p>
    </details>
  );
}
