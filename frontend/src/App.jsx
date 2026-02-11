import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, GraduationCap, Briefcase, Code, Loader2 } from 'lucide-react';
import './index.css';

const API_URL = 'http://localhost:8080'; // backend is running on this port

function App() {
  const [options, setOptions] = useState({
    skills: [],
    secondary_skills: [],
    domains: [],
    levels: []
  });

  const [formData, setFormData] = useState({
    skill: '',
    secondary_skill: '',
    domain: '',
    experience_level: 'Beginner'
  });

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initLoading, setInitLoading] = useState(true);

  useEffect(() => {
    //get all the dropdown options when the page loads
    axios.get(`${API_URL}/options`)
      .then(res => {
        setOptions(res.data);
        // pick the first item by default so it's not empty
        if (res.data.skills.length > 0) setFormData(prev => ({ ...prev, skill: res.data.skills[0] }));
        if (res.data.secondary_skills.length > 0) setFormData(prev => ({ ...prev, secondary_skill: res.data.secondary_skills[0] }));
        if (res.data.domains.length > 0) setFormData(prev => ({ ...prev, domain: res.data.domains[0] }));
      })
      .catch(err => console.error("Error fetching options:", err))
      .finally(() => setInitLoading(false));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRecommend = async () => {
    setLoading(true);
    setRecommendations([]); //clear old results before showing new ones
    try {
      const res = await axios.post(`${API_URL}/recommend`, formData);
      setRecommendations(res.data.recommendations || []);
    } catch (err) {
      console.error("Error fetching recommendations:", err);
    } finally {
      setLoading(false);
    }
  };

  if (initLoading) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', height: '100vh', alignItems: 'center' }}>
        <Loader2 className="animate-spin" size={48} color="#6366f1" />
      </div>
    );
  }

  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card"
      >
        <h1 className="title">
          <Sparkles style={{ display: 'inline', marginRight: '10px' }} />
          Project Recommender
        </h1>

        {/* Form section starts here */}
        <div className="form-group">
          <label className="form-label"><Code size={16} style={{ display: 'inline', marginRight: '5px', verticalAlign: 'text-bottom' }} /> Primary Skill</label>
          <select
            name="skill"
            className="form-select"
            value={formData.skill}
            onChange={handleChange}
          >
            {options.skills.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label"><Code size={16} style={{ display: 'inline', marginRight: '5px', verticalAlign: 'text-bottom' }} /> Secondary Skill</label>
          <select
            name="secondary_skill"
            className="form-select"
            value={formData.secondary_skill}
            onChange={handleChange}
          >
            {options.secondary_skills.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label"><Briefcase size={16} style={{ display: 'inline', marginRight: '5px', verticalAlign: 'text-bottom' }} /> Domain Interest</label>
          <select
            name="domain"
            className="form-select"
            value={formData.domain}
            onChange={handleChange}
          >
            {options.domains.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label"><GraduationCap size={16} style={{ display: 'inline', marginRight: '5px', verticalAlign: 'text-bottom' }} /> Experience Level</label>
          <select
            name="experience_level"
            className="form-select"
            value={formData.experience_level}
            onChange={handleChange}
          >
            {options.levels.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>

        <button className="btn-recommend" onClick={handleRecommend} disabled={loading}>
          {loading ? <Loader2 className="animate-spin" style={{ margin: '0 auto' }} /> : "Find Projects"}
        </button>

      </motion.div>

      <div className="results-grid">
        <AnimatePresence>
          {recommendations.map((rec, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.1 }}
              className="result-card glass-card"
              style={{ padding: '1.5rem', marginTop: 0 }}
            >
              <h3 className="result-title">{rec.name}</h3>
              {/* showing the rank of the recommendation */}
              <p style={{ fontSize: '0.85rem', color: '#94a3b8', margin: 0 }}>Recommended Match #{index + 1}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
