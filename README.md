# 🎮 GameStack API - My Gaming Library

![NodeJS](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)

Esta é uma API RESTful completa desenvolvida para gerenciar coleções de jogos. O projeto foi criado para demonstrar meus conhecimentos em desenvolvimento **Back-end**, focando em organização de código, segurança e uma experiência de usuário (desenvolvedor) fluida.

Tenho 16 anos e este projeto representa minha evolução constante no ecossistema JavaScript.

## 🚀 O que esta API faz?

- **Gestão de Inventário (CRUD):** Registro completo de títulos, plataformas e avaliações.
- **Busca Avançada:** Localização de jogos por nome através de **Expressões Regulares (Regex)**, permitindo buscas flexíveis.
- **Ranking Dinâmico:** Ordenação de jogos por nota, do melhor para o pior.
- **Arquitetura de Erros:** Sistema de **Middleware Global** que intercepta falhas (como IDs inválidos ou falta de campos obrigatórios) e retorna respostas claras em JSON.
- **Segurança de Dados:** Uso de variáveis de ambiente para proteção de credenciais de banco de dados.

## 🛠️ Tecnologias e Conceitos

- **Node.js & Express:** Core da aplicação e roteamento.
- **Mongoose (ODM):** Modelagem de dados e comunicação com o MongoDB Atlas.
- **Middleware Pattern:** Centralização da lógica de erros para um código mais limpo e fácil de manter (DRY).
- **Git & Dotenv:** Versionamento profissional e proteção de informações sensíveis.

## 📁 Organização do Código

```text
├── src/
│   ├── controllers/   # Métodos que controlam a lógica (CRUD)
│   ├── middlewares/   # O "segurança" da API (Tratamento de Erros)
│   ├── models/        # Definição de como o jogo é salvo no banco
│   ├── routes/        # Endpoints da aplicação
│   └── app.js         # Configuração e integração de middlewares
├── .env               # Chaves secretas (não inclusas no repositório)
└── server.js          # Onde o servidor "ganha vida"