import { build } from "vite"
import { readdir, readFile, writeFile } from "node:fs/promises"

// A single portable copy for local review. The web build stays split and cacheable.
const { output } = await build({
  base: "/",
  build: {
    write: false,
    cssCodeSplit: false,
    modulePreload: false,
    assetsInlineLimit: Infinity,
    rolldownOptions: { output: { codeSplitting: false, format: "iife" } },
  },
})
const chunks = output.filter((item) => item.type === "chunk")
if (chunks.length !== 1) throw Error("Expected one offline script")
const css = output.find((item) => item.fileName.endsWith(".css")).source
let html = output
  .find((item) => item.fileName === "index.html")
  .source.replace('"/favicon.svg"', '"./favicon.svg"')
let code = chunks[0].code
if (!css.includes("data:font/woff2") || code.includes("import.meta.url"))
  throw Error("Unexpected external resource")
for (const file of [
  "saoud.webp",
  "saoud-ink.webp",
  "favicon.svg",
  ...(await readdir("public/projects")).map((name) => "projects/" + name),
]) {
  const bytes = await readFile("public/" + file)
  const mime = file.endsWith(".svg") ? "image/svg+xml" : "image/webp"
  const data = "data:" + mime + ";base64," + bytes.toString("base64")
  code = code.replaceAll("./" + file, data)
  html = html.replaceAll("./" + file, data)
}
html = html
  .replace(/<script [^>]*src="[^"]+\.js"[^>]*><\/script>/, "")
  .replace(/<link [^>]*href="[^"]+\.css"[^>]*>/, () => "<style>" + css + "</style>")
  .replace(
    "</body>",
    () => "<script>" + code.replace(/<\/script/gi, "<\\/script") + "</script></body>",
  )
if (!html.includes("<style>") || /<script [^>]*src=/.test(html) || !html.includes("data:image/webp"))
  throw Error("Check the generated HTML")
await writeFile("Saoud-Portfolio.html", html)
console.log("Created Saoud-Portfolio.html")
