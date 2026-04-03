// Login com sucesso

describe('Login',() =>{
    //cenário 2
    it('Login com sucesso.',()=>{
        
        //abro a página de login
        cy.visit("https://automationpratice.com.br/login")    

        // // Insiro o email
        cy.get('#user').type("soldado@gmail.com")        

        // // Coloco a senha
        cy.get('#password').type("123456")
        
        // // Clico em login
        // //cy.get('[name="login"]')
        // cy.get('[name="login"]').click()
        // cy.wait(4000)

        cy.get('#btnLogin').click()

        // //valido se deu certo
        // cy.get('#swal2-title').should('have.text', 'Digitalize receitas e documentos')      
        cy.get('#swal2-title').should('have.text', 'Login realizado')


        // cy.origin('https://rxpopular.dev.cloud.tisaude.com', () => {
        //     cy.contains('Rx Popular').should('be.visible')

            // })       
    })
})

// E-mail inválido
describe('Login',() =>{
    //cenário 2
    it('Email inválido',()=>{
        
        //abro a página de login
        cy.visit("https://automationpratice.com.br/login")    

        // // Insiro o email
        cy.get('#user').type("soldadogmail.com")        

        // // Coloco a senha
        cy.get('#password').type("123456")
        
        // // Clico em login
        // //cy.get('[name="login"]')
        // cy.get('[name="login"]').click()
        cy.wait(3000)

        cy.get('#btnLogin').click()

        // //valido se deu certo
        // cy.get('#swal2-title').should('have.text', 'Digitalize receitas e documentos')      
        cy.get('.invalid_input').should('have.text', 'E-mail inválido.')


        // cy.origin('https://rxpopular.dev.cloud.tisaude.com', () => {
        //     cy.contains('Rx Popular').should('be.visible')

            // })       
    })
})

// Senha inválida
describe('Login',() =>{
    //cenário 2
    it('senha inválida',()=>{
        
        //abro a página de login
        cy.visit("https://automationpratice.com.br/login")    

        // // Insiro o email
        cy.get('#user').type("soldado@gmail.com")        

        // // Coloco a senha
        cy.get('#password').type("     ")
        
        // // Clico em login
        // //cy.get('[name="login"]')
        // cy.get('[name="login"]').click()
        cy.wait(3000)

        cy.get('#btnLogin').click()

        // //valido se deu certo
        // cy.get('#swal2-title').should('have.text', 'Digitalize receitas e documentos')      
        cy.get('.invalid_input').should('have.text', 'Senha inválida.')


        // cy.origin('https://rxpopular.dev.cloud.tisaude.com', () => {
        //     cy.contains('Rx Popular').should('be.visible')

            // })       
    })
})

//Login e senha inválidos
// describe('Login',() =>{
//     //cenário 2
//     it('Email inválido',()=>{
        
//         //abro a página de login
//         cy.visit("https://automationpratice.com.br/login")    

//         // // Insiro o email
//         cy.get('#user').type("soldadogmail.com")        

//         // // Coloco a senha
//         cy.get('#password').type("kkkkkkk")
        
//         // // Clico em login
//         // //cy.get('[name="login"]')
//         // cy.get('[name="login"]').click()
//         cy.wait(4000)

//         cy.get('#btnLogin').click()

//         // //valido se deu certo
//         // cy.get('#swal2-title').should('have.text', 'Digitalize receitas e documentos')      
//         cy.get('.invalid_input').should('have.text', 'E-mail inválido.') && cy.get('.invalid_input').should('have.text', 'Senha inválida.')


//         // cy.origin('https://rxpopular.dev.cloud.tisaude.com', () => {
//         //     cy.contains('Rx Popular').should('be.visible')

//             // })       
//     })
// })