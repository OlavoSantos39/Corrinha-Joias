import { Minus, Plus, Trash2, X } from "lucide-react";
const money = (value) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export default function Cart({
  open,
  onClose,
  cart,
  updateQty,
  removeItem,
  total,
  onCheckout,
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <button
        aria-label="Fechar carrinho"
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
      />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#faf9f6] shadow-2xl">
        <div className="flex items-center justify-between border-b border-stone-200 p-5">
          <div>
            <p className="text-xs uppercase tracking-[.2em] text-[#a27b3c]">
              Sua seleção
            </p>
            <h2 className="serif text-2xl">Carrinho</h2>
          </div>
          <button onClick={onClose} aria-label="Fechar">
            <X />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {!cart.length ? (
            <div className="py-20 text-center text-stone-500">
              Sua sacola está vazia.
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="mb-5 flex gap-4 border-b border-stone-200 pb-5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-20 object-cover"
                />
                <div className="flex-1">
                  <h3 className="serif">{item.name}</h3>
                  <p className="mt-1 text-sm">{money(item.price)}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      aria-label="Diminuir"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      aria-label="Aumentar"
                    >
                      <Plus size={14} />
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="ml-auto text-stone-400 hover:text-red-600"
                      aria-label="Remover"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="border-t border-stone-200 p-5">
          <div className="mb-4 flex justify-between">
            <span className="text-sm text-stone-500">Subtotal</span>
            <strong>{money(total)}</strong>
          </div>
          <button
            disabled={!cart.length}
            onClick={onCheckout}
            className="w-full bg-[#1b1712] py-4 text-xs uppercase tracking-[.2em] text-white transition hover:bg-[#b28a45] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Finalizar pelo WhatsApp
          </button>
          <p className="mt-3 text-center text-xs text-stone-400">
            Frete e pagamento serão combinados no atendimento.
          </p>
        </div>
      </aside>
    </div>
  );
}
