import React from "react";
import Icon from "./Icon";

// Bottom Sheet 风格模态。覆盖在 app-shell 内（absolute inset），不溢出手机框。
export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-sheet__head">
          <h3 className="modal-sheet__title">{title}</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭">
            <Icon name="close" size={18} />
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}
