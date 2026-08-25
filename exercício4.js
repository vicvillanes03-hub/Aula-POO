class Aluno {
    constructor(nome, idade, matricula) {
        this.nome = nome;
        this.idade = idade;
        this.matricula = matricula;
    }

    apresentar() {
        console.log(`Aluno: ${this.nome} - Idade: ${this.idade} - Matrícula: ${this.matricula}`);
    }
}

    const alunos = [
    new Aluno("Maria", 16, "001"),
    new Aluno("Rafa", 16, "002"),
    new Aluno("Zucare", 16, "003")
];

alunos.forEach(aluno => {
    aluno.apresentar();
});