export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-4 py-16 border-t border-slate-200">
      <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{title}</h2>
      <div className="mt-6 text-slate-700">{children}</div>
    </section>
  );
}
