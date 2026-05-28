# Cadastro de Pessoas Full Stack

Sistema Full Stack para gerenciamento de pessoas, desenvolvido como teste técnico utilizando React, TypeScript, Node.js e SQLite.

## Tecnologias Utilizadas

### Frontend

- React
- TypeScript
- Axios
- React Router DOM
- CSS

### Backend

- Node.js
- Express
- SQLite
- UUID
- CORS

## Funcionalidades

- Cadastro de pessoas
- Listagem de pessoas
- Visualização de detalhes
- Edição de registros
- Exclusão individual
- Exclusão em massa
- Filtros por nome e cidade
- Validação de campos obrigatórios
- Validação de CPF/CNPJ duplicado

## Arquitetura Backend

O backend foi organizado utilizando separação de responsabilidades:

- Routes
- Controllers
- Services
- Repositories
- Config

Fluxo:

Frontend → Routes → Controllers → Services → Repositories → SQLite

## Como executar o projeto

### Backend

Acesse a pasta:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Execute:

```bash
npm run dev
```

Servidor:

```bash
http://localhost:3001
```

### Frontend

Acesse a pasta:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Execute:

```bash
npm run dev
```

Aplicação:

```bash
http://localhost:5173
```

## Funcionalidades Implementadas

- CRUD completo
- Integração Frontend e Backend
- Persistência de dados com SQLite
- Navegação utilizando React Router
- Consumo de API com Axios
- Formulários controlados com React Hooks

## Melhorias Futuras

- Paginação
- Testes automatizados
- Autenticação de usuários
- Layout com biblioteca de componentes
- Deploy em ambiente cloud
