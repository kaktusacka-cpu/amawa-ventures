import { CasesPage } from "@/components/pages/cases";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({ name: "cases", component: CasesPage });

export { generateMetadata };
export default Page;
