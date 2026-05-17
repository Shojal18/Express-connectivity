const express = require("express");

const app = express();

app.use(express.json());

const users = [
  {
    id: 1,
    name: "Shojal"
  },
  {
    id: 2,
    name: "Bhumika"
  }
];

app.get("/", (req, res) => {
  res.send("Server Running Successfully");
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", (req, res) => {

  const newUser = req.body;

  users.push(newUser);

  res.json({
    message: "User Added Successfully",
    users
  });
});

app.listen(5000, () => {
  console.log("Server Started On Port 5000");
});