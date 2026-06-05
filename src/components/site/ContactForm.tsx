import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";

const schema = z.object({
  nome: z.string().trim().min(2, "Nome obrigatório").max(100),
  telefone: z.string().trim().min(8, "Telefone inválido").max(20),
  email: z.string().trim().email("E-mail inválido").max(255).optional().or(z.literal("")),
  situacao: z.string().min(1, "Selecione a situação"),
  descricao: z.string().trim().max(2000).optional().or(z.literal("")),
});

const WHATSAPP_URL = "https://wa.me/5562993185972";

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      nome: String(fd.get("nome") ?? ""),
      telefone: String(fd.get("telefone") ?? ""),
      email: String(fd.get("email") ?? ""),
      situacao: String(fd.get("situacao") ?? ""),
      descricao: String(fd.get("descricao") ?? ""),
    };
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Verifique os campos");
      return;
    }
    setSubmitting(true);
    const msg = encodeURIComponent(
      `Olá, sou ${data.nome}. Situação: ${data.situacao}.${
        data.descricao ? " Detalhes: " + data.descricao : ""
      } Telefone: ${data.telefone}.`
    );
    window.open(`${WHATSAPP_URL}?text=${msg}`, "_blank", "noopener,noreferrer");
    toast.success("Abrindo WhatsApp para finalizar seu pedido.");
    setSubmitting(false);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6">
      <div>
        <label className="mono text-[10px] uppercase tracking-widest text-ice/50 block mb-2">
          Nome completo *
        </label>
        <input
          name="nome"
          required
          maxLength={100}
          className="w-full bg-transparent border-b border-ice/20 py-3 focus:border-ice outline-none transition-colors text-ice placeholder:text-ice/30"
          placeholder="Seu nome"
        />
      </div>
      <div>
        <label className="mono text-[10px] uppercase tracking-widest text-ice/50 block mb-2">
          WhatsApp / Telefone *
        </label>
        <input
          name="telefone"
          required
          maxLength={20}
          className="w-full bg-transparent border-b border-ice/20 py-3 focus:border-ice outline-none transition-colors text-ice placeholder:text-ice/30"
          placeholder="(00) 00000-0000"
        />
      </div>
      <div>
        <label className="mono text-[10px] uppercase tracking-widest text-ice/50 block mb-2">
          E-mail
        </label>
        <input
          name="email"
          type="email"
          maxLength={255}
          className="w-full bg-transparent border-b border-ice/20 py-3 focus:border-ice outline-none transition-colors text-ice placeholder:text-ice/30"
          placeholder="seu@email.com"
        />
      </div>
      <div>
        <label className="mono text-[10px] uppercase tracking-widest text-ice/50 block mb-2">
          Qual é a situação? *
        </label>
        <select
          name="situacao"
          required
          defaultValue=""
          className="w-full bg-transparent border-b border-ice/20 py-3 focus:border-ice outline-none transition-colors text-ice"
        >
          <option value="" disabled className="bg-navy-deep">
            Selecione...
          </option>
          <option value="Negativa de internação" className="bg-navy-deep">Negativa de internação</option>
          <option value="Negativa de cirurgia" className="bg-navy-deep">Negativa de cirurgia</option>
          <option value="Recusa de medicamento" className="bg-navy-deep">Recusa de medicamento</option>
          <option value="Negativa de exame" className="bg-navy-deep">Negativa de exame</option>
          <option value="Demora na autorização" className="bg-navy-deep">Demora na autorização</option>
          <option value="Outra situação" className="bg-navy-deep">Outra situação</option>
        </select>
      </div>
      <div>
        <label className="mono text-[10px] uppercase tracking-widest text-ice/50 block mb-2">
          Descreva brevemente seu caso
        </label>
        <textarea
          name="descricao"
          rows={4}
          maxLength={2000}
          className="w-full bg-transparent border-b border-ice/20 py-3 focus:border-ice outline-none transition-colors text-ice placeholder:text-ice/30 resize-none"
          placeholder="Conte mais sobre o que aconteceu..."
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="bg-ice text-navy-deep py-5 font-bold uppercase tracking-widest hover:bg-white transition-all disabled:opacity-50 text-sm"
      >
        Solicitar Análise Gratuita
      </button>
      <p className="text-[11px] text-ice/40">
        Ao enviar, você concorda com nossa política de privacidade. Seus dados são protegidos.
      </p>
    </form>
  );
}