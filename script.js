// AI Learn Hub - Main JavaScript
// Base de Conhecimento importada inline para compatibilidade

// ===== KNOWLEDGE BASE =====
const knowledgeBase = [
  // === HISTÓRIA DA IA ===
  {
    category: "História da IA",
    keywords: ["história", "origem", "surgiu", "criou", "início", "quando", "nasceu", "inventou", "criação"],
    question: "Qual é a história da Inteligência Artificial?",
    answer: "A Inteligência Artificial teve seu início formal em 1956, durante a Conferência de Dartmouth, organizada por John McCarthy, Marvin Minsky, Allen Newell e Herbert Simon. No entanto, as bases teóricas foram lançadas antes, com Alan Turing propondo o famoso 'Teste de Turing' em 1950. Desde então, a IA passou por períodos de grande entusiasmo e também por 'invernos da IA', até chegar ao boom atual impulsionado por deep learning, big data e poder computacional."
  },
  {
    category: "História da IA",
    keywords: ["turing", "teste de turing", "alan turing"],
    question: "O que é o Teste de Turing?",
    answer: "O Teste de Turing foi proposto por Alan Turing em 1950 no artigo 'Computing Machinery and Intelligence'. O teste avalia se uma máquina pode exibir comportamento inteligente indistinguível de um humano. Na prática, um avaliador humano conversa com uma máquina e um humano sem saber qual é qual. Se o avaliador não conseguir distinguir consistentemente, a máquina 'passa' no teste. Embora seja um marco histórico, hoje existem debates sobre se ele realmente mede inteligência."
  },
  {
    category: "História da IA",
    keywords: ["inverno", "inverno da ia", "crise", "estagnação"],
    question: "O que foi o 'Inverno da IA'?",
    answer: "O 'Inverno da IA' refere-se a períodos de redução significativa no financiamento e interesse em pesquisa de IA. Houve dois principais invernos: o primeiro nos anos 1970, quando as expectativas iniciais não foram atendidas, e o segundo nos anos 1980-90, após o fracasso dos sistemas especialistas em escalar. Esses períodos foram causados por promessas exageradas, limitações tecnológicas e cortes de financiamento governamental."
  },
  // === O QUE É IA ===
  {
    category: "O que é IA",
    keywords: ["o que é", "inteligência artificial", "definição", "conceito", "significa", "explicar", "explique"],
    question: "O que é Inteligência Artificial?",
    answer: "Inteligência Artificial (IA) é um campo da ciência da computação que busca criar sistemas capazes de realizar tarefas que normalmente exigiriam inteligência humana. Isso inclui aprendizado, raciocínio, percepção, compreensão de linguagem natural e tomada de decisão. A IA pode ser dividida em IA Fraca (especializada em tarefas específicas, como assistentes virtuais) e IA Forte (hipotética, com capacidade cognitiva geral equivalente à humana)."
  },
  {
    category: "O que é IA",
    keywords: ["como funciona", "funcionamento", "funcionar", "opera", "trabalha"],
    question: "Como funciona uma IA?",
    answer: "Uma IA funciona processando grandes volumes de dados através de algoritmos matemáticos e estatísticos. O processo geralmente envolve: 1) Coleta de dados de treinamento; 2) Processamento e limpeza dos dados; 3) Treinamento do modelo usando algoritmos de aprendizado; 4) Ajuste de parâmetros para melhorar a precisão; 5) Implantação para uso real. Os modelos modernos de IA, como redes neurais profundas, aprendem padrões complexos nos dados e usam esses padrões para fazer previsões ou gerar conteúdo."
  },
  {
    category: "O que é IA",
    keywords: ["tipos", "categorias", "classificação", "tipos de ia"],
    question: "Quais são os tipos de IA?",
    answer: "A IA pode ser classificada de várias formas: 1) Por capacidade: IA Fraca/Estreita (realiza tarefas específicas, como Siri ou ChatGPT), IA Geral (hipotética, equivalente à inteligência humana) e Superinteligência (teórica, superaria a inteligência humana). 2) Por funcionalidade: Máquinas Reativas (respondem a estímulos, como Deep Blue), Memória Limitada (usam dados recentes, como carros autônomos), Teoria da Mente (entendem emoções, ainda em pesquisa) e Autoconsciente (têm consciência própria, puramente teórica)."
  },
  // === MACHINE LEARNING ===
  {
    category: "Machine Learning",
    keywords: ["machine learning", "aprendizado de máquina", "ml", "aprendizado automático", "como aprende"],
    question: "O que é Machine Learning?",
    answer: "Machine Learning (Aprendizado de Máquina) é um subcampo da IA onde sistemas aprendem e melhoram automaticamente a partir da experiência, sem serem explicitamente programados. Em vez de seguir regras fixas, os algoritmos de ML identificam padrões nos dados e fazem previsões. Existem três tipos principais: Aprendizado Supervisionado (com dados rotulados), Aprendizado Não Supervisionado (encontra padrões em dados sem rótulos) e Aprendizado por Reforço (aprende por tentativa e erro com recompensas)."
  },
  {
    category: "Machine Learning",
    keywords: ["supervisionado", "aprendizado supervisionado", "dados rotulados"],
    question: "O que é Aprendizado Supervisionado?",
    answer: "Aprendizado Supervisionado é um tipo de Machine Learning onde o modelo é treinado com dados rotulados — ou seja, cada exemplo de entrada tem uma saída esperada associada. O modelo aprende a mapear entradas para saídas corretas. Exemplos incluem: classificação de e-mails como spam ou não spam, reconhecimento de imagens, previsão de preços de imóveis e diagnóstico médico. É o tipo mais comum de ML usado na indústria."
  },
  {
    category: "Machine Learning",
    keywords: ["não supervisionado", "aprendizado não supervisionado", "sem rótulos", "clustering"],
    question: "O que é Aprendizado Não Supervisionado?",
    answer: "Aprendizado Não Supervisionado é um tipo de ML onde o modelo trabalha com dados sem rótulos, buscando encontrar padrões e estruturas ocultas por conta própria. Técnicas comuns incluem: Clustering (agrupamento de dados similares, como segmentação de clientes), Redução de Dimensionalidade (simplificação de dados complexos) e Detecção de Anomalias (identificação de comportamentos incomuns). É muito usado em análise exploratória de dados."
  },
  {
    category: "Machine Learning",
    keywords: ["reforço", "aprendizado por reforço", "reinforcement", "recompensa"],
    question: "O que é Aprendizado por Reforço?",
    answer: "Aprendizado por Reforço é um tipo de ML onde um agente aprende a tomar decisões interagindo com um ambiente. O agente recebe recompensas por ações corretas e penalidades por ações erradas, aprendendo a maximizar a recompensa total ao longo do tempo. Exemplos famosos incluem: AlphaGo (que venceu o campeão mundial de Go), robôs que aprendem a andar, e sistemas de recomendação. É inspirado na forma como humanos e animais aprendem."
  },
  // === REDES NEURAIS E DEEP LEARNING ===
  {
    category: "Redes Neurais",
    keywords: ["rede neural", "redes neurais", "neurônio artificial", "neural network"],
    question: "O que são Redes Neurais?",
    answer: "Redes Neurais Artificiais são modelos computacionais inspirados no funcionamento do cérebro humano. São compostas por camadas de 'neurônios' artificiais interconectados: uma camada de entrada (recebe dados), camadas ocultas (processam informações) e uma camada de saída (produz o resultado). Cada conexão tem um 'peso' que é ajustado durante o treinamento. Redes neurais são a base de tecnologias como reconhecimento de voz, visão computacional e processamento de linguagem natural."
  },
  {
    category: "Redes Neurais",
    keywords: ["deep learning", "aprendizado profundo", "profundo"],
    question: "O que é Deep Learning?",
    answer: "Deep Learning (Aprendizado Profundo) é um subcampo do Machine Learning que utiliza redes neurais com muitas camadas ocultas (por isso 'profundo'). Essas redes profundas conseguem aprender representações cada vez mais abstratas e complexas dos dados. Deep Learning é responsável por avanços revolucionários em: reconhecimento de imagens (CNNs), processamento de texto (Transformers/GPT), geração de conteúdo, tradução automática e muito mais. Requer grandes volumes de dados e poder computacional."
  },
  {
    category: "Redes Neurais",
    keywords: ["transformer", "transformers", "gpt", "chatgpt", "llm", "modelo de linguagem"],
    question: "O que são Transformers e LLMs?",
    answer: "Transformers são uma arquitetura de rede neural introduzida em 2017 pelo Google no artigo 'Attention Is All You Need'. Eles usam um mecanismo chamado 'atenção' que permite processar todas as partes de uma sequência simultaneamente, sendo muito eficientes para linguagem. LLMs (Large Language Models) são modelos de linguagem massivos baseados em Transformers, treinados em bilhões de textos. Exemplos incluem GPT (OpenAI), Claude (Anthropic), Gemini (Google) e LLaMA (Meta). Eles podem gerar texto, código, responder perguntas e muito mais."
  },
  // === IA GENERATIVA ===
  {
    category: "IA Generativa",
    keywords: ["generativa", "ia generativa", "gerar", "criar conteúdo", "geração"],
    question: "O que é IA Generativa?",
    answer: "IA Generativa é um tipo de inteligência artificial capaz de criar conteúdo novo e original, como textos, imagens, músicas, vídeos e código. Diferente da IA tradicional que apenas analisa e classifica dados, a IA generativa produz novos dados. Exemplos populares incluem: ChatGPT (texto), DALL-E e Midjourney (imagens), Suno (música) e GitHub Copilot (código). Ela funciona aprendendo padrões em grandes conjuntos de dados e gerando novas combinações desses padrões."
  },
  {
    category: "IA Generativa",
    keywords: ["diferença", "generativa vs tradicional", "tradicional", "comparação"],
    question: "Qual a diferença entre IA Generativa e IA Tradicional?",
    answer: "A IA Tradicional é focada em análise, classificação e previsão — ela recebe dados e produz uma resposta dentro de categorias predefinidas (ex: 'este e-mail é spam'). Já a IA Generativa cria conteúdo novo que não existia antes (ex: escrever um artigo, gerar uma imagem). A IA tradicional usa técnicas como regressão, árvores de decisão e SVM, enquanto a generativa usa redes neurais profundas como GANs, VAEs e Transformers. Ambas são complementares e importantes."
  },
  // === ÉTICA E RISCOS ===
  {
    category: "Ética e Riscos",
    keywords: ["ética", "moral", "responsável", "responsabilidade", "princípios éticos"],
    question: "Quais são as questões éticas da IA?",
    answer: "As principais questões éticas da IA incluem: 1) Viés e discriminação: modelos podem perpetuar preconceitos presentes nos dados de treinamento; 2) Privacidade: coleta massiva de dados pessoais; 3) Transparência: dificuldade em explicar decisões de modelos complexos (caixa-preta); 4) Responsabilidade: quem é responsável quando uma IA erra?; 5) Manipulação: deepfakes e desinformação; 6) Autonomia: até que ponto devemos delegar decisões a máquinas?; 7) Desigualdade: acesso desigual à tecnologia."
  },
  {
    category: "Ética e Riscos",
    keywords: ["risco", "perigo", "ameaça", "perigosa", "riscos"],
    question: "Quais são os riscos da IA?",
    answer: "Os principais riscos da IA incluem: 1) Desemprego tecnológico: automação de empregos em larga escala; 2) Deepfakes: criação de vídeos e áudios falsos convincentes; 3) Viés algorítmico: decisões discriminatórias em crédito, justiça e saúde; 4) Armas autônomas: uso militar sem supervisão humana; 5) Concentração de poder: poucas empresas controlando tecnologia poderosa; 6) Dependência excessiva: perda de habilidades humanas; 7) Privacidade: vigilância em massa. É essencial desenvolver IA de forma responsável e regulamentada."
  },
  {
    category: "Ética e Riscos",
    keywords: ["viés", "preconceito", "discriminação", "bias", "tendencioso"],
    question: "O que é viés na IA?",
    answer: "Viés na IA ocorre quando um sistema produz resultados sistematicamente injustos ou discriminatórios. Isso geralmente acontece porque os dados de treinamento refletem preconceitos históricos da sociedade. Exemplos reais incluem: sistemas de recrutamento que discriminavam mulheres, algoritmos de crédito que penalizavam minorias, e reconhecimento facial com maior taxa de erro para pessoas negras. Combater o viés requer dados diversos, auditorias regulares, equipes diversas de desenvolvimento e regulamentação adequada."
  },
  {
    category: "Ética e Riscos",
    keywords: ["deepfake", "fake", "falso", "manipulação de vídeo"],
    question: "O que são Deepfakes?",
    answer: "Deepfakes são mídias sintéticas (vídeos, áudios ou imagens) criadas por IA que parecem autênticas mas são falsas. Usam técnicas de deep learning, especialmente GANs (Redes Adversárias Generativas), para trocar rostos, clonar vozes ou criar cenas que nunca aconteceram. Embora tenham usos legítimos (cinema, entretenimento), representam riscos sérios: desinformação política, fraudes financeiras, pornografia não consensual e manipulação de opinião pública. Detectar deepfakes é um desafio crescente."
  },
  // === APLICAÇÕES ===
  {
    category: "Aplicações",
    keywords: ["mercado", "trabalho", "emprego", "profissão", "carreira", "mercado de trabalho"],
    question: "Como a IA afeta o mercado de trabalho?",
    answer: "A IA está transformando o mercado de trabalho de várias formas: 1) Automação: tarefas repetitivas estão sendo automatizadas (atendimento, entrada de dados, manufatura); 2) Novas profissões: surgem carreiras como Engenheiro de IA, Cientista de Dados, Engenheiro de Prompt e Especialista em Ética de IA; 3) Aumento de produtividade: profissionais usam IA como ferramenta (programadores com Copilot, designers com Midjourney); 4) Requalificação: necessidade de aprender novas habilidades. A IA não substitui completamente humanos, mas muda a natureza do trabalho."
  },
  {
    category: "Aplicações",
    keywords: ["saúde", "medicina", "médico", "diagnóstico", "hospital"],
    question: "Como a IA é usada na saúde?",
    answer: "A IA na saúde tem aplicações revolucionárias: 1) Diagnóstico por imagem: detecção de câncer, fraturas e doenças em raios-X e ressonâncias com precisão superior a médicos em alguns casos; 2) Descoberta de medicamentos: aceleração do desenvolvimento de novos fármacos; 3) Medicina personalizada: tratamentos adaptados ao perfil genético do paciente; 4) Assistentes virtuais: triagem de pacientes e monitoramento remoto; 5) Previsão de epidemias: análise de dados para prever surtos; 6) Cirurgia robótica: procedimentos mais precisos assistidos por IA."
  },
  {
    category: "Aplicações",
    keywords: ["educação", "ensino", "escola", "aprender", "estudar", "professor"],
    question: "Como a IA é usada na educação?",
    answer: "A IA na educação oferece: 1) Tutoria personalizada: sistemas que adaptam o conteúdo ao ritmo e estilo de aprendizagem de cada aluno; 2) Correção automática: avaliação de redações e exercícios com feedback instantâneo; 3) Chatbots educacionais: assistentes que tiram dúvidas 24/7 (como este!); 4) Análise de desempenho: identificação precoce de alunos com dificuldades; 5) Criação de conteúdo: geração de exercícios, resumos e materiais didáticos; 6) Acessibilidade: tradução em tempo real, legendas automáticas e leitura de texto para deficientes visuais."
  },
  {
    category: "Aplicações",
    keywords: ["empresa", "negócio", "corporativo", "indústria", "business"],
    question: "Como empresas usam IA?",
    answer: "Empresas utilizam IA em diversas áreas: 1) Atendimento ao cliente: chatbots e assistentes virtuais 24/7; 2) Marketing: personalização de anúncios, análise de sentimento e previsão de tendências; 3) Logística: otimização de rotas, previsão de demanda e gestão de estoque; 4) Finanças: detecção de fraudes, análise de crédito e trading algorítmico; 5) RH: triagem de currículos e análise de perfil; 6) Manufatura: controle de qualidade por visão computacional e manutenção preditiva; 7) Vendas: recomendação de produtos e previsão de vendas."
  },
  // === IA NO DIA A DIA ===
  {
    category: "IA no Dia a Dia",
    keywords: ["dia a dia", "cotidiano", "diário", "uso pessoal", "exemplos", "onde usa"],
    question: "Onde usamos IA no dia a dia?",
    answer: "A IA está presente em muitos momentos do nosso dia: 1) Assistentes virtuais: Siri, Alexa, Google Assistant; 2) Redes sociais: algoritmos de feed do Instagram, TikTok e YouTube; 3) Streaming: recomendações da Netflix e Spotify; 4) Navegação: Google Maps e Waze com rotas otimizadas; 5) E-mail: filtro de spam e sugestões de resposta do Gmail; 6) Fotos: modo retrato, filtros e organização automática; 7) Compras online: recomendações personalizadas da Amazon; 8) Tradução: Google Tradutor e DeepL; 9) Bancos: detecção de fraudes em tempo real."
  },
  {
    category: "IA no Dia a Dia",
    keywords: ["assistente virtual", "siri", "alexa", "google assistant", "cortana"],
    question: "Como funcionam os assistentes virtuais?",
    answer: "Assistentes virtuais como Siri, Alexa e Google Assistant funcionam combinando várias tecnologias de IA: 1) Reconhecimento de voz (ASR): converte sua fala em texto; 2) Processamento de Linguagem Natural (NLP): entende a intenção da sua frase; 3) Busca e execução: encontra a informação ou executa o comando; 4) Síntese de voz (TTS): converte a resposta em fala natural. Eles usam modelos de deep learning treinados com milhões de exemplos de fala e texto, e melhoram continuamente com o uso."
  },
  // === CONCEITOS TÉCNICOS ===
  {
    category: "Conceitos Técnicos",
    keywords: ["nlp", "processamento de linguagem", "linguagem natural", "texto"],
    question: "O que é Processamento de Linguagem Natural (NLP)?",
    answer: "Processamento de Linguagem Natural (NLP) é um campo da IA que permite computadores entenderem, interpretarem e gerarem linguagem humana. Aplicações incluem: tradução automática, análise de sentimento, chatbots, resumo de textos, correção gramatical e geração de texto. Tecnologias modernas de NLP usam modelos Transformer (como BERT e GPT) que revolucionaram a área ao capturar contexto e nuances da linguagem. O NLP é fundamental para assistentes virtuais, buscadores e ferramentas de escrita."
  },
  {
    category: "Conceitos Técnicos",
    keywords: ["visão computacional", "imagem", "reconhecimento de imagem", "computer vision"],
    question: "O que é Visão Computacional?",
    answer: "Visão Computacional é um campo da IA que permite computadores 'verem' e interpretarem imagens e vídeos. Usa principalmente Redes Neurais Convolucionais (CNNs) para: 1) Classificação: identificar o que está na imagem; 2) Detecção de objetos: localizar e identificar múltiplos objetos; 3) Segmentação: delimitar contornos precisos; 4) Reconhecimento facial: identificar pessoas; 5) OCR: ler texto em imagens. Aplicações incluem carros autônomos, diagnóstico médico, controle de qualidade industrial e realidade aumentada."
  },
  {
    category: "Conceitos Técnicos",
    keywords: ["dados", "big data", "dataset", "conjunto de dados", "treinamento"],
    question: "Qual a importância dos dados para a IA?",
    answer: "Dados são o 'combustível' da IA moderna. Sem dados de qualidade, mesmo os melhores algoritmos falham. Aspectos importantes: 1) Quantidade: modelos de deep learning precisam de milhões ou bilhões de exemplos; 2) Qualidade: dados limpos, corretos e bem organizados são essenciais; 3) Diversidade: dados variados evitam viés e melhoram a generalização; 4) Rotulagem: dados supervisionados precisam ser etiquetados corretamente; 5) Privacidade: coleta e uso devem respeitar leis como LGPD e GDPR. A expressão 'garbage in, garbage out' resume bem: dados ruins produzem resultados ruins."
  },
  {
    category: "Conceitos Técnicos",
    keywords: ["algoritmo", "algoritmos", "programa", "código"],
    question: "O que é um algoritmo de IA?",
    answer: "Um algoritmo de IA é um conjunto de instruções matemáticas e lógicas que permite a um computador aprender padrões e tomar decisões. Algoritmos populares incluem: 1) Regressão Linear/Logística: previsão de valores e classificação; 2) Árvores de Decisão: decisões baseadas em regras; 3) Random Forest: conjunto de árvores para maior precisão; 4) Redes Neurais: aprendizado de padrões complexos; 5) K-Means: agrupamento de dados; 6) SVM: classificação com margens ótimas. A escolha do algoritmo depende do problema, dos dados disponíveis e dos recursos computacionais."
  },
  // === FUTURO DA IA ===
  {
    category: "Futuro da IA",
    keywords: ["futuro", "tendência", "próximos anos", "previsão", "evolução"],
    question: "Qual é o futuro da IA?",
    answer: "O futuro da IA aponta para: 1) IA Multimodal: sistemas que combinam texto, imagem, áudio e vídeo simultaneamente; 2) Agentes autônomos: IAs que executam tarefas complexas de forma independente; 3) IA na ciência: aceleração de descobertas em medicina, física e biologia; 4) Regulamentação global: leis mais rígidas sobre uso e desenvolvimento; 5) IA Geral (AGI): pesquisa em direção a uma inteligência artificial de propósito geral; 6) Democratização: ferramentas de IA cada vez mais acessíveis; 7) Computação quântica + IA: potencial para resolver problemas hoje impossíveis."
  },
  {
    category: "Futuro da IA",
    keywords: ["agi", "inteligência geral", "ia geral", "superinteligência", "singularidade"],
    question: "O que é AGI (Inteligência Artificial Geral)?",
    answer: "AGI (Artificial General Intelligence) é o conceito de uma IA com capacidade cognitiva equivalente ou superior à humana em qualquer tarefa intelectual. Diferente da IA atual (estreita/especializada), a AGI poderia aprender qualquer coisa, raciocinar abstratamente e transferir conhecimento entre domínios. Ainda não existe e é um dos maiores desafios da ciência. Especialistas divergem sobre quando (ou se) será alcançada — estimativas vão de 10 a 100+ anos. A Superinteligência seria um estágio além da AGI, superando toda a inteligência humana combinada."
  },
  // === FERRAMENTAS ===
  {
    category: "Ferramentas",
    keywords: ["python", "programação", "linguagem", "ferramenta", "framework", "tensorflow", "pytorch"],
    question: "Quais ferramentas são usadas para criar IA?",
    answer: "As principais ferramentas para desenvolvimento de IA incluem: 1) Linguagens: Python (mais popular), R, Julia; 2) Frameworks de ML: TensorFlow (Google), PyTorch (Meta), scikit-learn; 3) Plataformas cloud: Google Cloud AI, AWS SageMaker, Azure ML; 4) Bibliotecas de NLP: Hugging Face Transformers, spaCy, NLTK; 5) Notebooks: Jupyter Notebook, Google Colab; 6) Visualização: Matplotlib, Seaborn, TensorBoard; 7) APIs: OpenAI API, Google AI, Anthropic. Python domina o ecossistema por sua simplicidade e vasta comunidade."
  },
  {
    category: "Ferramentas",
    keywords: ["chatgpt", "openai", "gpt-4", "gpt"],
    question: "O que é o ChatGPT?",
    answer: "ChatGPT é um modelo de linguagem desenvolvido pela OpenAI, baseado na arquitetura GPT (Generative Pre-trained Transformer). Ele é capaz de gerar texto coerente, responder perguntas, escrever código, criar conteúdo criativo e muito mais. Foi treinado em enormes volumes de texto da internet e refinado com feedback humano (RLHF). O ChatGPT popularizou a IA generativa globalmente desde seu lançamento em novembro de 2022, tornando-se uma das aplicações de IA mais usadas no mundo."
  },
  // === REGULAMENTAÇÃO ===
  {
    category: "Regulamentação",
    keywords: ["lei", "regulamentação", "lgpd", "regulação", "governo", "legislação"],
    question: "Como a IA é regulamentada?",
    answer: "A regulamentação da IA está em desenvolvimento globalmente: 1) União Europeia: AI Act (2024), a primeira lei abrangente sobre IA, classifica sistemas por nível de risco; 2) Brasil: PL 2338/2023, Marco Legal da IA, em tramitação, inspirado no modelo europeu; 3) EUA: abordagem setorial com ordens executivas e diretrizes; 4) China: regulamentações específicas para IA generativa e deepfakes; 5) LGPD (Brasil): protege dados pessoais usados por sistemas de IA. A tendência global é equilibrar inovação com proteção de direitos fundamentais."
  },
  // === IA E SEGURANÇA ===
  {
    category: "IA e Segurança",
    keywords: ["segurança", "cibersegurança", "proteção", "hacker", "ataque"],
    question: "Como a IA é usada em segurança?",
    answer: "A IA em segurança cibernética atua em: 1) Detecção de ameaças: identifica padrões de ataques em tempo real; 2) Prevenção de fraudes: analisa transações bancárias suspeitas; 3) Reconhecimento facial: controle de acesso e vigilância; 4) Análise de malware: identifica vírus e softwares maliciosos automaticamente; 5) Resposta a incidentes: automatiza ações de contenção; 6) Autenticação biométrica: impressão digital, reconhecimento de voz e íris. Porém, a IA também pode ser usada por atacantes, criando uma 'corrida armamentista' digital."
  }
];

