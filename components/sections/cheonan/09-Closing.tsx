/* 09 Closing · 마무리 — 원본 "Section 11"(60px 0 60px 0, 어두운 배경) [확인]
   + 원본 "divider"(푸터 위 1px 구분선, 색 rgb(58,74,67)) */
import { Section } from "@/components/layout/Section";
import { Lines } from "@/components/ui/Lines";
import { Reveal } from "@/components/ui/Reveal";
import { closing as c } from "@/content/cheonan";

export function Closing() {
  return (
    <>
      <Section id="closing" name="09 Closing · 메시지" pad="--pad-closing" gap="--gap-closing" className="bg-closing text-center text-white">
        <Reveal className="px-[var(--sp-12)]">
          <p className="type-closing">
            <Lines lines={c.message} />
          </p>
          <p className="mt-[var(--sp-24)] text-[17px] font-medium tracking-[-0.03em]">{c.sign}</p>
        </Reveal>
      </Section>
      <hr className="m-0 border-0 border-t border-footer-line" aria-hidden="true" />
    </>
  );
}
