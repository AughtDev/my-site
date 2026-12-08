import React from 'react';
import {Link2} from "lucide-react";
import {CutoutGithubIcon} from "@/assets/icons";
import {Group} from "@/lib/content";

export default function GroupLinks({group}: { group: Group }) {
    return (
        <div className="flex flex-row items-center gap-3">
            {group.github && (
                <a href={group.github} title="View on GitHub" target="_blank" rel="noopener noreferrer">
                    <CutoutGithubIcon size={18} className="transition-colors hover:fill-red-400"/>
                </a>
            )}
            {group.site && (
                <a href={group.site} title="Visit site" target="_blank" rel="noopener noreferrer">
                    <Link2 size={18} className="hover:stroke-red-400"/>
                </a>
            )}
        </div>
    )
}
