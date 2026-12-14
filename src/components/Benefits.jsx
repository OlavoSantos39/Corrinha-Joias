import { Gem, PackageCheck, ShieldCheck } from "lucide-react";
const items = [
  {
    icon: PackageCheck,
    title: "Entrega cuidadosa",
    text: "Seu pedido preparado com carinho.",
  },
  {
    icon: Gem,
    title: "Detalhes especiais",
    text: "Peças para valorizar cada momento.",
  },
  {
    icon: ShieldCheck,
    title: "Atendimento próximo",
    text: "Conte com nossa equipe para ajudar.",
  },
];
export default function Benefits() {
  return (
    <section className="border-y border-stone-200 bg-white py-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3 lg:px-8">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col items-center text-center">
            <Icon className="gold-text" size={30} strokeWidth={1.4} />
            <h3 className="serif mt-4 text-xl">{title}</h3>
            <p className="mt-2 text-sm text-stone-500">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
