const express = require('express');
const cors = require('cors');

//* creating app with express
const app = express();
// use cors as a middleware
app.use(cors())
//* defining port 
const port = process.env.PORT || 5000;

app.use(express.json());

// testing my server
app.get('/', (req, res) => {
    res.send("Hello world from my server")
})

app.listen(port, () => {
    console.log(`Started my server at port ${port}`)
})

