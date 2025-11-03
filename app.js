const express = require("express"); 
const cors = require("cors"); 
const app = express(); 

// Middleware
app.use(cors()); 
app.use(express.json()); 

// Import contact routes
const contactsRouter = require("./app/routes/contact.route"); 

// Routes
app.get("/", (req, res) => { 
    res.json({ message: "Welcome to contact book application." }); 
}); 

// Register contact routes
app.use("/api/contacts", contactsRouter); 

module.exports = app;