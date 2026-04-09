const express = require("express");
const app = express();

app.use(express.json());

let reviews = [];

// ADD
app.post("/add", (req, res) => {
  reviews.push(req.body);
  res.send("Review Added");
});

// VIEW
app.get("/", (req, res) => {
  res.json(reviews);
});

// EDIT
app.put("/edit/:index", (req, res) => {
  reviews[req.params.index] = req.body;
  res.send("Review Updated");
});

// DELETE
app.delete("/delete/:index", (req, res) => {
  reviews.splice(req.params.index, 1);
  res.send("Review Deleted");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});