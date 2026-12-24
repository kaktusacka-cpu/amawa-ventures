import { ProgramsPage } from "@/components/pages/programs";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({ name: "programs", component: ProgramsPage });

export { generateMetadata };
export default Page;
