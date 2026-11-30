import Image from "next/image";

export default function TrialForm({ hero = false }: { hero?: boolean }) {
  const prompt = "演示 · 输入 ASIN 或商品链接";
  return (
    <form className="agent" id={hero ? "trialForm" : undefined} autoComplete="off" aria-label="商品 AI 可见性演示">
      <canvas className="trial-specular" aria-hidden="true" />
      <div className="agent-field">
        <input id={hero ? "trialInput" : undefined} type="text" spellCheck={false} enterKeyHint="search"
          placeholder={prompt} aria-label="演示用 ASIN 或亚马逊商品链接" />
        <span className="agent-prompts" aria-hidden="true"><span>{prompt}</span><span>演示 · 查看 AI 可见性样例</span></span>
      </div>
      <button className="agent-send" type="submit" aria-label="查询">
        <Image unoptimized src="/assets/trial-submit.svg" width={20} height={20} alt="" />
      </button>
    </form>
  );
}
