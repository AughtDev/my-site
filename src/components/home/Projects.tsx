import React from 'react';
import ProjectCardV2 from "@/components/home/ProjectCardV2";

export interface ProjectMetaData {
    title: string
    slug: string
    unix_timestamp: number
    description: string
    github_link?: string
    site_link?: string
    blogpost_link?: string
    img_src?: string
}

export default function Projects({projects}: { projects: ProjectMetaData[] }) {
    return (
        <div className="mt-4 flex w-full flex-col items-center px-4 py-4 min-[1200px]:w-9/12">
            <p className="mb-4 text-[2rem] text-red-400 underline">Projects</p>
            {projects.length > 0 ? (
                <div className="mt-4 grid w-full grid-cols-1 gap-8 tab:grid-cols-2 min-[1200px]:grid-cols-3">
                    {projects.map(project => (
                        <ProjectCardV2 key={project.slug} project={project}/>
                    ))}
                </div>
            ) : (
                <h2 className="mt-4">No Projects Yet :(</h2>
            )}
        </div>
    )
}
