// Step 1 : Import the express module
const express = require('express'); 

// Step 2 : Create an instance of express
const app = express();  

// body parsing
 app.use(express.json()) 

const studentInfo = [
    {name: 'John Doe',age: 20,grade: 'A',},
    {name: 'Jane Smith',age: 22,grade: 'B',},
    {name: 'David Wilson',age: 23,grade: 'C',}
];
    
app.get('/all-data', function(req, res){
res.json(studentInfo[0]);
});


// Step 3 : Define a route for the root URL
app.get('/', function(req, res){
    res.send('Hello, World! Welcome to Express.js'); 
});


app.get('/about', function(req, res){   
    res.send('This is the about page of our Express.js application'); 
});

app.get('/contact', function(req, res){
    res.send('This is the contact page of our Express.js application'); 
});
// Step 4 : Start the server and listening on port 3000  
app.listen(3000, function(){                   
    console.log('Server is up and running '); 
});

