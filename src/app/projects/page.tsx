import type {Metadata} from "next";
import SectionPage from "@/components/posts/SectionPage";

export const metadata: Metadata = {title: "Projects"}

export default function Page() {
    return <SectionPage section="projects"/>
}
