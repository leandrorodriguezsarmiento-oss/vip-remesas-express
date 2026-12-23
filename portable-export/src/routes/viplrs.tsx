import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Globe2, ShieldCheck, Smartphone, Zap } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export const Route = createFileRoute("/viplrs")({
  component: ViplrsPortal,
  head: () => ({
    meta: [
      { title: "VIPLRS | Tecnología y servicios digitales" },
      { name: "description", content: "VIPLRS desarrolla soluciones digitales y conecta servicios para personas y negocios. Conoce VIP Remesas, nuestro primer servicio." },
      { property: "og:title", content: "VIPLRS | Tecnología y servicios digitales" },
      { property: "og:description", content: "Tecnología útil, servicios conectados y atención cercana." },
    ],
  }),
});

const services = [
  { icon: Globe2, title: "Servicios conectados", description: "Una plataforma para reunir servicios digitales en una experiencia sencilla." },
  { icon: ShieldCheck, title: "Confianza y claridad", description: "Información transparente, procesos comprensibles y cuidado de los datos." },
  { icon: Smartphone, title: "Experiencia móvil", description: "Diseñamos experiencias pensadas para acompañarte desde el teléfono." },
];

function ViplrsPortal() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07152F] text-[#F7FAFF]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_0%,rgba(22,119,255,0.22),transparent_48%),radial-gradient(ellipse_at_0%_55%,rgba(216,173,69,0.09),transparent_38%)]" />
      <div className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <header className="flex items-center justify-between py-6">
          <a href="/viplrs" className="flex items-center gap-3" aria-label="VIPLRS inicio">
            <BrandMark className="h-11 w-11" />
            <span className="font-display text-xl font-bold tracking-[0.16em]">VIPLRS</span>
          </a>
          <a href="https://vipremesas.com" className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold transition hover:border-[#D8AD45] hover:text-[#D8AD45]">
            VIP Remesas <ArrowUpRight className="ml-1 inline h-4 w-4" />
          </a>
        </header>

        <section className="grid items-center gap-12 pb-16 pt-12 md:grid-cols-[1.15fr_0.85fr] md:pb-24 md:pt-20">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1677FF]/40 bg-[#1677FF]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
              <span className="h-2 w-2 rounded-full bg-[#D8AD45]" /> Tecnología · Servicios · Conexión
            </p>
            <h1 className="max-w-3xl font-display text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Tecnología que <span className="bg-gradient-to-r from-[#4B9BFF] via-[#F7FAFF] to-[#D8AD45] bg-clip-text text-transparent">conecta</span> soluciones.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/75 sm:text-lg">
              VIPLRS es una marca tecnológica que reúne y desarrolla servicios digitales con una experiencia clara, moderna y cercana.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="https://vipremesas.com" className="rounded-xl bg-[#1677FF] px-6 py-4 text-sm font-extrabold shadow-[0_12px_36px_-12px_rgba(22,119,255,0.8)] transition hover:-translate-y-0.5 hover:bg-blue-500">
                Conocer VIP Remesas <ArrowUpRight className="ml-2 inline h-4 w-4" />
              </a>
              <a href="https://whatsapp.com/channel/0029Vb9wVGfBqbr6mDtQMC1z" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/20 px-6 py-4 text-sm font-bold text-white transition hover:border-[#D8AD45] hover:text-[#D8AD45]">
                Canal oficial
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-8 rounded-[2.5rem] bg-[#1677FF]/10 blur-3xl" />
            <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.055] p-7 shadow-2xl backdrop-blur-xl sm:p-9">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200/70">Ecosistema VIPLRS</span>
                <Zap className="h-5 w-5 text-[#D8AD45]" />
              </div>
              <div className="my-9 flex items-center justify-center">
                <div className="rounded-[2rem] border border-[#1677FF]/40 bg-[#0B2046] p-8 shadow-[0_0_70px_-20px_rgba(22,119,255,0.7)]">
                  <BrandMark className="h-28 w-28 sm:h-36 sm:w-36" />
                </div>
              </div>
              <div className="border-t border-white/10 pt-5">
                <div className="font-display text-2xl font-bold tracking-[0.14em]">VIPLRS</div>
                <p className="mt-2 text-sm leading-6 text-blue-100/65">Una marca matriz. Servicios digitales que crecen contigo.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 py-14">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D8AD45]">Nuestra visión</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Un ecosistema, diferentes soluciones.</h2>
            <p className="mt-4 leading-7 text-blue-100/65">Trabajamos para que cada servicio sea fácil de encontrar, entender y utilizar.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {services.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition hover:-translate-y-1 hover:border-[#1677FF]/50 hover:bg-white/[0.07]">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl border border-[#1677FF]/30 bg-[#1677FF]/15 text-blue-300"><Icon className="h-6 w-6" /></div>
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-blue-100/65">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-[2rem] border border-[#D8AD45]/25 bg-gradient-to-br from-[#102B58] to-[#0A1A38] p-7 sm:p-10">
          <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full bg-[#1677FF]/15 blur-3xl" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D8AD45]">Primer servicio</p>
              <h2 className="mt-3 font-display text-3xl font-bold">VIP Remesas</h2>
              <p className="mt-3 text-sm leading-7 text-blue-100/70">Consulta las tasas y conoce los servicios disponibles desde nuestra plataforma de remesas.</p>
            </div>
            <a href="https://vipremesas.com" className="shrink-0 rounded-xl bg-[#F7FAFF] px-6 py-4 text-center text-sm font-extrabold text-[#07152F] transition hover:bg-[#D8AD45]">
              Entrar a VIP Remesas <ArrowUpRight className="ml-2 inline h-4 w-4" />
            </a>
          </div>
        </section>

        <footer className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-blue-100/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} VIPLRS. Todos los derechos reservados.</span>
          <span>Tecnología y servicios digitales.</span>
          <a href="https://vipremesas.com/privacy" className="transition hover:text-white">Privacidad</a>
        </footer>
      </div>
    </main>
  );
}
