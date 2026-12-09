# QAZANDO Shop — Checkout e Rastreamento com Cypress

Automação E2E do checkout e do rastreamento de pedido do QAZANDO Shop com Cypress. Valida os campos de faturamento, o resumo do pedido, as opções de pagamento e as etapas do checkout, além da tela de Order Tracking com Order ID e Billing email. Nenhum pedido é finalizado de verdade. Cenários em Gherkin.

Site: https://www.automationpratice.com.br/checkout-one e https://www.automationpratice.com.br/order-tracking

## Cenários (Gherkin)

Ver `cypress/e2e/features/05-checkout-rastreamento.feature`

- Exibir o formulário de checkout
- Exibir as etapas do checkout
- Exibir a tela de rastreamento de pedido

## Como rodar

```bash
npm install
npx cypress open
# ou
npx cypress run --spec "cypress/e2e/05-checkout-rastreamento.cy.js"
```

## Estrutura

```
.
├── cypress.config.js
├── package.json
└── cypress/
    ├── e2e/
    │   ├── 05-checkout-rastreamento.cy.js
    │   └── features/
    │       └── 05-checkout-rastreamento.feature
    ├── pages/
    │   └── CartPage.js
    └── support/
        ├── commands.js
        └── e2e.js
```

## Tecnologias

- Cypress 13+
- JavaScript
- Page Object + Gherkin
