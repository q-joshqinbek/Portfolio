const connectDB = require('./db');
const Project = require('./models-project');
const { verifyToken } = require('./auth-middleware');

exports.handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;

  try {
    const method = event.httpMethod;
    const path = event.path;

    await connectDB();

    if (method === 'GET' && path === '/.netlify/functions/projects') {
      return handleGetAllProjects();
    }
    if (method === 'GET' && path === '/.netlify/functions/projects-featured') {
      return handleGetFeaturedProjects();
    }
    if (method === 'POST' && path === '/.netlify/functions/projects') {
      return handleCreateProject(event);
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

const handleGetAllProjects = async () => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    return {
      statusCode: 200,
      body: JSON.stringify(projects)
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Server error' })
    };
  }
};

const handleGetFeaturedProjects = async () => {
  try {
    const projects = await Project.find({ featured: true }).sort({ createdAt: -1 });
    return {
      statusCode: 200,
      body: JSON.stringify(projects)
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Server error' })
    };
  }
};

const handleCreateProject = async (event) => {
  try {
    const decoded = verifyToken(event);
    if (!decoded || decoded.role !== 'admin') {
      return {
        statusCode: 403,
        body: JSON.stringify({ message: 'Not authorized' })
      };
    }

    const { title, description, longDescription, technologies, imageUrl, projectUrl, githubUrl, featured, category } = JSON.parse(event.body);

    const project = new Project({
      title,
      description,
      longDescription,
      technologies,
      imageUrl,
      projectUrl,
      githubUrl,
      featured,
      category
    });

    await project.save();

    return {
      statusCode: 201,
      body: JSON.stringify(project)
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Server error' })
    };
  }
};
