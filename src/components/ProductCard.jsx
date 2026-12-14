import { ShoppingBag } from "lucide-react";
const money = (value) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export default function ProductCard({ product, onAdd }) {
  return (
    <article className="group overflow-hidden bg-white">
      <div className="relative aspect-[4/4.6] overflow-hidden bg-stone-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 bg-white/90 px-3 py-1 text-[10px] uppercase tracking-widest text-[#8d6b35]">
            {product.badge}
          </span>
        )}
        <button
          onClick={() => onAdd(product)}
          className="absolute bottom-3 left-3 right-3 flex translate-y-3 items-center justify-center gap-2 bg-[#1b1712]/95 py-3 text-xs uppercase tracking-widest text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ShoppingBag size={15} /> Adicionar à sacola
        </button>
      </div>
      <div className="px-2 py-4">
        <p className="text-[10px] uppercase tracking-[.2em] text-stone-400">
          {product.category}
        </p>
        <h3 className="mt-1 serif text-lg">{product.name}</h3>
        <div className="mt-2 flex items-center gap-2">
          <span className="font-medium">{money(product.price)}</span>
          {product.oldPrice && (
            <del className="text-sm text-stone-400">
              {money(product.oldPrice)}
            </del>
          )}
        </div>
        <p className="mt-1 text-xs text-stone-500">
          2x de {money((product.price * 1.05) / 2)} ou 3x de{" "}
          {money((product.price * 1.08) / 3)}
        </p>
        <button
          onClick={() => onAdd(product)}
          className="mt-3 w-full border border-stone-300 py-2.5 text-xs uppercase tracking-widest transition hover:border-[#b28a45] hover:bg-[#b28a45] hover:text-white"
        >
          Adicionar ao carrinho
        </button>
      </div>
    </article>
  );
}
