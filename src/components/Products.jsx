import ProductCard from "./ProductCard";
const categories = ["Todas", "Anéis", "Colares", "Brincos", "Pulseiras"];
export default function Products({ products, onAdd, category, setCategory }) {
  return (
    <section id="colecao" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="text-center">
        <p className="text-xs tracking-[.35em] text-[#a27b3c]">
          SELEÇÃO ESPECIAL
        </p>
        <h2 className="serif mt-3 text-4xl md:text-5xl">Nossa coleção</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-stone-500">
          Encontre a peça que combina com sua história.
        </p>
      </div>
      <div className="my-10 flex flex-wrap justify-center gap-2">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`px-5 py-2 text-xs uppercase tracking-widest transition ${category === item ? "bg-[#1b1712] text-white" : "border border-stone-300 text-stone-600 hover:border-[#b28a45]"}`}
          >
            {item}
          </button>
        ))}
      </div>
      {products.length ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-stone-500">
          Nenhum produto encontrado.
        </p>
      )}
    </section>
  );
}
