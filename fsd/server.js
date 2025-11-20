const express = require("express");
const app = express();
app.use(express.json());
const loginRoute = require("./routes/login");
app.use("/login", loginRoute);
app.listen(3000, () => console.log("Server running on port 3000"));
