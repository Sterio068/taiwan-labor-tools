// 對外聯絡管道。不在網站上公開個人信箱；回報走 GitHub Issues（公開、免費、不需額外服務）。
export const FEEDBACK_REPO_URL = "https://github.com/Sterio068/taiwan-labor-tools";

export function buildFeedbackIssueUrl({
  title = "勞工權益站回報",
  body = "頁面網址：\n問題描述：\n參考來源：\n",
}: { title?: string; body?: string } = {}) {
  const params = new URLSearchParams({ title, body });
  return `${FEEDBACK_REPO_URL}/issues/new?${params.toString()}`;
}
