/* ==========================================================================
   LAYOUT GLOBAL: HEADER & FOOTER (ROTA INTELIGENTE)
   ========================================================================== */

   document.addEventListener("DOMContentLoaded", () => {
    // 1. ONTOLOGIA DE CAMINHOS (Descobre onde o usuário está)
    const path = window.location.pathname;
    
    // Define o prefixo para voltar à raiz do projeto
    let rootPrefix = '';

    if (path.includes('/acessorios-consoles-jogos-perifericos/acessorios-consoles-jogos-perifericos/')) {
        // Está duas pastas dentro
        rootPrefix = '../../';
    } else if (path.includes('/home/') || path.includes('/jogos/') || path.includes('/carrinho/') || path.includes('/produtos/') || path.includes('/sobrenos-02-12/') || path.includes('/Miguel/') || path.includes('marcas-03-12')) {
        // Está uma pasta dentro
        rootPrefix = '../';
    } else {
        // Está na raiz
        rootPrefix = '';
    }

    // 2. DEFINIÇÃO DOS LINKS (Caminhos Absolutos a partir da Raiz calculada)
    const links = {
        home: `${rootPrefix}home/index.html`,
        
        // Caminho da pasta longa corrigido
        acessorios: `${rootPrefix}acessorios-consoles-jogos-perifericos/acessorios-consoles-jogos-perifericos/acessorios1.html`,
        consoles: `${rootPrefix}acessorios-consoles-jogos-perifericos/acessorios-consoles-jogos-perifericos/consoles.html`,
        perifericos: `${rootPrefix}acessorios-consoles-jogos-perifericos/acessorios-consoles-jogos-perifericos/periferios.html`,
        
        jogos: `${rootPrefix}jogos/index.html`,
        carrinho: `${rootPrefix}carrinho/index.html`,
        
        // Outras páginas
        login: `${rootPrefix}sobrenos-02-12/cadastro.html`, // Ajustei para .html se for o caso
        cadastro: `${rootPrefix}sobrenos-02-12/cadastro.html`,
        favoritos: `${rootPrefix}favoritos.html`, // Se estiver na raiz
        sobrenos: `${rootPrefix}sobrenos-02-12/sobrenos.html`,
        
        // Políticas
        politica: `${rootPrefix}Miguel/privacidade.html`,
        cooki: `${rootPrefix}Miguel/index.html`, // Ajustei conforme seu exemplo
        informacoesessenciais: `${rootPrefix}Miguel/informacoesessenciais.html`, // Ajuste se necessário
        faq: `${rootPrefix}Miguel/faq.html`,
        
        imgLogo: `${rootPrefix}img/LOGO_GAME.png`
    };

    // 3. HTML DO HEADER (Exatamente o seu modelo)
    const headerHTML = `
    <div class="top-bar bg-custom-dark py-3" style="background-color: #09121d;">
        <div class="container d-flex align-items-center justify-content-between" style="background-color: #09121d;">
            
            <a href="${links.home}" styçe="background:transparent">
                <img src="${links.imgLogo}" alt="Logo Game Mania" style="max-height: 50px; background-color: transparent">
            </a>

            <form class="search-container mx-4 flex-grow-1 d-none d-lg-block position-relative" style="background-color: #09121d;">
                <div class="input-group">
                    <input class="form-control rounded-pill border-0 px-4 py-2" type="search" placeholder="Pesquisar...">
                    <button class="btn btn-search-icon position-absolute end-0 top-50 translate-middle-y me-2 rounded-circle" type="button">
                        <i class="fa-solid fa-magnifying-glass text-dark"></i>
                    </button>
                </div>
            </form>

            <div class="action-icons d-flex align-items-center gap-3">
                <a href="${links.favoritos}" class="text-white icon-hover"><i class="fa-regular fa-heart fa-lg"></i></a>
                
                <a href="${links.carrinho}" id="global-cart-btn" class="text-white icon-hover position-relative">
                    <i class="fa-solid fa-cart-shopping fa-lg"></i>
                    <span id="cart-count" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style="font-size: 0.6rem;">0</span>
                </a>
                
                <a href="${links.login}" class="text-white d-flex align-items-center gap-2 text-decoration-none border-start border-secondary ps-3 ms-2">
                    <i class="fa-regular fa-user-circle fa-2x"></i>
                    <div class="d-none d-xl-flex flex-column lh-1">
                        <span style="font-size: 0.75rem; opacity: 0.8;">Entrar ou</span>
                        <span style="font-size: 0.85rem; font-weight: bold;">Cadastre-se</span>
                    </div>
                </a>
                
                <button class="navbar-toggler d-lg-none text-white border-0 ms-2 bg-transparent" type="button" data-bs-toggle="collapse" data-bs-target="#menuMobile">
                    <i class="fa-solid fa-bars fa-2x"></i>
                </button>
            </div>
        </div>

        <div class="container d-lg-none mt-3">
            <form class="w-100 position-relative">
                <input class="form-control rounded-pill border-0 px-4 py-2" type="search" placeholder="Pesquisar...">
                <i class="fa-solid fa-magnifying-glass position-absolute end-0 top-50 translate-middle-y me-3 text-dark"></i>
            </form>
        </div>
    </div>

    <div class="bottom-bar bg-custom-dark border-top border-secondary" style="background-color: #09121d;">
        <div class="container">
            <nav class="navbar navbar-expand-lg p-0">
                <div class="collapse navbar-collapse justify-content-center" id="menuMobile">
                    <ul class="navbar-nav py-2 py-lg-0 gap-4">
                        <li class="nav-item"><a class="nav-link text-uppercase fw-bold text-white" href="${links.home}">Início</a></li>
                        <li class="nav-item"><a class="nav-link text-uppercase fw-bold text-white" href="${links.acessorios}">Acessórios</a></li>
                        <li class="nav-item"><a class="nav-link text-uppercase fw-bold text-white" href="${links.consoles}">Consoles</a></li>
                        <li class="nav-item"><a class="nav-link text-uppercase fw-bold text-white" href="${links.jogos}">Jogos</a></li>
                        <li class="nav-item"><a class="nav-link text-uppercase fw-bold text-white" href="${links.perifericos}">Periféricos</a></li>
                        <li class="nav-item"><a class="nav-link text-uppercase fw-bold text-white" href="${links.sobrenos}">Sobre nós</a></li>
                    </ul>
                </div>
            </nav>
        </div>
    </div>
    `;

    // 4. HTML DO FOOTER
    const footerHTML = `
    <div class="container" style="color: white;">
        <div class="row g-4 mb-5 text-start" style="color: white;">
            <div class="col-lg-3 col-md-6">
                <div class="footer-badge mb-3 fw-bold ">FALE CONOSCO</div>
                <ul class="list-unstyled text-small small-text text-white-50">
                    <li class="mb-2"><i class="fa-solid fa-phone me-2 "></i> (11) 99999-9999</li>
                    <li class="mb-2"><i class="fa-brands fa-instagram me-2 "></i> @gamemania_oficial</li>
                    <li class="mb-2"><i class="fa-regular fa-envelope me-2 "></i> contato@gamemania.com.br</li>
                </ul>
            </div>
            <div class="col-lg-3 col-md-6">
                <div class="footer-badge mb-3 fw-bold ">ATENDIMENTO</div>
                <p class="small-text text-white-50">
                    08:00 às 20:00 - Segunda a Sexta;<br>
                    09:00 às 15:00 - Sábado, horário de Brasília<br>
                    (exceto Domingo e feriados).
                </p>
            </div>
            <div class="col-lg-3 col-md-6">
                <div class="footer-badge mb-3 fw-bold ">ENDEREÇOS</div>
                <p class="small-text text-white-50">
                    <strong>Loja Física</strong><br>
                    09:00 às 20:00 - Segunda a Sábado<br>
                    Brasília (exceto Domingo e feriados)<br>
                    • Rua Goiás, 430 - Vila Guilherme - São Paulo/ (SP) - 02051-000
                </p>
            </div>
            <div class="col-lg-3 col-md-6">
                <div class="footer-badge mb-3 fw-bold ">POLÍTICAS</div>
                <ul class="list-unstyled small-text text-white-50">
                    <li><a href="${links.cooki}" class="text-white-50 text-decoration-none">Políticas de Cookies</a></li>
                    <li><a href="${links.politica}" class="text-white-50 text-decoration-none">Políticas de Privacidade</a></li>
                    <li><a href="${links.informacoesessenciais || '#'}" class="text-white-50 text-decoration-none">Informações Essenciais</a></li>
                    <li><a href="${links.faq}" class="text-white-50 text-decoration-none">FAQ – Perguntas Frequentes</a></li>
                </ul>
            </div>
        </div>

        <div class="row justify-content-center text-center mt-5 border-top border-secondary pt-4" style="color: white;">
            <div class="col-lg-8">
                <h5 class="fw-bold text-uppercase mb-3 text-white">CADASTRE-SE E RECEBA OFERTAS!</h5>
                <div class="row g-2 justify-content-center">
                    <div class="col-md-5"><input type="text" class="form-control rounded-pill" placeholder="Digite seu nome"></div>
                    <div class="col-md-5"><input type="email" class="form-control rounded-pill" placeholder="Digite seu e-mail"></div>
                </div>
                <div class="row justify-content-center mt-3">
                    <div class="col-md-6">
                        <a href="${links.cadastro}" class="btn btn-info text-white w-100 fw-bold rounded-pill text-uppercase shadow d-block text-decoration-none pt-2 pb-2">
                            CADASTRAR
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <div class="text-center mt-4 small text-muted">Game Mania © 2025. Todos os direitos reservados.</div>
    </div>
    `;

    // 5. INJEÇÃO
    const headerElement = document.querySelector('header');
    const footerElement = document.querySelector('footer');

    if(headerElement) headerElement.innerHTML = headerHTML;
    if(footerElement) footerElement.innerHTML = footerHTML;

    // 6. CONECTA BOTÃO DO CARRINHO
    const cartBtn = document.getElementById('global-cart-btn');
    if(cartBtn) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Se tiver função toggleCart (modal), usa ela. Se não, vai pra página.
            if(typeof window.toggleCart === 'function') {
                window.toggleCart();
            } else {
                window.location.href = links.carrinho;
            }
        });
    }

    // 7. Atualiza contador
    window.updateGlobalBadge();
});

// Funções Globais Auxiliares
window.updateGlobalBadge = function() {
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem('gameManiaCart')) || []; } catch(e) {}
    const countEl = document.getElementById('cart-count');
    if(countEl) {
        let total = cart.reduce((acc, i) => acc + (i.quantity || 1), 0);
        countEl.innerText = total;
    }
};

// Utilitário para Imagens
window.resolveImagePath = function(imgName) {
    if(imgName.includes('http')) return imgName;
    const path = window.location.pathname;
    let p = '';
    
    if (path.includes('/acessorios-consoles-jogos-perifericos/acessorios-consoles-jogos-perifericos/')) {
        p = '../../';
    } else if (path.includes('/home/') || path.includes('/jogos/') || path.includes('/carrinho/') || path.includes('/produtos/') || path.includes('/sobrenos-02-12/') || path.includes('/Miguel/')) {
        p = '../';
    }
    return `${p}img/${imgName}`;
};