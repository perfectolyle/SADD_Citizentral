import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('citizentral_user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  
  const navigate = useNavigate();

  useEffect(() => {
    // Optionally fetch /api/user to verify token on load
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/login', { email, password });
      
      if (response.data.success) {
        const sessionUser = response.data.user;
        const token = response.data.token;
        
        setUser(sessionUser);
        localStorage.setItem('citizentral_user', JSON.stringify(sessionUser));
        localStorage.setItem('auth_token', token);
        
        navigate(sessionUser.role === 'citizen' ? '/citizen-dashboard' : '/admin-dashboard');
        return { success: true };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed. Please try again.' 
      };
    }
  };

  const loginWithPhilSys = async (philsys_id) => {
    try {
      const response = await api.post('/login-philsys', { philsys_id });
      
      if (response.data.success) {
        const sessionUser = response.data.user;
        const token = response.data.token;
        
        setUser(sessionUser);
        localStorage.setItem('citizentral_user', JSON.stringify(sessionUser));
        localStorage.setItem('auth_token', token);
        
        navigate(sessionUser.role === 'citizen' ? '/citizen-dashboard' : '/admin-dashboard');
        return { success: true };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'PhilSys ID not found. Please register.' 
      };
    }
  };

  const register = async (data) => {
    try {
      const response = await api.post('/register', {
        name: data.name,
        email: data.email,
        password: data.password,
        philsys_id: data.philsys_id
      });

      if (response.data.success) {
        const sessionUser = response.data.user;
        const token = response.data.token;

        setUser(sessionUser);
        localStorage.setItem('citizentral_user', JSON.stringify(sessionUser));
        localStorage.setItem('auth_token', token);
        
        navigate('/citizen-dashboard');
        return { success: true };
      }
    } catch (error) {
      let msg = 'Registration failed.';
      if (error.response?.data?.errors?.email) {
        msg = 'Email address is already registered.';
      }
      return { success: false, message: msg };
    }
  };

  const logout = async () => {
    try {
      await api.post('/logout');
    } catch (e) {
      console.error(e);
    } finally {
      setUser(null);
      localStorage.removeItem('citizentral_user');
      localStorage.removeItem('auth_token');
      navigate('/login');
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, loginWithPhilSys, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
