"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { validate, LIMITS, type ConsultInput, type FieldErrors } from "@/lib/consult";
import { form as copy } from "@/content/cheonan";
import { site } from "@/content/site";
import { MAIN_STYLE, styleFromUrl } from "@/lib/style";
import { clearScroll, saveScroll } from "@/lib/submitScroll";
import { prepareTurnstile, renewToken, takeToken, tokenProblem } from "@/lib/turnstile";
import { Lines } from "./Lines";

type Status = "idle" | "sending" | "success" | "error";
type FieldKey = "name" | "phone" | "message";

/**
 * 상단(04)·하단(08)에서 함께 쓰는 공통 상담 폼.
 * 순서: 개인정보 동의 → 성함* → 연락처* → 남기실 말씀 → 문의 제출
 * 문구는 content/cheonan.ts 의 form 에서 바꾼다. 인스턴스마다 useId 로 입력 id 가 겹치지 않는다.
 * 동의 체크는 운영자 요청으로 처음부터 켜져 있다. 직접 체크하게 하려면 AGREE_BY_DEFAULT 를 false 로 바꾼다.
 */
const AGREE_BY_DEFAULT = true;
const EMPTY: ConsultInput = { name: "", phone: "", message: "", agree: AGREE_BY_DEFAULT };

/** 처리방침을 보고 돌아왔을 때 입력하던 내용을 되살린다. 이 탭의 메모리에만 두고 저장하지 않는다. */
const drafts = new Map<string, ConsultInput>();

/** 접수 시트에 연결된 구글 앱스 스크립트 주소 */
const ENDPOINT = "https://script.google.com/macros/s/AKfycbw9empd02maUi3hUq2baTOqbMDiYX5lPfB65pmgXpp8PVwj03_Jr8pOe0sIaoWpL0LxcA/exec?site=cheonan";

