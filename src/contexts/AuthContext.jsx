import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for stored authentication on app load
    const storedUser = localStorage.getItem('qwipo_user');
    const storedAuth = localStorage.getItem('qwipo_auth');
    
    if (storedUser && storedAuth === 'true') {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const signIn = async (email, password, role) => {
    try {
      // Simulate API call - replace with actual backend integration
      const mockUsers = {
        'admin@qwipo.ai': { 
          id: 1, 
          name: 'Alex Chen', 
          email: 'admin@qwipo.ai', 
          role: 'admin',
          avatar: '👤'
        },
        'retailer@qwipo.ai': { 
          id: 2, 
          name: 'Sarah Johnson', 
          email: 'retailer@qwipo.ai', 
          role: 'retailer',
          avatar: '👤'
        },
        'distributor@qwipo.ai': { 
          id: 3, 
          name: 'Mike Wilson', 
          email: 'distributor@qwipo.ai', 
          role: 'distributor',
          avatar: '👤'
        }
      };

      // Demo credentials check
      if (email === 'admin@qwipo.ai' && password === 'demo123') {
        const userData = mockUsers[email];
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('qwipo_user', JSON.stringify(userData));
        localStorage.setItem('qwipo_auth', 'true');
        return { success: true, user: userData };
      } else if (email === 'retailer@qwipo.ai' && password === 'demo123') {
        const userData = mockUsers[email];
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('qwipo_user', JSON.stringify(userData));
        localStorage.setItem('qwipo_auth', 'true');
        return { success: true, user: userData };
      } else if (email === 'distributor@qwipo.ai' && password === 'demo123') {
        const userData = mockUsers[email];
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('qwipo_user', JSON.stringify(userData));
        localStorage.setItem('qwipo_auth', 'true');
        return { success: true, user: userData };
      } else {
        return { success: false, error: 'Invalid credentials' };
      }
    } catch (error) {
      return { success: false, error: 'Authentication failed' };
    }
  };

  const signUp = async (userData) => {
    try {
      // Simulate API call - replace with actual backend integration
      const newUser = {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        role: userData.role,
        avatar: '👤',
        createdAt: new Date().toISOString()
      };

      // Store in localStorage for demo purposes
      const existingUsers = JSON.parse(localStorage.getItem('qwipo_users') || '[]');
      existingUsers.push(newUser);
      localStorage.setItem('qwipo_users', JSON.stringify(existingUsers));

      setUser(newUser);
      setIsAuthenticated(true);
      localStorage.setItem('qwipo_user', JSON.stringify(newUser));
      localStorage.setItem('qwipo_auth', 'true');

      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error: 'Registration failed' };
    }
  };

  const signOut = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('qwipo_user');
    localStorage.removeItem('qwipo_auth');
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    signIn,
    signUp,
    signOut
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
