"use client"
import React from 'react';
import {MoonStar, Sun} from "lucide-react";

export default function ThemeToggle() {
    const toggle = React.useCallback(() => {
        const root = document.documentElement
        const next = root.dataset.theme === "dark" ? "light" : "dark"
        root.dataset.theme = next
        try {
            localStorage.setItem("theme", next)
        } catch {
            // storage unavailable (private mode); the choice lasts for this page only
        }
    }, [])

    return (
        <button
            type="button"
            aria-label="Toggle dark mode"
            className="cursor-pointer rounded-md transition-opacity hover:opacity-70 translate-y-0.5"
            onClick={toggle}>
            <MoonStar size={24} className="dark:hidden"/>
            <Sun size={24} className="hidden dark:block"/>
        </button>
    )
}
