/*
  사이트 공통 정보: 상호, 주소, 연락처, 공통 링크
  ─────────────────────────────────────────────
  ⚠ 법률 광고 필수 표기(대표·광고책임변호사, 주소, 사업자번호)를 바꿀 때는
    반드시 운영자/담당 변호사 확인 후 수정한다.
  ⚠ 폼 수신처나 비밀키는 여기에 넣지 않는다. (서버 환경 변수 전용)
*/
import type { ImageAsset } from "./types";

/**
 * 사무소 이름 — 사업자등록증 상호 그대로 ("법률사무소 박상우" 아님).
 * office 한 줄만 바꾸면 모든 스타일과 푸터, 약관에 함께 반영된다.
 */
export const firm = {
  office: "변호사 박상우 법률사무소",
  partner: "법무법인 지킴", // 박승수 변호사 소속 (2026-12-30 운영자 확인)
};

const address = "충청남도 천안시 동남구 청수9로 1, 3층 304, 305호(청당동, 청오빌딩)";

export const site = {
  /** 운영 도메인 */
  url: "https://pswlaw.kr",

  /** 네이버·구글 검색 노출. 광고 문구("최고" 등)를 변호사가 확인한 뒤 true 로 바꾼다 */
  searchOpen: false as boolean,

  /**
   * 검색 결과·공유 화면에 나오는 제목과 설명. 페이지에 이미 있는 사실만 쓴다.
   * '전문'(변협 전문분야 등록 필요), '최고' 같은 표현은 변호사 광고 규정 때문에 넣지 않는다.
   */
  defaultTitle: `천안변호사 박상우 | ${firm.office}`,
  defaultDescription:
    "천안 변호사 박상우 법률사무소. 서울대 법대, 검사 출신, 40년 법조 경력. 성범죄·사기·경제·폭력·교통·마약 등 형사 사건 상담. 천안시 동남구 청당동.",
  keywords: [
    "천안변호사", "천안 변호사", "천안형사변호사", "천안 형사 변호사", "천안 검사 출신 변호사",
    "천안 성범죄 변호사", "천안 사기 변호사", "천안 마약 변호사", "천안 교통사고 변호사", "천안 폭행 변호사",
    "천안 법률사무소", "청당동 변호사", "박상우 변호사",
  ],
  /** 네이버 서치어드바이저·구글 서치콘솔의 소유확인 코드(content 값). 받으면 여기에 넣는다 */
  verification: { naver: "", google: "" },

  /** 로고 이미지. 원본 파일을 받으면 src 를 지정. null 이면 logoText 글자로 표시 */
  logo: { src: null, alt: firm.office } as ImageAsset,
  logoText: "",

  /** 푸터 상호 */
  firmName: firm.office,

  /** 푸터 사업자 정보 — 사업자등록증 기준 (2026-12-30 운영자 제공). 한 칸이 한 줄 */
  businessInfo: [
    "대표변호사 박상우 | 광고책임변호사 박상우",
    "사업자등록번호 312-27-16101",
    address,
  ],
  address,

  contact: {
    title: `${firm.office} 문의방법`,
    hours: "평일: 10:00- 18:00 점심: 12:00 - 13:00",
  },

  links: {
    /** 본문은 content/policies.ts */
    privacy: { label: "개인정보 처리방침", href: "/privacy" },
    disclaimer: { label: "면책약관", href: "/disclaimer" },
  },

  copyright: `© 2024. ${firm.office}. All rights reserved.`,
};
