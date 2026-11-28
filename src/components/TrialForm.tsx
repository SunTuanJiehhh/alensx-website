import Image from "next/image";

export default function TrialForm({ hero = false }: { hero?: boolean }) {
  const prompt = "输入 ASIN 或亚马逊商品链接";
  return (
    <form className="agent" id={hero ? "trialForm" : undefined} autoComplete="off" aria-label="查询商品的 AI 可见性">
      <canvas className="trial-specular" aria-hidden="true" />
      <div className="agent-field">
        <input id={hero ? "trialInput" : undefined} type="text" spellCheck={false} enterKeyHint="search"
          placeholder={prompt} aria-label="ASIN 或亚马逊商品链接" />
        <span className="agent-prompts" aria-hidden="true"><span>{prompt}</span><span>免费查询商品的 AI 可见性</span></span>
      </div>
      <button className="agent-send" type="submit" aria-label="查询">
        <Image unoptimized src="/assets/trial-submit.svg" width={24} height={24} alt="" />
      </button>
    </form>
  );
}
