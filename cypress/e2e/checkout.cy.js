describe("Checkout", () => {
  it("Deve finalizar pedido com sucesso", () => {
    cy.cadastro()
    cy.adicionarItemCarrinho()
    cy.realizarCheckout()

    cy.get("#orderPaymentSuccess")
    .contains("Thank you for buying with Advantage")
    .should("be.visible")

  });
});
