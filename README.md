# Library 📚

A small library app built with HTML, CSS and JavaScript as part of The Odin Project's JavaScript course (Organizing Your JavaScript Code).

**Live demo:** [add your GitHub Pages link here]

**Project status: Completed ✅**

## About the project

The goal of this project is to practise object constructors and to keep the data (the books) separate from the way it is displayed on the page.

## Features

- [x] `Book` constructor with a unique id (`crypto.randomUUID()`)
- [x] `addBookToLibrary()` creates a book from its arguments and stores it in an array
- [x] `displayBooks()` renders every book in the array as a card
- [x] "New Book" button that opens a `<dialog>` with a form
- [x] Form submission handled with `event.preventDefault()`
- [x] Remove button on every book, linked to the book through a `data-id` attribute
- [x] Button to toggle the read status, using a method on `Book.prototype`

## Known limitations

- Books are not saved between page reloads (persistent storage was not required for this project).

## Planned improvements

- [ ] Save the library with `localStorage`
- [ ] Improve the layout of the cards
- [ ] Add input validation messages

## Technologies used

- HTML
- CSS
- JavaScript

## What I have learned

- Creating objects with a constructor function and the `new` keyword.
- Sharing one method between all books with `Book.prototype`.
- How `this` refers to the object a method is called on.
- Keeping data (an array of objects) separate from the display (DOM elements).
- Connecting DOM elements to data with a `data-` attribute.
- Handling forms with `preventDefault()` and the `<dialog>` element.
- Why variables with the same name in different places can hide each other.

## Acknowledgements

This project is part of [The Odin Project: Library](https://www.theodinproject.com/lessons/node-path-javascript-library).

## Live version
[betulaydin3.github.io/library](https://betulaydin3.github.io/library/)