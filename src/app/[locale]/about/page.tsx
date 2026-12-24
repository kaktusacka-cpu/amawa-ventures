import { AboutPage } from "@/components/pages/about";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({ name: "about", component: AboutPage });

export { generateMetadata };
export default Page;
