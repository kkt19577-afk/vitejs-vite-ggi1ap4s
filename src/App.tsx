import React, { useEffect } from 'react';

// 간단한 외부 스크립트 로더 (토스 SDK)
function useScript(src: string, attrs = {}) {
  useEffect(() => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) return;
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
    document.body.appendChild(s);
    return () => { document.body.removeChild(s); };
  }, [src]);
}

const App = () => {
  // 토스페이먼츠 SDK 로딩 (필요 시 주석 해제)
  // useScript('https://js.tosspayments.com/v1', {})

  const handleTossPay = () => {
    alert('토스페이먼츠 결제 예시 (테스트). 실제 키/서버 연동 필요');
  };

  const handleKakaoPay = () => {
    alert('카카오페이 결제 예시 (테스트). 서버에서 /v1/payment/ready 호출 필요');
  };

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

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto py-16 px-4 grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <h3 className="text-xl font-semibold mb-2">개인 차량 탁송</h3>
          <p>개인 고객님 차량을 원하는 장소까지 안전하고 빠르게 이동해 드립니다.</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <h3 className="text-xl font-semibold mb-2">법인/딜러 차량 탁송</h3>
          <p>법인, 중고차 매매업체, 렌트카 업체를 위한 전문 운송 서비스.</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <h3 className="text-xl font-semibold mb-2">긴급/특수 운송</h3>
          <p>긴급 차량 이송 및 특수 상황 대응 운송 서비스 제공.</p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h3 className="text-2xl font-bold mb-4">회사 소개</h3>
          <p>
            아스타나 탁송은 신뢰와 안전을 최우선으로 하는 차량 운송 전문 업체입니다.
            수년간의 경험과 검증된 기사 네트워크를 통해 고객님의 소중한 차량을 책임감 있게 운송해드립니다.
          </p>
        </div>
      </section>

      {/* Contact / Reservation */}
      <section id="contact" className="max-w-4xl mx-auto py-16 px-4 text-center">
        <h3 className="text-2xl font-bold mb-4">문
