import {visit, SKIP} from "unist-util-visit";
import type {Root as MdastRoot, Code} from "mdast";
import type {Element, ElementContent, Root as HastRoot, Text} from "hast";

const VIDEO_EXT = /\.(mp4|webm|mov|m4v)(\?.*)?$/i

/**
 * ```mermaid blocks become <pre class="mermaid"> holding the raw diagram source,
 * which the browser renders (see MermaidDiagrams). Done before syntax
 * highlighting so the source is left untouched.
 */
export function remarkMermaid() {
    return (tree: MdastRoot) => {
        visit(tree, "code", (node: Code, index, parent) => {
            if (node.lang !== "mermaid" || !parent || index === undefined) return
            parent.children[index] = {
                type: "mermaid",
                data: {
                    hName: "pre",
                    hProperties: {className: ["mermaid"], "data-source": node.value},
                    hChildren: [{type: "text", value: node.value}],
                },
            } as unknown as Code
            return SKIP
        })
    }
}

function isRelative(src: string): boolean {
    return !/^([a-z]+:)?\/\//i.test(src) && !src.startsWith("/") && !src.startsWith("#") && !src.startsWith("data:")
}

function onlyChild(parent: Element, child: Element): boolean {
    return parent.children.every(c => c === child || (c.type === "text" && !c.value.trim()))
}

/**
 * Media handling for posts:
 * - relative src/href (`demo.gif`) point at the post's own media folder
 * - `![alt](clip.mp4)` becomes a muted, looping, autoplaying video (a GIF that is smaller)
 * - an image or video with a title (`![alt](x.png "Caption")`) gets a figure caption
 */
export function rehypeMedia(options: { media_base?: string }) {
    const {media_base} = options
    return (tree: HastRoot) => {
        visit(tree, "element", (node: Element, index, parent) => {
            for (const attr of ["src", "href", "poster"] as const) {
                const value = node.properties?.[attr]
                if (media_base && typeof value === "string" && isRelative(value) && node.tagName !== "a") {
                    node.properties[attr] = `${media_base}/${value}`
                }
            }

            if (node.tagName === "img" && typeof node.properties.src === "string" && VIDEO_EXT.test(node.properties.src)) {
                const alt = node.properties.alt
                node.tagName = "video"
                node.properties = {
                    src: node.properties.src,
                    title: node.properties.title,
                    autoPlay: true,
                    muted: true,
                    loop: true,
                    playsInline: true,
                    preload: "metadata",
                    ...(alt ? {ariaLabel: String(alt)} : {}),
                }
            }

            const is_media = node.tagName === "img" || node.tagName === "video"
            const caption = node.properties?.title
            if (!is_media || typeof caption !== "string" || !caption || !parent || index === undefined) return

            delete node.properties.title
            const figure: Element = {
                type: "element",
                tagName: "figure",
                properties: {className: ["media"]},
                children: [node, {
                    type: "element",
                    tagName: "figcaption",
                    properties: {},
                    children: [{type: "text", value: caption}],
                }],
            }
            // A captioned image alone in a paragraph replaces the paragraph (figure can't sit inside <p>).
            const parent_el = parent as Element
            if (parent_el.type === "element" && parent_el.tagName === "p" && onlyChild(parent_el, node)) {
                parent_el.tagName = "div"
                parent_el.properties = {className: ["media-block"]}
            }
            parent.children[index] = figure as ElementContent
            return SKIP
        })
    }
}

const CALLOUT_LABELS: Record<string, string> = {
    ai: "AI-generated",
    note: "Note",
    tip: "Tip",
    warning: "Warning",
}

/**
 * GitHub-style callouts: a blockquote starting with `[!ai]`, `[!note]`, `[!tip]`
 * or `[!warning]`. `[!ai]` marks a passage that was AI generated.
 */
export function rehypeCallouts() {
    return (tree: HastRoot) => {
        visit(tree, "element", (node: Element) => {
            if (node.tagName !== "blockquote") return
            const first_p = node.children.find((c): c is Element => c.type === "element" && c.tagName === "p")
            const first_text = first_p?.children[0]
            if (!first_p || first_text?.type !== "text") return
            const match = /^\s*\[!(\w+)\]\s*/.exec(first_text.value)
            const kind = match?.[1].toLowerCase()
            if (!match || !kind || !(kind in CALLOUT_LABELS)) return

            ;(first_text as Text).value = first_text.value.slice(match[0].length)
            if (!(first_text as Text).value && first_p.children[1]?.type === "element" && (first_p.children[1] as Element).tagName === "br") {
                first_p.children.splice(1, 1)
            }
            node.properties = {...node.properties, className: ["callout", `callout-${kind}`]}
            node.children.unshift({
                type: "element",
                tagName: "div",
                properties: {className: ["callout-label"]},
                children: [{type: "text", value: CALLOUT_LABELS[kind]}],
            })
        })
    }
}
