const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const userModel = require("./models/user");
const user = require("./models/user");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/read", async (req, res) => {
  let users = await userModel.find();
  res.render("read", { users });
});

app.post("/create", async (req, res) => {
  let { name, email, image } = req.body;
  let createdUser = await userModel.create({
    name,
    email,
    image,
  });
  res.redirect("/read");
});

//DELETE
app.get("/delete/:id", async (req, res) => {
  let deleteduser = await userModel.findOneAndDelete({ _id: req.params.id });
  res.redirect("/read");
});

app.get("/edit/:userId", async (req, res) => {
  let user = await userModel.findOne({ _id: req.params.userId });
  res.render("edit", { user });
});

app.post("/update/:id", async (req, res) => {
  let { name, email, image } = req.body;
  let updateUser = await userModel.findOneAndUpdate(
    { _id: req.params.id },
    { image, name, email },
    { new: true },
  );

  res.redirect("/read");
});

app.listen(port, () => {
  console.log("Server is running on port", port);
});
