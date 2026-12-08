/**
 * Loads every post on the site. All three sections share one post format:
 *
 *   content/<section>/<slug>.md            a post with no media of its own
 *   content/<section>/<slug>/index.md      a post with media files beside it
 *
 * Grouping comes from frontmatter (`project:`) plus content/projects.yaml,
 * which holds each group's display name, one-liner and links.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import YAML from "yaml";
import {slugToTitle} from "@/utils/strings";

export const SECTIONS = ["blog", "projects", "research"] as const
export type Section = typeof SECTIONS[number]

export const SECTION_LABELS: Record<Section, string> = {
    blog: "Blog",
    projects: "Projects",
    research: "Research",
}

export interface Post {
    section: Section
    slug: string
    title: string
    description?: string
    /** Milliseconds since epoch, from the `date:` frontmatter. */
    date: number
    /** Group id: a key of content/projects.yaml. */
    project?: string
    tags: string[]
    /** Public URL of the hover preview / social image. */
    thumbnail?: string
    /** What parts were AI generated, shown as a disclosure note. */
    ai_assisted?: string
    draft: boolean
    /** Absolute path of the markdown file. */
    file_path: string
    /** Public URL prefix for media stored next to the post, if it is a folder post. */
    media_base?: string
}

export interface Group {
    id: string
    name: string
    description?: string
    github?: string
    site?: string
}

const CONTENT_DIR = path.join(process.cwd(), "content")

/** Media beside folder posts is copied here by scripts/sync-media.mjs. */
export const MEDIA_URL_ROOT = "/content-media"

// Drafts show up in `npm run dev` but never in a production build.
const SHOW_DRAFTS = process.env.NODE_ENV !== "production"

function toTimestamp(raw: unknown, file_path: string): number {
    if (raw instanceof Date) return raw.getTime()
    if (typeof raw === "string" && !Number.isNaN(Date.parse(raw))) return Date.parse(raw)
    return fs.statSync(file_path).mtimeMs
}

function toTags(raw: unknown): string[] {
    if (Array.isArray(raw)) return raw.map(String)
    if (typeof raw === "string") return raw.split(",").map(t => t.trim()).filter(Boolean)
    return []
}

function resolveMedia(src: string | undefined, media_base: string | undefined): string | undefined {
    if (!src) return undefined
    if (/^(https?:)?\/\//.test(src) || src.startsWith("/")) return src
    return media_base ? `${media_base}/${src}` : undefined
}

function readPost(section: Section, slug: string, file_path: string, is_folder: boolean): Post {
    const {data} = matter(fs.readFileSync(file_path, "utf8"))
    const media_base = is_folder ? `${MEDIA_URL_ROOT}/${section}/${slug}` : undefined
    return {
        section,
        slug,
        title: data.title || slugToTitle(slug),
        description: data.description || undefined,
        date: toTimestamp(data.date, file_path),
        project: data.project ? String(data.project) : undefined,
        tags: toTags(data.tags),
        thumbnail: resolveMedia(data.thumbnail, media_base),
        ai_assisted: data.ai_assisted ? String(data.ai_assisted) : undefined,
        draft: data.draft === true,
        file_path,
        media_base,
    }
}

function readSection(section: Section): Post[] {
    const dir = path.join(CONTENT_DIR, section)
    let entries: fs.Dirent[]
    try {
        entries = fs.readdirSync(dir, {withFileTypes: true})
    } catch {
        return []
    }
    const posts: Post[] = []
    for (const entry of entries) {
        if (entry.isFile() && entry.name.endsWith(".md")) {
            const slug = path.basename(entry.name, ".md")
            posts.push(readPost(section, slug, path.join(dir, entry.name), false))
        } else if (entry.isDirectory() && !entry.name.startsWith(".")) {
            const index = path.join(dir, entry.name, "index.md")
            if (fs.existsSync(index)) posts.push(readPost(section, entry.name, index, true))
        }
    }
    return posts
}

/** Every visible post in a section (or the whole site), newest first. */
export function listPosts(section?: Section): Post[] {
    const sections = section ? [section] : SECTIONS
    return sections
        .flatMap(readSection)
        .filter(post => SHOW_DRAFTS || !post.draft)
        .sort((a, b) => b.date - a.date)
}

export function getPost(section: Section, slug: string): Post | undefined {
    return listPosts(section).find(post => post.slug === slug)
}

export function postUrl(post: Pick<Post, "section" | "slug">): string {
    return `/${post.section}/${post.slug}`
}

let groups_cache: Record<string, Group> | undefined

export function getGroups(): Record<string, Group> {
    // Re-read on every call in dev so edits to projects.yaml show up without a restart.
    if (groups_cache && process.env.NODE_ENV === "production") return groups_cache
    const file = path.join(CONTENT_DIR, "projects.yaml")
    const raw = fs.existsSync(file) ? (YAML.parse(fs.readFileSync(file, "utf8")) ?? {}) : {}
    const groups: Record<string, Group> = {}
    for (const [id, value] of Object.entries(raw as Record<string, Partial<Group>>)) {
        groups[id] = {id, name: value?.name || slugToTitle(id), ...value} as Group
    }
    groups_cache = groups
    return groups
}

export function getGroup(id: string): Group {
    return getGroups()[id] ?? {id, name: slugToTitle(id)}
}

export interface PostGroup {
    group: Group
    /** Oldest first: the first post introduces the project. */
    posts: Post[]
    /** Date of the most recent post, used to order groups. */
    latest: number
}

/**
 * Posts grouped by `project:`, groups ordered by their most recent post.
 * Posts without a project go in a trailing "Other" group.
 */
export function groupPosts(posts: Post[]): PostGroup[] {
    const by_id = new Map<string, Post[]>()
    const loose: Post[] = []
    for (const post of posts) {
        if (!post.project) {
            loose.push(post)
            continue
        }
        by_id.set(post.project, [...(by_id.get(post.project) ?? []), post])
    }
    const grouped: PostGroup[] = [...by_id.entries()].map(([id, group_posts]) => {
        const sorted = [...group_posts].sort((a, b) => a.date - b.date)
        return {group: getGroup(id), posts: sorted, latest: sorted[sorted.length - 1].date}
    }).sort((a, b) => b.latest - a.latest)

    if (loose.length > 0) {
        const sorted = [...loose].sort((a, b) => b.date - a.date)
        grouped.push({group: {id: "_other", name: "Other"}, posts: sorted, latest: sorted[0].date})
    }
    return grouped
}

/** All visible posts in the same group as `post`, across sections, oldest first. */
export function getSeries(post: Post): Post[] {
    if (!post.project) return []
    return listPosts()
        .filter(other => other.project === post.project)
        .sort((a, b) => a.date - b.date)
}
