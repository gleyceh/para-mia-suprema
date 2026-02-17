function mensagemSaudade() {
  document.getElementById("mensagem").innerText =
  "Não tenha saudades que eu logo logo chega, uma hora... mas irei chega⏳"
    "Eu sei que a saudade aperta, mas eu tô pensando em você agora mesmo 💖";
}

function mensagemAmor() {
  const recadinhos = [
    "Você é a melhor parte do meu dia sua ratinha",
    "Se eu pudesse, te colocava no bolso pra levar comigo só pra mim não está só ocm a Fernanda😭❤️",
    "Não fique triste que eu volto",
    "Mesmo longe, saiba que penso em você e que eu poderia está jogando com você",
    "Se ver horas iguais saiba que é eu pensando em você pq sou gay, tipo MUITO gay",
    "Sinto que você estrá vendo horas iguais por eu está querendo está falando com você",
    "Eiii gatita, não fique mal humorada, tá bom? 😔",
  ];

  const random = Math.floor(Math.random() * recadinhos.length);
  document.getElementById("mensagem").innerText = recadinhos[random];
}

function mensagemSurpresa() {
  document.getElementById("mensagem").innerText =
    "Se você chegou até aqui, é porque eu sou gay ou você é gay?🤔😁"
}

function mensagemDormir() {
  document.getElementById("mensagem").innerText =
    "Boa noite, Dorme pensando que amanhã a gente se fala de novo 💖🌙";
}
