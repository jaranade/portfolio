import { readFileSync } from "node:fs"
import { join } from "node:path"
import SixViews from "@/components/SixViews"

export const dynamic = "force-static"

// All text and links of the page are in content/home.html.
// It is read once, when the site is built.
const html = readFileSync(join(process.cwd(), "content/home.html"), "utf8")

export default function Home() {
  return <SixViews html={html} />
}
