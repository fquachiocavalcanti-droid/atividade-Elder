class Pagamento {
    constructor(valor) {
        this.valor = valor;
    }

    processar() {
        throw new Error("Método abstrato!");
    }
}

class CartaoCredito extends Pagamento {
    constructor(valor, parcelamento) {
        super(valor);
        this.parcelamento = parcelamento;
    }

    processar() {
        console.log(`Cartão: R$${this.valor} em ${this.parcelamento}x`);
    }
}

class Pix extends Pagamento {
    constructor(valor, chavePix) {
        super(valor);
        this.chavePix = chavePix;
    }

    processar() {
        console.log(`Pix: R$${this.valor} para ${this.chavePix}`);
    }
}

class Boleto extends Pagamento {
    constructor(valor, codigoDeBarras) {
        super(valor);
        this.codigoDeBarras = codigoDeBarras;
    }

    processar() {
        console.log(`Boleto: R$${this.valor} Código: ${this.codigoDeBarras}`);
    }
}

function processarTodos(pagamentos) {
    pagamentos.forEach(p => p.processar());
}

const pagamentos = [
    new CartaoCredito(1000, 5),
    new Pix(250, "email@gmail.com"),
    new Boleto(500, "123456789")
];

processarTodos(pagamentos);