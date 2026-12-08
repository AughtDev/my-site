// Copies media stored beside folder posts (content/<section>/<slug>/*) into
// public/content-media/<section>/<slug>/ so Next can serve it. Runs before
// `dev` and `build`; the output folder is gitignored.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const out_root = path.join(root, "public", "content-media");
const sections = ["blog", "projects", "research"];

fs.rmSync(out_root, {recursive: true, force: true});
let copied = 0;
for (const section of sections) {
    const dir = path.join(root, "content", section);
    if (!fs.existsSync(dir)) continue;
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
        if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
        const post_dir = path.join(dir, entry.name);
        for (const file of fs.readdirSync(post_dir, {recursive: true, withFileTypes: true})) {
            if (!file.isFile() || file.name.endsWith(".md")) continue;
            const src = path.join(file.parentPath ?? file.path, file.name);
            const dest = path.join(out_root, section, entry.name, path.relative(post_dir, src));
            fs.mkdirSync(path.dirname(dest), {recursive: true});
            fs.copyFileSync(src, dest);
            copied++;
        }
    }
}
console.log(`sync-media: copied ${copied} file(s) to public/content-media`);
