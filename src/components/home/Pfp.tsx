import React from 'react';
import ProfilePic from "@/components/globals/ProfilePic";

/** The large portrait beside the intro; desktop only (the header shows a small one elsewhere). */
export default function Pfp() {
    return (
        <div className="hidden shrink-0 desk:block">
            <ProfilePic/>
        </div>
    )
}
