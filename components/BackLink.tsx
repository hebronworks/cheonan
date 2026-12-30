"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { wasVisited } from "@/lib/visited";

// GitHub Pages 미리보기는 첫 주소가 바로 천안 페이지다
const home = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1" ? "/" : "/cheonan";

/** 천안 페이지에서 왔으면 보던 위치로, 주소로 바로 들어왔으면 천안 페이지 첫 화면으로 간다. */
export function BackLink(props: Omit<React.ComponentProps<typeof Link>, "href">) {
  const router = useRouter();

  // 돌아갈 때 맨 위에서부터 부드럽게 내려가지 않고 보던 자리가 바로 보이게, 잠시 스크롤 효과를 끈다
  useEffect(() => {
    const { style } = document.documentElement;
    style.scrollBehavior = "auto";
    return () => { setTimeout(() => { style.scrollBehavior = ""; }, 600); };
  }, []);

  return (
    <Link {...props} href={home} onClick={(e) => {
      if (!wasVisited() || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      router.back();
    }} />
  );
}
