export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* fondo con gradiente */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 via-white to-white" />
      <div className="mx-auto max-w-7xl px-4 py-24 sm:py-28">
        <p className="text-sm font-semibold text-brand-700">Full-Stack Developer</p>
        <h1 className="mt-3 text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Hola, soy Christian. Construyo soluciones web <span className="text-brand-600">rápidas</span> y <span className="text-brand-600">usables</span>.
        </h1>
        <p className="mt-5 max-w-2xl text-slate-600">
          Me especializo en aplicaciones web en las que trabajo con React (frontend) y Java + Springboot (backend). Tambien despliego e integro APIs cuidando la performance.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="rounded-xl bg-brand-600 px-5 py-3 text-white font-semibold hover:bg-brand-700">
            Ver proyectos
          </a>
          <a href="#contact" className="rounded-xl px-5 py-3 border border-slate-300 font-semibold hover:bg-slate-50">
            Contactarme
          </a>
        </div>
      </div>
    </section>
  );
}
