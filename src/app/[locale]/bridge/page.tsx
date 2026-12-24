import { BridgePage } from "@/components/pages/bridge";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({ name: "bridge", component: BridgePage });

export { generateMetadata };
export default Page;
