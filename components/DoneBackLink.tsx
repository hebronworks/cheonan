"use client";

const home = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1" ? "/" : "/cheonan"}`;

/** 문의 완료 화면에서 문의하던 자리로 뒤로가기. 주소로 바로 들어왔으면 돌아갈 곳이 없으므로 천안 페이지로 간다. */
export function DoneBackLink(props: Omit<React.ComponentProps<"a">, "href">) {
  return (
    <a {...props} href={home} onClick={(e) => {
      if (!document.referrer.startsWith(`${location.origin}/`) || history.length < 2 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      history.back();
    }} />
  );
}
