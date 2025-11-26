import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import boom from "express-boom";
import PostsRoutes from "./src/routes/Posts.routes.js";
import AuthRoutes from "./src/routes/Auth.routes.js";
import CommentsRoutes from "./src/routes/Comments.routes.js";
import { responseMiddleware } from "./src/middleware/response.middleware.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// 미들웨어
app.use(cookieParser());
// app.use(
//   cors({
//     origin: "http://localhost:3001",
//     credentials: true,
//   })
// );
app.use(express.json());
app.use(boom());
app.use(responseMiddleware);
// 라우터
app.use("/auth", AuthRoutes);
app.use("/posts", PostsRoutes);
app.use("/comments", CommentsRoutes);
// app.use("/comments", CommentsRoutes);

app.listen(PORT, () => {
  console.log(`서버가 포트 ${PORT}에서 실행 중입니다.`);
  console.log(`API 엔드포인트: http://localhost:${PORT}`);
});
