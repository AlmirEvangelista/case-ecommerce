# 🛒 Automação do Fluxo de Checkout – E-Commerce

Este projeto contém a automação do fluxo de **checkout completo** do site *Advantage Online Shopping*, utilizando o framework **Cypress**.  
O objetivo é validar o funcionamento do processo de compra de ponta a ponta, incluindo cadastro, carrinho e finalização do pedido.

---

## 🚀 Tecnologias utilizadas

- **Node.js**
- **Cypress 12+**
- **Faker.js** (geração de massa de dados)
- **Mochawesome** (relatório automatizado)
- **JavaScript**

---

## 📁 Estrutura do projeto

```
.github/
  workflows/
    cypress.yml             → Pipeline CI com execução automática no GitHub Actions
cypress/
  e2e/
    checkout.cy.js          → Teste principal
  support/
    commands.js             → Commands customizados
  reports/                  → Relatórios Mochawesome (gerados após execução)

cypress.config.js           → Configuração global do Cypress
package.json                → Dependências e scripts
```

---

## ⚙️ Instalação

### 1️⃣ Clonar o repositório
```bash
git clone https://github.com/AlmirEvangelista/case-ecommerce
cd case-ecommerce
```

### 2️⃣ Instalar dependências
```bash
npm install
```

---

## ▶️ Executando os testes

### 🔹 Abrir a interface do Cypress
```bash
npx cypress open
```

### 🔹 Executar todos os testes em modo headless
```bash
npx cypress run
```
---

## 🤖 Pipeline CI – GitHub Actions

Este projeto possui uma pipeline configurada no GitHub Actions para executar os testes automaticamente em:

- cada **push** no branch `main`
- cada **Pull Request** no branch `main`

A pipeline:

- instala dependências  
- executa o Cypress em modo headless  
- gera o relatório Mochawesome  
- salva o relatório como artefato para download  

O arquivo da pipeline está em:

```
.github/workflows/cypress.yml
```

Isso permite validar o projeto em ambiente limpo, garantindo reprodutibilidade e maior confiabilidade nos testes.

---

## 📊 Relatório – Mochawesome

O projeto está configurado para gerar **somente o arquivo HTML**, localizado em:

```
cypress/reports/mochawesome.html
```

Para gerar o relatório:

```bash
npx cypress run
```

Após a execução, abra:

```
cypress/reports/mochawesome.html
```

Nenhum passo adicional de merge é necessário.

---

## 🧪 Funcionalidades automatizadas

✔ Cadastro de novo usuário  
✔ Adicionar item ao carrinho  
✔ Finalização de pedido via SafePay  
✔ Validação da mensagem de sucesso:  
> *"Thank you for buying with Advantage"*  
✔ Verificações de visibilidade e estabilidade  
✔ Massa dinâmica com Faker  
✔ Estrutura reutilizável via Cypress.Commands  

---

## 📌 Critérios de Sucesso do Teste

O teste é considerado **aprovado** quando o elemento:

```
#orderPaymentSuccess
```

contém a mensagem:

```
Thank you for buying with Advantage
```

confirmando que o pedido foi concluído com sucesso.

---

### ✨ Obrigado por avaliar este projeto!
