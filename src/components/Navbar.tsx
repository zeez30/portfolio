const links = [
  { label: 'Projects', id: 'projects' },
  { label: 'Reading Notes', id: 'reading-notes' },
  { label: 'About', id: 'about' },
  { label: 'How I work', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="border-b border-border">
        <div className="page-grid masthead-bar">
          <a className="masthead-home" href="#home" aria-label="Syeda Zaidi, home">Syeda Zaidi</a>
          <nav className="masthead-nav" aria-label="Main">
            {links.map(({ label, id }) => <a key={id} href={'#' + id}>{label}</a>)}
          </nav>
        </div>
      </header>
    </>
  );
}
