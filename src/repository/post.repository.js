import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const postRepository = {
  findAll: async (title) => {
    return await prisma.posts.findMany({
      where: {
        title: {
          contains: title,
        },
      },
    });
  },
  findByID: async (id) => {
    return await prisma.posts.findUnique({
      where: {
        id: +id,
      },
    });
  },
  findByName: async (title) => {
    return await prisma.posts.findFirst({ where: { title: title } });
  },
  create: async (title, content, author_id) => {
    return await prisma.posts.create({
      data: {
        title: title,
        content: content,
        author_id: author_id,
      },
    });
  },
  update: async (id, title, content) => {
    const target = await prisma.posts.findUnique({ where: { id: +id } });
    if (!target) return null;

    return await prisma.posts.update({
      where: { id: +id },
      data: {
        title: title || target.title,
        content: content || target.content,
      },
    });
  },
  delete: async (id) => {
    return await prisma.posts.delete({ where: { id: +id } });
  },
};
