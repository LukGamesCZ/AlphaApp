import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import toast from 'react-hot-toast';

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

  useEffect(() => {
    // Kontrola, zda je uživatel přihlášen při spuštění aplikace
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const userData = await authService.verifyToken(token);
        setUser(userData);
      }
    } catch (error) {
      console.error('Chyba při ověřování tokenu:', error);
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      const response = await authService.login(email, password);
      
      if (response.success) {
        setUser(response.user);
        localStorage.setItem('token', response.token);
        toast.success('Úspěšně přihlášen!');
        return { success: true };
      } else {
        toast.error(response.message || 'Chyba při přihlašování');
        return { success: false, message: response.message };
      }
    } catch (error) {
      console.error('Chyba při přihlašování:', error);
      toast.error('Chyba při přihlašování');
      return { success: false, message: 'Chyba při přihlašování' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (email, password, confirmPassword) => {
    try {
      setLoading(true);
      
      if (password !== confirmPassword) {
        toast.error('Hesla se neshodují');
        return { success: false, message: 'Hesla se neshodují' };
      }

      if (password.length < 6) {
        toast.error('Heslo musí mít alespoň 6 znaků');
        return { success: false, message: 'Heslo musí mít alespoň 6 znaků' };
      }

      const response = await authService.register(email, password);
      
      if (response.success) {
        toast.success('Účet byl úspěšně vytvořen!');
        return { success: true };
      } else {
        toast.error(response.message || 'Chyba při registraci');
        return { success: false, message: response.message };
      }
    } catch (error) {
      console.error('Chyba při registraci:', error);
      toast.error('Chyba při registraci');
      return { success: false, message: 'Chyba při registraci' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
    toast.success('Úspěšně odhlášen');
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    checkAuthStatus
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
