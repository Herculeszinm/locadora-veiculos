# Sistema de Locação de Veículos

## Informações do Projeto

**Aluno:** Hercules Rezende Assunção  
**Curso:** Ciências da Computação  
**Projeto:** Sistema de Locação de Veículos  
**Disciplina:** Trabalho acadêmico — N2

## Descrição

Sistema web desenvolvido para gerenciar uma locadora de veículos, permitindo administrar cadastros, locações, contratos, vistorias, manutenções, pagamentos e notas fiscais.

O projeto foi desenvolvido utilizando React e TypeScript, com uma API simulada pelo JSON Server para persistência dos dados.

## Tecnologias Utilizadas

- React
- TypeScript
- Vite
- Bootstrap e Bootstrap Icons
- Axios
- React Router
- JSON Server
- Node.js e npm

## Funcionalidades

- Cadastro, consulta, edição e exclusão de marcas.
- Gerenciamento de categorias e modelos de veículos.
- Cadastro e gerenciamento de veículos.
- Cadastro de clientes.
- Registro e acompanhamento de manutenções.
- Abertura e gerenciamento de locações.
- Cálculo de valores de locação.
- Geração de contratos.
- Vistorias de retirada e devolução.
- Registro de pagamentos.
- Emissão e consulta de notas fiscais.
- Filtros e consulta detalhada das locações.
- Controle de disponibilidade dos veículos.
- Validações de regras de negócio.

## Como Executar o Projeto

### Pré-requisitos

- Node.js e npm instalados.
- Terminal PowerShell ou equivalente.

### 1. Instalar as dependências

Abra um terminal na pasta do projeto:

```bash
npm install
```

### 2. Iniciar a API simulada

Em um terminal, execute:

```bash
npm run server
```

O JSON Server utilizará a porta 3001.

### 3. Iniciar a aplicação

Abra outro terminal na mesma pasta e execute:

```bash
npm run dev
```

Acesse no navegador:

http://localhost:5173

**Importante:** mantenha os dois terminais funcionando enquanto utiliza o sistema.

## Verificação do Projeto

Para verificar possíveis problemas de código:

```bash
npm run lint
```

Para compilar a versão de produção:

```bash
npm run build
```

## Organização do Código

- `src/components`: componentes reutilizáveis da interface.
- `src/models`: interfaces e tipos TypeScript.
- `src/pages`: páginas e funcionalidades do sistema.
- `src/service`: serviços responsáveis pela comunicação com a API.
- `db.json`: banco de dados simulado pelo JSON Server.


## Capturas de Tela

### Cadastro de Marcas
![Tela de Marcas](screenshots/marcas.png)

### Cadastro de Categorias
![Tela de Categorias](screenshots/categorias.png)

### Cadastro de Modelos
![Tela de Modelos](screenshots/modelos.png)

### Cadastro de Veículos
![Tela de Veículos](screenshots/veiculos.png)

### Cadastro de Clientes
![Tela de Clientes](screenshots/clientes.png)

### Gerenciamento de Locações
![Tela de Locações](<screenshots/locaçoes.png>)

### Manutenções
![Tela de Manutenções](<screenshots/manutençoes.png>)

### Vistorias e Devoluções
![Tela de Vistorias e Devoluções](<screenshots/vistorias e devoluçoes.png>)

### Pagamentos
![Tela de Pagamentos](screenshots/pagamentos.png)

### Notas Fiscais
![Tela de Notas Fiscais](<screenshots/notas fiscais.png>)


## Repositório

https://github.com/Herculeszinm/locadora-veiculos

## Considerações Finais

O sistema foi desenvolvido como atividade acadêmica, aplicando conceitos de desenvolvimento web, componentização, programação com TypeScript, integração com APIs REST e implementação de regras de negócio para uma locadora de veículos.