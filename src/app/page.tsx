import Intro from "@/components/home/Intro";
import Pfp from "@/components/home/Pfp";
import Projects from "@/components/home/Projects";
import React from "react";
import {listProjects} from "@/utils/markdown";

export default function Home() {
    const projects = listProjects();

    return (
        <div className="flex flex-col items-center justify-center w-full">
            <div style={{
                height: "60vh"
            }} className="flex flex-row w-full justify-between">
                <div className="flex flex-row items-center justify-center"
                     style={{
                         width: '100%'
                     }}>
                    <Pfp/>
                    <Intro/>
                </div>
            </div>
            <Projects projects={projects}/>
        </div>
    );
}
