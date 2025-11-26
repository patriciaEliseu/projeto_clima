# 🌦️ Aplicativo de Clima

Este projeto é uma aplicação web simples que permite ao usuário buscar informações meteorológicas em tempo real de qualquer cidade, utilizando a API [Open-Meteo](https://open-meteo.com/).  
A interface é responsiva e muda o tema entre **dia** e **noite** automaticamente conforme o horário local.

---

## 🚀 Funcionalidades

- Buscar clima atual de qualquer cidade digitada.
- Exibir:
  - Nome da cidade e país
  - Condição climática (texto + ícone)
  - Temperatura atual
  - Data formatada em português
- Ícones de clima com [Weather Icons](https://erikflowers.github.io/weather-icons/).
- Alteração automática do tema (dia/noite).
- Botão de voltar para nova busca.
- Testes automatizados com **Jest** para validar a lógica de busca.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura da aplicação.
- **CSS3**: Estilização e temas dinâmicos (dia/noite).
- **JavaScript (ES6+)**: Lógica de busca e integração com API.
- **Weather Icons**: Biblioteca de ícones meteorológicos.
- **Open-Meteo API**: Fonte dos dados de clima e geolocalização.
- **Jest**: Framework de testes unitários.

---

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

---
⚙️ Como Executar
Clone este repositório:

bash
git clone https://github.com/patriciaEliseu/projeto_clima.git
Acesse a pasta do projeto:

bash
cd projeto-clima

Abra o arquivo index.html em seu navegador.

---

🧪 Testes
Este projeto inclui testes unitários com Jest para validar a função de busca de dados meteorológicos.

Rodando os testes:
Instale as dependências do Jest:

bash
npm install --save-dev jest
Execute os testes:

bash
npm test
Casos de teste cobertos:
Cidade válida retorna dados corretos.

Cidade inexistente retorna erro tratado.

Entrada vazia retorna erro de validação.

Falha da API retorna mensagem adequada.

Cenários adicionais: limite de requisições, timeout de rede, resposta inesperada.

🎨 Demonstração Visual
Tela inicial: campo de busca + botão.

Tela de resultado: cartão com informações do clima e botão de voltar.

Tema dinâmico: fundo azul claro para dia, azul escuro para noite.

---

📌 Observações
O projeto não utiliza backend, apenas chamadas diretas à API.

É necessário estar conectado à internet para obter os dados.

Os ícones são carregados via CDN.

📄 Licença
Este projeto é de uso livre para fins de estudo e aprendizado. Sinta-se à vontade para modificar e melhorar conforme necessário.