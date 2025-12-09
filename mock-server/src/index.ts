import express, { Request, Response } from 'express';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

// Mock data
const users = [
  { id: 1, name: 'John Doe', username: 'johndoe', email: 'john@example.com', phone: '555-1234', website: 'johndoe.com' },
  { id: 2, name: 'Jane Smith', username: 'janesmith', email: 'jane@example.com', phone: '555-5678', website: 'janesmith.com' },
  { id: 3, name: 'Bob Wilson', username: 'bobwilson', email: 'bob@example.com', phone: '555-9012', website: 'bobwilson.com' },
  { id: 4, name: 'Alice Brown', username: 'alicebrown', email: 'alice@example.com', phone: '555-3456', website: 'alicebrown.com' },
  { id: 5, name: 'Charlie Davis', username: 'charliedavis', email: 'charlie@example.com', phone: '555-7890', website: 'charliedavis.com' },
];

const posts = [
  { userId: 1, id: 1, title: 'Introduction to Temporal Workflows', body: 'Temporal is a powerful workflow orchestration platform that helps you build reliable distributed systems.' },
  { userId: 1, id: 2, title: 'Building Microservices', body: 'Learn how to design and implement microservices architecture for scalable applications.' },
  { userId: 2, id: 3, title: 'Express.js Best Practices', body: 'Discover the best practices for building robust APIs with Express.js framework.' },
  { userId: 2, id: 4, title: 'Docker Containerization', body: 'A comprehensive guide to containerizing your applications with Docker.' },
  { userId: 3, id: 5, title: 'TypeScript Fundamentals', body: 'Master TypeScript to write safer and more maintainable JavaScript code.' },
];

const comments = [
  { postId: 1, id: 1, name: 'Great article!', email: 'reader1@example.com', body: 'This was very helpful for understanding Temporal workflows.' },
  { postId: 1, id: 2, name: 'Thanks for sharing', email: 'reader2@example.com', body: 'Exactly what I was looking for!' },
  { postId: 1, id: 3, name: 'Well explained', email: 'reader3@example.com', body: 'The examples made it easy to follow.' },
  { postId: 2, id: 4, name: 'Microservices insight', email: 'reader4@example.com', body: 'Great tips on service decomposition.' },
  { postId: 2, id: 5, name: 'Helpful content', email: 'reader5@example.com', body: 'This helped me understand the trade-offs better.' },
  { postId: 3, id: 6, name: 'Express tips', email: 'reader6@example.com', body: 'I learned some new patterns from this.' },
  { postId: 4, id: 7, name: 'Docker guide', email: 'reader7@example.com', body: 'Finally understand multi-stage builds!' },
  { postId: 5, id: 8, name: 'TypeScript fan', email: 'reader8@example.com', body: 'TypeScript has improved our codebase significantly.' },
];

const albums = [
  { userId: 1, id: 1, title: 'Project Screenshots' },
  { userId: 1, id: 2, title: 'Architecture Diagrams' },
  { userId: 2, id: 3, title: 'Team Photos' },
  { userId: 2, id: 4, title: 'Conference Presentations' },
  { userId: 3, id: 5, title: 'Code Snippets' },
];

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'mock-api-server' });
});

// Users endpoints
app.get('/users', (req: Request, res: Response) => {
  res.json(users);
});

app.get('/users/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// Posts endpoints
app.get('/posts', (req: Request, res: Response) => {
  const userId = req.query.userId ? parseInt(req.query.userId as string) : null;
  if (userId) {
    res.json(posts.filter(p => p.userId === userId));
  } else {
    res.json(posts);
  }
});

app.get('/posts/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const post = posts.find(p => p.id === id);
  if (post) {
    res.json(post);
  } else {
    res.status(404).json({ error: 'Post not found' });
  }
});

// Comments endpoints
app.get('/comments', (req: Request, res: Response) => {
  const postId = req.query.postId ? parseInt(req.query.postId as string) : null;
  if (postId) {
    res.json(comments.filter(c => c.postId === postId));
  } else {
    res.json(comments);
  }
});

app.get('/comments/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const comment = comments.find(c => c.id === id);
  if (comment) {
    res.json(comment);
  } else {
    res.status(404).json({ error: 'Comment not found' });
  }
});

// Albums endpoints
app.get('/albums', (req: Request, res: Response) => {
  const userId = req.query.userId ? parseInt(req.query.userId as string) : null;
  if (userId) {
    res.json(albums.filter(a => a.userId === userId));
  } else {
    res.json(albums);
  }
});

app.get('/albums/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const album = albums.find(a => a.id === id);
  if (album) {
    res.json(album);
  } else {
    res.status(404).json({ error: 'Album not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

