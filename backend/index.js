const routeRouter = require("./routes/index.js");
const cors = require('cors');
const express = require("express");

const app = express();


app.use(cors());
app.use(express.json());


app.use('/api/v1', routeRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, function () {
    console.log(`Server running on port ${PORT}`)
})


