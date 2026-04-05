export const addBook = (bookData) => {
  return {
    type: "ADD_BOOK",
    payload: bookData,
  };
};

export const removeBook = (isbn) => {
  return {
    type: "REMOVE_BOOK",
    payload: isbn,
  };
};
