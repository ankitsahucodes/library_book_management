import { useDispatch, useSelector } from "react-redux";
import { removeBook } from "./actions";

function LibSummary() {
  const dispatch = useDispatch();
  const bookArray = useSelector((state) => state.books);

  return (
    <div>
      <h2>Library Summary</h2>
      <p>Total Books: {bookArray.length}</p>
      <ul>
        {bookArray.map((book) => (
          <li key={book.isbn}>
            {book.title} by {book.author} (ISBN: {book.isbn}){" "}
            <button onClick={() => dispatch(removeBook(book.isbn))}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LibSummary;
