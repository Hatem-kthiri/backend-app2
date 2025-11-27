const express = require("express");
const User = require("../Models/User");
const bcrypt = require("bcrypt");
const router = express.Router();
const jwt = require("jsonwebtoken");
// router.post("/create-user", async (req, res) => {
//   try {
//     const { name, email, age, phone } = req.body;

//     const newUser = await User.create({
//       name,
//       email,
//       age,
//       phone,
//     });

//     res.json({
//       status: 201,
//       message: "User created Successfully",
//       data: newUser,
//     });
//   } catch (error) {
//     res.json({
//       message: `Server Error ${error}`,
//     });
//   }
// });

// router.get("/", async (req, res) => {
//   try {
//     const users = await User.find({});

//     res.json({
//       status: 200,
//       message: "List of all users",
//       data: users,
//     });
//   } catch (error) {
//     res.json({
//       message: `Server Error ${error}`,
//     });
//   }
// });

// router.put("/edit-user/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updateUser = await User.findByIdAndUpdate(
//       id,
//       { ...req.body },
//       { new: true }
//     );

//     res.json({
//       status: 200,
//       message: "user updated successfully",
//       data: updateUser,
//     });
//   } catch (error) {
//     res.json({
//       message: `Server Error ${error}`,
//     });
//   }
// });

// router.delete("/delete-user/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const deletePerson = await User.findByIdAndDelete(id);
//     res.json({
//       status: 200,
//       message: "User deleted Successfully",
//       data: deletePerson,
//     });
//   } catch (error) {
//     res.json({
//       message: `Server Error ${error}`,
//     });
//   }
// });

router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    User.findOne({ email: email }).then((user) => {
      if (user) {
        res.status(409).json({ message: "Email Already Exist" });
      } else {
        bcrypt.genSalt(10, function (err, salt) {
          if (err) throw err;
          bcrypt.hash(password, salt, async (err, cryptedPassword) => {
            if (err) throw err;
            var newUser = await User.create({
              username,
              email,
              password: cryptedPassword,
            });
            res.json({
              status: 201,
              message: "user registred ok ",
              data: newUser,
            });
          });
        });
      }
    });
  } catch (error) {
    res.json({
      status: 500,
      message: `server error : ${error}`,
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    User.findOne({ email: email }).then((user) => {
      if (user) {
        bcrypt.compare(password, user.password, function (err, result) {
          if (err) throw err;
          if (result) {
            jwt.sign(
              { user },
              process.env.SECRET_KEY,
              { expiresIn: "7d" },
              (err, token) => {
                if (err) throw err;
                res.json({
                  status: 200,
                  message: "account logged in successfully",
                  data: token,
                });
              }
            );
          }
        });
      }
    });
  } catch (error) {
    res.json({
      status: 500,
      message: `server error ${error}`,
    });
  }
});

module.exports = router;
