import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';
import logo from '../assets/nimjai-logo-final.png';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [notice, setNotice] = useState({ type: '', message: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false); // 👈 NEW STATE
  const navigate = useNavigate();

  const clearMessages = () => {
    setNotice({ type: '', message: '' });
    setErrors({});
  };

  async function handleLogin(e) {
    e.preventDefault();
    clearMessages();

    const { email, password } = loginForm;
    let formErrors = {};
    if (!email || !email.includes('@')) formErrors.email = 'Valid email required.';
    if (!password) formErrors.password = 'Password required.';

    if (Object.keys(formErrors).length) return setErrors(formErrors);

    // ✅ Direct Admin Login (without backend)
    if (email === 'nimjaifoundation@gmail.com' && password === 'Nimjai@2025') {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('token', 'admin-direct-token'); // dummy token
      navigate('/dashboard');
      return;
    }

    // ✅ Otherwise: Login via backend
    try {
      const res = await fetch('http://localhost:5000/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok && data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('isLoggedIn', 'true');
        navigate('/dashboard');
      } else {
        setNotice({ type: 'error', message: data.message || 'Invalid credentials' });
      }
    } catch (err) {
      console.error(err);
      setNotice({ type: 'error', message: 'Server error. Please try again.' });
    }
  }

  return (
    <div className="wrapper-class">
      <div className="wrapper">
        <div className="left">
          <div className="logo-row">
            <img src={logo} alt="Nimjai logo" />
            <div style={{ fontSize: '1.4rem', fontWeight: 700 }}>Nimjai Foundation</div>
          </div>
          <h1>Welcome Back</h1>
          <p>Login to your account to keep supporting the foundation.</p>
          <div className="note">
            Your information stays safe. No spam. You can change password later if needed.
          </div>
        </div>

        <div className="right">
          {isLogin ? (
            <div id="loginSection">
              <h2>Login</h2>
              {notice.message && <div className={`notice ${notice.type}`}>{notice.message}</div>}
              <form onSubmit={handleLogin} className="form" noValidate>
                <div className="field">
                  <label>Email</label>
                  <input
                    type="email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  />
                  {errors.email && <div className="error">{errors.email}</div>}
                </div>

                <div className="field password-field">
                  <label>Password</label>
                  <div className="password-input">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    />
                    <button
                      type="button"
                      className="toggle-btn"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? '🙈' : '👁️'}
                    </button>
                  </div>
                  {errors.password && <div className="error">{errors.password}</div>}
                </div>

                <div className="action">
                  <button type="submit" className="btn">Login</button>
                </div>
              </form>
            </div>
          ) : (
            <h3>Signup Disabled</h3>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
