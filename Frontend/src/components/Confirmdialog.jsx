
function ConfirmDialog({
  isOpen,
  title = "Confirm Action",
  message = "Are you sure?",
  onConfirm,
  onCancel
}) {
  if (!isOpen) return null;

  return (
    <div className="dialog-overlay">
      <div className="dialog-box">
        <h3>{title}</h3>
        <p>{message}</p>

        <div className="dialog-actions">
          <button onClick={onCancel} className="cancel-btn">
            Cancel
          </button>

          <button onClick={onConfirm} className="delete-btn">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
