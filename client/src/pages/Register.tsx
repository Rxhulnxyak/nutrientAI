import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { useRegisterMutation } from '../store/apiSlice';
import { setCredentials } from '../store/authSlice';
import { motion } from 'framer-motion';
import '../styles/Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '',
    age: 25, height: 175, weight: 70,
    gender: 'male', goal: 'maintain', activityLevel: 'moderate'
  });

  const [register, { isLoading }] = useRegisterMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await register(formData).unwrap();
      dispatch(setCredentials(result));
      navigate('/');
    } catch (err: any) {
      alert(err.data?.message || 'Registration failed');
    }
  };

  const handleChange = (e: any) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'number' ? Number(value) : value 
    }));
  };

  return (
    <div className="auth-container">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card auth-card reg-card"
      >
        <div className="auth-header">
          <span className="logo">🌱</span>
          <h2>Join NutriAI</h2>
          <p>Start your personalized health plan today.</p>
        </div>

        <form onSubmit={handleSubmit} className="reg-form">
          <div className="form-row">
            <div className="input-group">
              <label>Full Name</label>
              <input name="name" placeholder="John Doe" onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Email</label>
              <input name="email" type="email" placeholder="john@example.com" onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="input-group">
              <label>Password</label>
              <input name="password" type="password" placeholder="••••••••" onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Age</label>
              <input name="age" type="number" defaultValue={25} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="input-group">
              <label>Height (cm)</label>
              <input name="height" type="number" defaultValue={175} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Weight (kg)</label>
              <input name="weight" type="number" defaultValue={70} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="input-group">
              <label>Gender</label>
              <select name="gender" onChange={handleChange}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="input-group">
              <label>Goal</label>
              <select name="goal" onChange={handleChange}>
                <option value="lose">Lose Weight</option>
                <option value="maintain">Maintain</option>
                <option value="gain">Gain Weight</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="input-group full-width">
              <label>Activity Level</label>
              <select name="activityLevel" onChange={handleChange}>
                <option value="sedentary">Sedentary</option>
                <option value="light">Lightly Active</option>
                <option value="moderate">Moderate</option>
                <option value="active">Very Active</option>
                <option value="very_active">Extra Active</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? 'Creating Account...' : 'Get Started'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
