import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import draLaylaAsset from "@/assets/dra-layla.jpg.asset.json";
import reginaldoAsset from "@/assets/reginaldo.jpg.asset.json";
const draLayla = draLaylaAsset.url;
const reginaldo = reginaldoAsset.url;
import escritorio from "@/assets/escritorio.jpg";
import { ShieldCheck, Star, MessageCircle } from "lucide-react";
import crestAsset from "@/assets/logo.png.asset.json";
const crest = crestAsset.url;
import { Nav, WHATSAPP_URL } from "@/components/site/Nav";
import { Faq } from "@/components/site/Faq";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ramos de Lima Advocacia — Direito à Saúde em Goiânia" },
      {
        name: "description",
        content:
          "Plano de saúde negou atendimento? Reverta negativas com liminares em horas. Consulta gratuita. OAB/GO 59.754.",
      },
      { property: "og:title", content: "Ramos de Lima Advocacia — Direito à Saúde" },
      {
        property: "og:description",
        content: "Especialistas em negativas de plano de saúde. Atendimento humanizado, resposta em até 24h.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const negativas = [
  { t: "Negativa de internação", d: "O plano recusa autorização para internação hospitalar em situação de risco de vida." },
  { t: "Negativa de cirurgia emergencial", d: "Cirurgias necessárias são negadas sob alegação de carência ou procedimento não coberto." },
  { t: "Recusa de medicamento essencial", d: "Medicamentos prescritos pelo médico são negados mesmo sendo indispensáveis ao tratamento." },
  { t: "Negativa de exame diagnóstico", d: "Exames solicitados são bloqueados, impedindo diagnóstico e tratamento adequados." },
  { t: "Demora excessiva na autorização", d: "A lentidão burocrática coloca a vida do paciente em risco enquanto aguarda resposta." },
  { t: "Alegação de carência indevida", d: "O plano aplica carência mesmo em casos onde a lei proíbe, como urgências." },
];

const passos = [
  { t: "Consulta Gratuita", d: "Você nos conta a situação pelo WhatsApp. Analisamos seu caso sem custo em até 24 horas." },
  { t: "Análise Jurídica", d: "Verificamos contrato, documentos médicos e identificamos a melhor estratégia para o caso." },
  { t: "Ação Imediata", d: "Entramos com medida judicial ou extrajudicial para garantir seu atendimento o mais rápido possível." },
  { t: "Resultado", d: "Cobertura negada + indenização por danos morais quando cabível. Você recebe o que é seu por direito." },
];

const atuacoes = [
  "Negativa de qualquer procedimento de urgência/emergência",
  "Liminar judicial para liberação imediata de cirurgia",
  "Negativa de medicamentos de alto custo",
  "Danos morais por recusa indevida",
  "Reembolso de despesas por negativa ilegal",
  "Manutenção de plano para aposentados e demitidos",
  "Descredenciamento abusivo de hospital ou médico",
  "Reajuste abusivo e limitação de coparticipação no plano de saúde",
  "Isenção de IPVA para pessoas com autismo (TEA)",
  "Saque do FGTS para pais de autistas e portadores de doenças graves",
  "Direito Previdenciário e Direito de Trânsito",
];

const depoimentos = [
  { n: "Milene Batista", t: "Amei o trabalho da doutora, ela me garantiu que eu receberia e assim foi. Trabalho incrível, muito atenciosa e dedicada." },
  { n: "Saúde e Vida", t: "Sou de Petrolina, tive o atendimento à distância e consegui receber o meu salário maternidade certinho e foi rápido." },
  { n: "Andressa Bertunes", t: "Layla e sua equipe são excelentes profissionais, resolveram meu problema com muita eficiência." },
  { n: "Francielle Lorrayne", t: "Muito obrigada Dra. Layla e toda equipe. Consegui receber meu salário maternidade. Super indico, sou de Belo Horizonte." },
  { n: "Nicolas Lopes", t: "Dra. super atenciosa e competente, super indico. Meu auxílio maternidade com apenas 1 contribuição deu super certo. Nota 10!" },
  { n: "Litiele Anchieta", t: "Sou do Rio Grande do Sul e eles foram excelentes comigo. Recebi meu auxílio maternidade certinho." },
];