// Respostas padrão
const defaultResponses = [
  "Desculpe, não encontrei uma resposta específica para essa pergunta. Tente reformular ou escolha uma das perguntas frequentes abaixo! 🤔",
  "Hmm, essa é uma boa pergunta! Infelizmente, não tenho essa informação na minha base de conhecimento atual. Que tal explorar nossos tópicos disponíveis? 📚",
  "Ainda não tenho uma resposta para isso, mas estou sempre aprendendo! Tente perguntar sobre: Machine Learning, Redes Neurais, Ética da IA, ou Aplicações da IA. 🧠",
  "Não consegui encontrar uma correspondência exata. Dica: tente usar palavras-chave como 'machine learning', 'rede neural', 'ética' ou 'como funciona'. 💡"
];

// Saudações
const greetings = {
  keywords: ["oi", "olá", "hello", "hi", "bom dia", "boa tarde", "boa noite", "hey", "e aí", "eai", "opa"],
  responses: [
    "Olá! 👋 Sou o assistente do AI Learn Hub. Estou aqui para responder suas dúvidas sobre Inteligência Artificial. O que gostaria de saber?",
    "Oi! 🤖 Bem-vindo ao AI Learn Hub! Pergunte qualquer coisa sobre IA — desde o básico até conceitos avançados!",
    "Hey! 😊 Que bom ter você aqui! Sou especialista em Inteligência Artificial. Como posso ajudar?"
  ]
};

