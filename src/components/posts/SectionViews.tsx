"use client"
import React from 'react';
import Link from "next/link";
import {usePathname, useSearchParams} from "next/navigation";

interface SectionViewsProps {
    grouped: React.ReactNode
    latest: React.ReactNode
    grouped_label: string
}

/** Switches a section between its Grouped (default) and Latest views; the choice lives in ?view=. */
export default function SectionViews({grouped, latest, grouped_label}: SectionViewsProps) {
    const pathname = usePathname()
    const is_latest = useSearchParams().get("view") === "latest"

    const tab = (active: boolean) =>
        `rounded-full px-3 py-1 transition-colors ${active ? "bg-red-400/15 text-red-400" : "text-gray-500 hover:text-red-400"}`

    return (
        <>
            <div className="mb-6 flex w-full justify-end gap-1 text-sm">
                <Link href={pathname} scroll={false} className={tab(!is_latest)}>{grouped_label}</Link>
                <Link href={`${pathname}?view=latest`} scroll={false} className={tab(is_latest)}>Latest</Link>
            </div>
            {is_latest ? latest : grouped}
        </>
    )
}
