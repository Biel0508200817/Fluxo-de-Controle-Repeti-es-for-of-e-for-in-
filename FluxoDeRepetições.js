// 🟢 Fáceis (4 exercícios)

// 1. **Listar nomes com `for...of`**
//     Crie um array com 5 nomes e use `for...of` para imprimir cada nome no console.
function exercicio1() {
    const nomes = ["Alice", "Bob", "Charlie", "Diana", "Eve"];

    for (const nome of nomes) {
        console.log(nome);
    }
}

// 2. **Somar valores com `for...of`**    
//     Dado um array com números, use `for...of` para somar todos os valores e imprimir o total.
function exercicio2() {
    const numeros = [10, 20, 30, 40, 50];
    let soma = 0;

    for (const numero of numeros) {
        soma += numero;
    }

    console.log("Soma total:", soma);
}

// 3. **Exibir propriedades de um objeto com `for...in`**
//     Crie um objeto `pessoa` com `nome`, `idade` e `cidade`. Use `for...in` para exibir todas as chaves e seus respectivos valores.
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

// 4. **Contar quantas propriedades tem um objeto**
//     Dado um objeto com várias propriedades, use `for...in` para contar quantas propriedades ele possui.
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

// 🟡 Médios (4 exercícios)
// 5. **Concatenar nomes em uma string com `for...of`**
//     Crie um array com nomes e junte todos os nomes em uma única string separada por vírgulas.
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

// 6. **Imprimir tipos de dados de elementos de um array**
//     Dado um array com valores de tipos mistos, use `for...of` para exibir o tipo (`typeof`) de cada valor.
function exercicio6() {
    const misto = [42, "hello", true, null, undefined];
    for (const elemento of misto) {
        console.log(`Tipo de ${elemento}: ${typeof elemento}`);
    }
}

// 7. **Transformar valores de um objeto**
//     Crie um objeto com nomes e idades. Use `for...in` para adicionar 1 ano a cada idade.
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

// 8. **Converter objeto em array de strings**
//     Dado um objeto com pares chave-valor, use `for...in` para criar um array com strings no formato `"chave: valor"`.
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

// 🔴 Difíceis (2 exercícios)

// 9. **Contar quantos valores únicos existem em um array**
//     Dado um array com valores repetidos, use `for...of` com um `Set` para contar quantos valores únicos existem.
function exercicio9() {
    const valores = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4];
    const unicos = new Set();

    for (const valor of valores) {
        unicos.add(valor);
    }

    console.log("Número de valores únicos:", unicos.size);
}

// 10. **Criar um objeto com a contagem de caracteres de uma frase**
//     Peça ao usuário uma frase e use `for...of` para contar quantas vezes cada letra aparece, armazenando isso em um objeto (ex: `{a: 2, b: 1, c: 3}`).
function exercicio10() {
    const frase = prompt("Digite uma frase:");
    const contagem = {};

    for (const caractere of frase) {
        contagem[caractere] = (contagem[caractere] || 0) + 1;
    }

    console.log("Contagem de caracteres:", contagem);
}