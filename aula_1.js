// Exercício 1
livro = {};
livro.titulo = "Aprendendo JavaScript";
livro.autor = "João Silva";
livro.anoPublicacao = 2023;
livro.genero = "Tecnologia";

// console.log(livro);

// Exercício 2 e 3
anoAtual = new Date().getFullYear();
livro.idade = anoAtual - livro.anoPublicacao;

mostrarDetalhe = `Título: ${livro['titulo']}\nAutor: ${livro['autor']}\nAno de Publicação: ${livro['anoPublicacao']}\nGênero: ${livro['genero']}\nIdade do Livro: ${livro['idade']} anos`;
console.log(mostrarDetalhe);

// Exercício 4
livro.avaliacao = null;
if (livro.avaliacao === null) {
    livro.avaliacao = 5;
}

// Exercício 5
livro.genero = "Aventura";

// Exercício 6
delete livro.avaliacao;