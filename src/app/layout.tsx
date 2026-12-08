import type {Metadata} from "next";
import {Open_Sans} from "next/font/google";
import "./globals.css";
import React from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import ContactLinks from "@/components/layout/ContactLinks";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.aughtdev.me"),
    title: {default: "aughtdev", template: "%s · aughtdev"},
    description: "Aught's site: software, AI research and tinkering.",
};

const open_sans = Open_Sans({subsets: ['latin']})

// Runs before first paint so the page never flashes the wrong theme.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}})()`

export default function RootLayout({children}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className="overflow-x-hidden" suppressHydrationWarning>
        <head>
            <script dangerouslySetInnerHTML={{__html: THEME_SCRIPT}}/>
        </head>
        <body className={`relative w-full p-2 ${open_sans.className}`}>
        <SiteHeader/>
        <main className="desk:ml-16 desk:mr-4 desk:pt-20">
            {children}
        </main>
        <ContactLinks/>
        </body>
        </html>
    );
}
