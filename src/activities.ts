import axios from 'axios';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:4000';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

export interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

export interface Album {
  userId: number;
  id: number;
  title: string;
}

export interface WorkflowResult {
  post: Post;
  user: User;
  comments: Comment[];
  album: Album;
}

export async function fetchPost(postId: number): Promise<Post> {
  const response = await axios.get<Post>(
    `${API_BASE_URL}/posts/${postId}`
  );
  return response.data;
}

export async function fetchUser(userId: number): Promise<User> {
  const response = await axios.get<User>(
    `${API_BASE_URL}/users/${userId}`
  );
  return response.data;
}

export async function fetchComments(postId: number): Promise<Comment[]> {
  const response = await axios.get<Comment[]>(
    `${API_BASE_URL}/comments?postId=${postId}`
  );
  return response.data;
}

export async function fetchAlbum(albumId: number): Promise<Album> {
  const response = await axios.get<Album>(
    `${API_BASE_URL}/albums/${albumId}`
  );
  return response.data;
}

