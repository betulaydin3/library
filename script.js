const myLibrary = [];


function Book(title, author, pages) {
    this.title = title;
    this.id = crypto.randomUUID();
    this.author = author;
    this.pages = pages;
}

function addBookToLibrary(title, author, pages) {
    const book = new Book(title, author, pages);

    myLibrary.push(book);
    console.log(myLibrary);
}
addBookToLibrary("The Midnight Library", "Matt Haig", 288);
addBookToLibrary("Atomic Habits", "James Clear", 320);