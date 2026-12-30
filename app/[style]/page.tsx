// 스타일별 주소 /1 ~ /5. 화면은 app/cheonan/page.tsx 와 같다. 스타일이 정해지면 이 폴더를 지운다.
import type { Metadata } from "next";
import { STYLES } from "@/lib/style";

export { default } from "../cheonan/page";

// 메인과 내용이 같은 시안이라 검색에는 메인(/)만 나오게 한다
export const metadata: Metadata = { robots: { index: false, follow: true } };

export const dynamicParams = false;
export const generateStaticParams = () => STYLES.map((style) => ({ style }));
