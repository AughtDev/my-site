import React from "react";
import Link from "next/link";
import Intro from "@/components/home/Intro";
import Pfp from "@/components/home/Pfp";
import {listPosts} from "@/lib/content";
import {LatestList} from "@/components/posts/PostLists";

const RECENT_COUNT = 6

export default function Home() {
    const recent = listPosts().slice(0, RECENT_COUNT)

    return (
        <div className="flex w-full flex-col items-center">
            <div className="flex h-[60vh] w-full flex-row items-center justify-center">
                <Pfp/>
                <Intro/>
            </div>
            {recent.length > 0 && (
                <div className="w-full max-w-3xl px-4 pb-24">
                    <h2 className="mb-2 text-2xl text-red-400">Recent posts</h2>
                    <LatestList posts={recent} show_section/>
                    <div className="mt-6 flex gap-6 text-sm text-gray-500">
                        <Link href="/blog" className="hover:text-red-400">All blog posts →</Link>
                        <Link href="/projects" className="hover:text-red-400">All projects →</Link>
                        <Link href="/research" className="hover:text-red-400">All research →</Link>
                    </div>
                </div>
            )}
        </div>
    );
}
