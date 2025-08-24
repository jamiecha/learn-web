import { useEffect } from 'react';

function Message({ text, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const getMessageStyles = () => {
    const baseStyles = "fixed top-5 right-5 px-4 py-3 rounded-lg shadow-lg z-50 max-w-sm";
    
    switch (type) {
      case 'success':
        return `${baseStyles} bg-green-600 text-white border border-green-500`;
      case 'error':
        return `${baseStyles} bg-red-600 text-white border border-red-500`;
      default:
        return `${baseStyles} bg-blue-600 text-white border border-blue-500`;
    }
  };

  return (
    <div className={getMessageStyles()}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{text}</span>
        <button
          onClick={onClose}
          className="ml-3 text-white hover:text-gray-200 focus:outline-hidden"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default Message;