import { useState } from "react";

const items = [
  {
    q: "O plano pode negar atendimento de urgência alegando carência?",
    a: "Não. A Lei 9.656/98 é clara: em casos de urgência e emergência, nenhuma carência pode ser exigida. A negativa é ilegal e gera direito a indenização.",
  },
  {
    q: "Posso receber indenização além da cobertura negada?",
    a: "Sim. Além de obrigar o plano a cobrir o procedimento, buscamos indenização por danos morais sempre que a recusa indevida causa sofrimento ou risco ao paciente.",
  },
  {
    q: "Quanto tempo demora para resolver?",
    a: "Em casos urgentes, conseguimos liminares em poucas horas — o plano é obrigado a autorizar o procedimento imediatamente após a decisão judicial.",
  },
  {
    q: "Preciso pagar antecipadamente pelos serviços do escritório?",
    a: "Em muitos casos trabalhamos com honorários sobre o resultado, sem desembolso antecipado. A consulta inicial é 100% gratuita.",
  },
  {
    q: "O plano pode cancelar meu contrato como represália?",
    a: "Não. Cancelamento por represália é prática abusiva e ilegal. Atuamos para reverter qualquer descredenciamento ou rescisão indevida.",
  },
  {
    q: "Posso acionar o escritório mesmo fora de Goiânia?",
    a: "Sim. Atendemos clientes em todo o Brasil de forma remota, com a mesma agilidade e cuidado humanizado.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-gold/15 border-y border-gold/15">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full py-8 flex items-start justify-between gap-6 text-left group"
            >
              <h3 className="text-lg md:text-2xl text-ice group-hover:text-gold transition-colors">
                {item.q}
              </h3>
              <span className="mono text-base shrink-0 mt-1 text-gold">{isOpen ? "—" : "+"}</span>
            </button>
            <div
              className={`overflow-hidden transition-all duration-500 ${
                isOpen ? "max-h-[40rem] pb-8" : "max-h-0"
              }`}
            >
              <p className="text-ice/70 text-base md:text-lg max-w-3xl leading-relaxed">
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}