import React, { useState, useEffect } from 'react';
import { X, Palette } from 'lucide-react';

const CategoryModal = ({ category, onSave, onClose }) => {
  const [name, setName] = useState('');
  const [color, setColor] = useState('#3b82f6');
  const [loading, setLoading] = useState(false);

  const predefinedColors = [
    '#3b82f6', // Blue
    '#ef4444', // Red
    '#10b981', // Green
    '#f59e0b', // Yellow
    '#8b5cf6', // Purple
    '#06b6d4', // Cyan
    '#f97316', // Orange
    '#84cc16', // Lime
    '#ec4899', // Pink
    '#6b7280', // Gray
  ];

  useEffect(() => {
    if (category) {
      setName(category.name);
      setColor(category.color);
    }
  }, [category]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    try {
      await onSave(name.trim(), color);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-secondary-900">
            {category ? 'Upravit kategorii' : 'Nová kategorie'}
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-secondary-100 transition-colors"
          >
            <X className="w-5 h-5 text-secondary-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Název kategorie */}
          <div>
            <label htmlFor="categoryName" className="block text-sm font-medium text-secondary-700 mb-2">
              Název kategorie
            </label>
            <input
              id="categoryName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
              placeholder="Zadejte název kategorie"
              required
            />
          </div>

          {/* Barva kategorie */}
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Barva kategorie
            </label>
            <div className="space-y-3">
              {/* Předdefinované barvy */}
              <div>
                <p className="text-sm text-secondary-600 mb-2">Předdefinované barvy:</p>
                <div className="grid grid-cols-5 gap-2">
                  {predefinedColors.map((predefinedColor) => (
                    <button
                      key={predefinedColor}
                      type="button"
                      onClick={() => setColor(predefinedColor)}
                      className={`w-8 h-8 rounded-lg border-2 transition-all ${
                        color === predefinedColor
                          ? 'border-secondary-400 scale-110'
                          : 'border-secondary-200 hover:border-secondary-300'
                      }`}
                      style={{ backgroundColor: predefinedColor }}
                      title={predefinedColor}
                    />
                  ))}
                </div>
              </div>

              {/* Vlastní barva */}
              <div>
                <p className="text-sm text-secondary-600 mb-2">Vlastní barva:</p>
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <input
                      type="color"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="w-10 h-10 rounded-lg border border-secondary-300 cursor-pointer"
                    />
                  </div>
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="input-field flex-1 font-mono text-sm"
                    placeholder="#3b82f6"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Náhled */}
          <div>
            <p className="text-sm text-secondary-600 mb-2">Náhled:</p>
            <div className="flex items-center space-x-3 p-3 bg-secondary-50 rounded-lg">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="font-medium text-secondary-900">
                {name || 'Název kategorie'}
              </span>
            </div>
          </div>

          {/* Tlačítka */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Zrušit
            </button>
            <button
              type="submit"
              disabled={loading || !name.trim()}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Ukládání...
                </div>
              ) : (
                <>
                  <Palette className="w-4 h-4 mr-2" />
                  {category ? 'Uložit změny' : 'Vytvořit kategorii'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CategoryModal;
