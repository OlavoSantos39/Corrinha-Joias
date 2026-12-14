import { Gem, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

export default function Header({ cartCount, onCart, search, setSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#faf9f6]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <a href="#inicio" className="flex items-center gap-2">
          <Gem className="gold-text" size={27} strokeWidth={1.5} />
          <span className="serif text-2xl tracking-[.18em]">
            CORRINHA <span className="gold-text">JOIAS</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-stone-600 md:flex">
          <a className="hover:text-[#b28a45]" href="#inicio">
            Início
          </a>
          <a className="hover:text-[#b28a45]" href="#colecao">
            Coleção
          </a>
          <a className="hover:text-[#b28a45]" href="#sobre">
            Sobre
          </a>
          <a className="hover:text-[#b28a45]" href="#contato">
            Contato
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <label className="hidden items-center gap-2 rounded-full border border-stone-200 px-3 py-2 lg:flex">
            <Search size={16} className="text-stone-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar joias..."
              className="w-32 bg-transparent text-sm outline-none"
            />
          </label>
          <button
            onClick={onCart}
            className="relative rounded-full p-2 hover:bg-stone-100"
            aria-label="Abrir carrinho"
          >
            <ShoppingBag size={21} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#b28a45] px-1 text-xs text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="flex flex-col gap-4 border-t border-stone-200 px-6 py-5 text-sm md:hidden">
          <a onClick={() => setMenuOpen(false)} href="#inicio">
            Início
          </a>
          <a onClick={() => setMenuOpen(false)} href="#colecao">
            Coleção
          </a>
          <a onClick={() => setMenuOpen(false)} href="#sobre">
            Sobre
          </a>
          <a onClick={() => setMenuOpen(false)} href="#contato">
            Contato
          </a>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar joias..."
            className="rounded border border-stone-300 px-3 py-2"
          />
        </nav>
      )}
    </header>
  );
}
