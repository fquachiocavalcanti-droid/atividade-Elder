class Endereco {
    constructor(rua, cidade, cep) {
        this.rua = rua;
        this.cidade = cidade;
        this.cep = cep;
    }
}

class Contato {
    constructor(telefone, email) {
        this.telefone = telefone;
        this.email = email;
    }
}

class PerfilUsuario {
    constructor(nome, endereco, contato) {
        this.nome = nome;
        this.endereco = endereco;
        this.contato = contato;
    }

    exibirPerfil() {
        console.log(`
Nome: ${this.nome}
Rua: ${this.endereco.rua}
Cidade: ${this.endereco.cidade}
CEP: ${this.endereco.cep}
Telefone: ${this.contato.telefone}
Email: ${this.contato.email}
        `);
    }
}

const end = new Endereco("Rua A", "Campo Grande", "79000-000");
const cont = new Contato("67999999999", "teste@email.com");
const perfil = new PerfilUsuario("Pedro", end, cont);

perfil.exibirPerfil();