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
  defaultTitle: firm.office,
  defaultDescription:
    "엘리트 검사 출신 박상우 변호사. 좋은 자리를 마다하고, 고향 충청에서 사명감으로 일합니다.",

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
