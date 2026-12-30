import { linesToText } from "@/components/ui/Lines";
import { caseResults } from "@/content/cheonan";

/** 두 줄로 적은 결과를 한 줄로 */
const oneLine = (s: string) => s.replace(/\n\(/g, "(").replace(/\n/g, " ");

/** 사례 카드 두 줄이 서로 반대로 흐른다 (스타일 2~4 공용). 마우스를 올리거나 키보드로 들어오면 멈춘다. */
export function CaseTicker({ speed = caseResults.speed }: { speed?: number }) {
  // 앞 절반은 왼쪽으로, 뒤 절반은 오른쪽으로 흐른다
  const half = Math.ceil(caseResults.items.length / 2);
  const rows = [caseResults.items.slice(0, half), caseResults.items.slice(half)].filter((r) => r.length);
  return (
    <div className="t-ticker" role="region" aria-label={linesToText(caseResults.title)} tabIndex={0}>
      {rows.map((cards, r) => {
        const fill = Math.max(1, Math.ceil(3 / cards.length)); // 카드가 적어도 화면을 채운다
        const group = Array.from({ length: fill }, () => cards).flat();
        return (
          <div key={r} className="t-ticker-row">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy > 0 || undefined}
                style={{ animationDuration: `${(group.length * 222) / speed}s` }}>
                {group.map((c, i) => (
                  <li key={i} aria-hidden={i >= cards.length || undefined}>
                    <span>{c.title.join(" ")}{c.note && <small>{c.note}</small>}</span>
                    <strong>{oneLine(c.result)}</strong>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        );
      })}
    </div>
  );
}
