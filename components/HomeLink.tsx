"use client";

import { useEffect, useState } from "react";

const home = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1" ? "/" : "/cheonan"}`;

/** 문의한 페이지(보던 스타일 그대로)의 맨 위로 돌아간다. 주소로 바로 들어왔으면 천안 페이지로 간다. */
export function HomeLink(props: Omit<React.ComponentProps<"a">, "href">) {
  const [href, setHref] = useState(home);
  useEffect(() => {
    const from = document.referrer;
    if (from.startsWith(location.origin) && !new URL(from).pathname.includes("/submit")) setHref(from);
  }, []);
  return <a {...props} href={href} />;
}
