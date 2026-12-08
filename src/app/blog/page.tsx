import React from 'react';
import BlogPostsList from "@/components/blog/PostsList";
import {listBlogPosts} from "@/utils/markdown";

export default function Blog() {
    const blog_posts = listBlogPosts();

    return (
        <div className="flex flex-col items-center w-full h-full">
            <BlogPostsList posts={blog_posts}/>
        </div>
    )
}
