import express from 'express'
import cors from 'cors'
import cookieParser from "cookie-parser";

import testRoutes from "./routes/test.js"
import authRoutes from "./routes/auth.js"
import usersRoutes from "./routes/users.js"
// import classRoutes from "./routes/class.js"

const app = express()

//middlewares
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Credentials", true);
  next();
});
app.use(express.json());
app.use(cors());
app.use(cookieParser());

const PORT = 3000;

app.use("/ps/test",  testRoutes)
app.use("/ps/auth",  authRoutes)
app.use("/ps/users",  usersRoutes)
// app.use("/ps/class",  classRoutes)

app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
