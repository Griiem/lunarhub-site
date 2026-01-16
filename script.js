document.addEventListener('DOMContentLoaded', () => {
    
    // --- SCROLL REVEAL INFINITO (SOBE E DESCE) ---
    const observerOptions = {
        threshold: 0.1 // 10% do item visível ativa a animação
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Entrou na tela: MOSTRA
                entry.target.classList.add('show-element');
                
                // Se for a caixa de stats, inicia contagem
                if (entry.target.classList.contains('stats-container')) {
                    startCounting(entry.target);
                }
            } else {
                // Saiu da tela: ESCONDE (Para animar de novo depois)
                entry.target.classList.remove('show-element');
            }
        });
    }, observerOptions);

    // Aplica em todos os elementos com a classe hidden-element
    document.querySelectorAll('.hidden-element').forEach((el) => observer.observe(el));

    // --- LÓGICA DE CONTAGEM DE NÚMEROS ---
    function startCounting(container) {
        const counters = container.querySelectorAll('.stat-box h2');
        counters.forEach(counter => {
            // Reinicia o número para 0 antes de contar
            counter.innerText = "0"; 
            
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // Tempo da animação
            const increment = target / (duration / 20); 
            
            let current = 0;
            const update = () => {
                current += increment;
                if(current < target) {
                    counter.innerText = Math.ceil(current) + "+";
                    requestAnimationFrame(update);
                } else {
                    counter.innerText = target + "+";
                }
            };
            requestAnimationFrame(update);
        });
    }

    // --- BUSCA DE JOGOS (Funciona na página Games) ---
    const searchInput = document.getElementById('gameSearch');
    const cards = document.querySelectorAll('.game-card');

    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const val = e.target.value.toLowerCase();
            cards.forEach(card => {
                const name = card.getAttribute('data-name');
                if(name.includes(val)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
});