"use client";

import Image from "next/image";
import SiteLink from "./SiteLink";
import { LOGIN_URL } from "@/content/site";

export default function TrialForm({ hero = false, samples = hero }: { hero?: boolean; samples?: boolean }) {
  return <>
    <form className="agent" id={hero ? "trialForm" : undefined} autoComplete="off" aria-label="查询商品的 AI 可见性"
      action={LOGIN_URL} method="get" onSubmit={event => {
        const field = event.currentTarget.elements.namedItem("asin") as HTMLInputElement;
        field.value = field.value.trim().toUpperCase();
      }}>
      <div className="agent-field">
        <input id={hero ? "trialInput" : undefined} type="text" name="asin" required pattern=" *[A-Za-z0-9]{10} *"
          title="请输入 10 位字母或数字组成的 ASIN" spellCheck={false} enterKeyHint="search"
          placeholder={samples ? "输入任意 ASIN，免授权跑一轮洁净探针（查看基础可见度）" : "输入 ASIN，免授权快测"} aria-label="商品 ASIN" />
        {samples && <span className="short-prompt" aria-hidden="true">输入 ASIN，免授权快测</span>}
      </div>
      <button className="agent-send" type="submit" aria-label="前往登录，开始单品快测">
        <Image unoptimized src="/assets/trial-submit.svg" width={20} height={20} alt="" />
      </button>
    </form>
    {samples && <div className="trial-samples">
      <p>真实采样样例 · 2026 年 11 月 <SiteLink href="/resources/cases/cooker">厨房电器 ↗</SiteLink> <SiteLink href="/resources/cases/storage">家居 ↗</SiteLink></p>
      <p>登录后继续。无需 SP-API 授权即可看大概位置，接入店铺官方只读授权后，按真实客群画像深度诊断。</p>
    </div>}
  </>;
}
