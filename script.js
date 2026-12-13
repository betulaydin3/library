const myLibrary = [];
const library = document.querySelector("#library");

function Book(title, author, pages, read) {
    this.title = title;
    this.id = crypto.randomUUID();
    this.author = author;
    this.pages = pages;
    this.read = read
}

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);

    myLibrary.push(book);
    console.log(myLibrary);
}
addBookToLibrary("The Midnight Library", "Matt Haig", 288, false);
addBookToLibrary("Atomic Habits", "James Clear", 320, false);

function displayBooks() {
    library.textContent = "";
    for (let i = 0; i < myLibrary.length; i++) {
        const book = myLibrary[i];
        const card = document.createElement("div");
        if (book.read) {
            card.textContent = `${book.title} ${book.author} ${book.pages} Read`
        } else {
            card.textContent = `${book.title} ${book.author} ${book.pages} Not read yet`
        }
        card.dataset.id = book.id;
        library.appendChild(card);
    }
}
displayBooks();