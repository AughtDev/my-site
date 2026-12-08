import React from 'react';
import Link from "next/link";
import {getGroup, Post, postUrl, SECTION_LABELS} from "@/lib/content";
import {formatPostDate} from "@/utils/dates";
import Preview from "@/components/posts/Preview";

interface PostRowProps {
    post: Post
    /** Show which project the post belongs to (off inside a project's own group). */
    show_project?: boolean
    /** Show which section the post is in (for site-wide lists). */
    show_section?: boolean
}

/** One full-width row in a post list: title, date, one-liner and tags. */
export default function PostRow({post, show_project = true, show_section = false}: PostRowProps) {
    const chips: { label: string, accent?: boolean }[] = []
    if (show_section) chips.push({label: SECTION_LABELS[post.section]})
    if (show_project && post.project) chips.push({label: getGroup(post.project).name, accent: true})
    chips.push(...post.tags.map(tag => ({label: `#${tag}`})))

    return (
        <li className="group relative border-b border-dashed border-red-400/20 py-4 last:border-b-0">
            <div className="flex items-baseline justify-between gap-4">
                <Link href={postUrl(post)}
                      className="text-lg leading-snug transition-colors group-hover:text-red-400 after:absolute after:inset-0">
                    {post.title}
                    {post.draft && <span className="ml-2 text-xs uppercase text-amber-500">draft</span>}
                </Link>
                <time dateTime={new Date(post.date).toISOString()} className="shrink-0 text-xs text-gray-500">
                    {formatPostDate(post.date)}
                </time>
            </div>
            {post.description && <p className="mt-1 text-sm text-gray-500">{post.description}</p>}
            {chips.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                    {chips.map(chip => (
                        <span key={chip.label} className={chip.accent ? "text-red-400" : "text-gray-500"}>
                            {chip.label}
                        </span>
                    ))}
                </div>
            )}
            {post.thumbnail && <Preview src={post.thumbnail}/>}
        </li>
    )
}
