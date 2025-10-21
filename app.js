import express from 'express';

// Instantiate an express (web) app
const app = express();

const orders = [];

// Define a port number for the app to listen on
const PORT = 3004;

app.use(express.static('public'));

app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res) => {

    res.sendFile(`${import.meta.dirname}/views/home.html`);

});

// Tell the app to listen for requests on the designated port
app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`)
});


// Define an "admin" route
app.get('/admin', (req, res) => {
    
    res.send(orders);
    //res.sendFile(`${import.meta.dirname}/views/admin.html`);
});

app.post('/submit-order', (req, res) => {
    //console.log(req.body);

    // Create a JSON Object to store the data 
    const order = {
    fname: req.body.fname,
    lname: req.body.lname,
    date: req.body.date,
    time: req.body.time,
    };

    // Add order to array
    orders.push(order);
    console.log(orders);

    // Send user to confirmation page
    res.sendFile(`${import.meta.dirname}/views/confirm.html`);
});