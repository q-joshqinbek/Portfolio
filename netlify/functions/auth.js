const jwt = require('jsonwebtoken');
const connectDB = require('./db');
const User = require('./models-user');

exports.handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;

  try {
    const method = event.httpMethod;
    const path = event.path;

    await connectDB();

    if (method === 'POST' && path === '/.netlify/functions/auth-register') {
      return handleRegister(event);
    }
    if (method === 'POST' && path === '/.netlify/functions/auth-login') {
      return handleLogin(event);
    }
    if (method === 'GET' && path === '/.netlify/functions/auth-me') {
      return handleGetCurrentUser(event);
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

const handleRegister = async (event) => {
  try {
    const { username, email, password, firstName, lastName } = JSON.parse(event.body);

    let user = await User.findOne({ $or: [{ email }, { username }] });
    if (user) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'User already exists' })
      };
    }

    user = new User({
      username,
      email,
      password,
      firstName,
      lastName
    });

    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    return {
      statusCode: 201,
      body: JSON.stringify({
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName
        }
      })
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Server error' })
    };
  }
};

const handleLogin = async (event) => {
  try {
    const { email, password } = JSON.parse(event.body);

    const user = await User.findOne({ email });
    if (!user) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'Invalid credentials' })
      };
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'Invalid credentials' })
      };
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    return {
      statusCode: 200,
      body: JSON.stringify({
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role
        }
      })
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Server error' })
    };
  }
};

const handleGetCurrentUser = async (event) => {
  try {
    const { verifyToken } = require('./auth-middleware');
    const decoded = verifyToken(event);

    if (!decoded) {
      return {
        statusCode: 401,
        body: JSON.stringify({ message: 'Unauthorized' })
      };
    }

    const user = await User.findById(decoded.id).select('-password');

    return {
      statusCode: 200,
      body: JSON.stringify(user)
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Server error' })
    };
  }
};
