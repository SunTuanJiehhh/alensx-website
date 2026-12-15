"use client";

import Image from "next/image";
import { LOGIN_URL } from "@/content/site";

export default function TrialForm({ hero = false }: { hero?: boolean }) {
  return (
    <form className="agent" id={hero ? "trialForm" : undefined} autoComplete="off" aria-label="查询商品的 AI 可见性"
      action={LOGIN_URL} method="get" onSubmit={event => {
        const field = event.currentTarget.elements.namedItem("asin") as HTMLInputElement;
        field.value = field.value.trim().toUpperCase();
      }}>
      <div className="agent-field">
        <input id={hero ? "trialInput" : undefined} type="text" name="asin" required pattern=" *[A-Za-z0-9]{10} *"
          title="请输入 10 位字母或数字组成的 ASIN" spellCheck={false} enterKeyHint="search"
          placeholder="输入 ASIN，免授权快测" aria-label="商品 ASIN" />
      </div>
      <button className="agent-send" type="submit" aria-label="前往登录，开始单品快测">
        <Image unoptimized src="/assets/trial-submit.svg" width={20} height={20} alt="" />
      </button>
    </form>
  );
}
