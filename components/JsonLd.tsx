import { practiceAreas } from "@/content/cheonan";
import { parkSangwoo } from "@/content/attorneys";
import { site } from "@/content/site";

/** 검색 엔진이 사무소 정보(이름·주소·상담 시간)를 읽는 구조화 데이터. 화면에는 보이지 않는다 */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: site.firmName,
    url: `${site.url}/`,
    image: `${site.url}${parkSangwoo.hero.bannerPhoto.src}`,
    description: site.defaultDescription,
    address: { "@type": "PostalAddress", addressCountry: "KR", addressRegion: "충청남도", addressLocality: "천안시 동남구", streetAddress: "청수9로 1, 3층 304, 305호(청당동, 청오빌딩)" },
    areaServed: { "@type": "City", name: "천안시" },
    openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "18:00" },
    knowsAbout: practiceAreas.items.map((a) => `형사 ${a.label}`),
    employee: { "@type": "Person", name: parkSangwoo.name, jobTitle: parkSangwoo.role },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
