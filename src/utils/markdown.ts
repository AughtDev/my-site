import fs from "node:fs";
import matter from "gray-matter";
import {remark} from "remark";
import remarkRehype from "remark-rehype";
import rehypePrettyCode from "rehype-pretty-code";
import {transformerCopyButton} from "@rehype-pretty/transformers";
import rehypeCodeMeta from "@/lib/rehype-code-meta";
import rehypeStringify from "rehype-stringify";
import {ProjectMetaData} from "@/components/home/Projects";
import {slugToTitle} from "@/utils/strings";
import {BlogPostMetaData} from "@/components/blog/PostsList";
import path from "node:path";
import remarkGfm from "remark-gfm";

const CONTENT_DIR = path.join(process.cwd(), "content")

// Drafts show up in `npm run dev` but never in a production build.
const SHOW_DRAFTS = process.env.NODE_ENV !== "production"

/**
 * A post's date comes from its `date:` frontmatter. File times are not used
 * when it is set, because a fresh clone (e.g. on Vercel) gives every file the
 * same creation time.
 */
function postTimestamp(data: Record<string, unknown>, file_path: string): number {
    const raw = data.date
    if (raw instanceof Date) return raw.getTime()
    if (typeof raw === "string" && !Number.isNaN(Date.parse(raw))) return Date.parse(raw)
    return fs.statSync(file_path).mtimeMs
}

function isVisible(data: Record<string, unknown>): boolean {
    return SHOW_DRAFTS || data.draft !== true
}

/** Slugs of every visible markdown file in content/<section>. */
export function listSlugs(section: "blog" | "projects"): string[] {
    const dir = path.join(CONTENT_DIR, section)
    let filenames: string[]
    try {
        filenames = fs.readdirSync(dir)
    } catch {
        return []
    }
    return filenames
        .filter(name => name.endsWith(".md"))
        .filter(name => isVisible(matter(fs.readFileSync(path.join(dir, name), "utf8")).data))
        .map(name => path.basename(name, ".md"))
}

/** Absolute path of a visible post, or undefined if it is missing or a hidden draft. */
export function contentFilePath(section: "blog" | "projects", slug: string): string | undefined {
    return listSlugs(section).includes(slug) ? path.join(CONTENT_DIR, section, `${slug}.md`) : undefined
}

export function listBlogPosts(): BlogPostMetaData[] {
    return listSlugs("blog")
        .map(slug => getBlogPostMetaData(path.join(CONTENT_DIR, "blog", `${slug}.md`)))
        .filter((post): post is BlogPostMetaData => Boolean(post))
        .sort((a, b) => b.unix_timestamp - a.unix_timestamp)
}

export function listProjects(): ProjectMetaData[] {
    return listSlugs("projects")
        .map(slug => getProjectMetaData(path.join(CONTENT_DIR, "projects", `${slug}.md`)))
        .filter((project): project is ProjectMetaData => Boolean(project))
        .sort((a, b) => b.unix_timestamp - a.unix_timestamp)
}

export async function convertMarkdownFileToHtml(file_path: string): Promise<string | undefined> {
    const file_content = fs.readFileSync(file_path, 'utf8')

    const matter_result = matter(file_content)

    const processed_content = await remark()
        .use(remarkRehype)
        .use(remarkGfm)
        .use(rehypePrettyCode, {
            theme: {
                light: "rose-pine-dawn",
                dark: "night-owl"
            },
            transformers: [
                transformerCopyButton(({
                    visibility: 'always',
                    feedbackDuration: 3_000
                }))
            ],
        })
        .use(rehypeCodeMeta)
        .use(rehypeStringify)
        .process(matter_result.content)

    return processed_content.toString()
}


export function getProjectMetaData(file_path: string): ProjectMetaData | undefined {
    const file_content = fs.readFileSync(file_path, 'utf8')

    if (!file_content) return undefined

    const matter_result = matter(file_content)

    if (!matter_result) return undefined

    // const slug = file_path.split('/').pop()?.replace(/\.md$/, '') || ""
    const slug = path.basename(file_path, ".md")

    return {
        title: matter_result.data.title || slugToTitle(slug),
        description: matter_result.data.description || "...",
        github_link: matter_result.data.github_link || undefined,
        site_link: matter_result.data.site_link || undefined,
        blogpost_link: matter_result.data.blogpost_link || undefined,
        img_src: matter_result.data.img_src || undefined,
        slug: slug,
        unix_timestamp: postTimestamp(matter_result.data, file_path)
    }
}


export function getBlogPostMetaData(file_path: string): BlogPostMetaData | undefined {

    const file_content = fs.readFileSync(file_path, 'utf8')

    if (!file_content) return undefined

    const matter_result = matter(file_content)

    if (!matter_result) return undefined

    // const slug = file_path.split('/').pop()?.replace(/\.md$/, '') || ""
    const slug = path.basename(file_path, ".md")

    return {
        title: matter_result.data.title || slugToTitle(slug),
        slug: slug,
        description: matter_result.data.description,
        unix_timestamp: postTimestamp(matter_result.data, file_path)
    }
}
