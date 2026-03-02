import book from "../model/bookSchema.js";
import Book from "../model/bookSchema.js"; // default export

export const handleBookStoreController = async (req, res) => {
  try {
    const { bookName, bookAuthor, publishDate } = req.body;

    // Validate required fields
    if (!bookName || !bookAuthor ) {
      return res.status(400).json({
        status: 400,
        message: "All fields are required",
      });
    }

    // Create new book
    const newBook = await Book.create({ bookName, bookAuthor, publishDate });

    console.log("Book added:", newBook);

    // Send success response
    res.status(200).json({
      status: 200,
      message: "Book added successfully",
      data: newBook,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: 500,
      message: "Something went wrong",
      error: error.message,
    });
  }
};


export const handleBookListController = async (req, res) => {
  try {
    const booklist = await Book.find({});

    return res.status(200).json({
      success: true,
      message: "All books have been fetched successfully",
      totalCount: booklist.length,
      bookList: booklist
    });

  } catch (error) {
    console.error("Error fetching book list:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
// for deleting the book 
export const handleOnDelete = async(req,res) =>{
  const body = req.body;
  try {
    const deleted = await book.deleteOne({_id:body._id})
    console.log("deleted", deleted)

    if(deleted.acknowledged){
      return res.json({
      success: true,
      message: " books has been deleted successfully",
      })
    }
  } catch (error) {
    console.log(error)
  }
}

