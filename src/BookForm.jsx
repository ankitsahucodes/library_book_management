import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "./actions";
function BookForm() {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    isbn: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title && formData.author && formData.isbn) {
      //    console.log(formData);
      dispatch(addBook(formData));
      setFormData({
        title: "",
        author: "",
        isbn: "",
      });
    } else {
      alert("Please fill all the fields");
    }
  };

  return (
    <div>
      <h1>Library Management</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          name="title"
          onChange={handleChange}
          value={formData.title}
        />
        <input
          type="text"
          placeholder="Author"
          name="author"
          onChange={handleChange}
          value={formData.author}
        />
        <input
          type="text"
          placeholder="ISBN"
          name="isbn"
          onChange={handleChange}
          value={formData.isbn}
        />
        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}

export default BookForm;
