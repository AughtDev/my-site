import fs from "node:fs";
import matter from "gray-matter";
import {remark} from "remark";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import {transformerCopyButton} from "@rehype-pretty/transformers";
import rehypeCodeMeta from "@/lib/markdown/rehype-code-meta";
import {rehypeCallouts, rehypeMedia, remarkMermaid} from "@/lib/markdown/plugins";
import type {Post} from "@/lib/content";

/** Renders a post's markdown body (frontmatter stripped) to HTML. */
export async function renderPost(post: Post): Promise<string> {
    const {content} = matter(fs.readFileSync(post.file_path, "utf8"))

    const result = await remark()
        .use(remarkGfm)
        .use(remarkMermaid)
        .use(remarkRehype, {allowDangerousHtml: true})
        // Posts are written by the site owner, so inline HTML (iframes, <video>) is allowed.
        .use(rehypeRaw)
        .use(rehypeMedia, {media_base: post.media_base})
        .use(rehypeCallouts)
        .use(rehypePrettyCode, {
            theme: {light: "rose-pine-dawn", dark: "night-owl"},
            transformers: [transformerCopyButton({visibility: 'always', feedbackDuration: 3_000})],
        })
        .use(rehypeCodeMeta)
        .use(rehypeStringify)
        .process(content)

    return result.toString()
}
