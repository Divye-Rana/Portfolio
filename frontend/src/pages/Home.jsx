import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Terminal, Send, ArrowRight, Server, Database, Code, Shield } from 'lucide-react';

import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode, SiCodeforces } from 'react-icons/si';

const Home = () => {

  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const { data } = await axios.get(`${API_URL}/api/projects`);
        setProjects(data);
      } catch (error) {
        toast.error('Failed to load projects');
      }
    };
    fetchProjects();
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      await axios.post(`${API_URL}/api/contact`, formData);
      toast.success('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message');
    }
    setLoading(false);
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  // Static fallback data from requirements just in case DB is empty
  const defaultProjects = [
    { title: 'Online Smart Exam Portal', description: 'Role-based authentication (Student/Admin). Timed tests with auto-submission. Admin dashboard with performance tracking.', tech_stack: ['MERN', 'JWT'], image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop' },
    { title: 'WhatsApp Notifier App', description: 'Reminder system (events, meetings, birthdays). Twilio API integration for WhatsApp messages.', tech_stack: ['Node', 'Express', 'MongoDB', 'Twilio'], image_url: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?q=80&w=800&auto=format&fit=crop' },
    { title: 'Fitness Club Website', description: 'Gym membership system. Cart + login + payment simulation. Testimonials feature.', tech_stack: ['React', 'Node', 'MongoDB'], image_url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop' }
  ];

  const displayProjects = projects.length > 0 ? projects : defaultProjects;

  return (
    <div className="w-full">
      <Helmet>
        <title>Divye Rana | MERN Developer</title>
        <meta name="description" content="Portfolio of Divye Rana, Computer Science Undergraduate and MERN Stack Developer." />
      </Helmet>

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-background to-background z-0"></div>
        <motion.div 
          className="relative z-10 max-w-4xl mx-auto text-center"
          initial="hidden" animate="show" variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-medium text-sm">
            Available for new opportunities
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-white">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Divye Rana</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Computer Science Undergraduate | MERN Developer | DSA Enthusiast
          </motion.p>
          <motion.div variants={fadeInUp} className="flex justify-center gap-6 mb-10">
            <a href="https://github.com/Divye-Rana" className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-gray-300 hover:text-white transition-all transform hover:scale-110 shadow-lg" target="_blank" rel="noopener noreferrer" title="GitHub">
              <FaGithub className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/divye-rana" className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-gray-300 hover:text-blue-400 transition-all transform hover:scale-110 shadow-lg" target="_blank" rel="noopener noreferrer" title="LinkedIn">
              <FaLinkedin className="w-6 h-6" />
            </a>
            <a href="https://leetcode.com/u/Divye-Rana3587/" className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-gray-300 hover:text-[#FFA116] transition-all transform hover:scale-110 shadow-lg" target="_blank" rel="noopener noreferrer" title="LeetCode">
              <SiLeetcode className="w-6 h-6" />
            </a>
            <a href="https://codeforces.com/profile/DivyeRana" className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-gray-300 hover:text-[#1F8ACB] transition-all transform hover:scale-110 shadow-lg" target="_blank" rel="noopener noreferrer" title="Codeforces">
              <SiCodeforces className="w-6 h-6" />
            </a>
          </motion.div>
          <motion.div variants={fadeInUp} className="flex justify-center gap-4">
            <a href="#projects" className="px-8 py-3 rounded-lg bg-primary hover:bg-blue-600 text-white font-medium transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2">
              View Work <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#contact" className="px-8 py-3 rounded-lg bg-card border border-white/10 hover:bg-white/5 text-white font-medium transition-all">
              Contact Me
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeInUp} className="text-3xl font-bold mb-8 text-white flex items-center gap-3">
            <Terminal className="text-primary" /> About Me
          </motion.h2>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={staggerContainer} className="bg-card border border-white/5 rounded-2xl p-8 shadow-xl">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              I am a Computer Science undergraduate with strong fundamentals in Data Structures and Algorithms and full-stack development using the MERN stack. I build clean, performant, and scalable web applications.
            </p>
            <div className="flex items-center gap-4 text-blue-400 font-medium">
              <span className="px-3 py-1 bg-blue-500/10 rounded-md">B.E. CSE, Chitkara University</span>
              <span className="px-3 py-1 bg-blue-500/10 rounded-md">CGPA: 9.31</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-20 bg-black/20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeInUp} className="text-3xl font-bold mb-12 text-center text-white">
            Technical Arsenal
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Languages */}
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeInUp} className="bg-card p-6 rounded-xl border border-white/5">
              <Code className="w-10 h-10 text-cyan-400 mb-4" />
              <h3 className="text-xl font-bold mb-4 text-white">Languages</h3>
              <ul className="space-y-2 text-gray-400">
                {['C++', 'Java', 'JavaScript', 'SQL'].map(s => <li key={s} className="flex items-center gap-2">• {s}</li>)}
              </ul>
            </motion.div>
            {/* Web Dev */}
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeInUp} className="bg-card p-6 rounded-xl border border-white/5">
              <Server className="w-10 h-10 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold mb-4 text-white">Technologies</h3>
              <ul className="space-y-2 text-gray-400">
                {['MERN Stack', 'HTML & CSS', 'Postman', 'AWS EC2 (Basics)'].map(s => <li key={s} className="flex items-center gap-2">• {s}</li>)}
              </ul>
            </motion.div>
            {/* Tools */}
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeInUp} className="bg-card p-6 rounded-xl border border-white/5">
              <Database className="w-10 h-10 text-purple-400 mb-4" />
              <h3 className="text-xl font-bold mb-4 text-white">Tools & DBs</h3>
              <ul className="space-y-2 text-gray-400">
                {['MongoDB Atlas', 'Git', 'GitHub'].map(s => <li key={s} className="flex items-center gap-2">• {s}</li>)}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE & ACHIEVEMENTS */}
      <section id="experience" className="py-20 px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-2xl font-bold mb-8 text-white flex items-center gap-3"><Shield className="text-primary"/> Experience</h2>
            <div className="space-y-6">
              <div className="border-l-2 border-primary pl-6 pb-2">
                <h3 className="text-lg font-bold text-white">Web Dev Intern</h3>
                <p className="text-blue-400 text-sm mb-2">CodSoft (Apr–May 2025)</p>
                <p className="text-gray-400 text-sm">Developed and maintained front-end web components.</p>
              </div>
              <div className="border-l-2 border-primary/30 pl-6 pb-2">
                <h3 className="text-lg font-bold text-white">Virtual Intern</h3>
                <p className="text-blue-400 text-sm mb-2">Goldman Sachs</p>
                <p className="text-gray-400 text-sm">Performed security analysis using Hashcat.</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-2xl font-bold mb-8 text-white">Achievements</h2>
            <ul className="space-y-4">
              <li className="bg-white/5 p-4 rounded-lg border border-white/5">🚀 660+ LeetCode problems solved</li>
              <li className="bg-white/5 p-4 rounded-lg border border-white/5">💻 900+ total coding problems</li>
              <li className="bg-white/5 p-4 rounded-lg border border-white/5">⭐ 5-Star HackerRank (C++)</li>
              <li className="bg-white/5 p-4 rounded-lg border border-white/5">👨‍💼 Technical Head at GeeksforGeeks Student Chapter</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-20 bg-black/20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeInUp} className="text-3xl font-bold mb-12 text-center text-white">
            Featured Projects
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayProjects.map((project, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-white/5 rounded-xl overflow-hidden hover:border-primary/50 transition-colors group flex flex-col"
              >
                <div className="h-48 bg-gray-800 relative overflow-hidden flex items-center justify-center">
                   {project.image_url ? (
                     <img src={project.image_url} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                   ) : (
                     <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 to-purple-900/50"></div>
                   )}
                   <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-300"></div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 flex-grow">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech_stack.map(tech => (
                      <span key={tech} className="text-xs font-medium px-2.5 py-1 bg-white/5 text-blue-300 rounded-md">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-xl mx-auto">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeInUp} className="bg-card p-8 rounded-2xl border border-white/5 shadow-2xl">
            <h2 className="text-3xl font-bold mb-2 text-white">Let's Talk</h2>
            <p className="text-gray-400 mb-8">Have an opportunity or a project in mind? Reach out!</p>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                <input 
                  type="text" required
                  value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                <input 
                  type="email" required
                  value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Message</label>
                <textarea 
                  required rows="4"
                  value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                ></textarea>
              </div>
              <button 
                type="submit" disabled={loading}
                className="w-full py-3 bg-primary hover:bg-blue-600 text-white rounded-lg font-medium transition-all flex justify-center items-center gap-2 mt-6 disabled:opacity-70"
              >
                {loading ? 'Sending...' : <>Send Message <Send className="w-4 h-4" /></>}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Home;
