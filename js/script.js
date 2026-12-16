document.addEventListener('DOMContentLoaded', () => {

    // 1. Seleção dos elementos do DOM
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    // 2. Lógica de Filtragem dos Projetos
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove a classe 'active' de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Adiciona 'active' apenas no botão clicado
            button.classList.add('active');

            // Pega o valor do filtro (todos, dev ou gestao)
            const filterValue = button.getAttribute('data-filter');

            // Percorre todos os cards para mostrar ou esconder
            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (filterValue === 'todos' || filterValue === cardCategory) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 3. Base de Dados dos Projetos Reais (Estudos de Caso)
    const projectsData = {
        atacamix: {
            tag: "Desenvolvimento & Trabalho em Equipe",
            title: "Atacamix — Sistema de Gestão de Estoque",
            problem: "Necessidade de substituir controles manuais fragmentados por um sistema centralizado e confiável para registro de produtos, entradas, saídas e rastreabilidade de inventário.",
            agile: "Desenvolvimento colaborativo em equipe de 5 pessoas com divisão clara de responsabilidades entre back-end, banco de dados e interface, utilizando entregas incrementais e alinhamento contínuo.",
            solution: "Construção da aplicação em Java com persistência via Hibernate e banco de dados SQLite, garantindo integridade nas transações e integração com interface web.",
            repo: "https://github.com/GuiLuiz06/Atacamix"
        },
        previmagem: {
            tag: "Produto, UX & Fluxo Clínico",
            title: "PrevImagem — Triagem Digital e Agendamento",
            problem: "Gargalos no atendimento inicial de pacientes, burocracia na coleta de termos de consentimento (LGPD) e falta de fluidez na jornada de agendamento.",
            agile: "Mapeamento da jornada do usuário (Discovery), priorização das telas críticas do MVP e validação da usabilidade com foco em acessibilidade e clareza de informações.",
            solution: "Prototipação e desenvolvimento de interface moderna e responsiva para triagem digital, reduzindo o atrito no cadastro e otimizando o fluxo da recepção.",
            repo: "https://github.com/aghata-guerra/PrevImagem"
        },
        jontflix: {
            tag: "Front-end & Arquitetura Limpa",
            title: "Jontflix — Plataforma de Catálogo Interativo",
            problem: "Criar uma experiência de navegação fluida e visualmente atrativa para exploração de catálogos de mídia sem depender de frameworks pesados.",
            agile: "Planejamento de componentes visuais, organização modular do código e ciclos rápidos de teste de responsividade em diferentes tamanhos de tela.",
            solution: "Aplicação web desenvolvida com HTML5 semântico, CSS3 e JavaScript puro, aplicando estricta separação de responsabilidades entre estrutura, estilo e comportamento.",
            repo: "https://github.com/GuiLuiz06/Jontflix"
        }
    };

    // 4. Controle de Abertura e Fechamento do Modal
    const modal = document.getElementById('project-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const openModalBtns = document.querySelectorAll('.open-modal');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-project');
            const data = projectsData[projectId];

            if (data) {
                document.getElementById('modal-tag').textContent = data.tag;
                document.getElementById('modal-title').textContent = data.title;
                document.getElementById('modal-problem').textContent = data.problem;
                document.getElementById('modal-agile').textContent = data.agile;
                document.getElementById('modal-solution').textContent = data.solution;
                document.getElementById('modal-repo').href = data.repo;

                modal.classList.add('active');
            }
        });
    });

    // Fecha no botão 'X'
    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // Fecha ao clicar fora da caixa branca
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Fecha ao pressionar a tecla 'Esc'
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    });
});