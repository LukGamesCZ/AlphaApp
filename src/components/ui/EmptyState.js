import React from 'react';
import { FileText, Search, Folder } from 'lucide-react';

const EmptyState = ({ 
  type = 'notes', 
  title, 
  description, 
  action, 
  actionText 
}) => {
  const getIcon = () => {
    switch (type) {
      case 'search':
        return <Search className="w-12 h-12 text-secondary-400" />;
      case 'category':
        return <Folder className="w-12 h-12 text-secondary-400" />;
      default:
        return <FileText className="w-12 h-12 text-secondary-400" />;
    }
  };

  const getDefaultContent = () => {
    switch (type) {
      case 'search':
        return {
          title: 'Žádné výsledky',
          description: 'Zkuste změnit vyhledávací termín nebo filtry'
        };
      case 'category':
        return {
          title: 'Žádné kategorie',
          description: 'Vytvořte svou první kategorii pro lepší organizaci poznámek'
        };
      default:
        return {
          title: 'Žádné poznámky',
          description: 'Začněte vytvářením své první poznámky'
        };
    }
  };

  const content = {
    title: title || getDefaultContent().title,
    description: description || getDefaultContent().description
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="mb-4">
        {getIcon()}
      </div>
      <h3 className="text-lg font-medium text-secondary-900 mb-2">
        {content.title}
      </h3>
      <p className="text-secondary-600 mb-6 max-w-sm">
        {content.description}
      </p>
      {action && actionText && (
        <button
          onClick={action}
          className="btn-primary"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
