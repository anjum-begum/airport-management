import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Splash() {
  const nav = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => nav("/login"), 1500); // go to login after short splash
    return () => clearTimeout(t);
  }, [nav]);

  return (
    <div className="flex items-center justify-center h-72">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Airport Management System</h1>
        <p className="mt-2 text-gray-600">Frontend-only demo — powered by React Context</p>
      </div>
    </div>
  );
}
