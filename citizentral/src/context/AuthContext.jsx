/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Read initial from localStorage directly to avoid useEffect cascading renders
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('citizentral_user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  
  const navigate = useNavigate();

  const login = (email, password) => {
    // 1. Check predefined accounts
    const predefinedAccounts = [
      { email: 'admin@gov.ph', password: 'admin123', id: 1, role: 'admin', name: 'System Admin' },
      { email: 'staff@gov.ph', password: 'staff123', id: 2, role: 'staff', name: 'Frontline Staff' },
      { email: 'head@gov.ph', password: 'head123', id: 3, role: 'head', name: 'Department Head' },
      { email: 'citizen@gov.ph', password: 'citizen123', id: 4, role: 'citizen', name: 'Juan Dela Cruz' }
    ];

    const predefinedUser = predefinedAccounts.find(u => u.email === email && u.password === password);
    if (predefinedUser) {
      const { password: _password, ...sessionUser } = predefinedUser;
      setUser(sessionUser);
      localStorage.setItem('citizentral_user', JSON.stringify(sessionUser));
      navigate(sessionUser.role === 'citizen' ? '/citizen-dashboard' : '/admin-dashboard');
      return { success: true };
    }

    // 2. Fetch mock database of citizens
    const users = JSON.parse(localStorage.getItem('citizentral_users') || '[]');
    const foundUser = users.find((u) => u.email === email && u.password === password);

    if (foundUser) {
      // Hide password from stored session
      const sessionUser = { id: foundUser.id, email: foundUser.email, role: foundUser.role, name: foundUser.name };
      setUser(sessionUser);
      localStorage.setItem('citizentral_user', JSON.stringify(sessionUser));
      navigate('/citizen-dashboard');
      return { success: true };
    }

    return { success: false, message: 'Invalid credentials. Please try again.' };
  };

  const register = (data) => {
    // Ensure email is not already taken
    const users = JSON.parse(localStorage.getItem('citizentral_users') || '[]');
    const isPredefined = ['admin@gov.ph', 'staff@gov.ph', 'head@gov.ph', 'citizen@gov.ph'].includes(data.email);
    if (users.find(u => u.email === data.email) || isPredefined) {
      return { success: false, message: 'Email address is already registered.' };
    }

    const newUser = {
      id: Date.now(),
      email: data.email,
      password: data.password, // storing plaintext purely for this mock setup
      name: data.name,
      role: 'citizen',
    };

    users.push(newUser);
    localStorage.setItem('citizentral_users', JSON.stringify(users));
    
    // Automatically log them in after registration
    login(newUser.email, newUser.password);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('citizentral_user');
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
