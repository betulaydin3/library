let myLibrary = [];
const library = document.querySelector("#library");
const newBookButton = document.querySelector("#new-book-btn");
const cancelButton = document.querySelector("#cancel-btn");
const dialog = document.querySelector("#book-dialog");
const form = document.querySelector("#book-form");
const titleInput = document.querySelector("#title");
const authorInput = document.querySelector("#author");
const pagesInput = document.querySelector("#pages");
const readInput = document.querySelector("#read");

function Book(title, author, pages, read) {
    this.title = title;
    this.id = crypto.randomUUID();
    this.author = author;
    this.pages = pages;
    this.read = read
}

Book.prototype.toggleRead = function () {
    this.read = !this.read
};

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
        const readBtn = document.createElement("button");
        if (book.read) {
            readBtn.textContent = "Mark as unread";
        } else {
            readBtn.textContent = "Mark as read";
        }
        card.appendChild(readBtn);
        readBtn.addEventListener("click", () => {
            readBtn.textContent = "Mark as unread";
            book.toggleRead();
            displayBooks();
        })
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        card.appendChild(deleteBtn);
        deleteBtn.addEventListener("click", () => {
            myLibrary = myLibrary.filter(b => b.id !== book.id);
            displayBooks()
        })
        card.dataset.id = book.id;
        library.appendChild(card);
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = titleInput.value;
    const author = authorInput.value;
    const pages = Number(pagesInput.value);
    const read = readInput.checked;
    addBookToLibrary(title, author, pages, read);
    displayBooks();
    form.reset();
    dialog.close();
});

newBookButton.addEventListener("click", () => {
    dialog.showModal();
})

cancelButton.addEventListener("click", () => {
    dialog.close()
})
displayBooks();