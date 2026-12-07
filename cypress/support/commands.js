Cypress.Commands.add("getUsers", () => {
  return cy.request({
    method: "GET",
    url: "/users",
  });
});

Cypress.Commands.add("getUser", (id) => {
  return cy.request({
    method: "GET",
    url: `/users/${id}`,
    failOnStatusCode: false,
  });
});

Cypress.Commands.add("createUser", (user) => {
  return cy.request({
    method: "POST",
    url: "/users",
    body: user,
  });
});

Cypress.Commands.add("updateUser", (id, user) => {
  return cy.request({
    method: "PUT",
    url: `/users/${id}`,
    qs: {
      firstName: user.firstName,
      surName: user.surName,
    },
  });
});

Cypress.Commands.add("deleteUser", (id) => {
  return cy.request({
    method: "DELETE",
    url: `/users/${id}`,
    failOnStatusCode: false,
  });
});
