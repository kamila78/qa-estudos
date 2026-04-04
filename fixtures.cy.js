
/* Importando o arquivo JSON criado na pasta de fixtures, dando o nome de "user".
O require é uma função do Node.js que: 
1. Localiza o arquivo
2. Lê o conteúdo
3. Converte JSON -> JS
4. Retorna esse objeto

Também pode ser utilizado o: import user from '../fixtures/desafio.json'

*/
/// <reference types="cypress" />

const user = require('../fixtures/desafio.json')

describe ('Desafio QA-WEB', () => {

    it('E-mail em branco', () => {
        
        cy.visit('/')
        cy.get('.fa-lock').click()
        cy.get('#user').type(user.name)
        cy.get('#email').type("   ")
        cy.get('#password').type(user.password)

    })

    it('nome em branco', () => {
        
        cy.visit('/')
        cy.get('.fa-lock').click()
        cy.get('#user')
        cy.get('#email').type(user.email)
        cy.get('#password').type(user.password)
        cy.get('#btnRegister').click()
        cy.get('.errorLabel').should('have.text', 'O campo nome deve ser prenchido')

    })

})