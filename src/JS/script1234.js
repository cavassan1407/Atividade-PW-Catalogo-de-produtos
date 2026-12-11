const catalogoProdutos = [
    ['Koi No Yokan Vinil' , 
    "https://m.media-amazon.com/images/I/71nOBG3aVlL._UF1000,1000_QL80_.jpg" ,
    'Alternative Metal',
    'Deftones', 
    "190,50"],
    ['Whole Lotta Red Vinil' , 
    "https://i.scdn.co/image/ab67616d00001e0298ea0e689c91f8fea726d9bb" ,
    'Rage Trap',
    'Playboi Carti',  
    "289,99"],   
    ['In Rainbows Vinil' , 
    "https://upload.wikimedia.org/wikipedia/pt/9/96/Radiohead_-_In_Rainbows.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original" ,
    'Alternative Rock',
    'Radiohead',  
    "350,00"],
    ['IGOR Vinil' , 
    "https://i.scdn.co/image/ab67616d0000b27330a635de2bb0caa4e26f6abb" ,
    'Alternative R&B', 
    'Tyler, The Creator', 
    "314,99"],   
    ['Who Really Cares Vinil' , 
    "https://preview.redd.it/does-anybody-have-a-high-quality-image-of-the-who-really-v0-5h8hxj0mvtcf1.jpeg?width=1000&format=pjpg&auto=webp&s=3bfb5f15e4d24d7d13209d6699fcb07992084d7d" ,
    'Neo-Psychedelia', 
    'TV Girl', 
    "540,00"],
    ['A T\u00E1bua de Esmeralda Vinil' , 
    "https://i.scdn.co/image/ab67616d0000b2733bce213e564b833e4e4be01f" ,
    'MPB Samba', 
    'Jorge Ben Jor', 
    "214,99"],   
    ['chronic Vinil' , 
    "https://i.scdn.co/image/ab67616d0000b273729226a7a01d71e4c28cfe50" ,
    'Digicore', 
    'twikipedia', 
    "139,99"],
    ['O MAGO Vinil' , 
    "https://akamai.sscdn.co/uploadfile/letras/albuns/f/5/e/4/4947491781196959.jpg" ,
    'Jazz Rap', 
    'miseryswin', 
    "139,99"],
    ['Late Registration Vinil' , 
    "https://m.media-amazon.com/images/I/718khrgr5bL._UF1000,1000_QL80_.jpg" ,
    'Pop Rap', 
    'Kanye West', 
    "359,99"],
    ['A Matter of Time Vinil' , 
    "https://i.scdn.co/image/ab67616d0000b2738f68f6e65c1cfd36bb21561c" ,
    'Traditional Pop Bossa Nova', 
    'Laufey', 
    "349,99"],
    ['Brasilian Skies Vinil' , 
    "https://m.media-amazon.com/images/I/61htS1ObxYL.jpg" ,
    'Samba-Jazz', 
    'Masayoshi Takanaka', 
    "189,99"],
    ['Axis: Bold as Love Vinil' , 
    "https://m.media-amazon.com/images/I/814aBtvXsNL.jpg" ,
    'Psychedelic Rock', 
    'Jimi Hendrix', 
    "189,99"],              
];

function formatar_texto(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

const divCards = document.getElementById('cards');
const inputPesquisa = document.getElementById('barra-de-pesquisa');
const contadorCatalogo = document.getElementById('catalogo-contador');
const chaveCarrinho = 'discgroove-carrinho-v1';
const formatarMoeda = valor => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);

function atualizarContador(total) {
    const contadorNav = document.getElementById('nav-contador');
    if (contadorCatalogo) {
        contadorCatalogo.textContent = total === 1 ? '1 disco selecionado' : `${total} discos selecionados`;
    }
    if (contadorNav) contadorNav.textContent = total;
}

function lerCarrinhoSalvo() {
    try {
        const salvo = JSON.parse(localStorage.getItem(chaveCarrinho) || '[]');
        if (!Array.isArray(salvo)) return [];
        return salvo.filter(item => Number.isInteger(item.id) && catalogoProdutos[item.id] && Number.isInteger(item.quantidade) && item.quantidade > 0);
    } catch (erro) {
        return [];
    }
}

