import React from 'react';
import { File,  } from 'lucide-react';

const DocumentItem = ({ document, onDownload, onEdit }) => {
  const getDocumentIcon = (type) => {
    switch (type) {
      case 'contract': return <File />;
      case 'invoice': return <File />;
      case 'receipt': return <File />;
      case 'inventory': return <File />;
      default: return <File />;
    }
  };

  return (
    <div className="document-item">
      <div className="document-info">
        <div className="document-icon">
          {getDocumentIcon(document.type)}
        </div>
        <div>
          <div className="document-name">{document.name}</div>
          <div className="document-details">{document.details}</div>
        </div>
      </div>
      <div className="document-actions">
        <button className="btn btn-outline btn-sm" onClick={onDownload}>
          Télécharger
        </button>
        <button className="btn btn-primary btn-sm" onClick={onEdit}>
          Modifier
        </button>
      </div>
    </div>
  );
};

export default DocumentItem;