// Função para buscar resposta
function findAnswer(userInput) {
  const input = userInput.toLowerCase().trim();

  // Verificar saudações
  if (greetings.keywords.some(function(keyword) { return input.includes(keyword); }) && input.length < 30) {
    return {
      answer: greetings.responses[Math.floor(Math.random() * greetings.responses.length)],
      category: "Saudação",
      isGreeting: true
    };
  }

  // Buscar na base de conhecimento
  var bestMatch = null;
  var highestScore = 0;

  for (var i = 0; i < knowledgeBase.length; i++) {
    var entry = knowledgeBase[i];
    var score = 0;
    var inputWords = input.split(/\s+/);

    for (var j = 0; j < entry.keywords.length; j++) {
      if (input.includes(entry.keywords[j].toLowerCase())) {
        score += entry.keywords[j].length;
      }
    }

    // Bonus para correspondência com a pergunta
    var questionWords = entry.question.toLowerCase().split(/\s+/);
    for (var k = 0; k < inputWords.length; k++) {
      if (inputWords[k].length > 3 && questionWords.indexOf(inputWords[k]) !== -1) {
        score += 1;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = entry;
    }
  }

  if (bestMatch && highestScore >= 3) {
    return {
      answer: bestMatch.answer,
      category: bestMatch.category,
      question: bestMatch.question,
      isGreeting: false
    };
  }

  return {
    answer: defaultResponses[Math.floor(Math.random() * defaultResponses.length)],
    category: null,
    isGreeting: false
  };
}

// Obter perguntas por categoria
function getFAQByCategory(category) {
  return knowledgeBase.filter(function(entry) { return entry.category === category; });
}

// Obter todas as categorias
function getAllCategories() {
  var cats = [];
  for (var i = 0; i < knowledgeBase.length; i++) {
    if (cats.indexOf(knowledgeBase[i].category) === -1) {
      cats.push(knowledgeBase[i].category);
    }
  }
  return cats;
}

// ===== MAIN APP =====
document.addEventListener('DOMContentLoaded', function () {
  createParticles();
  initNavbar();
  initChat();
  initFAQ();
  initTopics();
  initScrollAnimations();
  initCounters();
});

// ===== PARTICLES =====
function createParticles() {
  var container = document.getElementById('particles');
  if (!container) return;

  for (var i = 0; i < 30; i++) {
    var particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 20 + 15) + 's';
    particle.style.animationDelay = (Math.random() * 15) + 's';
    particle.style.width = (Math.random() * 4 + 2) + 'px';
    particle.style.height = particle.style.width;

    var colors = ['#6C63FF', '#00D9FF', '#FF6B9D'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];

    container.appendChild(particle);
  }
}

