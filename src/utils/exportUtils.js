export const exportToJSON = (data, filename) => {
  const dataStr = JSON.stringify(data, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
};

export const importFromFile = () => {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) {
        reject(new Error('Žádný soubor nebyl vybrán'));
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          resolve(data);
        } catch (error) {
          reject(new Error('Neplatný formát souboru'));
        }
      };
      reader.onerror = () => reject(new Error('Chyba při čtení souboru'));
      reader.readAsText(file);
    };
    
    input.click();
  });
};

export const validateImportData = (data) => {
  if (!data || typeof data !== 'object') {
    return { valid: false, error: 'Neplatný formát dat' };
  }
  
  if (!data.notes || !Array.isArray(data.notes)) {
    return { valid: false, error: 'Chybí pole poznámek' };
  }
  
  if (data.categories && !Array.isArray(data.categories)) {
    return { valid: false, error: 'Neplatný formát kategorií' };
  }
  
  // Kontrola struktury poznámek
  for (const note of data.notes) {
    if (!note.title && !note.content) {
      return { valid: false, error: 'Poznámka musí mít alespoň název nebo obsah' };
    }
  }
  
  return { valid: true };
};
