const Modal = ({
  show,
  onConfirm,
  onCancel,
  title,
  content,
  confirmBtnText,
}) => {
  if (!show) return null;
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{title}</h3>
        <p>{content}</p>
        <div className="modal-actions">
          <button className="confirm-btn" onClick={onConfirm}>
            {confirmBtnText}
          </button>
          <button className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
export default Modal;
