export const STYLES = ["1", "2", "3", "4", "5"] as const;
export type Style = (typeof STYLES)[number];
/** 도메인 첫 화면(/)에 보여 줄 스타일 */
export const MAIN_STYLE: Style = "5";
export const isStyle = (v: unknown): v is Style => STYLES.includes(v as Style);

/** 주소에서 스타일을 읽는다: /3 또는 예전 링크 ?style=3. 없으면 null */
export function styleFromUrl(): Style | null {
  const last = location.pathname.split("/").filter(Boolean).at(-1);
  if (isStyle(last)) return last;
  const asked = new URLSearchParams(location.search).get("style");
  return isStyle(asked) ? asked : null;
}

/** 스타일별 주소. 정적 배포에서는 끝에 / 가 붙는다 */
export const stylePath = (style: Style) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${style}${process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1" ? "/" : ""}`;
