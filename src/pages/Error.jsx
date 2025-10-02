import React from "react";
import { useNavigate } from "react-router-dom";

export const Error = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-5 text-center">
      <h1 className="text-6xl md:text-8xl font-bold text-red-500 mb-4">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold mb-2">
        Halaman Tidak Ditemukan
      </h2>
      <p className="text-gray-600 mb-6">
        Maaf, halaman sedang masa development
      </p>
      <button
        onClick={() => navigate("/")}
        className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        Kembali ke Beranda
      </button>
    </div>
  );
};
