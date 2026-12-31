import type { Locale } from "../k1/locale";

type ProjectDetail = {
  overview: string;
  capabilities: readonly [string, string, string];
};

export const projectDetails: Readonly<Record<string, Record<Locale, ProjectDetail>>> = {
  "viagem-automatizada": {
    "pt-BR": {
      overview: "Antes de iniciar a emissão de documentos, a operação precisa montar uma viagem a partir de informações que chegam por fontes diferentes. O fluxo concentra essa preparação e deixa as equipes acompanharem o andamento pelos aplicativos de controle.",
      capabilities: [
        "Preparação e validação das informações de viagem",
        "Integração com o ERP para criar a viagem",
        "Início da emissão dos documentos de transporte",
      ],
    },
    en: {
      overview: "Before issuing transport documents, staff have to assemble trip information from several sources. The workflow centralizes that preparation and lets teams follow progress in their tracking apps.",
      capabilities: [
        "Prepare and validate trip details",
        "Create the trip through the ERP integration",
        "Start the transport document issuance process",
      ],
    },
  },
  "desvios-orcamento-relatorio-gestor": {
    "pt-BR": {
      overview: "Uma comparação consolidada pode mostrar que houve desvio no orçamento sem indicar de imediato o que cada gestor precisa investigar. O fluxo transforma a comparação em relatórios por área de responsabilidade e automatiza a distribuição.",
      capabilities: [
        "Comparação de valores orçados e realizados",
        "Preparação dos relatórios por gestor",
        "Distribuição automática pelo Power Automate",
      ],
    },
    en: {
      overview: "An overall budget comparison can show a variance without making it clear what each manager should investigate. The workflow turns the comparison into reports by area of responsibility and automates distribution.",
      capabilities: [
        "Compare budget and actual figures",
        "Prepare a report for each manager",
        "Automate delivery with Power Automate",
      ],
    },
  },
  "automacao-emissoes-qrcode-veiculos": {
    "pt-BR": {
      overview: "Cadastrar um veículo envolvia consultas, atualizações e geração de códigos em etapas separadas. O projeto conecta a automação de cadastro a uma base que também serve para acompanhamento operacional.",
      capabilities: [
        "Verificação de registros existentes",
        "Geração de QR Codes quando necessário",
        "Atualização da lista no SharePoint e registro de falhas",
      ],
    },
    en: {
      overview: "Registering a vehicle involved separate lookups, updates and code generation. The project connects that automated process to a list that also supports operational reporting.",
      capabilities: [
        "Check for existing records",
        "Generate QR codes when needed",
        "Update the SharePoint list and log failures",
      ],
    },
  },
  "bi-executivo-orcamento-desvios": {
    "pt-BR": {
      overview: "O trabalho organiza informações de orçamento e execução financeira que antes eram consultadas em fontes separadas. A modelagem permite partir da visão consolidada e investigar a origem de uma diferença sem reconstruir a comparação em cada análise.",
      capabilities: [
        "Preparação das fontes com Power Query",
        "Comparação de orçamento e realizado com medidas DAX",
        "Navegação por recortes de período e área",
      ],
    },
    en: {
      overview: "The project brings together budget and spending information previously reviewed in separate sources. The data model lets readers start at the consolidated view and trace a variance without rebuilding the comparison each time.",
      capabilities: [
        "Prepare source data with Power Query",
        "Compare budget and actuals with DAX measures",
        "Explore results by time period and area",
      ],
    },
  },
  "app-integrado-teamculture": {
    "pt-BR": {
      overview: "A equipe precisava consultar dados do TeamCulture durante o trabalho no aplicativo interno. A integração traz o resultado da consulta para a tela em que ela foi solicitada e reduz a troca entre plataformas.",
      capabilities: [
        "Consulta iniciada na interface do Power Apps",
        "Comunicação com uma API REST",
        "Atualização da tela com os dados devolvidos",
      ],
    },
    en: {
      overview: "Staff needed to check TeamCulture data while working in an internal app. The integration shows the result in the same screen where the query started and reduces switching between platforms.",
      capabilities: [
        "Start a lookup from Power Apps",
        "Communicate with a REST API",
        "Update the screen with the returned data",
      ],
    },
  },
  "controle-viagem-celulose": {
    "pt-BR": {
      overview: "O fluxo automatizado cria os registros, enquanto este aplicativo dá à operação de celulose um ponto de consulta. A viagem funciona como referência comum para localizar o andamento do transporte e sua documentação.",
      capabilities: [
        "Seleção de viagens da operação",
        "Acompanhamento do andamento de cada viagem",
        "Conferência dos documentos de transporte associados",
      ],
    },
    en: {
      overview: "An automated workflow creates the records, and this app gives pulp logistics staff a way to review them. The trip is the common reference for finding transport progress and its associated documents.",
      capabilities: [
        "Select operating trips",
        "Follow the progress of each trip",
        "Review associated transport documents",
      ],
    },
  },
  "controle-viagem-mineracao": {
    "pt-BR": {
      overview: "Este aplicativo adapta o acompanhamento de viagens ao contexto do transporte de minério. A equipe consulta o andamento da viagem e das emissões na mesma visão, com foco na conferência operacional.",
      capabilities: [
        "Consulta de viagens de transporte de minério",
        "Acompanhamento dos documentos por viagem",
        "Visão de controle construída no Power Apps",
      ],
    },
    en: {
      overview: "This app adapts trip tracking to ore transport. Staff can check progress and related documents in one view designed for operational review.",
      capabilities: [
        "Find ore transport trips",
        "Follow documents grouped by trip",
        "Review operations in a Power Apps interface",
      ],
    },
  },
  "recrutamento-inteligente": {
    "pt-BR": {
      overview: "O aplicativo conecta o recebimento de candidaturas à preparação de entrevistas. A análise de currículos organiza insumos para a triagem e ajuda a equipe a avançar para a conversa com o candidato.",
      capabilities: [
        "Registro de vagas e currículos",
        "Análise assistida por IA para apoiar a triagem",
        "Agendamento e preparação de perguntas para entrevistas",
      ],
    },
    en: {
      overview: "The app connects incoming applications with interview preparation. Résumé analysis organizes input for screening and helps staff move toward a conversation with the candidate.",
      capabilities: [
        "Record job openings and résumés",
        "Use AI-assisted analysis to support screening",
        "Schedule interviews and prepare questions",
      ],
    },
  },
  "gestao-pessoal-projetos-tarefas": {
    "pt-BR": {
      overview: "O registro foi criado para que entregas e atividades continuassem ligadas ao trabalho que lhes deu origem. A estrutura em Power Apps facilita retomar o contexto de uma tarefa e revisar o histórico de um projeto.",
      capabilities: [
        "Cadastro de projetos e atividades",
        "Associação das tarefas às entregas correspondentes",
        "Consulta do histórico de trabalho",
      ],
    },
    en: {
      overview: "The log keeps deliveries and activities tied to the work they came from. Its Power Apps structure makes it easier to recover the context of a task and review a project's history.",
      capabilities: [
        "Track projects and activities",
        "Link tasks to their associated deliveries",
        "Review the work history",
      ],
    },
  },
  "painel-manutencao-frota": {
    "pt-BR": {
      overview: "A leitura de indisponibilidade da frota reúne ordens de manutenção e informações de veículos em uma interface web. A equipe consegue alternar o recorte da consulta para entender quais veículos ainda precisam de atenção.",
      capabilities: [
        "Consulta de ordens e veículos indisponíveis",
        "Distinção entre manutenção e liberação",
        "Filtros operacionais com atualização das informações",
      ],
    },
    en: {
      overview: "The fleet availability view brings maintenance orders and vehicle information together in a web interface. Staff can change the scope of the query to see which vehicles still need attention.",
      capabilities: [
        "Review work orders and unavailable vehicles",
        "Distinguish maintenance from vehicles awaiting release",
        "Filter operations and refresh information",
      ],
    },
  },
  "gestao-projetos-ia": {
    "pt-BR": {
      overview: "A plataforma relaciona demanda, esforço e capacidade para que o prazo de uma entrega possa ser avaliado no contexto da carteira. Um cenário alternativo pode ser comparado com a referência e receber uma explicação em linguagem natural sobre as diferenças.",
      capabilities: [
        "Cadastro e priorização de projetos e demandas",
        "Comparação de cenários de cronograma por capacidade",
        "Acompanhamento do planejado e do realizado com análise narrativa",
      ],
    },
    en: {
      overview: "The platform connects demand, effort and capacity so that a delivery date can be assessed in the context of the portfolio. Teams can compare an alternative schedule with the baseline and review a natural-language explanation of the differences.",
      capabilities: [
        "Record and prioritize projects and requests",
        "Compare capacity-based scheduling scenarios",
        "Track planned and actual work with narrative analysis",
      ],
    },
  },
  "plataforma-investimentos": {
    "pt-BR": {
      overview: "A carteira organiza o histórico de investimentos no navegador e usa cotações externas como referência para a consulta. O investidor pode revisar os registros, testar hipóteses em simulações e guardar uma cópia dos próprios dados.",
      capabilities: [
        "Registro de compras, vendas, proventos e renda fixa",
        "Consulta de cotações e simulações da carteira",
        "Importação de planilhas e exportação de backup",
      ],
    },
    en: {
      overview: "The portfolio keeps investment records in the browser and uses external price quotes as a reference. Investors can review their records, test assumptions in simulations and save a copy of their data.",
      capabilities: [
        "Record purchases, sales, distributions and fixed income",
        "Look up prices and simulate scenarios",
        "Import spreadsheets and export a backup",
      ],
    },
  },
  "treino-ia": {
    "pt-BR": {
      overview: "O aplicativo acompanha a prática do treino, da escolha da ficha ao registro de séries e medidas. A sessão pode ser retomada após uma interrupção, e os registros locais permitem consultar a evolução ao longo do tempo.",
      capabilities: [
        "Plano próprio, programa de 12 semanas e treino rápido",
        "Temporizadores, registro de séries e retomada de sessão",
        "Histórico offline e sugestões para o foco semanal",
      ],
    },
    en: {
      overview: "The app supports the workout itself, from choosing a plan to recording sets and measurements. Sessions can resume after an interruption, and local records let users review their progress over time.",
      capabilities: [
        "Create a plan, follow a 12-week program or start a quick workout",
        "Use timers, log sets and resume sessions",
        "Review offline history and get weekly focus suggestions",
      ],
    },
  },
  "bolao-copa-2026": {
    "pt-BR": {
      overview: "O bolão acompanha a competição desde os grupos até as eliminatórias. Os participantes registram palpites, a administração mantém os resultados e a classificação depende das regras de pontuação configuradas.",
      capabilities: [
        "Cadastro de participantes com aprovação",
        "Palpites separados por fase da competição",
        "Painel administrativo e atualização do ranking",
      ],
    },
    en: {
      overview: "The prediction pool follows the tournament from the group stage to the knockout rounds. Participants submit predictions, administrators maintain results, and the leaderboard follows the configured scoring rules.",
      capabilities: [
        "Register participants with an approval step",
        "Submit predictions by tournament stage",
        "Manage results and update the leaderboard",
      ],
    },
  },
  "bot-ofertas-telegram": {
    "pt-BR": {
      overview: "A ferramenta reúne ofertas observadas e mantém um histórico para que uma redução de preço possa ser avaliada em contexto. Uma fila de revisão conecta os achados à publicação no Telegram.",
      capabilities: [
        "Coleta de ofertas e manutenção do histórico de preços",
        "Ranking e fila para revisão editorial",
        "Redação assistida e publicação no Telegram",
      ],
    },
    en: {
      overview: "The tool collects tracked offers and keeps a price history so that a discount can be assessed in context. A review queue connects the findings to publication on Telegram.",
      capabilities: [
        "Collect offers and maintain price history",
        "Rank candidates and queue them for editorial review",
        "Draft copy with AI assistance and publish to Telegram",
      ],
    },
  },
  "bot-alertas-manutencao": {
    "pt-BR": {
      overview: "O bot acompanha ordens de manutenção em consultas recorrentes para que ocorrências relevantes cheguem à equipe pelo Telegram. O histórico de execução permite revisar os alertas e evitar mensagens repetidas para o mesmo achado.",
      capabilities: [
        "Monitoramento periódico dos registros de manutenção",
        "Notificações no Telegram para ocorrências detectadas",
        "Histórico local para acompanhar consultas e alertas",
      ],
    },
    en: {
      overview: "The bot checks maintenance orders regularly so relevant findings reach the team through Telegram. A local history supports alert review and prevents repeated messages for the same finding.",
      capabilities: [
        "Check maintenance records on a schedule",
        "Send Telegram notifications for detected events",
        "Keep a local history of checks and alerts",
      ],
    },
  },
  "demo-aderencia-cargo": {
    "pt-BR": {
      overview: "O estudo trata a aderência como uma comparação entre um perfil observado e as expectativas de uma função. Agrupar dimensões de avaliação ajuda a localizar assuntos para conversar sobre desenvolvimento sem resumir tudo a uma nota.",
      capabilities: [
        "Organização das dimensões de avaliação",
        "Comparação entre perfil e expectativas gerais do cargo",
        "Leitura de diferenças para orientar conversas de desenvolvimento",
      ],
    },
    en: {
      overview: "The study treats role fit as a comparison between an observed profile and the expectations of a role. Grouping assessment dimensions helps identify topics for a development conversation without relying on a single score.",
      capabilities: [
        "Organize assessment dimensions",
        "Compare a profile with broad role expectations",
        "Identify differences for development conversations",
      ],
    },
  },
  "demo-banco-horas": {
    "pt-BR": {
      overview: "Um saldo mostra a posição em determinado momento, enquanto as movimentações explicam como ela mudou. O estudo reúne essas duas leituras para facilitar a conferência por período.",
      capabilities: [
        "Organização de saldos e movimentações",
        "Comparação entre períodos de acompanhamento",
        "Leitura consolidada com recortes agregados",
      ],
    },
    en: {
      overview: "A balance shows the position at one point in time, while movements show how it changed. The study brings both perspectives together to support periodic reviews.",
      capabilities: [
        "Organize balances and time movements",
        "Compare reporting periods",
        "Review aggregated breakdowns",
      ],
    },
  },
  "demo-frota-terceiro-rodoviario": {
    "pt-BR": {
      overview: "Uma operação rodoviária pode combinar veículos da própria empresa com serviços contratados. O estudo coloca as modalidades na mesma base de análise para que sua participação possa ser comparada ao longo do tempo.",
      capabilities: [
        "Preparação de registros de transporte",
        "Agrupamento por modalidade de frota",
        "Comparação da participação em diferentes períodos",
      ],
    },
    en: {
      overview: "A road transport operation can combine its own vehicles with contracted carriers. The study puts both modes on a common basis so their relative shares can be compared over time.",
      capabilities: [
        "Prepare transport records",
        "Group records by fleet mode",
        "Compare each mode's share across periods",
      ],
    },
  },
  "demo-gestao-nfe": {
    "pt-BR": {
      overview: "O estudo reúne notas fiscais eletrônicas em uma visão que combina panorama e consulta. Organizar a base por período ajuda a orientar a conferência de conjuntos de documentos sem depender de consultas isoladas.",
      capabilities: [
        "Consolidação de registros de NF-e",
        "Organização da consulta por período",
        "Passagem da visão geral para uma seleção de documentos",
      ],
    },
    en: {
      overview: "The study brings electronic invoices together in a view that balances overview and lookup. Organizing records by period guides document review without requiring a separate search for every record.",
      capabilities: [
        "Consolidate electronic invoice records",
        "Organize lookups by period",
        "Move from an overview to a selection of documents",
      ],
    },
  },
  "demo-gestao-projetos": {
    "pt-BR": {
      overview: "O estudo aborda como acompanhar uma carteira quando as informações chegam de projetos diferentes. A visão consolidada situa cada iniciativa no conjunto e facilita escolher quais trabalhos precisam de uma revisão mais detalhada.",
      capabilities: [
        "Organização das iniciativas em uma carteira",
        "Acompanhamento da evolução ao longo do tempo",
        "Consulta por projeto e situação geral",
      ],
    },
    en: {
      overview: "The study addresses portfolio tracking when updates come from different projects. A consolidated view puts each initiative in context and helps identify which work needs a closer review.",
      capabilities: [
        "Organize initiatives into a portfolio",
        "Follow progress over time",
        "Review projects by general status",
      ],
    },
  },
  "demo-headcount": {
    "pt-BR": {
      overview: "O tamanho da equipe é uma medida de posição que precisa ser lida junto com a sua evolução. O estudo combina a visão do quadro em cada período com recortes agregados sobre sua composição.",
      capabilities: [
        "Consolidação do quadro de pessoal por período",
        "Comparação da evolução do total de pessoas",
        "Leitura agregada da composição da equipe",
      ],
    },
    en: {
      overview: "Workforce size is a snapshot that also needs to be understood over time. The study combines a view of staffing in each period with aggregated views of team composition.",
      capabilities: [
        "Consolidate headcount by period",
        "Compare changes in workforce size",
        "Review aggregate team composition",
      ],
    },
  },
  "demo-modelo-gestao": {
    "pt-BR": {
      overview: "Uma reunião de gestão precisa de uma visão comum para decidir onde aprofundar a análise. O estudo organiza temas de desempenho e oferece uma leitura histórica para contextualizar as diferenças entre períodos.",
      capabilities: [
        "Consolidação das informações gerenciais",
        "Comparação histórica dos resultados",
        "Organização da análise por temas de desempenho",
      ],
    },
    en: {
      overview: "A management review needs a shared view to decide where further investigation is worthwhile. The study organizes performance topics and uses historical comparisons to put changes in context.",
      capabilities: [
        "Consolidate management information",
        "Compare results across periods",
        "Organize reviews by performance topic",
      ],
    },
  },
  "demo-turnover": {
    "pt-BR": {
      overview: "Os desligamentos podem ter leituras diferentes conforme o período e o tamanho da equipe. O estudo reúne a evolução dessas ocorrências a uma visão agregada do quadro para ajudar a interpretar tendências.",
      capabilities: [
        "Organização dos registros de desligamento por período",
        "Comparação da evolução dos desligamentos",
        "Contextualização das tendências com dados agregados de quadro",
      ],
    },
    en: {
      overview: "Departures can mean different things depending on the time period and team size. The study combines departure trends with an aggregate staffing view to help readers interpret changes.",
      capabilities: [
        "Organize departure records by period",
        "Compare how departures change over time",
        "Put trends in context with aggregate staffing figures",
      ],
    },
  },
  "central-solicitacoes": {
    "pt-BR": {
      overview: "Uma solicitação precisa manter prazo, responsável e histórico à medida que passa por várias pessoas. O portal combina o Kanban para o acompanhamento diário com uma trilha de auditoria para consultar mudanças depois.",
      capabilities: [
        "Registro de pedidos, responsáveis e prazos",
        "Quadro Kanban e visão de acompanhamento",
        "Permissões, histórico de alterações e restauração de registros",
      ],
    },
    en: {
      overview: "A request needs to keep its due date, owner and history as it passes between people. The portal combines a Kanban board for daily tracking with an audit trail for reviewing changes later.",
      capabilities: [
        "Record requests, owners and deadlines",
        "Use a Kanban board and overview for tracking",
        "Manage permissions and review or restore records",
      ],
    },
  },
  "assistente-orcamentario-telegram": {
    "pt-BR": {
      overview: "O assistente oferece uma interface de conversa para perguntas sobre orçamento. Ele recupera informações por meio de ferramentas de consulta e usa o contexto do diálogo para interpretar perguntas que dependem da resposta anterior.",
      capabilities: [
        "Perguntas e respostas em linguagem natural no Telegram",
        "Consultas para obter resumos e recortes orçamentários",
        "Continuidade do contexto na conversa",
      ],
    },
    en: {
      overview: "The assistant provides a conversation interface for budget questions. It retrieves figures through query tools and uses the dialogue to interpret follow-up questions that depend on an earlier answer.",
      capabilities: [
        "Ask and answer budget questions in Telegram",
        "Retrieve summaries and budget breakdowns",
        "Preserve context between follow-up questions",
      ],
    },
  },
  "assistente-estudos-ia": {
    "pt-BR": {
      overview: "A extensão foi criada para apoiar a revisão de questões diretamente no navegador. Ela identifica as alternativas disponíveis e apresenta uma sugestão explicada para que a pessoa compare a resposta com o enunciado.",
      capabilities: [
        "Identificação de questões e alternativas na página",
        "Sugestão de resposta com justificativa",
        "Conferência da alternativa recomendada antes da revisão",
      ],
    },
    en: {
      overview: "The extension supports question review directly in the browser. It identifies the available choices and offers an explanation so the learner can compare the recommendation with the question.",
      capabilities: [
        "Identify questions and answer choices on the page",
        "Suggest an answer with a rationale",
        "Check the recommended choice before learner review",
      ],
    },
  },
  "integracao-orcamento-protheus": {
    "pt-BR": {
      overview: "A integração organiza a transferência de planilhas orçamentárias para o ERP. Antes do envio, a aplicação confere a estrutura de entrada e registra as respostas do processamento para apoiar a revisão dos lotes.",
      capabilities: [
        "Validação e preparação de planilhas orçamentárias",
        "Envio de registros ao Protheus por API",
        "Backup e histórico do processamento",
      ],
    },
    en: {
      overview: "The integration organizes the transfer of budget spreadsheets into the ERP. Before submission, the app checks the input structure and records processing responses for batch review.",
      capabilities: [
        "Validate and prepare budget workbooks",
        "Submit records to Protheus through an API",
        "Keep backups and processing history",
      ],
    },
  },
  "extracao-documentacao-operacional": {
    "pt-BR": {
      overview: "O projeto atende à necessidade de consultar trechos de documentação sem revisitar todas as páginas de origem. Ele organiza o material selecionado em uma coleção local de textos, com separação por assunto.",
      capabilities: [
        "Coleta de conteúdo em páginas selecionadas",
        "Organização de textos por assunto",
        "Geração de arquivos locais para consulta",
      ],
    },
    en: {
      overview: "The project supports reading documentation excerpts without revisiting every source page. It organizes selected material into a collection of local text files grouped by topic.",
      capabilities: [
        "Collect content from selected pages",
        "Organize text by topic",
        "Produce local files for reference",
      ],
    },
  },
  "consolidacao-payroll-provisoes": {
    "pt-BR": {
      overview: "As planilhas de folha e provisões podem chegar com estruturas diferentes, o que dificulta a consolidação. O aplicativo padroniza a entrada e mantém cópias anteriores para que seja possível conferir a origem do resultado.",
      capabilities: [
        "Cópias de segurança antes do processamento",
        "Normalização e consolidação de planilhas",
        "Mensagens de andamento e geração das bases de saída",
      ],
    },
    en: {
      overview: "Payroll and provision workbooks can arrive in different formats, making consolidation difficult. The app standardizes inputs and keeps earlier copies so the resulting figures can be checked against their source.",
      capabilities: [
        "Create backups before processing",
        "Normalize and consolidate workbooks",
        "Show processing progress and generate output datasets",
      ],
    },
  },
  "coleta-pracas-pedagio": {
    "pt-BR": {
      overview: "O coletor transforma tabelas publicadas na web em registros que podem ser filtrados em uma planilha. Estruturar rodovia, localidade e referências de cobrança na mesma base facilita comparar praças entre estados.",
      capabilities: [
        "Leitura de páginas públicas por estado",
        "Normalização de registros de praças e tarifas",
        "Exportação dos resultados para Excel",
      ],
    },
    en: {
      overview: "The scraper turns published web tables into records that can be filtered in a spreadsheet. Structuring roads, locations and toll references in one dataset makes it easier to compare plazas across states.",
      capabilities: [
        "Read public pages by state",
        "Normalize plaza and toll records",
        "Export results to Excel",
      ],
    },
  },
  "portal-indicadores": {
    "pt-BR": {
      overview: "O portal concentra a consulta a relatórios institucionais que, de outro modo, seriam encontrados em endereços separados. O catálogo mostra os recursos disponíveis em uma única interface e ajuda o usuário a localizar o relatório adequado.",
      capabilities: [
        "Seleção de relatórios em um catálogo central",
        "Organização do conteúdo disponível por usuário",
        "Exibição integrada de relatórios Power BI",
      ],
    },
    en: {
      overview: "The portal brings institutional reports into a single interface instead of making staff find each one separately. The catalog shows available resources in one place and helps users find the report they need.",
      capabilities: [
        "Select reports from a central catalog",
        "Organize report availability by user",
        "Display Power BI reports within the portal",
      ],
    },
  },
  "consulta-fipe-caminhoes": {
    "pt-BR": {
      overview: "Quando uma referência precisa ser consultada com frequência, repetir marca, modelo e ano aumenta o trabalho. A aplicação permite guardar as consultas relevantes, atualizar seus valores e levar os resultados selecionados para uma planilha.",
      capabilities: [
        "Consulta por marca, modelo e ano",
        "Favoritos no navegador com atualização das referências",
        "Exportação de consultas selecionadas",
      ],
    },
    en: {
      overview: "Repeatedly entering make, model and year adds work when a vehicle valuation is checked often. The app lets users save relevant lookups, refresh price references and move selected results into a spreadsheet.",
      capabilities: [
        "Look up vehicles by make, model and year",
        "Save favorites and refresh references in the browser",
        "Export selected results",
      ],
    },
  },
  "consulta-automatizada-faturas": {
    "pt-BR": {
      overview: "A automação reúne em uma planilha o retorno das consultas de faturas, mantendo a associação com os registros de entrada. A interface ajuda a selecionar o que consultar e acompanhar o progresso enquanto os resultados são gravados.",
      capabilities: [
        "Leitura de registros de uma planilha de entrada",
        "Consulta em lote de situações de faturas",
        "Atualização do acompanhamento com resultados por registro",
      ],
    },
    en: {
      overview: "The automation collects invoice lookup results in a workbook and keeps them linked to the original entries. The interface helps users choose what to check and follow progress as the results are written.",
      capabilities: [
        "Read entries from an input workbook",
        "Check invoice status in batches",
        "Update the tracking workbook with results per entry",
      ],
    },
  },
  "automacao-faturamento": {
    "pt-BR": {
      overview: "O projeto prepara informações para faturamento a partir de planilhas e consultas complementares. A saída separa o que pode seguir dos itens que precisam de conferência, deixando o material organizado para a próxima etapa.",
      capabilities: [
        "Padronização de planilhas de origem",
        "Consulta complementar de documentos quando aplicável",
        "Separação de registros e geração dos arquivos de saída",
      ],
    },
    en: {
      overview: "The project prepares billing information from workbooks and related lookups. It separates records ready to proceed from those needing review and organizes the material for the next step.",
      capabilities: [
        "Standardize input workbooks",
        "Look up supporting documents when required",
        "Separate records and produce output files",
      ],
    },
  },
  "importador-notas-fiscais": {
    "pt-BR": {
      overview: "O importador foi criado para reduzir a digitação repetitiva quando as informações das notas já estão em Excel ou CSV. A extensão confere a estrutura do arquivo antes de preencher o formulário e acompanha o retorno de cada inclusão.",
      capabilities: [
        "Leitura de Excel e CSV com validação das colunas",
        "Preenchimento dos registros no formulário",
        "Acompanhamento da importação e interrupção diante de erros",
      ],
    },
    en: {
      overview: "The importer cuts down on repetitive typing when invoice information is already available in Excel or CSV. The extension checks the file structure before filling the form and tracks the outcome of each entry.",
      capabilities: [
        "Read Excel or CSV and validate columns",
        "Fill the form from workbook records",
        "Track progress and stop when errors are detected",
      ],
    },
  },
  "gestao-pizzaria": {
    "pt-BR": {
      overview: "O aplicativo concentra o registro do atendimento, desde a escolha dos itens até o acompanhamento do pedido. A base local guarda clientes, cardápio e vendas, e os dados podem ser usados para preparar documentos e comunicações.",
      capabilities: [
        "Cadastro de clientes e itens do cardápio",
        "Cálculo de totais e atualização de situação dos pedidos",
        "Documentos, exportação e apoio ao atendimento por WhatsApp",
      ],
    },
    en: {
      overview: "The app brings order taking and follow-up together, from choosing items through tracking an order. A local database holds customers, menu items and sales records, which can also support documents and customer communication.",
      capabilities: [
        "Maintain customers and menu items",
        "Calculate totals and update order status",
        "Create documents, export data and support WhatsApp follow-up",
      ],
    },
  },
  "visao-computacional-motorista": {
    "pt-BR": {
      overview: "O experimento explora como distinguir uma piscada isolada de uma condição que persiste em vários quadros de vídeo. Ele combina detecção visual e acompanhamento de duração para ilustrar o disparo de um alerta sonoro.",
      capabilities: [
        "Leitura de quadros de vídeo com OpenCV",
        "Inferência de olhos fechados com YOLO",
        "Acompanhamento de duração e sinal sonoro em um cenário experimental",
      ],
    },
    en: {
      overview: "The experiment explores how to tell a single blink apart from a condition that persists across video frames. It combines visual detection with elapsed time to illustrate when an audible alert is triggered.",
      capabilities: [
        "Read video frames with OpenCV",
        "Detect closed eyes with YOLO",
        "Track duration and trigger sound in an experimental scenario",
      ],
    },
  },
  "sonora-inteligencia-vocal": {
    "pt-BR": {
      overview: "O Sonora reúne dois caminhos para trabalhar com voz. O Voice transforma texto em fala ajustável, enquanto o Scribe organiza transcrições para revisão e exportação, inclusive quando a tarefa envolve vários arquivos.",
      capabilities: [
        "Síntese de voz com seleção, ajustes e reprodução do resultado",
        "Transcrição em lote e revisão de segmentos",
        "Histórico local e exportação de áudio ou texto",
      ],
    },
    en: {
      overview: "Sonora brings together two ways to work with voice. Voice turns text into adjustable speech, while Scribe organizes transcripts for review and export, including jobs with multiple recordings.",
      capabilities: [
        "Synthesize speech with voice selection, settings and playback",
        "Transcribe in batches and review individual segments",
        "Keep a local history and export audio or text",
      ],
    },
  },
  "central-emissao-documentos": {
    "pt-BR": {
      overview: "O módulo conecta o pedido enviado pelo motorista à conferência pela equipe da central. A integração entre aplicativo e portal permite acompanhar a fila e consultar o resultado da emissão, que é realizada no ERP.",
      capabilities: [
        "Solicitação e acompanhamento de documentos pelo aplicativo",
        "Leitura de várias notas em uma imagem com OCR",
        "Conferência e confirmação do andamento pela central",
      ],
    },
    en: {
      overview: "The module connects requests submitted by drivers with the desk team's review. The app and portal work together so users can track the queue and see the result of issuance, which takes place in the ERP.",
      capabilities: [
        "Submit and track document requests in the app",
        "Read several invoices from one image with OCR",
        "Review requests and confirm progress at the desk",
      ],
    },
  },
  "gestao-provisoes-estornos": {
    "pt-BR": {
      overview: "Um saldo consolidado informa a posição atual, mas a conferência exige saber quais movimentos produziram aquele valor. A aplicação relaciona provisões, baixas e estornos ao histórico de cada cliente para facilitar a revisão.",
      capabilities: [
        "Consulta de posição e movimentações por cliente",
        "Registro de provisões, baixas e estornos",
        "Exportação de movimentos para conferência em Excel",
      ],
    },
    en: {
      overview: "A consolidated balance shows the current position, but a reconciliation needs the entries behind it. The app links provisions, write-offs and reversals to customer histories for review.",
      capabilities: [
        "Review positions and movements by customer",
        "Record provisions, write-offs and reversals",
        "Export movements to Excel for reconciliation",
      ],
    },
  },
  "k1-cinema": {
    "pt-BR": {
      overview: "O catálogo leva a busca de títulos até a organização da coleção pessoal. Uma mesma ficha pode permanecer marcada como favorita e assistida, e a lista pode ser exportada para guardar uma cópia.",
      capabilities: [
        "Busca de filmes e séries com dados da OMDb",
        "Detalhes dos títulos e marcações de favorito e assistido",
        "Persistência no navegador e exportação em JSON",
      ],
    },
    en: {
      overview: "The catalog connects title search with managing a personal collection. A title can remain both a favorite and watched, and users can export the list to keep a copy.",
      capabilities: [
        "Search films and series using OMDb data",
        "Open title details and mark favorites or watched titles",
        "Keep the collection in the browser and export it as JSON",
      ],
    },
  },
  "gerador-rotas-mapas": {
    "pt-BR": {
      overview: "Os pontos de partida e chegada em uma planilha nem sempre mostram o caminho que os conecta. A ferramenta gera um mapa navegável a partir da seleção de um registro e salva o resultado em HTML para consulta posterior.",
      capabilities: [
        "Leitura de endereços de origem e destino do Excel",
        "Geocodificação e cálculo de distância e tempo estimado",
        "Mapa interativo em HTML com o percurso traçado",
      ],
    },
    en: {
      overview: "Spreadsheet endpoints do not show the route that connects them. The tool creates an interactive map from the selected entry and saves it as HTML for later reference.",
      capabilities: [
        "Read origin and destination addresses from Excel",
        "Geocode addresses and estimate travel distance and time",
        "Save an interactive HTML map with the route",
      ],
    },
  },
  "portal-relatorios-gerenciais": {
    "pt-BR": {
      overview: "Este protótipo explora o trabalho de quem administra relatórios e a experiência de quem precisa consultá-los. A estrutura distingue as duas tarefas para que a consulta possa partir de um catálogo ajustado ao perfil.",
      capabilities: [
        "Cadastro e organização de relatórios incorporados",
        "Administração de usuários e perfis com Supabase",
        "Consulta dos relatórios disponibilizados no catálogo",
      ],
    },
    en: {
      overview: "The prototype explores the work of report administrators as well as the experience of report readers. The design distinguishes the two tasks so readers start from a catalog matching their role.",
      capabilities: [
        "Register and organize embedded reports",
        "Manage users and roles with Supabase",
        "Open available reports from the catalog",
      ],
    },
  },
  "danfe-form": {
    "pt-BR": {
      overview: "O protótipo explora como encaminhar dados de participantes, produtos e transporte para uma apresentação de impressão. O formulário organiza o preenchimento por bloco e usa a consulta de CEP para apoiar a entrada de endereços.",
      capabilities: [
        "Preenchimento dos dados de emitente e destinatário",
        "Consulta de endereço pelo CEP e inclusão de itens e transporte",
        "Visualização e impressão de um modelo sem validade fiscal",
      ],
    },
    en: {
      overview: "The prototype explores how to arrange party, product and shipping information for print. The form groups related fields and uses postal code lookup to support address entry.",
      capabilities: [
        "Enter issuer and recipient information",
        "Look up addresses and add items and shipping details",
        "Preview and print a sample document with no fiscal validity",
      ],
    },
  },
  "portal-estudante": {
    "pt-BR": {
      overview: "O protótipo parte de um painel que encaminha o aluno para consultas frequentes da vida acadêmica. As telas foram pensadas para que seja possível alternar entre o resumo e áreas específicas em diferentes tamanhos de tela.",
      capabilities: [
        "Consulta de disciplinas, notas e calendário",
        "Acesso a áreas de documentos e finanças",
        "Navegação responsiva a partir do painel do aluno",
      ],
    },
    en: {
      overview: "The prototype starts from a dashboard that leads students to common academic tasks. Its screens let users move between an overview and specific areas on different screen sizes.",
      capabilities: [
        "Review courses, grades and calendar events",
        "Visit documents and finances",
        "Navigate from a responsive student dashboard",
      ],
    },
  },
  "geolocalizacao-navegador": {
    "pt-BR": {
      overview: "A demonstração mostra o que acontece quando uma página pede acesso à localização. O usuário decide quando fazer a consulta, recebe um retorno claro se a permissão for recusada e pode limpar as coordenadas exibidas.",
      capabilities: [
        "Consentimento antes de solicitar acesso ao navegador",
        "Exibição das coordenadas sem envio aos servidores",
        "Retorno de erros e limpeza manual do resultado",
      ],
    },
    en: {
      overview: "The demo shows what happens when a webpage requests location access. Visitors decide when to make the request, see a clear message if permission is denied and can clear the coordinates on screen.",
      capabilities: [
        "Collect consent before requesting browser permission",
        "Display coordinates without sending them to a server",
        "Show error messages and let users clear the result",
      ],
    },
  },
};
