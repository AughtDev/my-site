"use client"
import React from 'react';

const IMAGE_GAP = 8; // gap in pixels between images in a row

/**
 * A markdown table row whose cells each hold a single image is laid out as a
 * justified image strip: every image gets the same height and the row fills
 * the article width.
 */
function layoutImageRows(container: HTMLElement) {
    container.querySelectorAll('tr').forEach(row => {
        const cells = Array.from(row.querySelectorAll('td,th'));
        const is_image_row = cells.length > 0 &&
            cells.every(cell => cell.children.length === 1 && cell.children[0].tagName === 'IMG')
        if (!is_image_row) return

        const row_el = row as HTMLElement
        row_el.style.visibility = 'hidden'; // hide until sized, to prevent flicker
        row_el.style.gap = `${IMAGE_GAP}px`;
        row_el.style.justifyContent = "flex-start";
        row_el.style.display = "flex";

        const imgs = cells.map(cell => cell.children[0] as HTMLImageElement);
        Promise.all(imgs.map(img => img.complete
            ? Promise.resolve()
            : new Promise(resolve => {
                img.onload = resolve
                img.onerror = resolve
            })
        )).then(() => {
            const total_aspect = imgs.reduce((sum, img) => sum + img.naturalWidth / img.naturalHeight, 0);
            const row_width = (row_el.offsetWidth || container.offsetWidth) - (imgs.length - 1) * IMAGE_GAP;
            const target_height = row_width / total_aspect;
            imgs.forEach(img => {
                img.style.height = `${target_height}px`;
                img.style.width = 'auto';
                img.style.maxWidth = '100%';
                img.style.objectFit = 'contain';
                img.style.display = 'block';
            });
            row_el.style.visibility = 'visible';
        });
    });
}

export default function BlogPostContent({html_content}: { html_content: string }) {
    const article_ref = React.useRef<HTMLElement>(null);

    React.useLayoutEffect(() => {
        const container = article_ref.current;
        if (!container) return;

        layoutImageRows(container)
        const observer = new ResizeObserver(() => layoutImageRows(container))
        observer.observe(container)
        return () => observer.disconnect()
    }, [html_content])

    return (
        <article
            ref={article_ref}
            className="markdown w-full max-w-[97vw] px-4 pt-24 pb-16 tab:w-5/6 tab:px-2 tab:pt-20 desk:w-4/6 desk:px-0 desk:pt-0">
            <div dangerouslySetInnerHTML={{__html: html_content}}/>
        </article>
    )
}
