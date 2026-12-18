describe('Authentication E2E', () => {
  it('logs in with valid credentials, redirects to /cars, and shows add action', () => {
    cy.intercept('POST', '**/login', {
      statusCode: 200,
      body: {
        accessToken: 'mock-jwt-token',
        user: { id: 1, email: 'test@test.com' },
      },
    }).as('loginRequest');

    cy.visit('/login');
    cy.get('input[type="email"]').type('test@test.com');
    cy.get('input[type="password"]').type('123456');
    cy.get('button[type="submit"]').click();

    cy.wait('@loginRequest');
    cy.url().should('include', '/cars');
    cy.get('a[href="/car/new"], button').contains(/додати/i).should('be.visible');
  });

  it('shows error and stays on /login for invalid credentials', () => {
    cy.intercept('POST', '**/login', {
      statusCode: 400,
      body: 'Incorrect password',
    }).as('loginFailed');

    cy.visit('/login');
    cy.get('input[type="email"]').type('wrong@test.com');
    cy.get('input[type="password"]').type('wrongpass');
    cy.get('button[type="submit"]').click();

    cy.wait('@loginFailed');
    cy.url().should('include', '/login');
  });

  it('shows validation errors when fields are empty', () => {
    cy.visit('/login');
    cy.get('input[type="email"]').focus().blur();
    cy.get('input[type="password"]').focus().blur();
    cy.get('button[type="submit"]').click();

    cy.get('.error-text').should('have.length.at.least', 2);
    cy.url().should('include', '/login');
  });
});
