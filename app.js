import express from 'express';

// Instantiate an express (web) app
const app = express();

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
