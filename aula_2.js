// Exercício 1
// const pessoa = {
//     nome: 'Luiz',
//     idade: 30,
//     solteiro: true,
//     hobbies: ['jogar', 'ler', 'viajar']
// }

// function mostrarInfoPessoa(pessoa){
//     console.log(`Nome: ${pessoa.nome}`);
//     console.log(`Idade: ${pessoa.idade}`);
//     console.log(pessoa.solteiro ? 'Solteiro' : 'Casado');
//     console.log(`Hobbies: ${pessoa.hobbies.join(', ')}`);
//     console.log('Endereço:', pessoa.endereco ? `${pessoa.endereco.rua}, ${pessoa.endereco.numero}, ${pessoa.endereco.cidade} - ${pessoa.endereco.estado}` : 'Endereço não disponível');
// }

// mostrarInfoPessoa(pessoa);
// Exercício 2
// pessoa.endereco = {
//     rua: 'Rua A',
//     numero: 123,
//     cidade: 'São Paulo',
//     estado: 'SP'
// }

// mostrarInfoPessoa(pessoa);

// Exercício 3
// pessoas = [
//     { nome: 'Ana', idade: 25, cidade: 'Rio de Janeiro' },
//     { nome: 'Carlos', idade: 28, cidade: 'Belo Horizonte' },
//     { nome: 'Fernanda', idade: 22, cidade: 'Curitiba' }]

// function mostrarListaPessoas(pessoas) {
//     pessoas.forEach(pessoa => {
//         console.log(`Nome: ${pessoa.nome}, Idade: ${pessoa.idade}, Cidade: ${pessoa.cidade}`);
//     });
// }

// pessoas.push({ nome: 'João', idade: 30, cidade: 'São Paulo' });
// mostrarListaPessoas(pessoas);

// function filtrarPorCidade(pessoas, cidade) {
//     return pessoas.filter(pessoa => pessoa.cidade === cidade);
// }

// Exercício 4
// const calculadora = {}
// calculadora.soma = function(a, b) {
//     return a + b;
// }
// calculadora.subtracao = function(a, b) {
//     return a - b;
// }
// calculadora.multiplicacao = function(a, b) {
//     return a * b;
// }
// calculadora.divisao = function(a, b) {
//     if (b === 0) {
//         return 'Divisão por zero não é permitida';
//     }
//     return a / b;
// }
// calculadora.calcularMedia = function(numeros) {
//     if (numeros.length === 0) return 0;
//     const soma = numeros.reduce((acc, num) => acc + num, 0);
//     return soma / numeros.length;
// }

// Exercício 5
const contaBancaria = {
    titular: 'Maria Souza',
    saldo: 1000,
    depositar: function(valor) {
        if (valor > 0) {
            this.saldo += valor;
            console.log(`Depósito de R$${valor} realizado. Novo saldo: R$${this.saldo}`);
        } else {
            console.log('Valor de depósito inválido');
        }
    },
    sacar: function(valor) {
        if (valor > 0 && valor <= this.saldo) {
            this.saldo -= valor;
            console.log(`Saque de R$${valor} realizado. Novo saldo: R$${this.saldo}`);
        } else {
            console.log('Saldo insuficiente ou valor inválido para saque');
        }
    }
}

const cliente = {
    nome: 'Maria Souza',
    conta: contaBancaria
}

function mostraSaldo(cliente) {
    console.log(`Cliente: ${cliente.nome}, Saldo: R$${cliente.conta.saldo}`);
}