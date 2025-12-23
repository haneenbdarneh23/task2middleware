const express = require("express");
const app = express();
const PORT = 3000;


app.use((req, res, next) => {
  if (req.method === "GET") {
    const time = new Date().toLocaleString();
    console.log(
      `Method: ${req.method}, Path: ${req.path}, Query: ${JSON.stringify(
        req.query
      )}, Time: ${time}`
    );
  }
  next();
});


const adminMiddleware = (req, res, next) => {
  if (req.query.user !== "admin") {
    return res.status(403).send("Access Denied");
  }
  next();
};


app.get("/", (req, res) => {
  res.send("welcom to the home page!");
});

app.get("/admin", adminMiddleware, (req, res) => {
  res.send("welcom to the admin page!");
});

app.get("/public", (req, res) => {
  res.send("this is a public page.");
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
