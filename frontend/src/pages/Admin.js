import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { projectService, blogService, contactService } from '../services/api';

const Admin = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);

  const handleAddProject = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    try {
      await projectService.create(Object.fromEntries(formData));
      e.target.reset();
      alert('Project added successfully');
    } catch (error) {
      alert('Failed to add project');
    }
  };

  return (
    <main className="container admin-panel">
      <h1>Admin Dashboard</h1>
      <div className="admin-tabs">
        <button 
          className={activeTab === 'projects' ? 'active' : ''}
          onClick={() => setActiveTab('projects')}
        >
          Projects
        </button>
        <button 
          className={activeTab === 'blog' ? 'active' : ''}
          onClick={() => setActiveTab('blog')}
        >
          Blog
        </button>
        <button 
          className={activeTab === 'messages' ? 'active' : ''}
          onClick={() => setActiveTab('messages')}
        >
          Messages
        </button>
      </div>

      {activeTab === 'projects' && (
        <section className="admin-section">
          <h2>Manage Projects</h2>
          <form onSubmit={handleAddProject} className="admin-form">
            <div className="form-group">
              <label>Title</label>
              <input type="text" name="title" required />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea name="description" required></textarea>
            </div>
            <div className="form-group">
              <label>Technologies</label>
              <input type="text" name="technologies" placeholder="React, Node.js, MongoDB" />
            </div>
            <button type="submit" className="btn">Add Project</button>
          </form>
        </section>
      )}

      {activeTab === 'blog' && (
        <section className="admin-section">
          <h2>Manage Blog Posts</h2>
          <form className="admin-form">
            <div className="form-group">
              <label>Title</label>
              <input type="text" name="title" required />
            </div>
            <div className="form-group">
              <label>Content</label>
              <textarea name="content" rows="8" required></textarea>
            </div>
            <div className="form-group">
              <label>Category</label>
              <input type="text" name="category" />
            </div>
            <button type="submit" className="btn">Add Post</button>
          </form>
        </section>
      )}

      {activeTab === 'messages' && (
        <section className="admin-section">
          <h2>Contact Messages</h2>
          <div className="messages-list">
            {/* Messages will be displayed here */}
            <p>No messages yet</p>
          </div>
        </section>
      )}
    </main>
  );
};

export default Admin;
