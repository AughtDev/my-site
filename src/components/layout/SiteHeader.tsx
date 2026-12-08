"use client"
import React from 'react';
import Link from "next/link";
import {usePathname} from "next/navigation";
import ProfilePic from "@/components/globals/ProfilePic";
import ThemeToggle from "@/components/theme/ThemeToggle";

const TABS: { label: string, href: string, className?: string }[] = [
    // On phones the portrait on the left is the way home, to leave room for the other tabs.
    {label: "Home", href: "/", className: "hidden tab:inline"},
    {label: "Blog", href: "/blog"},
    {label: "Projects", href: "/projects"},
    {label: "Research", href: "/research"},
]

function isActive(pathname: string, href: string): boolean {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
}

export default function SiteHeader() {
    const pathname = usePathname()
    const is_home = pathname === "/"

    return (
        <header className="fixed z-[999] flex w-full flex-row items-start justify-between space-x-4 py-2 desk:m-4 desk:space-x-8 desk:px-4">
            <Link href="/" className="p-1" aria-label="Home">
                {/* On the desktop home page the big portrait is already on screen. */}
                <span className={is_home ? "desk:hidden" : ""}>
                    <ProfilePic size={64} className="tab:hidden"/>
                    <ProfilePic size={72} className="hidden tab:block desk:hidden"/>
                    <ProfilePic size={96} className="hidden desk:block"/>
                </span>
            </Link>

            <nav className="mr-1 flex flex-row items-center gap-4 rounded-3xl bg-glass px-4 py-3 backdrop-blur-md tab:mr-4 tab:gap-6 tab:px-5 desk:mr-5 desk:gap-8">
                <div className="flex flex-row gap-4 tab:gap-6 desk:gap-8">
                    {TABS.map(tab => (
                        <Link
                            key={tab.href}
                            href={tab.href}
                            className={`text-sm uppercase tab:text-lg desk:text-[1.3rem] ${tab.className ?? ""} ${isActive(pathname, tab.href) ? "text-red-300" : ""}`}>
                            {tab.label}
                        </Link>
                    ))}
                </div>
                <ThemeToggle/>
            </nav>
        </header>
    )
}
