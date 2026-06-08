// 1. Cálculo do Volume do Cilindro
function calcularCilindro() {
    const raio = parseFloat(document.getElementById('raio').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const divResultado = document.getElementById('res-cilindro');

    if (isNaN(raio) || isNaN(altura) || raio <= 0 || altura <= 0) {
        divResultado.innerHTML = "⚠️ Por favor, insira valores válidos e maiores que zero.";
        return;
    }

    const volume = Math.PI * Math.pow(raio, 2) * altura;
    divResultado.innerHTML = `Resultado: V = ${volume.toFixed(2)} unidades³`;
}

// 2. Cálculo do Teorema de Pitágoras (Hipotenusa)
function calcularPitagoras() {
    const a = parseFloat(document.getElementById('catetoA').value);
    const b = parseFloat(document.getElementById('catetoB').value);
    const divResultado = document.getElementById('res-pitagoras');

    if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
        divResultado.innerHTML = "⚠️ Por favor, insira valores válidos para os catetos.";
        return;
    }

    const hipotenusa = Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));
    divResultado.innerHTML = `Resultado: Hipotenusa (c) = ${hipotenusa.toFixed(2)}`;
}

// 3. Cálculo da Raiz da Função de 1º Grau
function calcularRaiz() {
    const a = parseFloat(document.getElementById('coefA').value);
    const b = parseFloat(document.getElementById('coefB').value);
    const divResultado = document.getElementById('res-raiz');

    if (isNaN(a) || isNaN(b)) {
        divResultado.innerHTML = "⚠️ Por favor, preencha ambos os coeficientes.";
        return;
    }

    if (a === 0) {
        divResultado.innerHTML = "⚠️ O coeficiente 'a' não pode ser 0 em uma função de 1º grau.";
        return;
    }

    // ax + b = 0  ->  ax = -b  ->  x = -b / a
    const raiz = -b / a;
    divResultado.innerHTML = `Resultado: x = ${raiz.toFixed(2)}`;
}