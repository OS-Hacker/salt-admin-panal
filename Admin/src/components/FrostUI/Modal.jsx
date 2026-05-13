import React, { useEffect, useState } from "react";

const Modal = ({ isOpen, onClose, size, animation, centered, children }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  if (!isOpen) return null;

  const getModalSizeClass = () => {
    switch (size) {
      case "sm":
        return "max-w-sm";
      case "md":
        return "max-w-md";
      case "lg":
        return "max-w-lg";
      case "2xl":
        return "max-w-2xl";
      case "3xl":
        return "max-w-3xl";
      case "4xl":
        return "max-w-4xl";
      case "5xl":
        return "max-w-5xl";
      case "6xl":
        return "max-w-6xl";
      case "7xl":
        return "max-w-7xl";
      default:
        return "max-w-md";
    }
  };

  const getModalAnimationClass = () => {
    switch (animation) {
      case "scaling":
        return "scale-0";
      case "slide-down":
        return "translate-y-[-100%]";
      default:
        return "scale-0";
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-gray-900 opacity-50" onClick={onClose} />

      <div
        className={`modal-container bg-white rounded-lg shadow-lg overflow-hidden fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${
          centered ? "flex items-center" : ""
        } ${getModalSizeClass()} ${getModalAnimationClass()}`}
      >
        {children}
      </div>
    </>
  );
};

export default Modal;
