import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

// 시안(/1~/5)과 완료 화면은 각 페이지의 noindex 로 검색에서 뺀다. 여기서 막으면 noindex 를 읽지 못한다
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
