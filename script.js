// ===== CONFIGURAÇÕES (EDITAR AQUI) =====
        const WHATSAPP_NUMERO = '5511999999999'; // Formato: código país + DDD + número (sem espaços ou símbolos)
        
        // Produtos por categoria (adicione ou remova produtos aqui)
        const produtosPorCategoria = {
            'Pães': ['Pão Francês', 'Pão Integral', 'Baguete Francesa', 'Pão de Queijo', 'Pão de Forma', 'Pão Doce'],
            'Bolos': ['Bolo de Chocolate', 'Bolo de Cenoura', 'Bolo de Fubá', 'Bolo Red Velvet', 'Bolo de Laranja', 'Bolo de Coco'],
            'Salgados': ['Coxinha', 'Esfiha', 'Empada', 'Croissant', 'Pastel', 'Risoles'],
            'Doces': ['Brigadeiro Gourmet', 'Torta de Limão', 'Brownie', 'Sonho', 'Pudim', 'Quindim'],
            'Cafés': ['Café Espresso', 'Cappuccino', 'Café com Leite', 'Café Gelado', 'Mocha', 'Latte']
        };

        // ===== LOADER =====
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('loader').classList.add('hidden');
            }, 800);
        });

        // ===== MENU MOBILE =====
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');
        
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Fechar menu ao clicar em um link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });

        // ===== SCROLL TOP BUTTON =====
        const scrollTop = document.getElementById('scrollTop');
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTop.classList.add('visible');
            } else {
                scrollTop.classList.remove('visible');
            }
        });

        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        // ===== CATEGORIAS DO CARDÁPIO =====
        function mostrarCategoria(categoria) {
            // Remove active de todos os botões e conteúdos
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            document.querySelectorAll('.categoria-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Adiciona active ao botão e conteúdo clicados
            event.target.classList.add('active');
            document.getElementById(categoria).classList.add('active');
            
            // Anima os cards
            const cards = document.querySelectorAll(`#${categoria} .produto-card`);
            cards.forEach((card, index) => {
                card.style.opacity = '0';
                setTimeout(() => {
                    card.style.animation = 'fadeIn 0.5s forwards';
                }, index * 100);
            });
        }

        // ===== FORMULÁRIO DE PEDIDOS =====
        function atualizarProdutos() {
            const categoria = document.getElementById('categoria').value;
            const produtoSelect = document.getElementById('produto');
            
            // Limpa opções anteriores
            produtoSelect.innerHTML = '<option value="">Selecione um produto</option>';
            
            // Adiciona produtos da categoria selecionada
            if (categoria && produtosPorCategoria[categoria]) {
                produtosPorCategoria[categoria].forEach(produto => {
                    const option = document.createElement('option');
                    option.value = produto;
                    option.textContent = produto;
                    produtoSelect.appendChild(option);
                });
            }
        }

        // Envio do formulário para WhatsApp
        document.getElementById('formPedido').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nome = document.getElementById('nome').value;
            const telefone = document.getElementById('telefone').value;
            const categoria = document.getElementById('categoria').value;
            const produto = document.getElementById('produto').value;
            const quantidade = document.getElementById('quantidade').value;
            const observacoes = document.getElementById('observacoes').value;
            
            // Monta a mensagem para o WhatsApp
            let mensagem = `*Novo Pedido - Padaria Artesanal*%0A%0A`;
            mensagem += `*Nome:* ${nome}%0A`;
            mensagem += `*Telefone:* ${telefone}%0A`;
            mensagem += `*Categoria:* ${categoria}%0A`;
            mensagem += `*Produto:* ${produto}%0A`;
            mensagem += `*Quantidade:* ${quantidade}%0A`;
            
            if (observacoes) {
                mensagem += `*Observações:* ${observacoes}%0A`;
            }
            
            mensagem += `%0A_Aguardo confirmação. Obrigado!_`;
            
            // Abre o WhatsApp com a mensagem
            const urlWhatsApp = `https://wa.me/${WHATSAPP_NUMERO}?text=${mensagem}`;
            window.open(urlWhatsApp, '_blank');
            
            // Limpa o formulário
            this.reset();
            document.getElementById('produto').innerHTML = '<option value="">Selecione primeiro uma categoria</option>';
        });

        // ===== ANIMAÇÕES DE SCROLL =====
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observa elementos para animação
        document.querySelectorAll('.produto-card, .sobre-img').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });

        // ===== MÁSCARA DE TELEFONE =====
        document.getElementById('telefone').addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length <= 11) {
                value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
                value = value.replace(/(\d)(\d{4})$/, '$1-$2');
            }
            
            e.target.value = value;
        });