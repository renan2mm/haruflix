const SENHA = "frosforivelopaer2537624";
let isAdmin = false;

function entrar(admin) {
    isAdmin = admin;
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('main-content').classList.remove('hidden');
    if(isAdmin) document.getElementById('btn-reset').classList.remove('hidden');
    renderizarCartaz();
}

function resetarLista() {
    if(confirm("Tem certeza que deseja apagar todos os filmes?")) {
        localStorage.removeItem('minhaLista');
        alert("Lista limpa!");
    }
}

function verificarAdmin() {
    let s = prompt("Senha:");
    if (s === SENHA) entrar(true); else alert("Senha incorreta!");
}

function openTab(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
}

function addFilme() {
    let nome = prompt("Nome do filme/série/anime/dorama:");
    let cat = prompt("Categoria:");
    let quem = prompt("Quem escolheu:");
    if(nome && cat && quem) {
        let lista = JSON.parse(localStorage.getItem('minhaLista')) || [];
        lista.push(`${nome} - ${cat} - Escolhido por ${quem}`);
        localStorage.setItem('minhaLista', JSON.stringify(lista));
        window.open('escolhidos.html', '_blank');
    }
}

function renderizarCartaz() {
    const cont = document.getElementById('conteudo-cartaz');
    const cats = ['Filmes', 'Séries', 'Animes', 'Doramas'];
    cont.innerHTML = cats.map(c => `
        <h2>${c}</h2>
        <div class="grid">${Array(c==='Filmes'?10:5).fill(0).map(() => `
            <div class="retangulo" onclick="${isAdmin?'editar(this)':''}">+</div>
        `).join('')}</div>
    `).join('');
}

function editar(el) {
    let img = prompt("URL da Imagem:");
    let nome = prompt("Nome:");
    let data = prompt("Data:");
    el.innerHTML = `<img src="${img}" style="width:100%"><p>${nome}</p><small>${data}</small>`;
}

function addVideo() {
    let link = prompt("Link do YouTube:");
    if(link) {
        let id = link.split('v=')[1]?.substring(0,11);
        document.getElementById('lista-videos').innerHTML += `
            <a href="${link}" target="_blank"><img src="https://img.youtube.com/vi/${id}/mqdefault.jpg"></a>`;
    }
}