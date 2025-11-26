import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const authMiddleware = async (req, res, next) => {
  const { sessionID } = req.cookies || {};
  if (!sessionID) res.unauthorized();
  const session = await prisma.sessions.findUnique({
    where: {
      id: sessionID,
    },
  });
  if (!session) res.unauthorized();
  if (new Date(session.expires_at) < new Date()) res.unauthorized();
  next();
};
