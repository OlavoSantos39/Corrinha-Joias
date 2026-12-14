
import { Gem, MessageCircle, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contato" className="bg-[#1b1712] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3 lg:px-8">

        <div>
          <div className="flex items-center gap-2">
            <Gem className="text-[#d8b878]" />
            <span className="serif text-xl tracking-[.16em]">
              LUXE JOIAS
            </span>
          </div>

          <p className="mt-4 max-w-xs text-sm leading-6 text-stone-400">
            Elegância em cada detalhe. Encontre joias que contam a sua história.
          </p>
        </div>

        <div>
          <h3 className="serif text-xl">Navegação</h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-stone-400">
            <a href="#inicio" className="hover:text-white">Início</a>
            <a href="#colecao" className="hover:text-white">Coleção</a>
            <a href="#sobre" className="hover:text-white">Nossa história</a>
          </div>
        </div>

        <div>
          <h3 className="serif text-xl">Fale com a gente</h3>

          <p className="mt-4 text-sm leading-6 text-stone-400">
            Dúvidas sobre produtos, pedidos ou entregas? Entre em contato pelo WhatsApp.
          </p>

          <div className="mt-4 flex gap-4">
            <a
              href="https://wa.me/5586994290793"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="text-[#d8b878] hover:text-white"
            >
              <MessageCircle />
            </a>

            <a
              href="https://instagram.com/mariasolmiguel22"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-[#d8b878] hover:text-white"
            >
              <Instagram />
            </a>
          </div>
        </div>

      </div>

      <div className="border-t border-white/10 px-6 py-5 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} Luxe Joias. Todos os direitos reservados.
      </div>
    </footer>
  );
}
