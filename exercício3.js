class ContaBancaria { 
    constructor(titular, saldo, agencia) {
        this.titular = titular;
        this.saldo = saldo;
        this.agencia = agencia;
    }

    consultarSaldo() {
        console.log(`Titular: ${this.titular} - Saldo: R$ ${this.saldo.toFixed(2)} - Agência: ${this.agencia}`);
    }
}
const conta1 = new ContaBancaria("João", 9000, "001");

conta1.consultarSaldo();