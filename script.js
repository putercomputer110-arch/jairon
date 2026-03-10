// Script para o aplicativo de denúncia

document.addEventListener('DOMContentLoaded', function() {
    // Menu mobile toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });

    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Validação e envio do formulário de denúncia
    const denunciaForm = document.getElementById('denunciaForm');
    
    if (denunciaForm) {
        denunciaForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validar campos obrigatórios
            const tipoViolencia = document.getElementById('tipoViolencia').value;
            const local = document.getElementById('local').value;
            const data = document.getElementById('data').value;
            const descricao = document.getElementById('descricao').value;
            const denunciante = document.getElementById('denunciante').value;
            
            if (!tipoViolencia || !local || !data || !descricao || !denunciante) {
                alert('Por favor, preencha todos os campos obrigatórios.');
                return;
            }
            
            // Gerar número de protocolo
            const protocolo = gerarProtocolo();
            
            // Mostrar modal de sucesso
            mostrarModal(protocolo);
            
            // Limpar formulário
            denunciaForm.reset();
        });
    }

    // Função para gerar protocolo de denúncia
    function gerarProtocolo() {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 10000);
        return `DEN-${timestamp}-${random}`;
    }

    // Função para mostrar modal de sucesso
    function mostrarModal(protocolo) {
        const modal = document.getElementById('modalSucesso');
        const protocoloElement = document.getElementById('protocolo');
        
        if (modal && protocoloElement) {
            protocoloElement.textContent = protocolo;
            modal.classList.add('show');
            
            // Adicionar overlay ao body
            document.body.style.overflow = 'hidden';
        }
    }

    // Função para fechar modal
    window.fecharModal = function() {
        const modal = document.getElementById('modalSucesso');
        if (modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    };

    // Fechar modal ao clicar fora
    const modal = document.getElementById('modalSucesso');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                fecharModal();
            }
        });
    }

    // Animação de elementos ao scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Aplicar animação aos cards
    document.querySelectorAll('.contato-card, .dica-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });

    // Botão SOS - clique direto para emergência
    const sosButton = document.querySelector('.sos-button');
    if (sosButton) {
        sosButton.addEventListener('click', function(e) {
            // O link já direciona para tel:180, mas podemos adicionar confirmação
            if (!confirm('Você será direcionado para a Central de Atendimento à Mulher (180). Continuar?')) {
                e.preventDefault();
            }
        });
    }

    // Máscara para campos de telefone (se necessário adicionar)
    const telefoneInputs = document.querySelectorAll('input[type="tel"]');
    telefoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (value.length <= 2) {
                    value = '(' + value;
                } else if (value.length <= 7) {
                    value = '(' + value.substring(0, 2) + ') ' + value.substring(2);
                } else {
                    value = '(' + value.substring(0, 2) + ') ' + value.substring(2, 7) + '-' + value.substring(7, 11);
                }
            }
            e.target.value = value;
        });
    });

    // Detectar se está em modo de emergência (tecla ESC)
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modal = document.getElementById('modalSucesso');
            if (modal && modal.classList.contains('show')) {
                fecharModal();
            }
        }
    });

    // Warn if user tries to leave without submitting
    let formChanged = false;
    if (denunciaForm) {
        denunciaForm.addEventListener('change', function() {
            formChanged = true;
        });
        
        window.addEventListener('beforeunload', function(e) {
            if (formChanged) {
                const message = 'Você tem alterações não salvas. Tem certeza que deseja sair?';
                e.returnValue = message;
                return message;
            }
        });
    }

    console.log('Aplicativo "Mulher Segura" carregado com sucesso!');
});

