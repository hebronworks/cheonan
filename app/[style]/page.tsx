// 스타일별 주소 /1 ~ /5. 화면은 app/cheonan/page.tsx 와 같다. 스타일이 정해지면 이 폴더를 지운다.
import { STYLES } from "@/lib/style";

export { default, metadata } from "../cheonan/page";

export const dynamicParams = false;
export const generateStaticParams = () => STYLES.map((style) => ({ style }));
