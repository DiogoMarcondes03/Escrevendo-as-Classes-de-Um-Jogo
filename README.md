# ⚔️ Classes de um Jogo - Herói de Aventura

## 📋 Descrição

Projeto desenvolvido como parte do desafio da DIO (Digital Innovation One) que implementa um sistema de classes para representar heróis de uma aventura. O sistema permite criar heróis com diferentes tipos e habilidades de ataque.

## 🎯 Objetivo

Criar uma classe genérica que represente um herói de uma aventura com propriedades específicas e um método de ataque que varia conforme o tipo do herói.

## 🦸 Propriedades do Herói

Cada herói possui as seguintes propriedades:

- **nome**: Nome do herói
- **idade**: Idade do herói
- **tipo**: Classe do herói (guerreiro, mago, monge, ninja)

## ⚔️ Sistema de Ataques

Cada tipo de herói possui um ataque específico:

| Tipo | Ataque |
|------|--------|
| Mago | Usou magia |
| Guerreiro | Usou espada |
| Monge | Usou artes marciais |
| Ninja | Usou shuriken |

## 💻 Tecnologias Utilizadas

- JavaScript
- Programação Orientada a Objetos (POO)
- Node.js (para execução local)

## 🛠️ Conceitos Aplicados

- ✅ Variáveis
- ✅ Operadores
- ✅ Laços de repetição (for)
- ✅ Estruturas de decisão (switch/case)
- ✅ Funções e métodos
- ✅ Classes e Objetos
- ✅ Encapsulamento

## 🚀 Como Executar

1. Clone este repositório
```bash
git clone seu-repositorio.git
```

2. Navegue até o diretório do projeto
```bash
cd classes-jogo-heroi
```

3. Execute o arquivo JavaScript
```bash
node classes_jogo_heroi.js
```

## 📊 Exemplo de Saída

```
=== AVENTURA DOS HERÓIS ===

Merlin, 150 anos:
o mago atacou usando usou magia

Arthur, 35 anos:
o guerreiro atacou usando usou espada

Bruce, 28 anos:
o monge atacou usando usou artes marciais

Hattori, 30 anos:
o ninja atacou usando usou shuriken


=== BATALHA ÉPICA ===

Gandalf entra em batalha!
Rodada 1:
o mago atacou usando usou magia
Rodada 2:
o mago atacou usando usou magia
Rodada 3:
o mago atacou usando usou magia
```

## 📝 Como Usar a Classe

```javascript
// Criando um novo herói
const meuHeroi = new Heroi("Arthas", 30, "guerreiro");

// Executando o ataque
meuHeroi.atacar();
// Saída: o guerreiro atacou usando usou espada

// Criando um mago
const mago = new Heroi("Jaina", 25, "mago");
mago.atacar();
// Saída: o mago atacou usando usou magia
```

## 🎮 Estrutura da Classe

```javascript
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }
    
    atacar() {
        // Lógica de ataque baseada no tipo
    }
}
```

## 🔄 Possíveis Melhorias

- Adicionar sistema de pontos de vida (HP)
- Implementar sistema de defesa
- Criar sistema de níveis e experiência
- Adicionar mais tipos de heróis
- Implementar sistema de equipamentos
- Criar batalhas entre heróis
- Adicionar sistema de habilidades especiais

## 🎓 Aprendizado

Este projeto demonstra:
- Uso de classes em JavaScript
- Encapsulamento de dados e comportamentos
- Uso de estruturas condicionais (switch/case)
- Métodos de instância
- Criação de objetos a partir de classes
- Manipulação de propriedades de objetos

## 👨‍💻 Autor

Desenvolvido como parte do desafio da DIO

## 📄 Licença

Este projeto está sob a licença MIT.

---

⭐ Se este projeto te ajudou, considere dar uma estrela no repositório!

🎮 Divirta-se explorando o mundo dos heróis!