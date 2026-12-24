import { ExperiencesPage } from "@/components/pages/experiences";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({ name: "experiences", component: ExperiencesPage });

export { generateMetadata };
export default Page;
