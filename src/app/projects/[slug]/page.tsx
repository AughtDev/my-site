import {postRoute} from "@/components/posts/PostPage";

const route = postRoute("projects")

// Only pages generated at build time exist; any other slug is a 404.
export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
