describe("Favorite books functionality", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.login("test@test.com", "test");
  });

  it("Should add book with favorite flag and check it appears in Favorites", () => {
    const bookData = {
      title: "666",
      description: "666",
      authors: "666",
    };
    cy.addBook(bookData.title, bookData.description, bookData.authors, true);
    cy.contains("Favorites").click();
    cy.get("a.mt-3").last().should("contain", bookData.title);
  });

  it("Should add book without favorite flag and check 'Add to favorite' button appears", () => {
    const bookData = {
      title: "666",
      description: "666",
      authors: "666",
    };
    cy.addBook(bookData.title, bookData.description, bookData.authors, false);
    cy.get("a.mt-3").last().contains("button", "Add to favorite");
    cy.contains("Favorites").click();
    cy.get("a.mt-3").last().should("contain", bookData.title);
  });

  it("Should remove book from favorites and check 'Add to favorite' button reappears", () => {
    const bookData = {
      title: "777",
      description: "Test description",
      authors: "Test author",
    };
    cy.addBook(bookData.title, bookData.description, bookData.authors, true);
    cy.contains("Favorites").click();
    cy.contains("a.mt-3", bookData.title).within(() => {
      cy.contains("button", "Delete from favorite").click();
    });
    cy.contains(bookData.title).should("not.exist");
    cy.contains("Books list").click();
    cy.contains(".card-title.h5", bookData.title)
      .parents("a.mt-3")
      .within(() => {
        cy.contains("button", "Add to favorite").should("be.visible");
      });
  });
});
