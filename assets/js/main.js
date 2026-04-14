const form = document.querySelector('#form');

form.addEventListener('submit', function(evento){
  evento.preventDefault();
  
  const inputPeso = evento.target.querySelector('#ipeso');
  const inputAltura = evento.target.querySelector('#ialtura');

  const peso = Number(inputPeso.value);
  const altura = Number(inputAltura.value);

  if (!peso) {
    mostraResultado('Peso inválido', false);
    return;
  }

  if (!altura) {
    mostraResultado('Altura inválida', false);
    return;
  }

  const imc = getImc(peso, altura);
  const nivelImc = getNivelImc(imc);

  const mensagem = `Seu IMC é ${imc} (${nivelImc}).`


  mostraResultado(mensagem, true); 

});

function getNivelImc (imc) {
  const nivel = ['Abaixo do peso', 'Peso normal', 'Sobrepeso', 'Obesidade graus I e II', 'Obesidade móbida'];

  if (imc > 39.9){
    return nivel[4];
  } 
  if (imc > 29.9){
    return nivel[3];
  }
  if (imc > 24.9){
    return nivel[2];
  }
  if (imc >= 18.5){
    return nivel[1];
  }
  if (imc < 18.5){
    return nivel[0];
  }
}

function getImc(peso, altura){
  const imc = peso / altura ** 2;
  return Number(imc.toFixed(2));
}

function criaParagrafo () {
  const p = document.createElement('p');
  return p;
}

function mostraResultado (mensagem, isValido) {
  const resultado = document.querySelector('#resultado')
  resultado.innerHTML = '';

 const p = document.createElement('p');

  if (isValido) {
    p.classList.add('resultado-certo');
  } else {
    p.classList.add('resultado-erro');
  }

  p.innerHTML = mensagem;
  resultado.appendChild(p);
}