// ===== NAVBAR =====
function initNavbar() {
  var navbar = document.getElementById('navbar');
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  var links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link
    var sections = document.querySelectorAll('section[id]');
    var current = '';
    sections.forEach(function(section) {
      var top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(function(link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });

    // Scroll to top button
    var scrollTopBtn = document.getElementById('scrollTop');
    if (scrollTopBtn) {
      if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }
  });

  // Mobile toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function() {
      navLinks.classList.toggle('open');
      navToggle.classList.toggle('active');
    });

    links.forEach(function(link) {
      link.addEventListener('click', function() {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
      });
    });
  }

  // Scroll to top
  var scrollTopBtn = document.getElementById('scrollTop');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// ===== CHAT =====
function initChat() {
  var chatInput = document.getElementById('chatInput');
  var chatSend = document.getElementById('chatSend');
  var chatMessages = document.getElementById('chatMessages');
  var chatSuggestions = document.getElementById('chatSuggestions');

  if (!chatInput || !chatSend || !chatMessages) return;

  function sendMessage(text) {
    var userText = text || chatInput.value.trim();
    if (!userText) return;

    addMessage(userText, 'user');
    chatInput.value = '';

    if (chatSuggestions) {
      chatSuggestions.style.display = 'none';
    }

    var typingEl = addTypingIndicator();

    var delay = 600 + Math.random() * 800;
    setTimeout(function() {
      if (typingEl && typingEl.parentNode) {
        typingEl.remove();
      }

      var result = findAnswer(userText);
      addMessage(result.answer, 'bot', result.category);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, delay);
  }

  chatSend.addEventListener('click', function() { sendMessage(); });

  chatInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage();
    }
  });

  if (chatSuggestions) {
    chatSuggestions.addEventListener('click', function(e) {
      var btn = e.target.closest('.suggestion-btn');
      if (btn) {
        sendMessage(btn.dataset.question);
      }
    });
  }

  function addMessage(text, type, category) {
    var msgDiv = document.createElement('div');
    msgDiv.classList.add('message', type === 'user' ? 'user-message' : 'bot-message');

    var now = new Date();
    var timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    var avatar = type === 'user' ? '👤' : '🤖';

    var formattedText = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/(\d+)\)\s/g, '<br>$1) ');

    var categoryTag = '';
    if (category && type === 'bot') {
      categoryTag = '<span class="message-category">' + category + '</span>';
    }

    msgDiv.innerHTML =
      '<div class="message-avatar">' + avatar + '</div>' +
      '<div class="message-content">' +
      '<p>' + formattedText + '</p>' +
      categoryTag +
      '<span class="message-time">' + timeStr + '</span>' +
      '</div>';

    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return msgDiv;
  }

  function addTypingIndicator() {
    var typingDiv = document.createElement('div');
    typingDiv.classList.add('message', 'bot-message');
    typingDiv.innerHTML =
      '<div class="message-avatar">🤖</div>' +
      '<div class="message-content">' +
      '<div class="typing-indicator">' +
      '<div class="typing-dot"></div>' +
      '<div class="typing-dot"></div>' +
      '<div class="typing-dot"></div>' +
      '</div></div>';
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return typingDiv;
  }
}

