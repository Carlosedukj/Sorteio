// Acessando o botão.
const buttonDraw = document.getElementById("sorteio")

// Acessando o campo onde será exibido o resultado.
const resultado = document.querySelector("#result")

let numero = 0
let sorteando = false

// Essa função atualiza a interface, onde sera exibido os números do sorteio.
function atualizarInterface() {
  resultado.textContent = numero
}

// Criando o evento do sorteio.
buttonDraw.addEventListener("click", function(){

  // Se já estiver sorteando, não faz nada
  if (sorteando) return

  // Agora informamos que o sorteio começou.
  sorteando = true

  // Aqui desativa o botão enquanto estiver sorteando.
  buttonDraw.disabled = true

  // Aqui muda o nome do botão.
  buttonDraw.textContent = "Sorteando..."

  // SetInterval executa uma função repetidamente
  // Aqui ele gera vários números rapidamente.
  const intervalo = setInterval(function(){

    // Math.random gera número aleatório entre 0 e 1.
    // multiplicamos ele por 10 para ter números de 1 até 10
    // Math.floor remove as casas decimais
    numero = Math.floor(Math.random() * 1000) + 1

    atualizarInterface()

  },100) // executa a cada 100 milissegundos

  // SetTimeout executa uma função após um tempo.
  // aqui estamos dizendo que depois de 3 segundos o sorteio deve parar.
  setTimeout(function(){

    // ClearInterval para o intervalo que estava gerando números.
    clearInterval(intervalo)

    // Aqui mostra que o sorteio terminou
    sorteando = false
    
    // Aqui reativa o botão novamente
    buttonDraw.disabled = false

    // Aqui volta o texto sortear novamente.
    buttonDraw.textContent = "Sortear"

  },3000) // Depois de 3 segundos o botão é habilitado novamente.
})