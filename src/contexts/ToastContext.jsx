import React, { createContext, useContext, useState } from 'react';
import { Toast } from '../components/Toast';

const ToastContext = createContext();

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState({
    isVisible: false,
    message: '',
    type: 'success',
    duration: 3000
  });

  const showToast = (message, type = 'success', duration = 3000) => {
    setToast({
      isVisible: true,
      message,
      type,
      duration
    });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  const showSuccessToast = (message, duration = 3000) => {
    showToast(message, 'success', duration);
  };

  const showErrorToast = (message, duration = 3000) => {
    showToast(message, 'error', duration);
  };

  const showInfoToast = (message, duration = 3000) => {
    showToast(message, 'info', duration);
  };

  return (
    <ToastContext.Provider value={{ showToast, showSuccessToast, showErrorToast, showInfoToast, hideToast }}>
      {children}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
        duration={toast.duration}
      />
    </ToastContext.Provider>
  );
}; 