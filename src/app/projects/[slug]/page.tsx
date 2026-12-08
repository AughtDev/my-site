import React from "react";
import {notFound} from "next/navigation";
import BlogPostContent from "@/components/blog/BlogPostContent";
import {contentFilePath, convertMarkdownFileToHtml, listSlugs} from "@/utils/markdown";

interface PageProps {
    params: Promise<{ slug: string }>
}

// Only the pages generated at build time exist; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
    return listSlugs("projects").map(slug => ({slug}))
}

export default async function ProjectPage({params}: PageProps) {
    const {slug} = await params

    const file_path = contentFilePath("projects", slug)
    if (!file_path) notFound()

    const html_content = await convertMarkdownFileToHtml(file_path)
    if (!html_content) notFound()

    return (
        <div className={"flex flex-col w-full items-center"}>
            <BlogPostContent html_content={html_content}/>
        </div>
    )
}
