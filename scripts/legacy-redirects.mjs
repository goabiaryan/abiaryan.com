import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE = "https://abiaryan.com";

/** Legacy paths that must 301 (or meta-refresh on GitHub Pages) and stay out of the sitemap. */
export const legacyRedirects = [
  ["/posts/intro-llms/", "/writing/intro-llms/"],
  ["/intro-llms/", "/writing/intro-llms/"],
  ["/posts/llm-evals/", "/writing/llm-evals/"],
  ["/llm-evals/", "/writing/llm-evals/"],
  ["/posts/automl-problems-2019/", "/writing/automl-problems/"],
  ["/posts/automl-survey-2019/", "/writing/automl-problems/"],
  ["/posts/automl-problems-2018/", "/writing/automl-problems/"],
  ["/machine-learning/posts/automl-problems-2018/", "/writing/automl-problems/"],
  ["/posts/associative-memory/", "/writing/associative-memory/"],
  ["/posts/2017-09-10-associative-memory/", "/writing/associative-memory/"],
  ["/machine-learning/posts/2017-09-10-associative-memory/", "/writing/associative-memory/"],
  ["/machinelearning/associative-memory/", "/writing/associative-memory/"],
  ["/posts/mlops-open-problems/", "/writing/mlops-open-problems/"],
  ["/ml-engineering/posts/mlops-open-problems/", "/writing/mlops-open-problems/"],
  ["/posts/game-ai/", "/writing/game-ai/"],
  ["/posts/2019-09-09-game-ai/", "/writing/game-ai/"],
  ["/machine-learning/posts/2019-09-09-game-ai/", "/writing/game-ai/"],
  ["/machinelearning/game-ai/", "/writing/game-ai/"],
  ["/why-games-for-ai/", "/writing/game-ai/"],
  ["/posts/why-tensorlayer/", "/writing/why-tensorlayer/"],
  ["/posts/2019-05-10-why-tensorlayer/", "/writing/why-tensorlayer/"],
  ["/ml-engineering/posts/2019-05-10-why-tensorlayer/", "/writing/why-tensorlayer/"],
  ["/machinelearning/why-tensorlayer/", "/writing/why-tensorlayer/"],
  ["/building-tensorlayer/", "/writing/why-tensorlayer/"],
  ["/tags/", "/writing/"],
  ["/blog/", "/writing/"],
  ["/posts/", "/writing/"],
  ["/categories/", "/writing/"],
  ["/news/", "/writing/"],
  ["/_pages/news/", "/writing/"],
  ["/author/admin/", "/writing/"],
  ["/fun-zone/posts/news/", "/writing/"],
  ["/fun-zone/posts/reading/", "/writing/"],
  ["/fun-zone/posts/re-learn/", "/writing/"],
  ["/podcast/posts/legal-tech/", "/writing/"],
  ["/extra-stuff/podcast/posts/legal-tech/", "/writing/"],
  ["/causality-the-book-of-why-1/", "/writing/"],
  ["/causality-the-book-of-why-2/", "/writing/"],
  ["/causality-the-book-of-why-intro/", "/writing/"],
  ["/causality-3-the-book-of-why/", "/writing/"],
  ["/causality-begin/", "/writing/"],
  ["/how-to-develop-agi/", "/writing/"],
  ["/open-questions-in-artificial-life/", "/writing/"],
  ["/state-of-ai-july-2019/", "/writing/"],
  ["/ml-engineering/posts/ds-best-practices/", "/writing/"],
  ["/teaching/", "/courses/"],
  ["/teaching/courses/", "/courses/"],
  ["/posts/teaching/", "/courses/"],
  ["/posts/gpu-engineering/", "/courses/"],
  ["/contact/", "/about/"],
  ["/cv/", "/about/"],
  ["/resume/", "/about/"],
  ["/publications/", "/about/"],
  ["/_pages/publications/", "/about/"],
  ["/posts/about/", "/about/"],
  ["/projects/", "/code/"],
  ["/tools/", "/code/"],
  ["/code/rlib/", "/code/"],
  ["/rlib/", "/code/"],
  ["/posts/code/", "/code/"],
  ["/posts/books/", "/books/"],
  ["/posts/speaking/", "/speaking/"],
  ["/posts/advisory/", "/advisory/"],
  ["/posts/writing/", "/writing/"],
];

const legacyPaths = new Set(legacyRedirects.map(([from]) => from));

export function isLegacyRedirect(pathname) {
  const withSlash = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return legacyPaths.has(withSlash);
}

function page(to) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Redirecting</title>
  <link rel="canonical" href="${SITE}${to}" />
  <meta http-equiv="refresh" content="0; url=${to}" />
</head>
<body>
  <p><a href="${to}">Continue</a></p>
</body>
</html>
`;
}

async function writeRedirects() {
  const dist = "dist";
  for (const [from, to] of legacyRedirects) {
    const dir = path.join(dist, ...from.split("/").filter(Boolean));
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.html"), page(to));
  }
  const rules = legacyRedirects.flatMap(([from, to]) => {
    const bare = from.replace(/\/$/, "");
    return [`${bare}  ${to}  301!`, `${from}  ${to}  301!`];
  });
  rules.unshift("/assets/EMNLP%20Submission_Non-Anon.pdf  https://arxiv.org/abs/2308.08061  301!");
  const redirectsFile = path.join(dist, "_redirects");
  const existing = await readFile(redirectsFile, "utf8").catch(() => "");
  await writeFile(redirectsFile, `${rules.join("\n")}\n${existing}`);
}

const invoked = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (invoked) {
  await writeRedirects();
}
