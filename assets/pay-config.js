/* 홈피신 결제 설정 — 결제 관련 바꿀 곳은 이 파일 하나뿐입니다.
 *
 * ★ CLIENT_KEY: 토스페이먼츠 결제위젯 클라이언트 키.
 *   지금 값은 토스페이먼츠가 공개 문서·공식 예제에 올려 둔 '문서용 테스트 키'입니다. 돈이 나가지 않습니다.
 *   계약 뒤: 토스페이먼츠 개발자센터 > API 키 > '결제위젯 연동 키'의 라이브 클라이언트 키(live_gck_로 시작)로 이 한 줄만 바꿉니다.
 *   (클라이언트 키는 화면에 드러나도 되는 키입니다. 시크릿 키는 절대 여기에 넣지 않습니다 — 승인 서버에만.)
 *
 * ★ CONFIRM_URL: 결제 승인 서버 주소. 시크릿 키로 토스에 '승인'을 요청하는 곳입니다.
 *   비어 있으면 승인 단계를 건너뜁니다(테스트 키일 때만 의미 있음).
 *   라이브 키인데 이 칸이 비어 있으면 결제 버튼이 켜지지 않습니다(승인 없이 돈을 받는 일을 막기 위해).
 */
window.HPS_PAY = {
  CLIENT_KEY: 'test_gck_docs_Ovk5rk1EwkEbP0W43n07xlzm',
  CONFIRM_URL: '',

  // 실제 도메인. 테스트 키인 동안 이 주소에서는 결제 버튼을 켜지 않고 지금처럼 상담 신청을 보여 줍니다.
  // (테스트 결제는 손님이 '결제했다'고 착각할 수 있어서.) 주소 끝에 ?paytest=1 을 붙이면 여기서도 테스트 화면을 볼 수 있습니다.
  LIVE_HOSTS: ['hompsin.co.kr', 'www.hompsin.co.kr'],

  // 요금(부가세 포함, 원). 승인 서버도 같은 표로 금액을 다시 확인합니다 — 바꿀 땐 둘 다.
  // desc·note 는 첫 화면 요금제 카드 글 그대로.
  PLANS: {
    ssaeng: { name: '쌩기본', amount: 9900,  desc: '다 만든 홈페이지를 수정 없이 그대로 두고 싶을 때', note: '수정 · 상담 알림 · 광고 측정 · 성과 화면은 빠집니다' },
    basic:  { name: '기본',   amount: 29000, desc: '가게 하나를 한 장에 다 보여주는 홈페이지' },
    plus:   { name: '플러스', amount: 59000, desc: '여러 페이지 홈페이지와 광고용 랜딩까지' }
  },

  // 주문번호 모양: hps-<요금제>-<시각>-<임의값>. 요금제를 주문번호에 넣어, 저장해 둔 값이 없어도(앱 전환 등) 금액을 검사할 수 있게 함.
  planOf: function (orderId) { var m = /^hps-([a-z]+)-/.exec(orderId || ''); return m && this.PLANS[m[1]] ? m[1] : null; },

  isTest: function () { return this.CLIENT_KEY.indexOf('test_') === 0; },
  on: function () {
    if (!this.isTest()) return !!this.CONFIRM_URL;
    if (this.LIVE_HOSTS.indexOf(location.hostname) < 0) return true;
    return /[?&]paytest=1(&|$)/.test(location.search);
  }
};
