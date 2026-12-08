import React from 'react';

export default function Intro() {
    return (
        <div className="flex flex-col items-center px-8 pt-28 pb-4 text-center desk:items-start desk:py-12 desk:pr-0 desk:pl-12 desk:text-left">
            <h1 className="text-[2.1rem] font-bold tab:text-[2.2rem] desk:text-[2.5rem]">Hi,</h1>
            <h2 className="text-[1.7rem] tab:text-[1.8rem] desk:text-[2rem]">
                I&#39;m <span className="text-red-400">Aught.</span>
            </h2>
            <h2 className="text-[1.4rem] tab:text-[1.5rem] desk:text-[1.8rem]">
                A software developer, AI researcher, tinkerer.
            </h2>
        </div>
    )
}
