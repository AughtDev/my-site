import React from 'react';
import BlogPostCard from "@/components/blog/BlogPostCard";

export interface BlogPostMetaData {
    title: string
    slug: string
    description?: string
    unix_timestamp: number
}

export default function BlogPostsList({posts}: { posts: BlogPostMetaData[] }) {
    return (
        <div
            className="flex w-full flex-col items-start gap-4 px-4 pt-26 tab:w-4/6 tab:items-center tab:px-0 tab:pt-24 desk:mr-16 desk:pt-8">
            {posts.length > 0 ? posts.map(blogpost => (
                <BlogPostCard key={blogpost.slug} blogpost={blogpost}/>
            )) : (
                <div className="flex h-[50vh] w-full items-center justify-center">
                    <h2 className="text-center text-3xl">No Blog Posts Yet :(</h2>
                </div>
            )}
        </div>
    )
}
