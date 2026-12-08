import React from 'react';
import Image from "next/image";

/** Light and dark portraits stacked; CSS shows the one matching the theme. */
export default function ProfilePic({size = 220, className = ""}: { size?: number, className?: string }) {
    return (
        <div
            style={{width: size, height: size}}
            className={`relative rounded-full overflow-hidden ${className}`}>
            <Image
                src="/profiles/light-pfp-sq.jpg"
                alt="Profile picture"
                width={size}
                height={size}
                priority
                className="absolute top-0 left-0 transition-opacity duration-500 opacity-100 dark:opacity-0"
            />
            <Image
                src="/profiles/dark-pfp-sq.png"
                alt=""
                width={size}
                height={size}
                className="absolute top-0 left-0 transition-opacity duration-500 opacity-0 dark:opacity-100"
            />
        </div>
    )
}
