const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require('method-override');

app.use(methodOverride('_method'))

app.set("view engine", "ejs");

app.set("views", path.join(__dirname, "/views"));
app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let user = [
  {
    id: uuidv4(),
    name: "Love Babbar",
    email: "lovebabbar321@gmail.com",
  },
  {
    id: uuidv4(),
    name: "Raj striver",
    email: "striver@gmail.com",
  },
  {
    id: uuidv4(),
    name: "Lakshay Kumar",
    email: "lakshay@gmail.com",
  },
];

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

// saari posts nazar aayegi
app.get("/", (req, res) => {
  res.render("home.ejs", { user });
});

// form to create new post
app.get("/view/add", (req, res) => {
  res.render("form.ejs");
});

// form ne data home route ko diya and home route ne array me store krke render kr diya
app.post("/", (req, res) => {
  console.log(req.body);
  let { name, email } = req.body;
  let id = uuidv4();
  user.push({ id, name, email });
  res.redirect("/");
});

// edit form khulega with filled data
app.get("/view/:id/edit", (req, res) => {
  let { id } = req.params;
  let data = user.find((p) => p.id === id);
  res.render("edit.ejs", { data });
});

// updated data array me store hoga aur render hoga
app.patch("/:id", (req, res) => {
  let { id } = req.params;
  let data = user.find((p) => p.id === id);
  let m = data.id;
  console.log(typeof(m));
  let name = req.body.name;
  let email = req.body.email;
  data.name = name;
  data.email = email;
  res.redirect("/");
})

// post ko delete krne ke liye
app.delete("/:id", (req, res) => {
  let { id } = req.params;
  user = user.filter((p) => p.id !== id);
  res.redirect("/");

})

// sirf ek particular post nazar aayegi jispe user ne click kiya hoga dekhne k liye
app.get("/view/:id", (req, res) => {
  let { id } = req.params;
  let data = user.find((p) => p.id === id);
  res.render("view.ejs", { data });
});




 