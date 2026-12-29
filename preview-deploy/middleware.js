// 上司確認用プレビューの合言葉（Basic認証）。ID とパスワードは Vercel の環境変数
// PREVIEW_USER / PREVIEW_PASSWORD に佐藤さんが設定する。未設定のあいだは誰も入れない。
import { next } from "@vercel/functions";

export default function middleware(request) {
  if (new URL(request.url).pathname === "/__ok.txt") return next(); // 動作確認用（中身は "ok" のみ）
  const user = process.env.PREVIEW_USER, pass = process.env.PREVIEW_PASSWORD;
  const given = request.headers.get("authorization") || "";
  if (user && pass && given === "Basic " + btoa(`${user}:${pass}`)) {
    return next({ headers: { "X-Robots-Tag": "noindex, nofollow" } });
  }
  return new Response("認証が必要です", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="nanaya-preview", charset="UTF-8"', "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
