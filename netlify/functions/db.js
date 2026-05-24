const mongoose = require('mongoose');

let conn = null;

const connectDB = async () => {
  if (conn && conn.connection.readyState === 1) {
    return conn;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not defined');
  }

  conn = await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  return conn;
};

module.exports = connectDB;