function Index() {
  return (
    <div id="topo" className="min-h-screen bg-navy-deep text-ice">
      <Nav />

      {/* HERO — centered, navy + gold */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        {/* subtle radial glow */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 50% 0%, rgba(212,164,76,0.18), transparent 60%), radial-gradient(ellipse at 50% 100%, rgba(20,38,79,0.6), transparent 70%)",
          }}
        />
        <div className="max-w-4xl mx-auto text-center animate-entry">
          <img
            src={crest}
            alt="Brasão Ramos de Lima Advocacia"
            width={160}
            height={160}
            className="mx-auto h-24 md:h-32 w-auto mb-10 opacity-95"
          />

          <div className="inline-flex items-center gap-2 mb-10 bg-gold/10 border border-gold/30 px-4 py-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full bg-gold pulse-ring" />
              <span className="relative inline-flex size-2 bg-gold" />
            </span>
            <span className="mono text-[10px] uppercase tracking-[0.3em] text-gold">
              Situação de Urgência? Agimos Agora
            </span>
          </div>

          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-8 text-balance text-ice">
            Seu Plano de Saúde
            <br />
            <span className="italic text-gold">Negou Atendimento</span>
            <br />
            de Urgência?
          </h1>

          <p className="text-base md:text-lg text-ice/75 max-w-2xl mx-auto mb-6 leading-relaxed">
            Isso é ilegal. Planos de saúde são <strong className="text-ice">obrigados por lei</strong> a cobrir
            urgências e emergências. Nossa equipe atua para garantir seu direito ao
            tratamento <em className="text-gold-soft">imediatamente</em>.
          </p>

          <p className="text-sm text-gold/90 mb-10 tracking-wide">
            Consulta 100% gratuita · Sem burocracia · Atendimento humanizado
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] text-white px-10 py-5 text-sm font-semibold uppercase tracking-[0.18em] hover:bg-[#1ebe5c] transition-all shadow-[0_18px_50px_-15px_rgba(37,211,102,0.7)]"
          >
            <MessageCircle className="size-5" strokeWidth={2.2} />
            Falar com Advogado Especialista
          </a>

          <div className="mt-16 border-t border-gold/15 pt-8 flex flex-wrap items-center justify-center gap-8 md:gap-14 text-ice/80">
            <TrustItem icon={<ShieldCheck className="size-4 text-gold" />} label="OAB/GO 59.754" />
            <TrustItem icon={<ShieldCheck className="size-4 text-gold" />} label="Escritório OAB 8204" />
            <TrustItem icon={<Star className="size-4 text-gold" />} label="Atendimento Humanizado" />
          </div>
        </div>
      </section>

      {/* O PROBLEMA */}
      <section id="problema" className="py-24 px-6 max-w-7xl mx-auto bg-navy-deep">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="mono text-xs text-gold uppercase tracking-widest">O Problema</span>
            <h2 className="text-4xl md:text-5xl mt-4 text-balance text-ice">
              O plano de saúde não pode negar urgências e emergências
            </h2>
          </div>
          <div className="mono text-[10px] uppercase text-ice/40 mb-2">
            [ Lei 9.656/98 · Resoluções ANS ]
          </div>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 border-t border-l border-gold/15">
          {negativas.map((n, i) => (
            <div
              key={i}
              className="p-10 border-r border-b border-gold/15 hover:bg-navy-mid group transition-colors duration-500"
            >
              <div className="mono text-xs mb-8 text-gold/60 group-hover:text-gold">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-2xl mb-4 text-ice transition-colors">
                {n.t}
              </h3>
              <p className="text-sm text-ice/60 leading-relaxed">
                {n.d}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-navy-mid text-ice p-10 md:p-16 grid md:grid-cols-[auto_1fr] gap-8 items-start border border-gold/20">
          <div className="mono text-xs uppercase tracking-widest text-gold shrink-0">
            Base Legal
          </div>
          <p className="text-lg md:text-2xl font-light leading-relaxed text-pretty font-serif italic">
            Em casos de urgência e emergência, nenhuma carência pode ser exigida pelo
            plano de saúde. A negativa gera direito a indenização por danos morais,
            reembolso de despesas e cumprimento forçado da cobertura.{" "}
            <span className="text-gold">A lei está ao seu lado.</span>
          </p>
        </div>
      </section>

      {/* COMO ATUAMOS */}
      <section id="atuacao" className="bg-navy-mid py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 max-w-3xl">
            <span className="mono text-xs text-gold uppercase tracking-widest">Nossa Atuação</span>
            <h2 className="text-4xl md:text-5xl mt-4 text-balance text-ice">
              Como conseguimos seus direitos
            </h2>
            <p className="text-ice/70 mt-6 text-lg">
              Um processo simples e direto. Você foca na sua saúde — nós cuidamos da parte jurídica.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-12 mb-24">
            {passos.map((p, i) => (
              <div key={i} className="relative border-t border-gold/30 pt-6">
                <div className="mono text-gold text-sm mb-6">
                  {String(i + 1).padStart(2, "0")}.
                </div>
                <h4 className="text-xl font-semibold mb-3 text-ice">{p.t}</h4>
                <p className="text-sm text-ice/70 leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-20 items-start">
            <div>
              <h3 className="text-3xl md:text-4xl mb-8 text-balance text-ice">
                Atuamos em todas as situações
              </h3>
              <img
                src={escritorio}
                alt="Escritório Ramos de Lima Advocacia"
                width={1024}
                height={768}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover grayscale border border-gold/15"
              />
            </div>
            <ul className="space-y-5">
              {atuacoes.map((a, i) => (
                <li key={i} className="flex gap-4 items-start border-b border-gold/15 pb-5">
                  <span className="mono text-xs text-gold shrink-0 mt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-ice">{a}</span>
                </li>
              ))}
              <li className="grid grid-cols-2 gap-6 pt-4">
                <div>
                  <div className="mono text-xs uppercase tracking-widest text-gold mb-2">
                    Atuação Urgente
                  </div>
                  <p className="text-sm text-ice/70">
                    Medidas liminares obrigam o plano a autorizar em horas.
                  </p>
                </div>
                <div>
                  <div className="mono text-xs uppercase tracking-widest text-gold mb-2">
                    Sem Custo Antecipado
                  </div>
                  <p className="text-sm text-ice/70">
                    Em muitos casos, honorários apenas sobre o resultado.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* EQUIPE */}
      <section id="equipe" className="py-24 px-6 bg-navy-deep">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl text-balance text-ice">
              Profissionais <span className="text-gold italic">Dedicados a Você</span>
            </h2>
            <p className="text-ice/70 mt-6 text-lg">
              Uma equipe comprometida com ética, excelência e atendimento personalizado.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <TeamCard
              img={draLayla}
              alt="Dra. Layla Lorrany Ramos de Lima"
              badge="OAB/GO 59.754"
              badgeTone="gold"
              name="Dra. Layla Lorrany"
              role="Ramos de Lima"
              bio={
                <>
                  Advogada inscrita na OAB/GO nº 59.754, com atuação nas áreas de{" "}
                  <strong className="text-ice">Direito Previdenciário, Direito à Saúde e Direito de Trânsito</strong>.
                  Possui experiência na Justiça Federal de Goiânia, destacando-se pela
                  dedicação, responsabilidade e atendimento humanizado.
                </>
              }
              tags={["Direito à Saúde", "Direito Previdenciário", "Direito de Trânsito"]}
            />
            <TeamCard
              img={reginaldo}
              alt="Reginaldo, Consultor Jurídico"
              badge="Consultor Jurídico"
              badgeTone="blue"
              name="Reginaldo"
              role="Consultor Jurídico"
              bio={
                <>
                  Integra a equipe do Ramos de Lima Advocacia, atuando no{" "}
                  <strong className="text-ice">atendimento inicial aos clientes</strong> com
                  foco em entender cada situação e direcioná-la da melhor forma para
                  análise jurídica. Seu trabalho é pautado na dedicação, respeito e
                  compromisso com atendimento humanizado.
                </>
              }
              tags={["Atendimento ao Cliente", "Análise de Demandas", "Suporte Estratégico"]}
              imgPosition="top"
            />
          </div>

          <p className="mt-12 text-center text-ice/60 max-w-2xl mx-auto italic font-serif">
            O escritório atua em conjunto com advogados parceiros e associados, todos
            comprometidos com ética, excelência e atendimento personalizado.
          </p>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section id="depoimentos" className="bg-navy-mid text-ice py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 max-w-3xl">
            <span className="mono text-xs text-gold uppercase tracking-widest">
              Depoimentos
            </span>
            <h2 className="text-4xl md:text-5xl mt-4 text-balance">
              Quem já defendemos conta sua história
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-gold/15 border border-gold/20 overflow-hidden">
            {depoimentos.map((d, i) => (
              <div key={i} className="bg-navy-mid p-10 flex flex-col gap-6">
                <div className="text-gold text-2xl">★★★★★</div>
                <p className="text-ice/85 leading-relaxed text-pretty font-serif italic">"{d.t}"</p>
                <div className="mt-auto pt-4 border-t border-gold/15">
                  <div className="mono text-[10px] uppercase tracking-widest text-ice/50">Cliente</div>
                  <div className="text-ice font-semibold mt-1">{d.n}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="duvidas" className="py-24 px-6 bg-navy-deep">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16 max-w-3xl">
            <span className="mono text-xs text-gold uppercase tracking-widest">
              Dúvidas Frequentes
            </span>
            <h2 className="text-4xl md:text-5xl mt-4 text-ice">Perguntas mais comuns</h2>
          </div>
          <Faq />
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="bg-navy-mid text-ice pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-24 max-w-3xl">
            <span className="mono text-xs text-gold uppercase tracking-widest">
              Contato
            </span>
            <h2 className="text-5xl md:text-6xl mt-4 mb-8 leading-tight">
              Não espere mais. <span className="text-gold italic">Seu direito é agora.</span>
            </h2>
            <p className="text-ice/70 mb-12 text-lg max-w-lg">
              Cada hora conta quando a saúde está em jogo. Receba uma análise gratuita
              do seu caso. Nossa equipe está pronta para agir.
            </p>

            <div className="space-y-8">
              <InfoBlock label="WhatsApp" value="(62) 9.9318-5972" href={WHATSAPP_URL} />
              <InfoBlock
                label="Endereço"
                value="R. X-16, Qd. 29 - Lote 01, Nova Brasília — Aparecida de Goiânia/GO, 74921-375"
              />
              <InfoBlock label="Registro" value="OAB/GO 59.754 · Escritório OAB 8204" />
            </div>

            <div className="mt-12 flex items-center gap-4">
              <div className="size-2 bg-gold animate-pulse" />
              <span className="mono text-xs uppercase tracking-widest text-ice/70">
                Plantão para casos urgentes
              </span>
            </div>

            <div className="mt-12">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 font-semibold tracking-wide hover:bg-[#1ebe5c] transition-colors"
              >
                Fale com um advogado agora
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>

          {/* Footer */}
          <div className="pt-12 border-t border-gold/15 grid md:grid-cols-3 gap-12 mb-12">
            <div className="md:col-span-1">
              <img src={crest} alt="Ramos de Lima" className="h-12 w-auto mb-4" />
              <p className="text-ice/60 text-sm leading-relaxed max-w-xs">
                Escritório especializado em Direito à Saúde, defendendo pacientes com
                negativa de plano de saúde.
              </p>
            </div>
            <div>
              <div className="mono text-[10px] uppercase tracking-widest text-ice/40 mb-4">
                Navegação
              </div>
              <ul className="space-y-2 text-sm text-ice/80">
                <li><a href="#problema" className="hover:text-gold">O Problema</a></li>
                <li><a href="#atuacao" className="hover:text-gold">Como Atuamos</a></li>
                <li><a href="#equipe" className="hover:text-gold">Nossa Equipe</a></li>
                <li><a href="#depoimentos" className="hover:text-gold">Depoimentos</a></li>
                <li><a href="#duvidas" className="hover:text-gold">Dúvidas</a></li>
              </ul>
            </div>
            <div>
              <div className="mono text-[10px] uppercase tracking-widest text-ice/40 mb-4">
                Contato
              </div>
              <p className="text-sm text-ice/80 leading-relaxed">
                (62) 9.9318-5972<br />
                R. X-16, Qd. 29 - Lote 01<br />
                Nova Brasília, Aparecida de Goiânia - GO
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-gold/15 flex flex-col md:flex-row justify-between items-start gap-4 mono text-[10px] uppercase tracking-widest text-ice/40">
            <span>© 2026 Ramos de Lima Advocacia. Todos os direitos reservados.</span>
            <span>OAB/GO 59.754 · Escritório OAB 8204 · Aparecida de Goiânia - GO</span>
          </div>
        </div>
      </section>

      {/* Botão flutuante WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_8px_24px_-6px_rgba(37,211,102,0.6)] hover:scale-110 hover:bg-[#1ebe5c] transition-all duration-300"
        aria-label="Falar no WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}

function TrustItem({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 text-sm tracking-wide">
      {icon}
      <span>{label}</span>
    </div>
  );
}

function TeamCard({
  img,
  alt,
  badge,
  badgeTone,
  name,
  role,
  bio,
  tags,
  imgPosition = "center",
}: {
  img: string;
  alt: string;
  badge: string;
  badgeTone: "gold" | "blue";
  name: string;
  role: string;
  bio: ReactNode;
  tags: string[];
  imgPosition?: "top" | "center";
}) {
  const badgeClass =
    badgeTone === "gold"
      ? "bg-gold text-navy-deep"
      : "bg-[#3b6fa0] text-ice";
  return (
    <article className="bg-navy-mid border border-gold/15 overflow-hidden flex flex-col">
      <div className="relative">
        <img
          src={img}
          alt={alt}
          width={800}
          height={1024}
          loading="lazy"
          className={`w-full ${imgPosition === "top" ? "aspect-[3/4] md:aspect-[4/5] object-contain bg-navy-deep" : "aspect-[4/5] object-cover object-center"}`}
        />
        <span
          className={`absolute left-6 bottom-4 ${badgeClass} text-xs font-semibold tracking-wide px-4 py-1.5 shadow-lg`}
        >
          {badge}
        </span>
      </div>
      <div className="p-8 md:p-10 flex flex-col flex-1">
        <h3 className="text-3xl text-ice">{name}</h3>
        <div className="text-gold text-sm mt-1 mb-5">{role}</div>
        <p className="text-ice/70 leading-relaxed mb-6">{bio}</p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {tags.map((t) => (
            <span
              key={t}
              className="text-[11px] border border-gold/30 text-ice/80 px-3 py-1.5"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function InfoBlock({ label, value, href }: { label: string; value: string; href?: string }) {
  const content = (
    <>
      <div className="mono text-[10px] uppercase tracking-widest text-ice/40 mb-2">{label}</div>
      <div className="text-lg text-ice">{value}</div>
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className="block hover:text-gold transition-colors">
      {content}
    </a>
  ) : (
    <div>{content}</div>
  );
}