/** 접수 후 이동하는 완료 화면. 광고·분석 도구의 페이지 조회로 전환을 셀 수 있게 새로 불러온다 */
const DONE_URL = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/submit${process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1" ? "/" : ""}`;
/** 폼이 뜬 뒤 이보다 빨리 제출하면 봇으로 보고 보내지 않는다 */
const MIN_FILL_MS = 2000;

/** 접속 IP (스팸 확인용). 못 가져와도 접수는 진행한다 */
async function getIp(): Promise<string> {
  try {
    const res = await fetch("https://api.ipify.org?format=json", { signal: AbortSignal.timeout(3000) });
    return (await res.json()).ip || "";
  } catch {
    return "";
  }
}

/**
 * 앱스 스크립트로 보내고 시트에 저장됐는지 돌려준다.
 * 응답을 읽지 못하는 환경이면 읽지 않는 방식으로 한 번 더 보낸다. 같은 문의는 스크립트가 10분 동안 한 번만 저장한다.
 */
async function send(body: string): Promise<boolean> {
  const post = (mode: RequestMode) => fetch(ENDPOINT, {
    method: "POST",
    mode,
    headers: { "content-type": "text/plain;charset=utf-8" },
    body,
    signal: AbortSignal.timeout(20000),
  });
  try {
    const res = await post("cors");
    return (await res.json()).ok === true;
  } catch (e) {
    if (e instanceof DOMException) throw e; // 시간 초과
    await post("no-cors");
    return true;
  }
}

export function ConsultForm({ id }: { id: string }) {
  const uid = useId();
  const [values, setValues] = useState<ConsultInput>(() => drafts.get(id) ?? EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    // 완료 화면에서 뒤로 왔을 때 '전송 중'으로 멈춰 있지 않게 한다
    const onShow = (e: PageTransitionEvent) => { if (e.persisted) { setStatus("idle"); clearScroll(); } };
    addEventListener("pageshow", onShow);
    return () => removeEventListener("pageshow", onShow);
  }, []);

  useEffect(() => {
    if (status === "success") drafts.delete(id);
    else drafts.set(id, values);
  }, [id, status, values]);

  const set = <K extends keyof ConsultInput>(k: K, v: ConsultInput[K]) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (status === "sending") return; // 중복 클릭 방지
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`${uid}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    // 사람에게 안 보이는 칸이 채워졌으면 봇: 보내지 않고, 완료 화면(전환 집계)으로도 넘기지 않는다
    if (honeypot.current?.value) {
      setStatus("success");
      setValues(EMPTY);
      return;
    }
    if (Date.now() - startedAt.current < MIN_FILL_MS) {
      setErrorMsg(copy.errors.too_fast);
      setStatus("error");
      return;
    }
    setStatus("sending");
    setErrorMsg("");
    try {
      const params = new URLSearchParams(location.search);
      const from = (key: string) => params.get(key) ?? "";
      const [ip, token] = await Promise.all([getIp(), takeToken()]);
      const saved = await send(JSON.stringify({
        ...values, token, botError: token ? "" : tokenProblem(), ip, page: "천안 변호사",
        style: styleFromUrl() ?? MAIN_STYLE, photo: from("photo"), gclid: from("gclid"), utm_source: from("utm_source"),
      }));
      renewToken();
      if (!saved) {
        setErrorMsg(copy.errors.upstream);
        setStatus("error");
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }
      setValues(EMPTY);
      saveScroll();
      location.assign(DONE_URL);
      return;
    } catch {
      renewToken();
      setErrorMsg(copy.errors.network);
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const inputCls =
    "type-input block w-full rounded-[var(--radius-xl)] border border-input-line bg-input px-[var(--sp-12)] text-ink outline-none transition placeholder:text-black/40 focus:border-closing focus:bg-white";
  const errCls = "mt-[var(--sp-4)] text-[13px] text-required";

  if (status === "success") {
    return (
      <p ref={statusRef} tabIndex={-1} role="status" className="type-body rounded-[var(--radius-xl)] bg-input p-[var(--sp-24)] text-center">
        <Lines lines={copy.success} />
      </p>
    );
  }

  const Label = ({ k }: { k: FieldKey }) => (
    <label htmlFor={`${uid}-${k}`} className="type-label block text-label">
      {copy.fields[k].label}
      {copy.fields[k].required && (
        <span className="text-required" aria-hidden="true"> *</span>
      )}
      {copy.fields[k].required && <span className="sr-only"> (필수)</span>}
    </label>
  );

  return (
    <form onSubmit={onSubmit} onFocus={prepareTurnstile} noValidate aria-busy={status === "sending"} className="flex flex-col">
      {/* 허니팟: 보조기기와 화면에서 숨김 */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          website
          <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {/* 개인정보 동의 */}
      <div>
        <div className="type-consent flex min-h-11 items-center gap-[var(--sp-10)] text-sub">
          <input
            id={`${uid}-agree`}
            type="checkbox"
            checked={values.agree}
            onChange={(e) => set("agree", e.target.checked)}
            aria-invalid={!!errors.agree}
            aria-describedby={errors.agree ? `${uid}-agree-err` : undefined}
            className="h-[18px] w-[18px] shrink-0 accent-[var(--c-check)]"
          />
          <label htmlFor={`${uid}-agree`} className="cursor-pointer">
            <Link href={site.links.privacy.href} className="underline underline-offset-4">{copy.consent.link}</Link>
            {copy.consent.rest}
          </label>
        </div>
        {errors.agree && <p id={`${uid}-agree-err`} className={errCls}>{errors.agree}</p>}
      </div>

      <div className="mt-[var(--sp-4)] flex flex-col gap-[var(--sp-20)]">
        {/* 성함 */}
        <div>
          <Label k="name" />
          <input
            id={`${uid}-name`} name="name" autoComplete="name" placeholder={copy.fields.name.placeholder}
            maxLength={LIMITS.name} value={values.name} onChange={(e) => set("name", e.target.value)}
            aria-required="true" aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${uid}-name-err` : undefined}
            className={`${inputCls} mt-[var(--sp-8)]`} style={{ height: "var(--field-h)" }}
          />
          {errors.name && <p id={`${uid}-name-err`} className={errCls}>{errors.name}</p>}
        </div>

        {/* 연락처 */}
        <div>
          <Label k="phone" />
          <input
            id={`${uid}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel"
            placeholder={copy.fields.phone.placeholder} maxLength={LIMITS.phone} value={values.phone}
            onChange={(e) => set("phone", e.target.value)} aria-required="true" aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
            className={`${inputCls} mt-[var(--sp-8)]`} style={{ height: "var(--field-h)" }}
          />
          {errors.phone && <p id={`${uid}-phone-err`} className={errCls}>{errors.phone}</p>}
        </div>

        {/* 남기실 말씀 */}
        <div>
          <Label k="message" />
          <textarea
            id={`${uid}-message`} name="message" placeholder={copy.fields.message.placeholder}
            maxLength={LIMITS.message} value={values.message} onChange={(e) => set("message", e.target.value)}
            aria-invalid={!!errors.message}
            className={`${inputCls} mt-[var(--sp-8)] resize-y py-[var(--sp-12)]`} style={{ height: "var(--textarea-h)" }}
          />
          {errors.message && <p className={errCls}>{errors.message}</p>}
        </div>

        <button
          type="submit" disabled={status === "sending"}
          className="type-submit flex w-full items-center justify-center rounded-[var(--radius-xl)] bg-button text-button-text transition disabled:opacity-60"
          style={{ height: "var(--field-h)" }}
        >
          {status === "sending" ? copy.submit.sending : copy.submit.idle}
        </button>
      </div>

      <p
        ref={statusRef} tabIndex={-1} role="alert"
        className={`mt-[var(--sp-12)] text-[14px] leading-relaxed text-required ${status === "error" ? "" : "sr-only"}`}
      >
        {status === "error" ? errorMsg : ""}
      </p>
    </form>
  );
}
