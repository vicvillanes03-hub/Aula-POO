class Produto {
    constructor(nome, preco, descricao) {
        this.nome = nome;
        this.preco = preco;
        this.descricao = descricao;
    }

    apresentar(){
        console.log(`Nome: ${this.nome}, Preço: R$ ${this.preco.toFixed(2)}, Descrição: ${this.descricao}`);
    }
}

var produto1 = new Produto("Celular", 1500, "Celular Android");
var produto2 = new Produto("Fone de Ouvido", 200, "Fone Bluetooth");

produto1.apresentar();
produto2.apresentar();
