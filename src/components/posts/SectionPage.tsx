import React, {Suspense} from 'react';
import {listPosts, Section, SECTION_LABELS} from "@/lib/content";
import {EmptyList, GroupedList, LatestList} from "@/components/posts/PostLists";
import SectionViews from "@/components/posts/SectionViews";

const INTROS: Record<Section, string> = {
    blog: "Free-form ideas on computer science and AI.",
    projects: "Things I've built, grouped by project. The first post in each introduces it; the rest follow how it grew.",
    research: "Experiments that aren't meant to ship.",
}

/** Index page for one section. Blog is a plain list; Projects and Research have grouped and latest views. */
export default function SectionPage({section}: { section: Section }) {
    const posts = listPosts(section)
    const label = SECTION_LABELS[section]

    let body: React.ReactNode
    if (posts.length === 0) {
        body = <EmptyList label={label}/>
    } else if (section === "blog") {
        body = <LatestList posts={posts}/>
    } else {
        const grouped = <GroupedList posts={posts}/>
        body = (
            <Suspense fallback={grouped}>
                <SectionViews grouped_label={section === "projects" ? "By project" : "Grouped"} grouped={grouped} latest={<LatestList posts={posts}/>}/>
            </Suspense>
        )
    }

    return (
        <div className="flex w-full justify-center px-4 pt-28 pb-24 desk:pt-12">
            <div className="w-full max-w-3xl">
                <h1 className="text-4xl text-red-400">{label}</h1>
                <p className="mt-2 mb-8 text-gray-500">{INTROS[section]}</p>
                {body}
            </div>
        </div>
    )
}
