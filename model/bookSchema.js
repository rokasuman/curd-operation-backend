import mongoose from "mongoose";

//creatin the schema 
const bookSchema  = new mongoose.Schema({
    bookName :{
        type :String,
        required : true
    },
    bookAuthor :{
        type :String,
        required : true
    },
    publishDate :{
        type: Date,

    }
},{timestamps:true});

 const book = mongoose.model("books",bookSchema);
export default book;