import { postRepository } from "../repository/post.repository.js";

export const getposts = async (req, res) => {
  const { title } = req.query;
  const posts = await postRepository.findAll(title);
  res.success(posts);
};

export const getPostById = async (req, res) => {
  const { postId } = req.params;
  const posts = await postRepository.findByID(postId);
  if (!posts) {
    return res.boom.notFound("해당 게시글을 찾을 수 없습니다.");
  }
  return res.success(posts);
};

export const createpost = async (req, res) => {
  const { title, content, author_id } = req.body;
  const post = await postRepository.findByName(title);
  if (post) res.boom.conflict(`${title}은 존재합니다.`);
  await postRepository.create(title, content, author_id);
  res.success(null, `${title} 게시글이 생성되었습니다.`);
};

export const deletepost = async (req, res) => {
  const { postId } = req.params;
  const target = await postRepository.findByID(postId);
  if (!target) res.boom.notFound("존재하지 않는 게시글입니다.");
  await postRepository.delete(postId);
  res.success(null, `${target.title} 게시글이 삭제 되었습니다.`);
};

export const updatepost = async (req, res) => {
  const { postId } = req.params;
  const { title, content } = req.body;
  const target = await postRepository.findByID(postId);
  if (!target) res.boom.notFound("해당 게시글은 존재하지 않습니다.");
  await postRepository.update(postId, title, content);
  res.success(null, `${target.title} 게시글이 업데이트 되었습니다.`);
};
