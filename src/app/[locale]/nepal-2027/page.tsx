import { Nepal2027Page } from "@/components/pages/nepal-2027";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({ name: "nepal", component: Nepal2027Page });

export { generateMetadata };
export default Page;
