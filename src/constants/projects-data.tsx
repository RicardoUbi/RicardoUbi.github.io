import courseAnalysisImg from '../assets/portfolio/projeto-analise-curso.gif'
import falconImg from '../assets/portfolio/projeto-falconseguros.png'
import onlineChatImg from '../assets/portfolio/projeto-chat.gif'
import imageClassifierImg from '../assets/portfolio/projeto-machine-cat.png'
import medicalAnalysisImg from '../assets/portfolio/projeto-heatmap.png'
import web3TokenImg from '../assets/portfolio/projeto-token-web3.png'
import barcodeApiImg from '../assets/portfolio/projeto-barras.gif'
import appleStudyImg from '../assets/portfolio/projeto-apple.gif'
import spotifyStudyImg from '../assets/portfolio/projeto-spotify.gif'
import riverInfImg from '../assets/portfolio/projeto-raid-inf.gif'

export const PROJECTS = [
    {
        id: "analise-curso-ufrgs",
        title: 'Course Analysis UFRGS',
        category: 'Web Full Stack',
        description: 'Plataforma para acompanhamento de créditos, plano de progresso de curso da UFRGS, com histórico, agenda semanal e backups sincronizados. Desenvolvida com React, TypeScript e Node.js.',
        image: courseAnalysisImg,
        link: 'https://github.com/RicardoUbi/CIC-UFRGS/tree/main/apps/analise-curso'
    },
    {
        id: "falcon-seguros",
        title: 'Falcon Seguros: Travel Insurance',
        category: 'Web Full Stack',
        description: 'Plataforma comercial de seguros de viagem em produção. Desenvolvida com React, TypeScript e Node.js, focando em performance, SEO avançado e estratégias de conversão de leads.',
        image: falconImg,
        link: 'https://www.falconseguros.com/'
    },
    {
        id: "online-chat",
        title: "Online Chat Study",
        category: "Real-time Application",
        description: 'Aplicação de chat em tempo real utilizando Node.js e Socket.io. Implementa comunicação bidirecional e arquitetura cliente-servidor para mensagens instantâneas com interface responsiva.',
        image: onlineChatImg,
        link: 'https://github.com/RicardoUbi/FrontEnd-Collection/tree/master/Chat'
    },
    {
        id: "image-classifier",
        title: 'Image classifier for dogs and cats',
        category: 'Computer Vision (AI)',
        description: 'Desenvolvimento de uma Rede Neural Convolucional (CNN) com TensorFlow e Keras. Alcançou 86% de precisão na classificação automatizada de imagens através de Deep Learning.',
        image: imageClassifierImg,
        link: 'https://github.com/RicardoUbi/ProjetosFreeCodeCamp/tree/main/MachineLearningPython/fcc_cat_dog'
    },
    {
        id: "medical-analysis",
        title: 'Medical Data Analysis',
        category: 'Data Science',
        description: 'Análise estatística e visualização de dados médicos com Pandas e Seaborn. Processamento de grandes datasets para identificar correlações entre estilo de vida e doenças cardíacas.',
        image: medicalAnalysisImg,
        link: 'https://github.com/RicardoUbi/ProjetosFreeCodeCamp/tree/main/DataAnalysisPython/boilerplate-medical-data-visualizer'
    },
    {
        id: "web3-token",
        title: 'Web3 Standard Token',
        category: 'Blockchain Engineering',
        description: 'Criação e deploy de um Smart Contract ERC20 (RICO Coin) em Solidity. Implementa lógica de suprimento, transferências e governança em redes compatíveis com Ethereum.',
        image: web3TokenImg,
        link: 'https://github.com/RicardoUbi/Dio-Blockchain_Developer_Solidity/tree/main/Criando_Token_Padr%C3%B5es_Web3'
    },
    {
        id: "barcode-api",
        title: 'Barcode Generator API',
        category: 'Backend & Software Quality',
        description: 'API escalável em Flask para geração de códigos de barras. Arquitetura robusta com testes unitários (Pytest), validação de dados com Cerberus e linting estrito com Pylint.',
        image: barcodeApiImg,
        link: 'https://github.com/RicardoUbi/Python-Codigo-de-barras'
    },
    {
        id: "apple-study",
        title: 'Apple Products Interface Study',
        category: 'Frontend Engineering',
        description: 'Interface interativa de alta fidelidade que simula o configurador do Apple Watch. Foco em manipulação de DOM, estados de UI e animações fluidas em JavaScript puro.',
        image: appleStudyImg,
        link: 'https://github.com/RicardoUbi/FrontEnd-Collection/tree/master/AppleWatch'
    },
    {
        id: "spotify-study",
        title: 'Spotify Interface Study',
        category: 'Frontend Engineering',
        description: 'Clone de interface focado em pixel-perfect design e UX. Implementa funcionalidades de busca e navegação dinâmica integrando conceitos de frontend moderno e APIs.',
        image: spotifyStudyImg,
        link: 'https://github.com/RicardoUbi/FrontEnd-Collection/tree/master/Spotify'
    },
    {
        id: "river-inf-ufrgs",
        title: 'River-INF: Engine Study',
        category: 'Low-Level Programming',
        description: 'Um shooter vertical clássico desenvolvido em C com Raylib para a UFRGS. Implementa persistência de dados binários, lógica modular e gerenciamento de estados de jogo.',
        image: riverInfImg,
        link: 'https://github.com/RicardoUbi/CIC-UFRGS/tree/main/semestre-01/algoritmos-programacao/tf-river-inf'
    },
];