// ===== FAQ =====
function initFAQ() {
  var faqContainer = document.getElementById('faqContainer');
  if (!faqContainer) return;

  var categories = getAllCategories();
  var faqItems = [];

  // Get one from each category
  for (var i = 0; i < categories.length; i++) {
    var items = getFAQByCategory(categories[i]);
    if (items.length > 0 && faqItems.length < 10) {
      faqItems.push(items[0]);
    }
  }

  // Render FAQ items
  for (var i = 0; i < faqItems.length; i++) {
    var item = faqItems[i];
    var faqEl = document.createElement('div');
    faqEl.classList.add('faq-item');

    faqEl.innerHTML =
      '<button class="faq-question">' +
      '<span>' + item.question + '</span>' +
      '<svg class="faq-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
      '</button>' +
      '<div class="faq-answer">' +
      '<div class="faq-answer-content">' +
      '<span class="faq-category-tag">' + item.category + '</span>' +
      '<p>' + item.answer + '</p>' +
      '</div></div>';

    (function(el) {
      el.querySelector('.faq-question').addEventListener('click', function() {
        var isActive = el.classList.contains('active');
        var allItems = faqContainer.querySelectorAll('.faq-item');
        for (var j = 0; j < allItems.length; j++) {
          allItems[j].classList.remove('active');
        }
        if (!isActive) {
          el.classList.add('active');
        }
      });
    })(faqEl);

    faqContainer.appendChild(faqEl);
  }
}

