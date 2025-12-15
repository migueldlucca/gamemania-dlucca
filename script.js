document.addEventListener('DOMContentLoaded', () => {

    /* =================================================================
       1. DEFINIÇÃO DE CAMINHOS (PATH)
       Calcula o nível de profundidade para voltar à raiz corretamente.
    ================================================================= */
    const path = window.location.pathname;
    let rootPrefix = '';

    // Ajuste essa lógica conforme a estrutura real das suas pastas.
    // DICA: Verifique se a lógica de 'duas pastas' vs 'uma pasta' está correta para seu projeto.
    if (path.includes('/acessorios') && path.split('/').length > 3) {
        // Exemplo: se estiver muito profundo na estrutura
        rootPrefix = '../../';
    } else if (
        path.includes('/acessorios/') ||
        path.includes('/jogos/') ||
        path.includes('/consoles/') ||
        path.includes('/perifericos/')
        || path.includes('/produtos-perifericos/')
    ) {
        // Está uma pasta dentro (ex: /pages/jogos/index.html)
        rootPrefix = '../';
    } else {
        // Está na raiz
        rootPrefix = '';
    }

    /* =================================================================
       2. CARREGAMENTO DE COMPONENTES (HEADER/FOOTER)
    ================================================================= */

    function loadComponent(containerId, fileName) {
        const container = document.getElementById(containerId);

        if (!container) return;

        // Caminho do arquivo HTML do componente (ex: ../cabecalho.html)
        const fullPath = rootPrefix + fileName;

        fetch(fullPath)
            .then(response => {
                if (!response.ok) throw new Error(`Erro ao carregar ${fullPath}`);
                return response.text();
            })
            .then(data => {
                container.innerHTML = data;

                // === A MÁGICA ACONTECE AQUI ===
                // Após inserir o HTML, corrigimos os caminhos das imagens e links
                fixPaths(container, rootPrefix);
            })
            .catch(error => {
                console.error('Erro no loadComponent:', error);
            });
    }

    /**
     * Função auxiliar que varre o container carregado e adiciona 
     * o prefixo (../) em imagens e links que não sejam absolutos.
     */
    function fixPaths(container, prefix) {
        // Se não houver prefixo (estamos na raiz), não precisa fazer nada
        if (!prefix) return;

        // 1. Corrigir imagens (src)
        const images = container.querySelectorAll('img');
        images.forEach(img => {
            const src = img.getAttribute('src');
            // Só altera se não for link externo (http) nem absoluto (/) e nem âncora (#)
            if (src && !src.startsWith('http') && !src.startsWith('//') && !src.startsWith('/')) {
                img.setAttribute('src', prefix + src);
            }
        });

        // 2. Corrigir Links do Menu (href)
        const links = container.querySelectorAll('a');
        links.forEach(link => {
            const href = link.getAttribute('href');
            if (href && !href.startsWith('http') && !href.startsWith('//') && !href.startsWith('/') && !href.startsWith('#')) {
                link.setAttribute('href', prefix + href);
            }
        });
    }

    // Carrega os componentes
    loadComponent('header-container', 'cabecalho.html');
    loadComponent('footer-container', 'rodape.html');


    /* =================================================================
       3. LÓGICA DE BUSCA (GLOBAL)
       Usa 'Event Delegation' (document.body) para funcionar mesmo 
       se a barra de busca estiver no header carregado via fetch.
    ================================================================= */
    document.body.addEventListener('keypress', (e) => {
        if (e.target && e.target.matches('input[type="search"]') && e.key === 'Enter') {
            e.preventDefault();
            const valor = e.target.value.trim();

            if (valor) {
                alert(`Pesquisando por: "${valor}"...`);
                // window.location.href = `${rootPrefix}busca.html?q=${valor}`; // Exemplo usando o prefixo
            }
        }
    });


    /* =================================================================
       4. FUNCIONALIDADES DE FORMULÁRIO (OLHO DA SENHA)
    ================================================================= */
    document.body.addEventListener('click', (e) => {
        const toggleBtn = e.target.closest('.toggle-password');

        if (toggleBtn) {
            const inputGroup = toggleBtn.closest('.input-group');
            if (inputGroup) {
                const input = inputGroup.querySelector('input');
                const icon = toggleBtn.querySelector('i') || toggleBtn;

                if (input) {
                    if (input.type === 'password') {
                        input.type = 'text';
                        // Remove olho aberto, adiciona fechado (ou vice-versa, dependendo da sua lib de ícones)
                        if (icon.classList.contains('fa-eye')) {
                            icon.classList.remove('fa-eye');
                            icon.classList.add('fa-eye-slash');
                        }
                    } else {
                        input.type = 'password';
                        if (icon.classList.contains('fa-eye-slash')) {
                            icon.classList.remove('fa-eye-slash');
                            icon.classList.add('fa-eye');
                        }
                    }
                }
            }
        }
    });


    /* =================================================================
       5. VALIDAÇÃO DO CADASTRO
    ================================================================= */
    const formCadastro = document.getElementById('registerForm');

    if (formCadastro) {
        formCadastro.addEventListener('submit', (event) => {
            event.preventDefault();
            event.stopPropagation();

            if (formCadastro.checkValidity()) {
                // SUCESSO
                alert('Cadastro realizado com sucesso! (Simulação)');
                formCadastro.reset();
                formCadastro.classList.remove('was-validated');

                // Reiniciar ícones de senha
                const icons = formCadastro.querySelectorAll('.fa-eye-slash');
                icons.forEach(icon => {
                    icon.classList.remove('fa-eye-slash');
                    icon.classList.add('fa-eye');
                });

                // Reiniciar inputs de senha para type="password"
                const passInputs = formCadastro.querySelectorAll('input[type="text"]');
                // Cuidado aqui: pode pegar outros inputs de texto, melhor selecionar por classe se tiver
                passInputs.forEach(input => {
                    // Verifica se é um campo que deveria ser senha (opcional, dependendo do seu HTML)
                    if (input.closest('.input-group')?.querySelector('.toggle-password')) {
                        input.type = 'password';
                    }
                });

            } else {
                // ERRO
                formCadastro.classList.add('was-validated');
                alert("Por favor, preencha os campos corretamente.");
            }
        }, false);
    }

});