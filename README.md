# Jogo da Velha — React (tic-tac-toe-react)

Aplicação React para dois jogadores, desenvolvida como revisão da **Lista de Exercícios 1** da disciplina **Frontend Frameworks**.

**Estudante:** Ericlys Severino

## Funcionalidades

- Tabuleiro 3 × 3 com todas as casas iniciando vazias.
- X inicia; a vez alterna entre X e O após cada jogada válida.
- Exibe quem joga em seguida (`Próximo jogador: X`).
- Bloqueio de casas já ocupadas (jogada inválida não altera o tabuleiro nem a vez).
- Identificação das 8 combinações de vitória (3 linhas, 3 colunas, 2 diagonais) com a mensagem `Vencedor: X`.
- Identificação de empate (`Empate`).
- Bloqueio de jogadas após o fim da partida.
- Botão **Novo Jogo**: limpa o tabuleiro, reinicia com X e remove a mensagem anterior.

## Tecnologias utilizadas

- React 18
- JavaScript (ES modules) e JSX
- Vite
- CSS

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior) e npm instalados.

## Como instalar e executar

```bash
npm install
npm run dev
```

Abra no navegador o endereço informado pelo Vite (normalmente `http://localhost:5173`).

Para gerar a versão de produção:

```bash
npm run build
```

## Estrutura do projeto

```text
tic-tac-toe-react/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── .gitignore
└── src/
    ├── App.jsx
    ├── App.css
    ├── main.jsx
    ├── components/
    │   ├── Board/
    │   │   ├── Board.jsx
    │   │   └── Board.css
    │   └── Square/
    │       ├── Square.jsx
    │       └── Square.css
    └── utils/
        └── game.js
```

## Conceitos de React praticados

- Componentização: `Board` controla o estado e as regras; `Square` recebe por props o valor e a função de clique.
- JSX e composição de componentes.
- Estado com `useState` (tabuleiro e jogador da vez) no componente `Board`.
- Eventos React com `onClick`.
- Imutabilidade: o array do estado é copiado com `slice()` antes de ser alterado.
- Renderização de listas com `map` e uso de `key`.
- Renderização condicional da mensagem de status.
