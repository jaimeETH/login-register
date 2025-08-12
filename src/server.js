const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
const { createUserTable } = require("./models/auth-models");

const jwt = require("jsonwebtoken");

app.use(express.json());
app.use(cookieParser());

// createUserTable()
//   .then(() => console.log("Table has been created"))
//   .catch((error) => {
//     console.log(error);
//   });

app.use("/api/auth", require("./routes/auth-route"));

app.get("/get-token", (req, res) => {
  // const { token } = req.cookies;
  // console.log(token);
  console.log(req.cookies);
});

// app.get("/verify", (req, res) => {
//   jwt.verify(req.cookies.token, "boy-secret-token", (err, decoded) => {
//     if (err) return res.sendStatus(400);

//     console.log("/verify", decoded);
//   });
// });

app.listen(5000, () => {
  console.log("Server is running");
});
