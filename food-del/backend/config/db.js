import mongoose from "mongoose";

export const  connectDB = async () =>{

    await mongoose.connect('mongodb+srv://NAGARAJ:Nagaraj06hospet@cluster0.9ygama5.mongodb.net/digi-dine').then(()=>console.log("DB Connected"));
   
}


// add your mongoDB connection string above.
// Do not use '@' symbol in your databse user's password else it will show an error.
//mongodb+srv://KISHORE:BALLARI@cluster0.iaz4bdk.mongodb.net/food-del