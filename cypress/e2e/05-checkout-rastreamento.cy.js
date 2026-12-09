/// <reference types="cypress" />
// ============================================================
// PROJETO 5 — CHECKOUT E RASTREAMENTO | QAZANDO Shop
// Gherkin: cypress/e2e/features/05-checkout-rastreamento.feature
// URLs: /checkout-one e /order-tracking
// Observação: nenhum pedido é finalizado de verdade.
// ============================================================
import CartPage from '../pages/CartPage'

describe('Projeto 5 — Checkout e Rastreamento', () => {
  it('deve exibir o formulário de checkout', () => {
    // Abre o checkout
    CartPage.visitarCheckout()

    // Valida o título Checkout
    cy.contains('Checkout').should('be.visible')

    // Valida os campos de faturamento
    cy.contains('Primeiro Nome').should('be.visible')
    cy.contains('E-mail').should('be.visible')
    cy.contains('CEP').should('be.visible')
    cy.contains('Endereço').should('be.visible')

    // Valida o resumo do pedido
    cy.contains('Subtotal: R$ 1.070,00').should('be.visible')
    cy.contains('Total: R$ 1.070,00').should('be.visible')
  })

  it('deve exibir as opções de pagamento e o botão de pedido', () => {
    // Abre o checkout
    CartPage.visitarCheckout()

    // Valida as formas de pagamento exibidas
    cy.contains('Direct Bank Transfer').should('be.visible')
    cy.contains('Cash On Delivery').should('be.visible')
    cy.contains('Paypal').should('be.visible')

    // Valida o botão PLACE ORDER — sem clicar, para não finalizar pedido
    cy.contains('PLACE ORDER').should('be.visible')
  })

  it('deve exibir as etapas do checkout', () => {
    // Abre o checkout
    CartPage.visitarCheckout()

    // Valida as 3 etapas no topo: carrinho, checkout e pedido completo
    cy.contains('Shopping Cart').should('be.visible')
    cy.contains('Checkout').should('be.visible')
    cy.contains('Order Complete').should('be.visible')
  })

  it('deve exibir a tela de rastreamento de pedido', () => {
    // Abre o rastreamento
    CartPage.visitarRastreamento()

    // Valida o título e os campos Order ID e Billing email
    cy.contains('Order Tracking').should('be.visible')
    cy.contains('Order ID').should('be.visible')
    cy.contains('Billing email').should('be.visible')

    // Valida o botão TRACK
    cy.contains('button', 'TRACK').should('be.visible')
  })
})
