import { HomePage } from "@/components/home";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({ name: "home", component: HomePage });

export { generateMetadata };
export default Page;
