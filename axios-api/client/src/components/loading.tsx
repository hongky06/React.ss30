import React from "react";

export default function Loading() {
  return (
    <>
      <div style={overlayStyle}>
        <div style={spinnerStyle}></div>
      </div>

      {/* CSS keyframes viết bằng thẻ <style> */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </>
  );
}

// style object
const overlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(255, 255, 255, 0.7)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999,
};

const spinnerStyle: React.CSSProperties = {
  width: "50px",
  height: "50px",
  border: "6px solid #f3f3f3",
  borderTop: "6px solid #3498db",
  borderRadius: "50%",
  animation: "spin 1s linear infinite",
};
