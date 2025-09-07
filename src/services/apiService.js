const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Získání tokenu z localStorage
  getToken() {
    return localStorage.getItem('token');
  }

  // Vytvoření headers s autentifikací
  getHeaders(includeAuth = true) {
    const headers = {
      'Content-Type': 'application/json',
    };

    if (includeAuth) {
      const token = this.getToken();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
    }

    return headers;
  }

  // Obecná metoda pro HTTP požadavky
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: this.getHeaders(options.includeAuth !== false),
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error);
      throw error;
    }
  }

  // GET požadavek
  async get(endpoint, options = {}) {
    return this.request(endpoint, { method: 'GET', ...options });
  }

  // POST požadavek
  async post(endpoint, data, options = {}) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
      ...options,
    });
  }

  // PUT požadavek
  async put(endpoint, data, options = {}) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
      ...options,
    });
  }

  // PATCH požadavek
  async patch(endpoint, data, options = {}) {
    return this.request(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
      ...options,
    });
  }

  // DELETE požadavek
  async delete(endpoint, options = {}) {
    return this.request(endpoint, { method: 'DELETE', ...options });
  }

  // Autentifikace
  async login(email, password) {
    return this.post('/auth/login', { email, password }, { includeAuth: false });
  }

  async register(email, password, confirmPassword) {
    return this.post('/auth/register', { email, password, confirmPassword }, { includeAuth: false });
  }

  async verifyToken() {
    return this.get('/auth/verify');
  }

  // Poznámky
  async getNotes(filters = {}) {
    const params = new URLSearchParams();
    
    if (filters.categoryId) params.append('categoryId', filters.categoryId);
    if (filters.search) params.append('search', filters.search);
    if (filters.favoritesOnly) params.append('favoritesOnly', filters.favoritesOnly);

    const queryString = params.toString();
    const endpoint = queryString ? `/notes?${queryString}` : '/notes';
    
    return this.get(endpoint);
  }

  async getNote(id) {
    return this.get(`/notes/${id}`);
  }

  async createNote(title, content, categoryId = null) {
    return this.post('/notes', { title, content, categoryId });
  }

  async updateNote(id, title, content, categoryId = null) {
    return this.put(`/notes/${id}`, { title, content, categoryId });
  }

  async deleteNote(id) {
    return this.delete(`/notes/${id}`);
  }

  async toggleFavorite(id) {
    return this.patch(`/notes/${id}/favorite`);
  }

  // Kategorie
  async getCategories() {
    return this.get('/categories');
  }

  async getCategory(id) {
    return this.get(`/categories/${id}`);
  }

  async createCategory(name, color = '#3b82f6') {
    return this.post('/categories', { name, color });
  }

  async updateCategory(id, name, color) {
    return this.put(`/categories/${id}`, { name, color });
  }

  async deleteCategory(id) {
    return this.delete(`/categories/${id}`);
  }

  async getCategoryStats(id) {
    return this.get(`/categories/${id}/stats`);
  }

  // Export/Import
  async exportNotes() {
    return this.get('/export/notes');
  }

  async importNotes(data) {
    return this.post('/export/notes', data);
  }

  // Health check
  async healthCheck() {
    return this.get('/health', { includeAuth: false });
  }
}

export const apiService = new ApiService();
