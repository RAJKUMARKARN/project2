const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const userModel = require("./models/user");

const app = express();
const port = 3000;

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/testapp1")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

// Routes
app.get("/", (req, res) => {
  res.render("index", { message: "Welcome to the backend Database" });
});

app.get("/read", async(req, res) => {
   let users = await userModel.find();
  res.render("read", { users });
});

app.post("/create", async (req, res) => {
  try {
    const { name, email, image } = req.body;
    const createdUser = await userModel.create({ name, email, image });
    res.redirect("/read");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.get("/delete/:id", async(req, res) => {
   let users = await userModel.findOneAndDelete({ _id:req.params.id});
  res.redirect("/read");
});

app.get("/edit/:id", async (req, res) => {
  try {
    // Corrected param: should be userid, not id
    let user = await userModel.findOne({ _id: req.params.id });

    if (!user) {
      return res.status(404).send("User not found");
    }

    // Render the 'edit' view and pass the user data
    res.status(200).render("edit", { user });
  } catch (err) {
    res.status(500).send(err.message);
  }
});


app.post("/update/:id", async(req, res) => {
   let {image , name , email} = req.body;
   let user = await userModel.findOneAndUpdate({_id:req.params.id},{ image , name , email},{new:true});
   res.redirect("/read");
});

// Start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
///video number 13 to be watced

