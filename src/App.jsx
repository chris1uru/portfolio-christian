import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Section from "./components/Section";
import Footer from "./components/Footer";

const projects = [
  {
    name: "Congelados Punta del Este",
    description:
      "E-commerce de productos congelados. Frontend en React + Tailwind, backend en Spring Boot + MongoDB. Integración de Cloudinary y panel admin.",
    link: "https://puntadelestecongelados.com",
    stack: ["React","Tailwind","Spring Boot","MongoDB","Cloudinary"]
  },
 
];

export default function App() {
  return (
    <div className="font-sans text-slate-900">
      <Navbar />
      <Hero />

      <Section id="about" title="Sobre mí">
        <p>
          Soy desarrollador full-stack con foco en performance. Me gusta construir interfaces claras,
          APIs bien diseñadas y pipelines de despliegue simples. Hoy trabajo con React, Tailwind, Java/Spring
          y bases NoSQL/SQL.
        </p>
      </Section>

      <Section id="projects" title="Proyectos">
        <ul className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <li key={p.name} className="rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold">{p.name}</h3>
                <a href={p.link} target="_blank" className="text-brand-600 hover:underline">Ver</a>
              </div>
              <p className="mt-3 text-slate-600">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((tag) => (
                  <span key={tag} className="text-xs rounded-full bg-brand-50 text-brand-700 px-2.5 py-1 border border-brand-200">
                    {tag}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="Skills">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {["React","Tailwind CSS","Java","Spring Boot","MongoDB","PostgreSQL","REST APIs","Deploy (Vercel/Render)"].map(s => (
            <div key={s} className="rounded-xl border border-slate-200 p-4">
              {s}
            </div>
          ))}
        </div>
      </Section>

      <Section id="contact" title="Contacto">
        <p className="max-w-xl">
          ¿Tenés una idea o proyecto? Escribime y coordinamos una llamada.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="mailto:tuemail@dominio.com" className="rounded-xl bg-brand-600 px-5 py-3 text-white font-semibold hover:bg-brand-700">Enviar email</a>
          <a href="https://www.linkedin.com/in/tuusuario" target="_blank" className="rounded-xl px-5 py-3 border border-slate-300 font-semibold hover:bg-slate-50">LinkedIn</a>
          <a href="https://github.com/tuusuario" target="_blank" className="rounded-xl px-5 py-3 border border-slate-300 font-semibold hover:bg-slate-50">GitHub</a>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
