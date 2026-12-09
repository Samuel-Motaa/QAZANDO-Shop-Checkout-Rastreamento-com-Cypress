# language: pt
Funcionalidade: Checkout e Rastreamento — QAZANDO Shop
  Como comprador
  Quero finalizar a compra e acompanhar o pedido
  Para receber o produto

  Cenário: Exibir o formulário de checkout
    Dado que estou na página de checkout
    Quando a página carrega
    Então devo ver os campos de faturamento: nome, e-mail, telefone, país, estado, cidade, CEP e endereço
    E devo ver o resumo do pedido com subtotal e total
    E devo ver as opções de pagamento

  Cenário: Exibir as etapas do checkout
    Dado que estou na página de checkout
    Quando vejo o topo da página
    Então devo ver as etapas Shopping Cart, Checkout e Order Complete

  Cenário: Exibir a tela de rastreamento de pedido
    Dado que estou na página de rastreamento
    Quando a página carrega
    Então devo ver os campos Order ID e Billing email
    E devo ver o botão TRACK
