import { useState } from "react";

export function AppButton({
  children,
  onClick,
  disabled = false,
}) {
  const [showPopup, setShowPopup] = useState(false);

  const handleClick = () => {
    setShowPopup(true);

    if (onClick) {
      onClick();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={disabled}
        style={{
          padding: "10px 18px",
          borderRadius: "8px",
          border: "none",
          cursor: disabled ? "not-allowed" : "pointer",
          fontWeight: "600",
        }}
      >
        {children}
      </button>

      {showPopup && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "rgba(0,0,0,0.4)",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "white",
              padding: "24px",
              borderRadius: "12px",
              minWidth: "280px",
              textAlign: "center",
            }}
          >
            <h3>Success</h3>

            <p>FE-core component is working!</p>

            <button
              type="button"
              onClick={() => setShowPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}