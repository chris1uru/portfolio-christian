export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-slate-200">
      <nav className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <a href="#" className="text-xl font-extrabold tracking-tight">
          <span className="text-brand-600">&lt;Full-Stack</span> Dev /&gt;
        </a>
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
          <li><a href="#about" className="hover:text-brand-600">About</a></li>
          <li><a href="#projects" className="hover:text-brand-600">Projects</a></li>
          <li><a href="#skills" className="hover:text-brand-600">Skills</a></li>
          <li><a href="#contact" className="hover:text-brand-600">Contact</a></li>
        </ul>
        <a href="#contact" className="inline-flex items-center rounded-xl border border-brand-600 px-3 py-1.5 text-sm font-semibold text-brand-700 hover:bg-brand-50">
          Contacto
        </a>
      </nav>
    </header>
  );
}
