describe("Users API", () => {
  let createdId;

  beforeEach(function () {
    cy.fixture("users").then((users) => {
      this.users = users;
    });
  });

  afterEach(() => {
    if (createdId !== undefined) {
      cy.deleteUser(createdId);
      createdId = undefined;
    }
  });

  it("Создаёт пользователя", function () {
    cy.createUser(this.users.newUser).then((response) => {
      createdId = response.body.id;

      expect(response.status).to.eq(200);
      expect(response.body.id).to.be.a("number");
      expect(response.body.firstName).to.eq(this.users.newUser.firstName);
      expect(response.body.surName).to.eq(this.users.newUser.surName);

      cy.getUser(createdId).then((saved) => {
        expect(saved.status).to.eq(200);
        expect(saved.body).to.deep.eq(response.body);
      });
    });
  });

  it("Редактирует пользователя", function () {
    cy.createUser(this.users.newUser).then((created) => {
      createdId = created.body.id;

      cy.updateUser(createdId, this.users.updatedUser).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.id).to.eq(createdId);
        expect(response.body.firstName).to.eq(this.users.updatedUser.firstName);
        expect(response.body.surName).to.eq(this.users.updatedUser.surName);

        cy.getUser(createdId).then((saved) => {
          expect(saved.status).to.eq(200);
          expect(saved.body).to.deep.eq(response.body);
        });
      });
    });
  });

  it("Удаляет пользователя", function () {
    cy.createUser(this.users.newUser).then((created) => {
      const id = created.body.id;

      cy.deleteUser(id).then((response) => {
        expect(response.status).to.eq(200);
      });

      cy.getUsers().then((response) => {
        const ids = response.body.map((user) => user.id);
        expect(ids).to.not.include(id);
      });

      cy.getUser(id).then((response) => {
        // сервис отвечает 400 вместо 404 (см. issue)
        expect(response.status).to.be.oneOf([400, 404]);
      });
    });
  });
});
