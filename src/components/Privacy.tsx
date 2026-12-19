export default function Privacy() {
  return (
    <section id="privacy" className="page-grid" aria-labelledby="privacy-heading">
      <div className="section-space border-t border-border">
        <div className="text-center mb-10">
          <span className="section-label">06 / Site information</span>
          <h2 id="privacy-heading" className="section-heading">Privacy &amp; Credits</h2>
        </div>
        <div className="max-w-[62ch] mx-auto space-y-4 text-textsecondary leading-relaxed">
          <p><strong>Who runs this site.</strong> Syeda Zaidi. To ask about privacy or exercise your rights, email <a className="underline" href="mailto:syeda@zaidi.dev">syeda@zaidi.dev</a>.</p>
          <p><strong>Visiting the site.</strong> This portfolio doesn’t set cookies or use visitor analytics. <a className="underline" href="https://vercel.com/legal/privacy-notice">Vercel</a> hosts the site and handles technical information such as IP addresses to deliver and protect it. The site loads fonts from <a className="underline" href="https://fonts.google.com/faq">Google Fonts</a>, so your browser sends a request to Google when it loads them.</p>
          <p><strong>Getting in touch.</strong> If you email me, I use the address and message you share to reply and follow up. I keep routine enquiries for up to 12 months after our conversation ends.</p>
          <p><strong>Your rights.</strong> You can ask for access to your personal information, ask for it to be corrected or deleted, and object to certain uses. You can also <a className="underline" href="https://ico.org.uk/make-a-complaint/">complain to the UK Information Commissioner’s Office</a>.</p>
          <p><strong>Credits.</strong> © {new Date().getFullYear()} Syeda Zaidi for original site and Reading Notes text. Copyright in third-party materials remains with the respective rights holders. Book titles and authors are credited with each review; project repositories have their own licence terms where stated.</p>
        </div>
      </div>
    </section>
  );
}
