const express = require("express");
const cors = require("cors");

const pessoaRoutes = require("./routes/pessoaRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(pessoaRoutes);

module.exports = app;