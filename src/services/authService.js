import { apiService } from './apiService';

class AuthService {
  async register(email, password, confirmPassword) {
    try {
      const response = await apiService.register(email, password, confirmPassword);
      
      if (response.success) {
        // Uložení tokenu do localStorage
        localStorage.setItem('token', response.token);
        return { 
          success: true, 
          message: response.message,
          user: response.user,
          token: response.token
        };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error) {
      console.error('Chyba při registraci:', error);
      return { success: false, message: error.message || 'Chyba při registraci' };
    }
  }

  async login(email, password) {
    try {
      const response = await apiService.login(email, password);
      
      if (response.success) {
        // Uložení tokenu do localStorage
        localStorage.setItem('token', response.token);
        return {
          success: true,
          user: response.user,
          token: response.token
        };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error) {
      console.error('Chyba při přihlašování:', error);
      return { success: false, message: error.message || 'Chyba při přihlašování' };
    }
  }

  async verifyToken() {
    try {
      const response = await apiService.verifyToken();
      
      if (response.success) {
        return response.user;
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error('Chyba při ověřování tokenu:', error);
      // Odstranění neplatného tokenu
      localStorage.removeItem('token');
      throw error;
    }
  }

  logout() {
    localStorage.removeItem('token');
  }

  getToken() {
    return localStorage.getItem('token');
  }

  isAuthenticated() {
    return !!this.getToken();
  }
}

export const authService = new AuthService();
