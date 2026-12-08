import React from 'react';
import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {getGroup, getPost, getSeries, listPosts, Section, SECTION_LABELS} from "@/lib/content";
import {renderPost} from "@/lib/markdown/render";
import {formatPostDate} from "@/utils/dates";
import PostBody from "@/components/posts/PostBody";
import SeriesPanel from "@/components/posts/SeriesPanel";

type Params = { params: Promise<{ slug: string }> }

/** Builds the [slug] route for a section: static params, metadata and the page itself. */
export function postRoute(section: Section) {
    function generateStaticParams() {
        return listPosts(section).map(post => ({slug: post.slug}))
    }

    async function generateMetadata({params}: Params): Promise<Metadata> {
        const post = getPost(section, (await params).slug)
        if (!post) return {}
        return {
            title: post.title,
            description: post.description,
            openGraph: {
                type: "article",
                title: post.title,
                description: post.description,
                publishedTime: new Date(post.date).toISOString(),
                images: post.thumbnail ? [post.thumbnail] : undefined,
            },
        }
    }

    async function Page({params}: Params) {
        const post = getPost(section, (await params).slug)
        if (!post) notFound()

        const html_content = await renderPost(post)
        const series = getSeries(post)
        const has_series = series.length >= 2

        return (
            <div className="flex w-full justify-center gap-10 px-4 pt-28 desk:pt-12 desk:pr-24">
                <div className="w-full max-w-[52rem]">
                    <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-gray-500">
                        <time dateTime={new Date(post.date).toISOString()}>{formatPostDate(post.date)}</time>
                        <span>· {SECTION_LABELS[post.section]}</span>
                        {post.project && <span className="text-red-400">· {getGroup(post.project).name}</span>}
                        {post.tags.map(tag => <span key={tag}>#{tag}</span>)}
                        {post.draft && <span className="uppercase text-amber-500">draft</span>}
                    </div>
                    {post.ai_assisted && (
                        <p className="callout callout-ai mb-6 rounded-lg px-4 py-2 text-sm">
                            <span className="font-semibold">AI-assisted:</span> {post.ai_assisted}
                        </p>
                    )}
                    {has_series && (
                        <div className="min-[1280px]:hidden">
                            <SeriesPanel series={series} current={post} variant="bar"/>
                        </div>
                    )}
                    <PostBody html_content={html_content}/>
                </div>
                {has_series && (
                    <aside className="hidden w-64 shrink-0 min-[1280px]:block">
                        <div className="sticky top-32">
                            <SeriesPanel series={series} current={post} variant="floating"/>
                        </div>
                    </aside>
                )}
            </div>
        )
    }

    return {generateStaticParams, generateMetadata, Page}
}
