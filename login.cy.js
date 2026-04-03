describe('Login', () => {


  const url = "https://automationpratice.com.br/login"

  beforeEach(() => {
    cy.visit(url)
  })

  it('deve logar com sucesso - pt1', () => {
    cy.get('#user').type("soldado@gmail.com")
    cy.get('#password').type("123456")
    cy.get('#btnLogin').click()

    cy.get('#swal2-title')
      .should('be.visible')
      .and('have.text', 'Login realizado')
  })

  it('deve exibir erro ao inserir email inválido', () => {
    cy.get('#user').type("soldadogmail.com")
    cy.get('#password').type("123456")
    cy.get('#btnLogin').click()

    cy.get('.invalid_input')
      .should('be.visible')
      .and('have.text', 'E-mail inválido.')
  })

  it('deve exibir erro ao inserir senha inválida', () => {
    cy.get('#user').type("soldado@gmail.com")
    cy.get('#password').type("     ")
    cy.get('#btnLogin').click()

    cy.get('.invalid_input')
      .should('be.visible')
      .and('have.text', 'Senha inválida.')
  })

})