let carrinho = lerCarrinhoSalvo();

function salvarCarrinho() {
    try {
        localStorage.setItem(chaveCarrinho, JSON.stringify(carrinho));
    } catch (erro) {
        // O carrinho continua funcionando durante esta visita mesmo se o armazenamento estiver indisponivel.
    }
}

function precoProduto(produto) {
    return Number(produto[4].replace(/\./g, '').replace(',', '.'));
}

function tituloProduto(produto) {
    return produto[0].replace(/\s+Vinil$/i, '');
}

function escaparHtml(valor) {
    const elemento = document.createElement('span');
    elemento.textContent = String(valor);
    return elemento.innerHTML;
}
function atualizarCarrinho() {
    const itensCarrinho = document.getElementById('itensCarrinho');
    const carrinhoVazio = document.getElementById('carrinhoVazio');
    const rodapeCarrinho = document.getElementById('rodapeCarrinho');
    const contadorCarrinho = document.getElementById('carrinho-contador');
    const totalCarrinho = document.getElementById('totalCarrinho');
    const resumoCarrinho = document.getElementById('resumoCarrinho');
    const gerarPedido = document.getElementById('gerarPedido');
    const quantidadeTotal = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
    const valorTotal = carrinho.reduce((soma, item) => soma + precoProduto(catalogoProdutos[item.id]) * item.quantidade, 0);

    contadorCarrinho.textContent = quantidadeTotal;
    contadorCarrinho.hidden = quantidadeTotal === 0;
    carrinhoVazio.hidden = carrinho.length > 0;
    itensCarrinho.hidden = carrinho.length === 0;
    rodapeCarrinho.hidden = carrinho.length === 0;
    totalCarrinho.textContent = formatarMoeda(valorTotal);
    resumoCarrinho.textContent = quantidadeTotal === 1 ? '1 disco na sua F.' : `${quantidadeTotal} discos na sua sacola.`;
    gerarPedido.disabled = carrinho.length === 0;

    itensCarrinho.innerHTML = carrinho.map(item => {
        const produto = catalogoProdutos[item.id];
        const titulo = escaparHtml(tituloProduto(produto));
        const artista = escaparHtml(produto[3]);
        return `
            <article class="cart-item">
                <img class="cart-item-image" src="${produto[1]}" alt="" loading="lazy">
                <div class="cart-item-content">
                    <h3>${titulo}</h3>
                    <p>${artista}</p>
                    <strong>${formatarMoeda(precoProduto(produto) * item.quantidade)}</strong>
                    <div class="cart-item-actions">
                        <div class="quantity-control" aria-label="Quantidade de ${titulo}">
                            <button type="button" data-cart-action="decrease" data-cart-id="${item.id}" aria-label="Diminuir quantidade">−</button>
                            <span>${item.quantidade}</span>
                            <button type="button" data-cart-action="increase" data-cart-id="${item.id}" aria-label="Aumentar quantidade">+</button>
                        </div>
                        <button class="cart-remove-button" type="button" data-cart-action="remove" data-cart-id="${item.id}">Remover</button>
                    </div>
                </div>
            </article>`;
    }).join('');
}

function adicionarAoCarrinho(id) {
    const item = carrinho.find(produto => produto.id === id);
    if (item) item.quantidade += 1;
    else carrinho.push({ id, quantidade: 1 });
    salvarCarrinho();
    atualizarCarrinho();
}

function alterarQuantidade(id, delta) {
    const item = carrinho.find(produto => produto.id === id);
    if (!item) return;
    item.quantidade += delta;
    if (item.quantidade <= 0) carrinho = carrinho.filter(produto => produto.id !== id);
    salvarCarrinho();
    atualizarCarrinho();
}

function pesquisar() {
    const pesquisa = formatar_texto(inputPesquisa.value.trim());
    const itensFiltrados = catalogoProdutos.filter(produto =>
        [0, 2, 3].some(indice => formatar_texto(produto[indice]).includes(pesquisa))
    );
    atualizarContador(itensFiltrados.length);

    if (itensFiltrados.length === 0) {
        divCards.innerHTML = `
            <div class="empty-state">
                <span class="empty-state-label">Busca na coleção</span>
                <h3>Nenhum disco encontrado</h3>
                <p>Tente outro álbum, artista ou gênero musical.</p>
            </div>`;
        return;
    }
    renderizarCards(itensFiltrados);
}

