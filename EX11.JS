class Livro {
    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
    }

    toString() {
        return `Livro: ${this.titulo} - Autor: ${this.autor}`;
    }
}

class Filme {
    constructor(nome, diretor) {
        this.nome = nome;
        this.diretor = diretor;
    }

    toString() {
        return `Filme: ${this.nome} - Diretor: ${this.diretor}`;
    }
}

class Musica {
    constructor(nome, cantor) {
        this.nome = nome;
        this.cantor = cantor;
    }

    toString() {
        return `Música: ${this.nome} - Cantor: ${this.cantor}`;
    }
}

const itens = [
    new Livro("Dom Casmurro", "Machado de Assis"),
    new Filme("Interestelar", "Christopher Nolan"),
    new Musica("Shape of You", "Ed Sheeran")
];

itens.forEach(item => console.log(item.toString()));