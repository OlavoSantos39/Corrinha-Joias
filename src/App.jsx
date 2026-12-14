import { useMemo, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Benefits from "./components/Benefits";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import productsData from "./data/products";

// PERSONALIZE: coloque o WhatsApp da loja com código do país e DDD, somente números.
const WHATSAPP_NUMBER = "5586994290793";
const JUROS_2X = 0.05; // 5%
const JUROS_3X = 0.08; // 8%

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("luxe-cart") || "[]");
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [category, setCategory] = useState("Todas");
  const [search, setSearch] = useState("");

  const saveCart = (next) => {
    setCart(next);
    localStorage.setItem("luxe-cart", JSON.stringify(next));
  };
  const addToCart = (product) => {
    const found = cart.find((item) => item.id === product.id);
    saveCart(
      found
        ? cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        : [...cart, { ...product, quantity: 1 }],
    );
    setCartOpen(true);
  };
  const updateQty = (id, delta) =>
    saveCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  const removeItem = (id) => saveCart(cart.filter((item) => item.id !== id));
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const visibleProducts = useMemo(
    () =>
      productsData.filter(
        (product) =>
          (category === "Todas" || product.category === category) &&
          product.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [category, search],
  );

  const checkout = () => {
    if (WHATSAPP_NUMBER === "5586994290793") {
    }
    const lines = cart
      .map(
        (item) =>
          `• ${item.name} — ${item.quantity} x ${item.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`,
      )
      .join("\n");
    const brl = (v) =>
      v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    const message = `Olá! Gostaria de fazer este pedido:\n\n${lines}\n\nTotal à vista: ${brl(total)}\n\nParcelamento com juros:\n• 2x de ${brl((total * (1 + JUROS_2X)) / 2)}\n• 3x de ${brl((total * (1 + JUROS_3X)) / 3)}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <>
      <Header
        cartCount={cartCount}
        onCart={() => setCartOpen(true)}
        search={search}
        setSearch={setSearch}
      />
      <main>
        <Hero />
        <Products
          products={visibleProducts}
          onAdd={addToCart}
          category={category}
          setCategory={setCategory}
        />
        <Benefits />
        <section
          id="sobre"
          className="mx-auto max-w-4xl px-6 py-20 text-center"
        >
          <p className="text-xs tracking-[.35em] text-[#a27b3c]">
            NOSSA ESSÊNCIA
          </p>
          <h2 className="serif mt-3 text-4xl">
            Mais que acessórios. Memórias.
          </h2>
          <p className="mt-5 leading-7 text-stone-500">
            Acreditamos que cada detalhe tem o poder de transformar um momento.
            Nossa seleção foi pensada para acompanhar você com beleza,
            personalidade e delicadeza.
          </p>
        </section>
      </main>
      <Footer />
      <Cart
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        updateQty={updateQty}
        removeItem={removeItem}
        total={total}
        onCheckout={checkout}
      />
    </>
  );
}
