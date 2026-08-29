import { LogOut, X } from "lucide-react";

function LogoutModal({ onCancel, onConfirm }) {
  return (
    <div
      className="idims-logout-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onCancel();
        }
      }}
    >
      <div
        className="idims-logout-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="logout-title"
      >

        {/* CLOSE BUTTON */}
        <button
          type="button"
          className="idims-logout-close"
          onClick={onCancel}
          aria-label="Close"
        >
          <X size={17} />
        </button>


        {/* ICON */}
        <div className="idims-logout-icon">
          <LogOut size={26} />
        </div>


        {/* TITLE */}
        <div
          id="logout-title"
          className="idims-logout-title"
        >
          Log out?
        </div>


        {/* DESCRIPTION */}
        <div className="idims-logout-text">
          Are you sure you want to log out of your IDIMS
          account? You'll need to sign in again to continue.
        </div>


        {/* ACTIONS */}
        <div className="idims-logout-actions">

          <button
            type="button"
            className="idims-btn-cancel"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            type="button"
            className="idims-btn-confirm"
            onClick={onConfirm}
          >
            Log Out
          </button>

        </div>

      </div>
    </div>
  );
}

export default LogoutModal;