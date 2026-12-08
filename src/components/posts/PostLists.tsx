import React from 'react';
import {groupPosts, Post} from "@/lib/content";
import PostRow from "@/components/posts/PostRow";
import GroupLinks from "@/components/posts/GroupLinks";

export function EmptyList({label}: { label: string }) {
    return <p className="py-16 text-center text-gray-500">Nothing in {label} yet.</p>
}

/** Every post newest first. */
export function LatestList({posts, show_section = false}: { posts: Post[], show_section?: boolean }) {
    return (
        <ol className="w-full">
            {posts.map(post => <PostRow key={`${post.section}/${post.slug}`} post={post} show_section={show_section}/>)}
        </ol>
    )
}

/** One header per project, newest activity first; posts inside run oldest first. */
export function GroupedList({posts}: { posts: Post[] }) {
    return (
        <div className="flex w-full flex-col gap-12">
            {groupPosts(posts).map(({group, posts: group_posts}) => (
                <section key={group.id} id={group.id}>
                    <div className="flex items-baseline justify-between gap-4 border-b-2 border-red-400/40 pb-2">
                        <h2 className="text-2xl">{group.name}</h2>
                        <GroupLinks group={group}/>
                    </div>
                    {group.description && <p className="mt-2 text-sm text-gray-500">{group.description}</p>}
                    <ol className="w-full">
                        {group_posts.map(post => <PostRow key={post.slug} post={post} show_project={false}/>)}
                    </ol>
                </section>
            ))}
        </div>
    )
}
