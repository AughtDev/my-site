import React from 'react';
import {CustomIconProps, GithubIcon, XIcon} from "@/assets/icons";

interface ContactLink {
    label: string;
    href: string;
    icon: React.ComponentType<CustomIconProps>
}

const LINKS: ContactLink[] = [
    {label: "GitHub", href: "https://github.com/AughtDev", icon: GithubIcon},
    {label: "X", href: "https://www.x.com/aughtdev", icon: XIcon},
]

/** Floating pill: along the bottom on phones and tablets, down the right side on desktop. */
export default function ContactLinks() {
    return (
        <div
            className="fixed right-2 bottom-1 flex flex-row items-center justify-center gap-2 rounded-3xl bg-glass p-3 backdrop-blur-md desk:top-0 desk:bottom-auto desk:mt-32 desk:flex-col desk:gap-12 desk:px-3 desk:py-4">
            {LINKS.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label}
                   className="m-2 translate-x-1 cursor-pointer transition-opacity hover:opacity-70">
                    <link.icon size={24} className="size-6 tab:size-7 desk:size-8"/>
                </a>
            ))}
        </div>
    )
}
