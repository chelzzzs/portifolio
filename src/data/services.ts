import type { Text } from "../i18n";

/** Conteúdo da rota Serviços (#servicos). Só fatos verificáveis; nada de clientes ou métricas inventados. */

export const WHATSAPP_URL =
  "https://wa.me/5541997715411?text=Ol%C3%A1%2C%20Michel!%20Vi%20seus%20servi%C3%A7os%20no%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.";

export const services = {
  eyebrow: { pt: "Para empresas e agências", en: "For companies and agencies" } as Text,
  title: { pt: "Sistemas e automações sob medida para a sua operação", en: "Custom systems and automations for your operation" } as Text,
  lead: {
    pt: "Transformo processos manuais em ferramentas digitais: menos planilha, menos retrabalho e mais visibilidade do que acontece na empresa.",
    en: "I turn manual processes into digital tools: fewer spreadsheets, less rework and more visibility into what happens in the business.",
  } as Text,

  offerTitle: { pt: "O que eu desenvolvo", en: "What I build" } as Text,
  offer: [
    {
      title: { pt: "Sistemas web internos", en: "Internal web systems" },
      text: {
        pt: "Painéis administrativos, cadastros, controle de pedidos e solicitações, portais internos e dashboards operacionais.",
        en: "Admin panels, registries, order and request tracking, internal portals and operational dashboards.",
      },
    },
    {
      title: { pt: "Automações", en: "Automations" },
      text: {
        pt: "Relatórios e notificações automáticas, fluxos de aprovação e tarefas repetitivas que hoje alguém faz à mão.",
        en: "Automatic reports and notifications, approval flows and repetitive tasks someone still does by hand.",
      },
    },
    {
      title: { pt: "Integrações", en: "Integrations" },
      text: {
        pt: "Conecto sistemas que não conversam: APIs, ERPs, bancos de dados e ferramentas de gestão, sem lançamento duplicado.",
        en: "I connect systems that don't talk to each other: APIs, ERPs, databases and management tools, with no double entry.",
      },
    },
    {
      title: { pt: "Manutenção e evolução", en: "Maintenance and evolution" },
      text: {
        pt: "Correções, novas funcionalidades e sustentação de sistemas que a empresa já usa.",
        en: "Fixes, new features and ongoing support for systems the business already uses.",
      },
    },
  ] as { title: Text; text: Text }[],

  signsTitle: { pt: "Sinais de que dá para melhorar", en: "Signs there's room to improve" } as Text,
  signs: [
    { pt: "Controles importantes vivem em planilhas espalhadas", en: "Key controls live in scattered spreadsheets" },
    { pt: "A mesma informação é digitada em mais de um sistema", en: "The same data is typed into more than one system" },
    { pt: "Relatórios são montados à mão toda semana", en: "Reports are assembled by hand every week" },
    { pt: "Ninguém sabe em que status está um pedido", en: "Nobody knows the status of an order" },
    { pt: "Aprovações dependem de e-mail, papel ou mensagem", en: "Approvals depend on email, paper or chat" },
    { pt: "Os sistemas da empresa não se comunicam", en: "The company's systems don't communicate" },
  ] as Text[],

  experienceTitle: { pt: "Experiência", en: "Experience" } as Text,
  experience: {
    pt: "Desenvolvo sistemas usados no dia a dia de um grupo de saúde em Curitiba: microsserviços em Go, telas em React e TypeScript e integrações com o ERP e bancos Oracle e PostgreSQL. Entre eles, um BackOffice que centraliza rotinas financeiras e de compras para mais de 150 funcionários, um portal de aprovação de compras e um painel de fila de pacientes em tempo real.",
    en: "I build systems used daily by a healthcare group in Curitiba: Go microservices, React and TypeScript interfaces, and integrations with the ERP and Oracle and PostgreSQL databases. Among them, a BackOffice that centralizes finance and purchasing routines for 150+ employees, a purchase approval portal and a real-time patient queue display.",
  } as Text,

  stepsTitle: { pt: "Como funciona", en: "How it works" } as Text,
  steps: [
    {
      title: { pt: "Diagnóstico", en: "Diagnosis" },
      text: { pt: "Entendo o processo atual, as dificuldades e o impacto.", en: "I map the current process, its pain points and impact." },
    },
    {
      title: { pt: "Proposta fechada", en: "Fixed proposal" },
      text: { pt: "Escopo, prazo e preço definidos por escrito.", en: "Scope, timeline and price agreed in writing." },
    },
    {
      title: { pt: "Entregas curtas", en: "Short iterations" },
      text: { pt: "O sistema é construído em etapas que você valida.", en: "Built in stages you test and approve." },
    },
    {
      title: { pt: "Acompanhamento", en: "Follow-up" },
      text: { pt: "Ajustes, suporte e evolução conforme a necessidade.", en: "Adjustments, support and evolution as needed." },
    },
  ] as { title: Text; text: Text }[],

  partnerEyebrow: { pt: "Para agências", en: "For agencies" } as Text,
  partnerTitle: { pt: "Parceria técnica, inclusive white-label", en: "Technical partnership, white-label included" } as Text,
  partnerText: {
    pt: "Sua agência vende e atende o cliente; eu desenvolvo a parte técnica: sistemas, painéis, APIs, integrações com CRM ou ERP e automações de leads. Se preferir, sem contato direto com o cliente final.",
    en: "Your agency sells and manages the client; I build the technical side: systems, dashboards, APIs, CRM or ERP integrations and lead automations. If you prefer, with no direct contact with the end client.",
  } as Text,
  formats: [
    { title: { pt: "Por projeto", en: "Per project" }, text: { pt: "Preço fechado após o escopo.", en: "Fixed price after scoping." } },
    { title: { pt: "Por hora", en: "Hourly" }, text: { pt: "Para demandas pontuais.", en: "For one-off needs." } },
    { title: { pt: "Pacote mensal", en: "Monthly retainer" }, text: { pt: "Horas ou entregas combinadas.", en: "Agreed hours or deliverables." } },
  ] as { title: Text; text: Text }[],

  ctaTitle: { pt: "Vamos conversar sobre o seu processo?", en: "Shall we talk about your process?" } as Text,
  ctaText: {
    pt: "Conte rapidamente o que hoje dá trabalho. Eu respondo com uma ideia de solução e o próximo passo.",
    en: "Tell me briefly what's slowing you down. I'll reply with a solution idea and the next step.",
  } as Text,
  whatsapp: { pt: "Falar no WhatsApp", en: "Message on WhatsApp" } as Text,
  email: { pt: "Enviar e-mail", en: "Send an email" } as Text,
  back: { pt: "Voltar ao sistema", en: "Back to the system" } as Text,
};