function renderizarCards(itensFiltrados) {
    divCards.innerHTML = '';
    itensFiltrados.forEach(produto => {
        const id = catalogoProdutos.indexOf(produto);
        const titulo = tituloProduto(produto);
        divCards.innerHTML += `
        <article class="article-card">
            <div class="card">
                <img src="${produto[1]}" class="card-img" alt="Capa de ${escaparHtml(titulo)}" loading="lazy" decoding="async">
                <div class="product-tags">
                    <span class="product-format">VINIL</span>
                    <span class="product-genre">${escaparHtml(produto[2])}</span>
                </div>
                <h2 class="h1-card">${escaparHtml(titulo)}</h2>
                <p class="product-artist">${escaparHtml(produto[3])}</p>
                <div class="product-price-row">
                    <span class="product-price-label">PREÇO DO DISCO</span>
                    <h3>${produto[4]}</h3>
                </div>
                <button class="add-cart-button" type="button" data-cart-add="${id}" aria-label="Adicionar ${escaparHtml(titulo)} ao carrinho">
                    <span aria-hidden="true">+</span>Adicionar ao carrinho
                </button>
            </div>
        </article>`;
    });
}

divCards.addEventListener('click', evento => {
    const botao = evento.target.closest('[data-cart-add]');
    if (!botao) return;
    adicionarAoCarrinho(Number(botao.dataset.cartAdd));
    const textoOriginal = botao.innerHTML;
    botao.innerHTML = '<span aria-hidden="true">✓</span> Adicionado';
    botao.classList.add('is-added');
    window.setTimeout(() => {
        if (!botao.isConnected) return;
        botao.innerHTML = textoOriginal;
        botao.classList.remove('is-added');
    }, 1200);
});

document.getElementById('itensCarrinho').addEventListener('click', evento => {
    const botao = evento.target.closest('[data-cart-action]');
    if (!botao) return;
    const id = Number(botao.dataset.cartId);
    if (botao.dataset.cartAction === 'increase') alterarQuantidade(id, 1);
    if (botao.dataset.cartAction === 'decrease') alterarQuantidade(id, -1);
    if (botao.dataset.cartAction === 'remove') {
        carrinho = carrinho.filter(item => item.id !== id);
        salvarCarrinho();
        atualizarCarrinho();
    }
});

document.getElementById('limparCarrinho').addEventListener('click', () => {
    carrinho = [];
    salvarCarrinho();
    atualizarCarrinho();
});

document.getElementById('gerarPedido').addEventListener('click', () => {
    const linhas = carrinho.map(item => {
        const produto = catalogoProdutos[item.id];
        return `${tituloProduto(produto)} - ${item.quantidade} x ${formatarMoeda(precoProduto(produto))} = ${formatarMoeda(precoProduto(produto) * item.quantidade)}`;
    });
    const total = carrinho.reduce((soma, item) => soma + precoProduto(catalogoProdutos[item.id]) * item.quantidade, 0);
    const nomeLoja = 'DiscGr' + String.fromCharCode(248, 248) + 've';
    document.getElementById('resumoPedido').textContent = 'Pedido ' + nomeLoja + '\n\n' + linhas.join('\n') + '\n\nTotal: ' + formatarMoeda(total);
    document.getElementById('retornoCopia').textContent = '';
    bootstrap.Modal.getOrCreateInstance(document.getElementById('pedidoModal')).show();
});

document.getElementById('copiarPedido').addEventListener('click', async () => {
    const resumo = document.getElementById('resumoPedido').textContent;
    const retorno = document.getElementById('retornoCopia');
    try {
        await navigator.clipboard.writeText(resumo);
        retorno.textContent = 'Resumo copiado.';
    } catch (erro) {
        retorno.textContent = 'Selecione o resumo acima para copiar.';
    }
});

inputPesquisa.addEventListener('input', pesquisar);
atualizarContador(catalogoProdutos.length);
renderizarCards(catalogoProdutos);
atualizarCarrinho();