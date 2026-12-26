export default function Privacy() {
  return (
    <details id="privacy" className="legal">
      <summary>Privacy &amp; Credits</summary>
      <p><strong>Who runs this site.</strong> Syeda Zaidi. To ask about privacy or exercise your rights, email <a href="mailto:syeda@zaidi.dev">syeda@zaidi.dev</a>.</p>
      <p><strong>Visiting the site.</strong> This portfolio uses <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a> to understand aggregate visits and page views, including general location and device information. It uses no cookies and does not identify individual visitors or track them across websites. <a href="https://vercel.com/legal/privacy-notice">Vercel</a> also hosts the site and handles technical information such as IP addresses to deliver and protect it. Fonts and illustrations are served without third-party requests.</p>
      <p><strong>Getting in touch.</strong> If you email me, I use the address and message you share to reply and follow up. I keep routine enquiries for up to 12 months after our conversation ends.</p>
      <p><strong>Your rights.</strong> You can ask for access to your personal information, ask for it to be corrected or deleted, and object to certain uses. You can also <a href="https://ico.org.uk/make-a-complaint/">complain to the UK Information Commissioner’s Office</a>.</p>
      <p><strong>Credits.</strong> © {new Date().getFullYear()} Syeda Zaidi for original site and project writing. Copyright in third-party materials remains with the respective rights holders. Book titles and authors are credited on the reading shelf; project repositories have their own licence terms where stated.</p>
    </details>
  );
}
