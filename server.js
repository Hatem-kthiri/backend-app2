const express = require("express");
const connectDb = require("./config/connectDb");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
const PORT = 3001;

app.listen(PORT, (err) => {
  if (err) throw err;

  console.log(`server running on PORT ${PORT}`);
});

connectDb();

const userRoute = require("./Routes/UserRoute");

app.use("/api/", userRoute);
