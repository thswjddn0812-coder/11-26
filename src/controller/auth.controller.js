import { PrismaClient } from "@prisma/client";
import { v6 } from "uuid";
import bcrypt from "bcrypt";
const prisma = new PrismaClient();

export const createMember = async (req, res) => {
  const { email, password, nickname } = req.body;
  const cryptPW = await bcrypt.hash(password, 10);
  await prisma.users.create({ data: { email, password: cryptPW, nickname } });
  res.success("회원가입 완료");
};

export const login = async (req, res) => {
  const { email, password } = req.body || {};
  console.log(password);
  if (!email || !password) {
    return res.boom.badRequest("이메일과 비밀번호를 입력해주세요.");
  }
  const user = await prisma.users.findUnique({ where: { email: email } });
  if (!user) res.boom.badRequest("id 또는 pw를 다시 입력하세요");
  const result = await bcrypt.compare(password, user.password);
  if (!result) res.boom.badRequest("id 또는 pw를 다시 입력하세요");

  const uuid = v6();
  const created_at = new Date();
  const expires_at = new Date(created_at.getTime() + 1000 * 60 * 3);

  await prisma.sessions.create({
    data: {
      session_id: uuid,
      created_at,
      expires_at,
      user_id: user.id,
    },
  });

  res.cookie("sessionID", uuid, {
    httpOnly: true,
    maxAge: 1000 * 60 * 3,
  });
  res.success("로그인 완료");
};

export const logout = async (req, res) => {
  const { sessionID } = req.cookies;
  if (!sessionID) {
    return res.boom.badRequest("로그인 상태가 아닙니다.");
  }
  await prisma.sessions.deleteMany({
    where: { session_id: sessionID },
  });
  res.clearCookie("sessionID", {
    httpOnly: true,
  });
  return res.success("로그아웃 완료");
};

export const me = async (req, res) => {
  const { sessionID } = req.cookies;
  if (!sessionID) return res.boom.unauthorized("로그인이 필요합니다.");
  const session = await prisma.sessions.findUnique({
    where: { session_id: sessionID },
    include: { user: true },
  });
  if (!session) return res.boom.unauthorized("유효하지 않은 세션입니다.");
  const { password, ...userInfo } = session.user;
  return res.success(userInfo);
};
