const books = [
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { title: "To Kill a Mockingbird", author: "Harper Lee" },
    { title: "1984", author: "George Orwell" },
    { title: "Pride and Prejudice", author: "Jane Austen" },
    { title: "Moby Dick", author: "Herman Melville" }
];

function searchBook() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const bookList = document.getElementById("bookList");

    bookList.innerHTML = "";

    const filteredBooks = books.filter(
        book =>
            book.title.toLowerCase().includes(input) ||
            book.author.toLowerCase().includes(input)
    );

    if (filteredBooks.length === 0) {
        bookList.innerHTML = "<li>No books found.</li>";
    } else {
        filteredBooks.forEach(book => {
            const li = document.createElement("li");
            li.textContent = `${book.title} by ${book.author}`;
            bookList.appendChild(li);
        });
    }
}
