import React, { useState } from "react";

function App() {
  const [isbn, setIsbn] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [books, setBooks] = useState([]);
  const [showTable, setShowTable] = useState(false);

  const handleAddBook = (e) => {
    e.preventDefault();

    if (!isbn || !title || !author || !price) {
      alert("All fields are required!");
      return;
    }

    const newBook = { isbn, title, author, price };
    setBooks([...books, newBook]);

    setIsbn("");
    setTitle("");
    setAuthor("");
    setPrice("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Bookstore Management</h1>

      {!showTable ? (
        <>
          <form onSubmit={handleAddBook}>
            <input
              type="text"
              placeholder="ISBN"
              value={isbn}
              onChange={(e) => setIsbn(e.target.value)}
            />
            <br /><br />

            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <br /><br />

            <input
              type="text"
              placeholder="Author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
            <br /><br />

            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
            <br /><br />

            <button type="submit">Add Book</button>
          </form>

          <br />

          <button onClick={() => setShowTable(true)}>
            View Books
          </button>
        </>
      ) : (
        <>
          <h2>Book List</h2>

          <table border="1" align="center" cellPadding="10">
            <thead>
              <tr>
                <th>ISBN</th>
                <th>Title</th>
                <th>Author</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book, index) => (
                <tr key={index}>
                  <td>{book.isbn}</td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.price}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <br />

          <button onClick={() => setShowTable(false)}>
            Back
          </button>
        </>
      )}
    </div>
  );
}

export default App; 