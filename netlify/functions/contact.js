const connectDB = require('./db');
const Contact = require('./models-contact');
const { verifyToken } = require('./auth-middleware');

exports.handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;

  try {
    const method = event.httpMethod;
    const path = event.path;

    await connectDB();

    if (method === 'POST' && path === '/.netlify/functions/contact') {
      return handleCreateContactMessage(event);
    }
    if (method === 'GET' && path === '/.netlify/functions/contact') {
      return handleGetAllMessages(event);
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

const handleCreateContactMessage = async (event) => {
  try {
    const { name, email, subject, message } = JSON.parse(event.body);

    const contact = new Contact({
      name,
      email,
      subject,
      message
    });

    await contact.save();

    return {
      statusCode: 201,
      body: JSON.stringify({ message: 'Message sent successfully' })
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Server error' })
    };
  }
};

const handleGetAllMessages = async (event) => {
  try {
    const decoded = verifyToken(event);
    if (!decoded || decoded.role !== 'admin') {
      return {
        statusCode: 403,
        body: JSON.stringify({ message: 'Not authorized' })
      };
    }

    const messages = await Contact.find().sort({ createdAt: -1 });

    return {
      statusCode: 200,
      body: JSON.stringify(messages)
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Server error' })
    };
  }
};
