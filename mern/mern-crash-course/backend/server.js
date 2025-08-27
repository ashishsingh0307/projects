import express from 'express';
// -> express is used for importing all the functions and methods which will support backend functionality 
import dotenv from 'dotenv';
// -> dotenv is used for importing environmental variables, functions and methods which is used for defining global environmental varibales.
import { connectDB } from './config/db.js';
// -> connectDB is the exported variable, which is being imported in this file to use connectDB variable.
import productRoutes from "./routes/product.route.js";
// -> "productRoutes" is our given name for importing routers from "product.route.js" file

dotenv.config();
// 

const app  = express();
const PORT = process.env.PORT || 5000

app.use(express.json()); // It is a middleware which allows us to accept JSON data in the req.body

app.use("/api/products", productRoutes);

app.listen(PORT, () => {
    connectDB();
    console.log("Server started at Port Number: " + PORT);
});

// STEP BY STEP 

/*

=> Step 1 : Installed all the required packages like express, dotenv, mongoose, nodemon
                -> express is used for importing all the functions and methods which will support backend functionality 
                -> dotenv is used for importing environmental variables, functions and methods which is used for defining global environmental varibales.
                -> mongoose is used for importing all the functions and methods used to create, read, edit, delete database
                -> nodemon is used for setting our script in "package.json" file to run our application whenever it is saved.

=> Step 2 : we imported express and and assigned the "express()" method to and app varaible with "const" keyword,
            then we used that app varibale for 2 methods which are ".use" and ".listen", 
            -> ".use" is used for sending and getting data on the particular route.
            -> ".listen" is used for running our server on a particular port.

=> Step 3 : we imported 'dotenv' from "dotenv" package and initialize dotenv so that we can use environmental variables in our application.
            One thing we need to do before importing is that we need to create ".env" file in the root folder.
            we will assign an environmental variable called PORT in the ".env" file which will hold our PORT value which is in this case is 5000.

            PORT=5000 is a dynamic port number which will be used in the current file for defining port in the listen() method.

            we will use "dotenv.config()" to initialize the dotenv methods like config() and 
            then we will assign a PORT variable wtih "proccess.env.PORT || 5000" value which will let us use the PORT value from the ".env" file or "5000" if nothing is defined
            use PORT variable in ".listen" method to define the port on which application will run

=> Step 4 : 

*/