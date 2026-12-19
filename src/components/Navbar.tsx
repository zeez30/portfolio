const links = [
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Reading Notes', id: 'reading-notes' },
  { label: 'How I work', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="border-b border-border">
        <div className="page-grid masthead-bar">
          <a className="masthead-home masthead-home-urdu" href="#home" aria-label="Syeda Zaidi, home">
            <span lang="ur" dir="rtl">سیدہ زیدی</span>
          </a>
          <nav className="masthead-nav" aria-label="Main">
            {links.map(({ label, id }) => <a key={id} href={'#' + id}>{label}</a>)}
          </nav>
        </div>
      </header>
    </>
  );
}
