import React from "react";

export default function Card({ title, children, className = "" }) {
  return (
    <div className={`bg-white p-4 rounded shadow ${className}`}>
      {title && <h4 className="font-semibold mb-2">{title}</h4>}
      {children}
    </div>
  );
}
