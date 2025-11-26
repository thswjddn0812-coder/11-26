import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getcomment = async (req, res) => {
  const { postId } = req.params;
  if (!postId) {
    return res.boom.badRequest("post_id는 필수 값입니다.");
  }
  const existPost = await prisma.posts.findUnique({
    where: { id: +postId },
  });
  if (!existPost) {
    return res.boom.notFound("해당 게시글이 존재하지 않습니다.");
  }
  const comments = await prisma.comments.findMany({
    where: { post_id: +postId },
    include: {
      users: {
        select: {
          id: true,
          nickname: true,
        },
      },
    },
    orderBy: { id: "desc" },
  });
  return res.success(comments);
};

export const createcomments = async (req, res) => {
  const { content, user_id, post_id } = req.body;
  if (!content || !user_id || !post_id) {
    return res.boom.badRequest("content, user_id, post_id는 필수 값입니다.");
  }
  const existUser = await prisma.users.findUnique({
    where: { id: +user_id },
  });
  if (!existUser) {
    return res.boom.notFound("해당 유저가 존재하지 않습니다.");
  }
  const existPost = await prisma.posts.findUnique({
    where: { id: +post_id },
  });
  if (!existPost) {
    return res.boom.notFound("해당 게시글이 존재하지 않습니다.");
  }
  const comment = await prisma.comments.create({
    data: {
      content,
      user_id: +user_id,
      post_id: +post_id,
    },
  });
  return res.success(comment, "댓글이 성공적으로 작성되었습니다.");
};

export const deletecomment = async (req, res) => {
  const { postId } = req.params;
  const target = await postRepository.findByID(postId);
  if (!target) res.boom.notFound("존재하지 않는 게시글입니다.");
  await postRepository.delete(postId);
  res.success(null, `${target.title} 게시글이 삭제 되었습니다.`);
};

// export const updatepost = async (req, res) => {
//   const { postId } = req.params;
//   const { title, content } = req.body;
//   const target = await postRepository.findByID(postId);
//   if (!target) res.boom.notFound("해당 게시글은 존재하지 않습니다.");
//   await postRepository.update(postId, title, content);
//   res.success(null, `${target.title} 게시글이 업데이트 되었습니다.`);
// };
