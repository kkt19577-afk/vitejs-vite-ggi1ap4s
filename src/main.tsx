import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
import React, { useEffect } from 'react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold">아스타나 탁송</h1>
          </div>
          <nav className="space-x-4">
            <a href="#services" className="hover:text-blue-600">서비스 안내</a>
            <a href="#about" className="hover:text-blue-600">회사 소개</a>
            <a href="#contact" className="hover:text-blue-600">문의/예약</a>
          </nav>
        </div>
      </header>

      <section className="bg-gradient-to-r from-gray-100 to-gray-200 py-20 text-center">
        <h2 className="text-4xl font-extrabold mb-4">안전하고 신속한 차량 탁송 서비스</h2>
        <a href="#contact" className="px-6 py-3 bg-blue-600 text-white rounded-2xl shadow hover:bg-blue-700">지금 예약하기</a>
      </section>
    </div>
  );
}