// ===== TOPICS =====
function initTopics() {
  var topicCards = document.querySelectorAll('.topic-card');
  var modal = document.getElementById('topicModal');
  var modalTitle = document.getElementById('modalTitle');
  var modalBody = document.getElementById('modalBody');
  var modalClose = document.getElementById('modalClose');

  if (!modal || !modalClose) return;

  topicCards.forEach(function(card) {
    card.addEventListener('click', function() {
      var category = card.dataset.category;
      var items = getFAQByCategory(category);

      if (modalTitle) modalTitle.textContent = category;

      if (modalBody) {
        var html = '';
        for (var i = 0; i < items.length; i++) {
          html += '<div class="modal-qa-item" data-question="' + items[i].question + '">' +
            '<h4>' + items[i].question + '</h4>' +
            '<p>' + items[i].answer + '</p></div>';
        }
        modalBody.innerHTML = html;

        var qaItems = modalBody.querySelectorAll('.modal-qa-item');
        qaItems.forEach(function(qaItem) {
          qaItem.addEventListener('click', function() {
            var question = qaItem.dataset.question;
            closeModal();
            var chatSection = document.getElementById('chat');
            if (chatSection) {
              chatSection.scrollIntoView({ behavior: 'smooth' });
            }
            setTimeout(function() {
              var chatInput = document.getElementById('chatInput');
              if (chatInput) {
                chatInput.value = question;
                var event = new KeyboardEvent('keydown', { key: 'Enter' });
                chatInput.dispatchEvent(event);
              }
            }, 800);
          });
        });
      }

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);

  modal.addEventListener('click', function(e) {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeModal();
  });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  var elements = document.querySelectorAll('.topic-card, .about-feature, .faq-item, .section-header');
  elements.forEach(function(el) { el.classList.add('fade-in'); });

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  elements.forEach(function(el) { observer.observe(el); });
}

// ===== COUNTER ANIMATION =====
function initCounters() {
  var counters = document.querySelectorAll('.stat-number');

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var target = parseInt(el.dataset.count);
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function(counter) { observer.observe(counter); });
}

function animateCounter(el, target) {
  var current = 0;
  var increment = target / 40;
  var stepTime = 1500 / 40;

  var timer = setInterval(function() {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, stepTime);
}