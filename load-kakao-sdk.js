// 실제 JavaScript 앱 키는 환경별 Git 미추적 설정에서만 읽습니다.
(() => {
  const key = window.KAKAO_MAPS_JS_KEY || '';
  if (!/^[a-f0-9]{32}$/i.test(key)) return;
  const script = document.createElement('script');
  script.src = 'https://dapi.kakao.com/v2/maps/sdk.js?autoload=false&libraries=services&appkey='
    + encodeURIComponent(key);
  script.onload = () => {
    window.kakao.maps.load(() => window.dispatchEvent(new Event('kakao-map-ready')));
  };
  script.onerror = () => console.warn('지도 SDK를 불러올 수 없습니다. 장소 목록을 이용해 주세요.');
  document.head.appendChild(script);
})();
