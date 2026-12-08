import React from 'react';
import Link from "next/link";
import {getGroup, Post, postUrl} from "@/lib/content";

function SeriesList({series, current}: { series: Post[], current: Post }) {
    return (
        <ol className="mt-3 flex flex-col gap-2 text-sm">
            {series.map((post, i) => {
                const is_current = post.section === current.section && post.slug === current.slug
                return (
                    <li key={`${post.section}/${post.slug}`} className="flex gap-2">
                        <span className="w-5 shrink-0 text-right text-gray-500">{i + 1}.</span>
                        {is_current
                            ? <span aria-current="page" className="text-red-400">{post.title}</span>
                            : <Link href={postUrl(post)} className="hover:text-red-400">{post.title}</Link>}
                    </li>
                )
            })}
        </ol>
    )
}

/**
 * The whole series a post belongs to. Floats at the top right on wide screens;
 * on narrower ones it is a collapsible bar above the post.
 */
export default function SeriesPanel({series, current, variant}: {
    series: Post[]
    current: Post
    variant: "floating" | "bar"
}) {
    if (!current.project || series.length < 2) return null
    const group = getGroup(current.project)
    const position = series.findIndex(p => p.section === current.section && p.slug === current.slug) + 1
    const first = series[0]
    const is_first = position === 1

    const heading = (
        <span>
            <span className="text-red-400">{group.name}</span>
            <span className="text-gray-500"> · part {position} of {series.length}</span>
        </span>
    )
    const start_link = !is_first && (
        <Link href={postUrl(first)} className="mt-3 block text-sm text-red-400 hover:underline">
            ← Start from the beginning
        </Link>
    )

    if (variant === "bar") {
        return (
            <details className="mb-6 rounded-xl border border-red-400/30 bg-glass px-4 py-3 text-sm backdrop-blur-md">
                <summary className="cursor-pointer">{heading}</summary>
                <SeriesList series={series} current={current}/>
                {start_link}
            </details>
        )
    }
    return (
        <nav aria-label="Series" className="rounded-xl border border-red-400/30 bg-glass p-4 text-sm backdrop-blur-md">
            {heading}
            <SeriesList series={series} current={current}/>
            {start_link}
        </nav>
    )
}
