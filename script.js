const nomeMusica = document.getElementById("nomeMusica");
const nomeBanda = document.getElementById("nome-banda");
const capa = document.getElementById("capa-album");
const musica = document.getElementById("audio");
const play = document.getElementById("play");
const proximo = document.getElementById("proxima");
const antes = document.getElementById("anterior");
const repeat = document.getElementById("repetir");
const progressoAtual = document.getElementById("progresso-atual");

const aleatoria = document.getElementById("aleatorio");

nomeMusica.innerText = "Do I Wanna Know?";
let isPlaying = false;

const DoIWannaKnow = {
    nomeMusica: "Do I Wanna Know?",
    artist: "Arctic Monkeys",
    file: "doIWannaKnow",
    color: "#414141, #000000",
};

const Intencao = {
    nomeMusica: "Intenção",
    artist: "Marília Mendonça",
    file: "intencao",
    color: "#713600, #000000",
};

const Insana = {
    nomeMusica: "Insana",
    artist: "Loubet",
    file: "insana",
    color: "#AA0027, #000000",
};

const playlist = [DoIWannaKnow, Intencao, Insana];
let index = 0;

function tocar() {
    play.classList.remove("bi-play-circle-fill");
    play.classList.add("bi-pause-circle-fill");
    musica.play();
    isPlaying = true;
}
function pausar() {
    play.classList.remove("bi-pause-circle-fill");
    play.classList.add("bi-play-circle-fill");
    musica.pause();
    isPlaying = false;
}

function playOuPause() {
    if (isPlaying == true) {
        pausar();
    } else {
        tocar();
    }
}

function inicializar() {
    capa.src = `./src/${playlist[index].file}.png`;
    musica.src = `./src/${playlist[index].file}.mp3`;
    nomeMusica.innerText = playlist[index].nomeMusica;
    nomeBanda.innerText = playlist[index].artist;
    document.body.style.backgroundImage = `linear-gradient(to bottom, ${playlist[index].color})`;
}

inicializar();

function proxima() {
    index = index + 1;
}

function anterior() {
    if (index == 0) {
        index = playlist.length - 1;
    } else {
        index = index - 1;
    }
    inicializar();
    tocar();
}

function proxima() {
    if (index == playlist.length - 1) {
        index = 0;
    } else {
        index = index + 1;
    }
    inicializar();
    tocar();
}

function aleatorio() {
    let novoIndex;

    do {
        novoIndex = Math.floor(Math.random() * playlist.length);
    } while (novoIndex === index);

    index = novoIndex;
    inicializar();
    tocar();
}

function repetir() {
    if (musica.loop == false) {
        musica.loop = true;
        repeat.classList.remove("bi-repeat");
        repeat.classList.add("bi-repeat-1");
    } else {
        musica.loop = false;
        repeat.classList.remove("bi-repeat-1");
        repeat.classList.add("bi-repeat");
    }
}

function updateBarraProgresso() {
    if (!musica.duration) return;
    const widthBarra = (musica.currentTime / musica.duration) * 100;
    progressoAtual.style.width = `${widthBarra}%`;
}

repeat.addEventListener("click", repetir);
play.addEventListener("click", playOuPause);
musica.addEventListener("timeupdate", updateBarraProgresso);
proximo.addEventListener("click", proxima);
antes.addEventListener("click", anterior);
aleatoria.addEventListener("click", aleatorio);
