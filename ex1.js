class Pessoa {
    constructor(nome, idade, email) {
        this.nome = nome;
        this.idade = idade;
        this.email = email;
    }

    apresentar() {
        console.log(`Nome: ${this.nome} | Idade: ${this.idade} | Email: ${this.email}`);
    }

    fazerAniversario() {
        this.idade++;
    }
}

const pessoa1 = new Pessoa("Felipe", 17, "felipe@email.com");
pessoa1.apresentar();
pessoa1.fazerAniversario();
pessoa1.apresentar();