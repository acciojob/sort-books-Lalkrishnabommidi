
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import "./../styles/App.css";

const App = () => {
  const dispatch = useDispatch();

  const { books, sortBy, order, loading, error } = useSelector(
    (state) => state
  );

  useEffect(() => {
    const fetchBooks = async () => {
      dispatch({ type: "FETCH_BOOKS_REQUEST" });

      try {
        const response = await fetch(
          `https://api.nytimes.com/svc/books/v3/lists/current/hardcover-fiction.json?api-key=${process.env.REACT_APP_NYT_API_KEY}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        const data = await response.json();

        dispatch({
          type: "FETCH_BOOKS_SUCCESS",
          payload: data.results.books
        });
      } catch (err) {
        dispatch({
          type: "FETCH_BOOKS_FAILURE",
          payload: err.message
        });
      }
    };

    fetchBooks();
  }, [dispatch]);

  const sortedBooks = [...books].sort((a, b) => {
    const valueA = (a[sortBy] || "").toLowerCase();
    const valueB = (b[sortBy] || "").toLowerCase();

    return order === "asc"
      ? valueA.localeCompare(valueB)
      : valueB.localeCompare(valueA);
  });

  return (
    <div>
      {/* Do not remove the main div */}

      <h1>Book Sorting App</h1>

      <select
        value={sortBy}
        onChange={(e) =>
          dispatch({
            type: "SET_SORT_BY",
            payload: e.target.value
          })
        }
      >
        <option value="title">Title</option>
        <option value="author">Author</option>
        <option value="publisher">Publisher</option>
      </select>

      <select
        value={order}
        onChange={(e) =>
          dispatch({
            type: "SET_ORDER",
            payload: e.target.value
          })
        }
      >
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>

      {loading && <p>Loading books...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Publisher</th>
              <th>ISBN</th>
            </tr>
          </thead>

          <tbody>
            {sortedBooks.map((book, index) => (
              <tr key={book.primary_isbn13 || index}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.publisher}</td>
                <td>{book.primary_isbn13}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default App;
