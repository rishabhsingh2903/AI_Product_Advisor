require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const app = express();
app.use(morgan("dev"));

app.use(express.json());

const productRoutes = require("./routes/product");

app.use("/Products", productRoutes);

app.listen(process.env.PORT, () => {
  console.log("database running on port 3000");
});
