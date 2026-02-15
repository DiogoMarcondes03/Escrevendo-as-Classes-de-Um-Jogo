// Classe que representa um herói de aventura
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }
    
    // Método que realiza o ataque do herói
    atacar() {
        let ataque;
        
        // Define o tipo de ataque baseado no tipo do herói
        switch (this.tipo.toLowerCase()) {
            case "mago":
                ataque = "usou magia";
                break;
            case "guerreiro":
                ataque = "usou espada";
                break;
            case "monge":
                ataque = "usou artes marciais";
                break;
            case "ninja":
                ataque = "usou shuriken";
                break;
            default:
                ataque = "usou ataque desconhecido";
                break;
        }
        
        // Exibe a mensagem de ataque
        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

// Criando instâncias de heróis
console.log("=== AVENTURA DOS HERÓIS ===\n");

const heroi1 = new Heroi("Merlin", 150, "mago");
const heroi2 = new Heroi("Arthur", 35, "guerreiro");
const heroi3 = new Heroi("Bruce", 28, "monge");
const heroi4 = new Heroi("Hattori", 30, "ninja");

// Testando os ataques de cada herói
console.log(`${heroi1.nome}, ${heroi1.idade} anos:`);
heroi1.atacar();

console.log(`\n${heroi2.nome}, ${heroi2.idade} anos:`);
heroi2.atacar();

console.log(`\n${heroi3.nome}, ${heroi3.idade} anos:`);
heroi3.atacar();

console.log(`\n${heroi4.nome}, ${heroi4.idade} anos:`);
heroi4.atacar();

// Exemplo com múltiplos ataques
console.log("\n\n=== BATALHA ÉPICA ===\n");

const heroiDaBatalha = new Heroi("Gandalf", 2000, "mago");
console.log(`${heroiDaBatalha.nome} entra em batalha!`);

for (let i = 1; i <= 3; i++) {
    console.log(`Rodada ${i}:`);
    heroiDaBatalha.atacar();
}