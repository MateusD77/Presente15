function fazerLogin() {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;
  const mensagem = document.getElementById("mensagem");

  const loginsValidos = [
    { email: "amordemateus@gmail.com", senha: "teamotanto" },
    { email: "giovanna.dourados22@neves.com", senha: "meuamorneves22" },
  ];

  const loginCorreto = loginsValidos.find(
    (login) => login.email === email && login.senha === senha
  );

  if (loginCorreto) {
    window.location.href = "amor.html";
  } else {
    mensagem.textContent = "E-mail ou senha incorretos 😢";
  }
}

const destino = new Date(
  `${new Date().getFullYear()}-09-16T00:00:00`
).getTime();
const contador = document.getElementById("contador");

function atualizarContagem() {
  const agora = new Date().getTime();
  let distancia = destino - agora;

  if (distancia < 0) {
    const proximoAno = new Date().getFullYear() + 1;
    const novaData = new Date(`${proximoAno}-09-16T00:00:00`).getTime();
    distancia = novaData - agora;
  }

  const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
  const horas = Math.floor(
    (distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

  contador.innerHTML = `🎂 Faltam ${dias} dias, ${horas}h, ${minutos}min e ${segundos}s pro seu aniversário!`;
}

atualizarContagem();
setInterval(atualizarContagem, 1000);
