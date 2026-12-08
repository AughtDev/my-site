import React from 'react';
import Link from "next/link";
import {BlogPostMetaData} from "@/components/blog/PostsList";
import {formatPostDate} from "@/utils/dates";

export default function BlogPostCard({blogpost: {slug, description, title, unix_timestamp}}: {
    blogpost: BlogPostMetaData
}) {
    return (
        <Link className="group w-full px-1" href={`/blog/${slug}`}>
            <div
                className="flex w-full flex-col items-start gap-2 rounded-sm p-3 transition-all duration-200 ease-in-out">
                <p className="text-lg group-hover:text-red-300">{title}</p>
                <hr className="w-full border-t-2 border-dashed border-red-300/20 group-hover:border-red-300/40 dark:border-red-200/15 dark:group-hover:border-red-200/30"/>
                {description && (
                    <>
                        <p className="w-full py-0.5 text-sm text-gray-500">{description}</p>
                        <hr className="w-full border-t-2 border-dashed border-red-300/20 group-hover:border-red-300/40 dark:border-red-200/15 dark:group-hover:border-red-200/30"/>
                    </>
                )}
                <p className="w-full text-right text-xs text-gray-500 group-hover:text-red-300">
                    {formatPostDate(unix_timestamp)}
                </p>
            </div>
        </Link>
    )
}
