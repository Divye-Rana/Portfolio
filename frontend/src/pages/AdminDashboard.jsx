import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Helmet } from 'react-helmet-async';
import { LogOut, Trash2, Plus } from 'lucide-react';

const AdminDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    tech_stack: '',
    github_link: '',
    live_link: '',
    image_url: ''
  });

  const token = localStorage.getItem('adminToken');

  useEffect(() => {
    if (!token) {
      navigate('/admin/login');
      return;
    }
    fetchData();
  }, [navigate, token]);

  const fetchData = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const [projectsRes, messagesRes] = await Promise.all([
        axios.get(`${API_URL}/api/projects`),
        axios.get(`${API_URL}/api/contact`, config)
      ]);
      setProjects(projectsRes.data);
      setMessages(messagesRes.data);
    } catch (error) {
      toast.error('Session expired. Please login again.');
      handleLogout();
    }
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const projectData = {
        ...newProject,
        tech_stack: newProject.tech_stack.split(',').map(s => s.trim())
      };
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      await axios.post(`${API_URL}/api/projects`, projectData, config);
      toast.success('Project created!');
      setNewProject({ title: '', description: '', tech_stack: '', github_link: '', live_link: '', image_url: '' });
      fetchData();
    } catch (error) {
      toast.error('Failed to create project');
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      await axios.delete(`${API_URL}/api/projects/${id}`, config);
      toast.success('Project deleted');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete project');
    }
  };

  if (loading) return <div className="min-h-screen pt-24 text-center text-white">Loading...</div>;

  return (
    <div className="min-h-screen py-24 px-4 bg-background">
      <Helmet>
        <title>Dashboard | Divye Rana</title>
      </Helmet>
      
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Projects Management */}
          <div>
            <h2 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Manage Projects</h2>
            
            {/* Add form */}
            <form onSubmit={handleCreateProject} className="bg-card p-6 rounded-xl border border-white/5 mb-8 space-y-4">
              <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2"><Plus className="w-4 h-4 text-primary"/> Add New Project</h3>
              <input type="text" placeholder="Project Title" required className="w-full bg-black/20 border border-white/10 rounded-lg p-2.5 text-white" value={newProject.title} onChange={e => setNewProject({...newProject, title: e.target.value})} />
              <textarea placeholder="Description" required className="w-full bg-black/20 border border-white/10 rounded-lg p-2.5 text-white" value={newProject.description} onChange={e => setNewProject({...newProject, description: e.target.value})} />
              <input type="text" placeholder="Tech Stack (comma separated)" required className="w-full bg-black/20 border border-white/10 rounded-lg p-2.5 text-white" value={newProject.tech_stack} onChange={e => setNewProject({...newProject, tech_stack: e.target.value})} />
              <input type="text" placeholder="Image URL (e.g. Unsplash URL or Imgur)" className="w-full bg-black/20 border border-white/10 rounded-lg p-2.5 text-white" value={newProject.image_url} onChange={e => setNewProject({...newProject, image_url: e.target.value})} />
              <div className="flex gap-4">
                <input type="text" placeholder="GitHub URL (optional)" className="w-full bg-black/20 border border-white/10 rounded-lg p-2.5 text-white" value={newProject.github_link} onChange={e => setNewProject({...newProject, github_link: e.target.value})} />
                <input type="text" placeholder="Live URL (optional)" className="w-full bg-black/20 border border-white/10 rounded-lg p-2.5 text-white" value={newProject.live_link} onChange={e => setNewProject({...newProject, live_link: e.target.value})} />
              </div>
              <button type="submit" className="w-full py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors">Add Project</button>
            </form>

            <div className="space-y-4">
              {projects.map(project => (
                <div key={project._id} className="bg-card p-4 rounded-lg flex justify-between items-center border border-white/5">
                  <div>
                    <h4 className="font-bold text-white">{project.title}</h4>
                    <span className="text-xs text-gray-400">{project.tech_stack.join(', ')}</span>
                  </div>
                  <button onClick={() => handleDeleteProject(project._id)} className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Messages inbox */}
          <div>
            <h2 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Inbox Messages</h2>
            <div className="space-y-4">
              {messages.length === 0 ? <p className="text-gray-400">No messages yet.</p> : null}
              {messages.map(msg => (
                <div key={msg._id} className="bg-card p-6 rounded-xl border border-white/5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-white">{msg.name}</h4>
                      <a href={`mailto:${msg.email}`} className="text-sm text-primary hover:underline">{msg.email}</a>
                    </div>
                    <span className="text-xs text-gray-500">{new Date(msg.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-gray-300 text-sm whitespace-pre-wrap bg-black/20 p-4 rounded-lg">{msg.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
