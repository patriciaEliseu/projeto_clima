# Projeto Clima do Tempo

<br />

<div align="center"> 
   <img src="https://img.shields.io/badge/HTML-5-orange?style=for-the-badge&logo=html5" alt="HTML Badge" /> 
   <img src="https://img.shields.io/badge/CSS-3-blue?style=for-the-badge&logo=css3&logoColor=white" alt="CSS Badge" /> 
   <img src="https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript Badge" /> 
</div>
Este projeto é uma aplicação web simples que permite ao usuário buscar informações meteorológicas em tempo real de qualquer cidade, utilizando a API [Open-Meteo](https://open-meteo.com/).  
A interface é responsiva e muda o tema entre **dia** e **noite** automaticamente conforme o horário local.

<br />

## Tecnologias Utilizadas

<br />
- **HTML**: Estrutura de conteúdo e marcação do site.
<br />
- **CSS**: Estilização e layout das páginas.
<br />
- **JavaScript**: Funcionalidades e interatividade do site.
<br />
- **Jest**: FrameWork de Testes em JavaScript.
<br />
- **Copilot**: Assistente de inteligência artificial desenvolvido pela Microsoft.
<br />

<br />

## Funcionalidades
<br />
Buscar clima atual de qualquer cidade digitada.
<br />
- Exibir:<br />
  - Nome da cidade e país<br />
  - Condição climática (texto + ícone)<br />
  - Temperatura atual<br />
  - Data formatada em português<br />
- Ícones de clima com [Weather Icons](https://erikflowers.github.io/weather-icons/).<br />
- Alteração automática do tema (dia/noite).<br />
- Botão de voltar para nova busca.<br />
- Testes automatizados com **Jest** para validar a lógica de busca.


## 📂 Estrutura de Pastas

```plaintext
📦 projeto-clima
 ┣ 📂 assets
 ┃ ┗ 📂 js
 ┃   ┗ 📜 app.js
 ┣ 📂 style
 ┃ ┗ 📜 style.css
 ┣ 📜 index.html
 ┣ 📜 app.test.js
 ┗ 📜 README.md

```
<br />

## Executando Localmente

<br />

Para visualizar o projeto localmente, siga as instruções abaixo:

### Pré-requisitos

- [Visual Studio Code](https://code.visualstudio.com/) (ou outro editor de sua preferência)
- Extensão **Live Server** no VSCode

### Passos

1. Clone o repositório:
```bash
git clone https://https://github.com/patriciaEliseu/projeto_clima.git
```
2. Abra o projeto no Visual Studio Code:
```bash
code seu-repositorio
```
3. No VSCode, abra um arquivo HTML do projeto (ex: `index.html`).
4. Clique com o botão direito no editor e selecione **"Open with Live Server"**.  
   - Alternativamente, você pode iniciar o **Live Server** através da barra de status do VSCode.

Isso abrirá o site em seu navegador padrão, e você poderá visualizar e testar as alterações em tempo real.
<br />

## 🧪 Testes<br />
Este projeto inclui testes unitários com Jest para validar a função de busca de dados meteorológicos.

Rodando os testes:<br />
Instale as dependências do Jest:

npm install --save-dev jest<br />
Execute os testes:

npm test<br />
Casos de teste cobertos:<br />
Cidade válida retorna dados corretos.<br />
Cidade inexistente retorna erro tratado.<br />
Entrada vazia retorna erro de validação.<br />
Falha da API retorna mensagem adequada.<br />

Cenários adicionais:<br />
 limite de requisições, timeout de rede, resposta inesperada.
<br />
<br />
## 🎨 Demonstração Visual
Tela inicial: campo de busca + botão.

Tela de resultado: cartão com informações do clima e botão de voltar.

Tema dinâmico: fundo azul claro para dia, azul escuro para noite.
<br />

## Deploy

<br />

Este site está disponível publicamente através do **GitHub Pages**. Você pode acessar a versão online pelo link abaixo:

- [Portfólio](https://seu-usuario.github.io/seu-repositorio)

<br />

## Contribuindo

Contribuições são bem-vindas! Se você tiver sugestões ou melhorias, sinta-se à vontade para abrir um **pull request**.