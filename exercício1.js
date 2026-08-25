class Pessoa {
    constructor(nome, idade, profissao) {
        this.nome = nome;
        this.idade = idade;
        this.profissao = profissao;
    }

    apresentar(){
        console.log(`Olá, meu nome é ${this.nome}, tenho ${this.idade} anos e sou ${this.profissao}`);
    }
}

var pessoa1 = new Pessoa("Rafael", 20, "Engenheiro");
var pessoa2 = new Pessoa("Carla", 25, "Médica");
var pessoa3 = new Pessoa("Lucas", 30, "Professor");

pessoa1.apresentar();
pessoa2.apresentar();
pessoa3.apresentar();
