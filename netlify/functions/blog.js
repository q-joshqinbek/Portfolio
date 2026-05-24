const connectDB = require('./db');
const BlogPost = require('./models-blog');
const { verifyToken } = require('./auth-middleware');

exports.handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;

  try {
    const method = event.httpMethod;
    const path = event.path;

    await connectDB();

    if (method === 'GET' && path === '/.netlify/functions/blog') {
      return handleGetAllBlogPosts();
    }
    if (method === 'POST' && path === '/.netlify/functions/blog') {
      return handleCreateBlogPost(event);
    }

    return {
      statusCode: 404,
      body: JSON.stringify({ message: 'Not found' })
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Server error' })
    };
  }
};

const handleGetAllBlogPosts = async () => {
  try {
    const posts = await BlogPost.find({ published: true })
      .populate('author', 'username firstName lastName')
      .sort({ createdAt: -1 });
    return {
      statusCode: 200,
      body: JSON.stringify(posts)
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Server error' })
    };
  }
};

const handleCreateBlogPost = async (event) => {
  try {
    const decoded = verifyToken(event);
    if (!decoded || decoded.role !== 'admin') {
      return {
        statusCode: 403,
        body: JSON.stringify({ message: 'Not authorized' })
      };
    }

    const { title, content, excerpt, category, tags, featured, published } = JSON.parse(event.body);

    const post = new BlogPost({
      title,
      content,
      excerpt,
      author: decoded.id,
      category,
      tags,
      featured,
      published
    });

    await post.save();

    return {
      statusCode: 201,
      body: JSON.stringify(post)
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Server error' })
    };
  }
};
