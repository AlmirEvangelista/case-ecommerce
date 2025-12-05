import { faker } from "@faker-js/faker"

function gerarSenhaValida() {
  const numero = faker.number.int({ min: 0, max: 99 })
  return `Teste${numero}a`
}

Cypress.Commands.add("cadastro", () => {
  const username = faker.internet.username().slice(0, 15)
  const email = faker.internet.email()
  const password = gerarSenhaValida()

  cy.visit("/")
  cy.get("#menuUser").should("be.visible").click()
  cy.get(".create-new-account").should("be.visible").click()
  cy.get('[name="usernameRegisterPage"]').should("be.visible").type(username)
  cy.get('[name="emailRegisterPage"]').should("be.visible").type(email)
  cy.get('[name="passwordRegisterPage"]').should("be.visible").type(password)
  cy.get('[name="confirm_passwordRegisterPage"]')
    .scrollIntoView()
    .should("be.visible")
    .type(password, { force: true })
  cy.get('[name="i_agree"]').should("be.visible").check()
  cy.get("#register_btn").should("be.enabled").click()
  cy.get("#menuUserLink").contains(username).should("be.visible")
})

Cypress.Commands.add("adicionarItemCarrinho", () => {
  cy.get("#speakersTxt").should("be.visible").click()
  cy.get(".productName")
    .contains("Bose Soundlink Bluetooth Speaker III")
    .should("be.visible")
    .click()
  cy.get('[name="save_to_cart"]').should("be.visible").click()
})

Cypress.Commands.add("realizarCheckout", () => {
  cy.get("#menuCart").should("be.visible").click()
  cy.get("#checkOutButton").should("be.visible").click()
  cy.get("#next_btn").should("be.visible").click()
  cy.get('[name="safepay"]').should("exist").click()
  cy.get('[name="safepay_username"]').should("be.visible").type("user_teste")
  cy.get('[name="safepay_password"]').should("be.visible").type("Teste123")
  cy.get('[name="save_safepay"]').should("be.visible").uncheck()
  cy.get("#pay_now_btn_SAFEPAY").should("be.visible").click()
})
