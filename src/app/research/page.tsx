import type {Metadata} from "next";
import SectionPage from "@/components/posts/SectionPage";

export const metadata: Metadata = {title: "Research"}

export default function Page() {
    return <SectionPage section="research"/>
}
