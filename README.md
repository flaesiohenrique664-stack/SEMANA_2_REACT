<<<<<<< HEAD
# Biblioteca de componentes UI — React + Tailwind CSS

Projeto desenvolvido para praticar componentização no React e estilização com Tailwind CSS.

## Tecnologias

- React
- Vite
- Tailwind CSS 3
- JavaScript

## Como executar

1. Instale o Node.js.
2. Clone este repositório ou extraia os arquivos.
3. Abra a pasta do projeto no terminal.
4. Instale as dependências:

   ```bash
   npm install
   ```

5. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

6. Para gerar a versão de produção:

   ```bash
   npm run build
   ```

## Componentes criados

- **Button:** recebe `variant` (`primary`, `danger` ou `secondary`).
- **Badge:** recebe `variant` (`success`, `error`, `warning` ou `info`).
- **Input:** recebe propriedades como `label`, `placeholder`, `value`, `onChange` e `error`.
- **Card:** recebe `title`, `description`, `children` e `className`.
- **Alert:** recebe `variant` (`success`, `error` ou `warning`), `title` e `children`.

## Configuração do Tailwind

O arquivo `tailwind.config.js` monitora `index.html` e os arquivos JavaScript/JSX dentro de `src`, conforme solicitado:

```js
content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"]
```

## Reflexão: vantagens e desvantagens do Tailwind CSS

O Tailwind CSS facilita a criação de interfaces porque oferece classes utilitárias prontas, permitindo estilizar os componentes diretamente no JSX. Isso agiliza o desenvolvimento, reduz a necessidade de criar e manter vários arquivos CSS e facilita a padronização visual. Também combina bem com componentes reutilizáveis, pois as classes podem ser ajustadas conforme as props recebidas.

Como desvantagens, o JSX pode ficar com muitas classes e se tornar visualmente carregado. Além disso, é necessário aprender a nomenclatura das classes do Tailwind e configurar corretamente o projeto. Em alguns casos, estilos complexos ou muito específicos podem ficar mais difíceis de organizar do que em arquivos CSS tradicionais.

## Estrutura

```text
src/
├── components/
│   ├── Alert.jsx
│   ├── Badge.jsx
│   ├── Button.jsx
│   ├── Card.jsx
│   └── Input.jsx
├── App.jsx
├── index.css
└── main.jsx
```
=======
# Atividade-react-semana2
>>>>>>> 96031a2740535a363448c9a18c38c80788e82a7e
