class ContaBancaria {
    #saldo;

    constructor(saldoInicial) {
        this.#saldo = saldoInicial >= 0 ? saldoInicial : 0;
    }

    depositar(valor) {
        if (valor > 0) {
            this.#saldo += valor;
        }
    }

    sacar(valor) {
        if (valor <= this.#saldo) {
            this.#saldo -= valor;
            console.log(`Saque realizado. Saldo: R$${this.#saldo}`);
        } else {
            console.log("Saldo insuficiente!");
        }
    }

    getSaldo() {
        return this.#saldo;
    }

    static converterParaDolarCanadense(reais) {
        const taxa = 0.27; // exemplo
        return reais * taxa;
    }
}

const conta = new ContaBancaria(1000);

conta.depositar(500);
conta.sacar(300);

console.log("Saldo:", conta.getSaldo());

console.log(
    "CAD:",
    ContaBancaria.converterParaDolarCanadense(1000)
);