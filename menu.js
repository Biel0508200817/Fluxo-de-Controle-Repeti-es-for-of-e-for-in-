const menu = 10;

switch (menu) {
    case 1:
        console.log("Exercício 1 selecionado. Executando...");
        exercicio1();
        break;

    case 2:
        console.log("Exercício 2 selecionado. Executando...");
        exercicio2();
        break;

        case 3:
        console.log("Exercício 3 selecionado. Executando...");
        exercicio3();
        break;

        case 4:
        console.log("Exercício 4 selecionado. Executando...");
        exercicio4();
        break;

        case 5:
        console.log("Exercício 5 selecionado. Executando...");
        exercicio5();
        break;

        case 6:
        console.log("Exercício 6 selecionado. Executando...");
        exercicio6();
        break;

        case 7:
        console.log("Exercício 7 selecionado. Executando...");
        exercicio7();
        break;

        case 8:
        console.log("Exercício 8 selecionado. Executando...");
        exercicio8();
        break;

        case 9:
        console.log("Exercício 9 selecionado. Executando...");
        exercicio9();
        break;

        case 10:
        console.log("Exercício 10 selecionado. Executando...");
        exercicio10();
        break;
}

function exercicio1() {
    const nomes = ["Alice", "Bob", "Charlie", "Diana", "Eve"];
    for (const nome of nomes) {
        console.log(nome);
    }
}

function exercicio2() {
    const numeros = [10, 20, 30, 40, 50];
    let soma = 0;

    for (const numero of numeros) {
        soma += numero;
    }

    console.log("Soma total:", soma);
}

function exercicio3() {
    const pessoa = {
        nome: "Alice",
        idade: 30,
        cidade: "São Paulo"
    };

    for (const chave in pessoa) {
        console.log(`${chave}: ${pessoa[chave]}`);
    }
}

function exercicio4() {
    const carro = {
        marca: "Toyota",
        modelo: "Corolla",
        ano: 2020,
        cor: "Prata"
    };

    let contador = 0;
    for (const chave in carro) {
        contador++;
    }
    console.log("Número de propriedades:", contador);
}

function exercicio5() {
    const nomes = ["Alice", "Bob", "Charlie", "Diana", "Eve"];
    let resultado = "";

    for (const nome of nomes) {
        if (resultado) {
            resultado += ", ";
        }
        resultado += nome;
    }

    console.log("Nomes concatenados:", resultado);
}

function exercicio6() {
    const misto = [42, "hello", true, null, undefined];
    for (const elemento of misto) {
        console.log(`Tipo de ${elemento}: ${typeof elemento}`);
    }
}

function exercicio7() {
    const pessoa = {
        nome: "Alice",
        idade: 30,
        cidade: "São Paulo"
    };

    for (const chave in pessoa) {
        if (typeof pessoa[chave] === "number") {
            pessoa[chave]++;
        }
    }

    console.log("Pessoa atualizada:", pessoa);
}

function exercicio8() {
    const pessoa = {
        nome: "Alice",
        idade: 30,
        cidade: "São Paulo"
    };
    const resultado = [];

    for (const chave in pessoa) {
        resultado.push(`${chave}: ${pessoa[chave]}`);
    }

    console.log("Array de strings:", resultado);
}

function exercicio9() {
    const valores = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4];
    const unicos = new Set();

    for (const valor of valores) {
        unicos.add(valor);
    }

    console.log("Número de valores únicos:", unicos.size);
}

        function exercicio10() {
            const frase = "frontend e backend são partes do desenvolvimento web";
    const contagem = {};

    for (const caractere of frase) {
        contagem[caractere] = (contagem[caractere] || 0) + 1;
    }

    console.log("Contagem de caracteres:", contagem);
}