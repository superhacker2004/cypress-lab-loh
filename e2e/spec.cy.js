describe('Первый секс', () => {
  it('Заголовок', () => {
    cy.visit('http://localhost:3000')
    cy.get('h1').contains("Первый секс")
  })
})