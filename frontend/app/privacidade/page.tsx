import type { Metadata } from "next";
import Link from "next/link";
import ConsentPreferencesButton from "@/components/analytics/ConsentPreferencesButton";

export const metadata: Metadata = {
  title: "Política de privacidade | Kayke Wilson",
  description: "Como o site kaykewilson.com.br coleta e utiliza métricas de uso.",
  alternates: { canonical: "/privacidade" },
};

const UPDATED_AT = "9 de dezembro de 2026";

const sections = [
  {
    title: "Ferramentas utilizadas",
    paragraphs: [
      "Vercel Analytics: mede visitas de forma agregada, sem cookies e sem identificar visitantes. Funciona independentemente da escolha no aviso de métricas, porque não armazena informações no seu navegador.",
      "Google Analytics 4: só é carregado depois que você clica em “Aceitar” no aviso de métricas. Enquanto você não escolher, ou se recusar, o script do Google Analytics não é carregado e nenhum dado é enviado ao Google.",
    ],
  },
  {
    title: "Quais dados o Google Analytics registra",
    paragraphs: [
      "Com o seu consentimento, são registradas páginas acessadas, tempo de engajamento, tipo de dispositivo, navegador, sistema operacional, origem do acesso (por exemplo, Instagram, Google, acesso direto ou parâmetros de campanha utm_*), localização aproximada em nível de país, estado ou cidade, e cliques em botões e links do site, como “Abrir projeto”, “Baixar currículo” ou “Solicitar demonstração”.",
      "A localização aproximada é estimada pelo Google a partir da conexão; não é coletada localização precisa. Os sinais do Google e a personalização de anúncios estão desativados na configuração.",
    ],
  },
  {
    title: "O que não é coletado",
    paragraphs: [
      "Não coletamos nome, telefone, e-mail, conteúdo de mensagens ou dados de formulários. Os cliques em links de WhatsApp, Instagram ou e-mail registram apenas que o clique aconteceu, e não o envio de mensagens ou o resultado do contato.",
    ],
  },
  {
    title: "Para que as métricas são usadas",
    paragraphs: [
      "Os dados são analisados de forma agregada para entender quais projetos e conteúdos despertam mais interesse, quais canais trazem visitantes e como melhorar o portfólio e a apresentação do BarberFlow. Os relatórios podem sofrer atrasos de processamento e não identificam visitantes individualmente.",
    ],
  },
  {
    title: "Cookies e revogação do consentimento",
    paragraphs: [
      "A sua escolha fica salva no cookie kw_analytics_consent por 180 dias. Ao aceitar, o Google Analytics cria os cookies _ga e _ga_<ID> para diferenciar visitas.",
      "Se você recusar ou revogar o consentimento depois de ter aceitado, o envio de dados ao Google Analytics é interrompido imediatamente na página aberta e os cookies _ga existentes neste site são removidos. Os dados enviados antes da revogação permanecem no Google Analytics, de forma agregada, pelo período de retenção configurado na propriedade, e são tratados pelo Google como provedor do serviço.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:px-10 lg:py-24">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-neutral-300 transition-colors hover:text-green-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-400"
        >
          <span aria-hidden="true">←</span>
          Voltar ao portfólio
        </Link>

        <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl">Política de privacidade</h1>
        <p className="mt-4 text-sm text-neutral-400">Atualizada em {UPDATED_AT}.</p>

        <div className="mt-10 space-y-10">
          {sections.map(({ title, paragraphs }) => (
            <section key={title}>
              <h2 className="text-xl font-semibold">{title}</h2>
              <div className="mt-3 space-y-4 leading-7 text-neutral-300">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          <section>
            <h2 className="text-xl font-semibold">Alterar a sua preferência</h2>
            <p className="mt-3 leading-7 text-neutral-300">
              Você pode aceitar ou recusar as métricas do Google Analytics a qualquer momento.
            </p>
            <ConsentPreferencesButton className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-green-400 px-4 text-sm font-semibold text-neutral-950 transition-colors hover:bg-green-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400" />
          </section>
        </div>
      </div>
    </main>
  );
}
