import React from 'react';
import Link from "next/link";
import {FileText, Link2} from "lucide-react";
import {CutoutGithubIcon} from "@/assets/icons";
import {ProjectMetaData} from "@/components/home/Projects";
import {formatPostDate} from "@/utils/dates";

interface IconLink {
    href?: string;
    title: string;
    Icon: (props: { size: number, className: string }) => React.ReactNode
    className: string;
}

export default function ProjectCardV2({project}: { project: ProjectMetaData }) {
    const icon_links: IconLink[] = [
        {
            href: project.github_link,
            title: "View on GitHub",
            Icon: CutoutGithubIcon,
            className: "hover:fill-red-400 transition-colors duration-200"
        },
        {href: project.blogpost_link, title: "Read Blog Post", Icon: FileText, className: "hover:stroke-red-400"},
        {href: project.site_link, title: "Visit Site", Icon: Link2, className: "hover:stroke-red-400"},
    ]

    return (
        <div
            className="group relative flex w-full flex-col items-start gap-2 rounded-sm p-3 outline outline-red-300/40 transition-all duration-200 ease-in-out hover:outline-red-300/80 dark:outline-red-400/20 dark:hover:outline-red-400/50">
            <div className="flex w-full flex-row items-center justify-between">
                {/* The title link stretches over the whole card; the icon links sit above it. */}
                <Link href={`/projects/${project.slug}`}
                      className="text-lg group-hover:text-red-300 after:absolute after:inset-0">
                    {project.title}
                </Link>
                <div className="relative z-10 flex flex-row items-center gap-2">
                    {icon_links.filter(link => link.href).map(({href, title, Icon, className}) => (
                        <a key={title} href={href} title={title} target="_blank" rel="noopener noreferrer">
                            <Icon className={className} size={20}/>
                        </a>
                    ))}
                </div>
            </div>
            <hr className="w-full border-t-2 border-dashed border-red-400/20"/>
            <p className="text-sm text-gray-500">{project.description}</p>
            <hr className="w-full border-t-2 border-dashed border-red-400/10"/>
            <p className="w-full text-right text-xs text-gray-500 group-hover:text-red-300">
                {formatPostDate(project.unix_timestamp)}
            </p>
        </div>
    )
}
