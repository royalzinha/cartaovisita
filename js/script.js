const perfilUsuario = {
    nomeCompleto: "Maria Cecília da Rosa",
    cargo: "Desenvolvedora Web Júnior",
    linguagens: ["HTML", "CSS", "JavaScript", "Git"], 
    contato: {
        email: "mariacecilia@exemplo.com",
        github: "https://github.com/SEU_USUARIO"
    },
    ativo: true,
    disponivelFreela: true /* Muda aqui quando não estiver disponível */
};

function atualizarStatusFreela() {
    const badgeElement = document.getElementById('badge-status');
    const estaDisponivel = perfilUsuario.disponivelFreela; 


    if (estaDisponivel) {
        badgeElement.textContent = "Disponível para Freela!";
        badgeElement.classList.add('status-freela-aberto'); 
    } else {
        badgeElement.textContent = "";
        badgeElement.classList.remove('status-freela-aberto');
        badgeElement.classList.add('status-freela-fechado'); 
    }
}


atualizarStatusFreela();

const linguagensQueDomino = perfilUsuario.linguagens; 

console.log("--- Lista de Linguagens ---");

function preencherListaLinguagens() {
    const listaUL = document.getElementById('lista-linguagens');
    
    const linguagens = perfilUsuario.linguagens; 

    for (let i = 0; i < linguagens.length; i++) {
        const linguagemAtual = linguagens[i];

        const novoItemLI = document.createElement('li');

        novoItemLI.textContent = linguagemAtual;

        listaUL.appendChild(novoItemLI);
    }
}

preencherListaLinguagens();


const themeButton = document.getElementById('theme-button');

themeButton.addEventListener('click', function() {
    const body = document.body;
    body.classList.toggle('light-theme');
    console.log("Que faça-se a luz!");
});
    
