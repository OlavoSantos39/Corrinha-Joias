import { ArrowRight } from "lucide-react";
export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-[#1b1712] text-white"
    >
      <img
        src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=2000&q=90"
        alt="Joias douradas em composição elegante"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#17130f] via-[#17130f]/80 to-transparent" />
      <div className="mx-auto flex min-h-140 max-w-7xl items-center px-6 py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-5 text-xs tracking-[.38em] text-[#d8b878]">
            BELEZA QUE ATRAVESSA O TEMPO
          </p>
          <h1 className="serif text-5xl leading-[1.08] md:text-7xl">
            O brilho que revela <em className="gold-text">sua essência.</em>
          </h1>
          <p className="mt-7 max-w-lg leading-7 text-stone-300">
            Joias escolhidas para celebrar sua personalidade, seus momentos e
            tudo aquilo que faz você única.
          </p>
          <a
            href="#colecao"
            className="mt-9 inline-flex items-center gap-3 bg-[#b28a45] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#9b7437]"
          >
            Conheça a coleção <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
