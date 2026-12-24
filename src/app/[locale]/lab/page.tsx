import { LabPage } from "@/components/pages/lab";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({ name: "lab", component: LabPage });

export { generateMetadata };
export default Page;
