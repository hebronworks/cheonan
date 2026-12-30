"use client";

import Image from "next/image";
import { createContext, useContext } from "react";
import { CoverImage } from "@/components/ui/CoverImage";
import { hero } from "@/content/cheonan";
import type { ImageAsset } from "@/content/types";

export type PhotoId = "1" | "2" | "3";
/** 비교 버튼에서 고른 첫 화면 사진. "1" 은 스타일마다 지금 쓰는 사진 */
export const PhotoContext = createContext<PhotoId>("1");

function useHeroPhoto(original: ImageAsset) {
  const id = useContext(PhotoContext);
  return id === "1" ? original : hero.profile.photoOptions[id];
}

/** 스타일 1: 첫 화면 틀을 꽉 채우는 사진 */
export function HeroCover() {
  const image = useHeroPhoto(hero.profile.photo);
  return (
    <>
      <CoverImage image={image} priority />
      {/* 비교용 밝은 사진: 약력이 읽히도록 아래쪽만 어둡게 */}
      {image !== hero.profile.photo && <div className="absolute inset-0 bg-[linear-gradient(transparent_54%,rgb(20_30_26/.6)_72%,rgb(20_30_26/.82))]" />}
    </>
  );
}

/** 스타일 2~5: 열 너비에 맞춘 사진 */
export function HeroPhoto() {
  const { src, alt, ratio } = useHeroPhoto(hero.profile.bannerPhoto);
  if (!src) return null;
  const [w, h] = (ratio ?? "1 / 1").split("/").map(Number);
  return <Image key={src} src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`} alt={alt} width={w} height={h} sizes="(max-width: 500px) 100vw, 500px" priority />;
}
