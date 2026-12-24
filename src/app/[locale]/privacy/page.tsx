import { PrivacyPage } from "@/components/pages/privacy";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({
  name: "privacy",
  component: PrivacyPage,
  closing: false,
});

export { generateMetadata };
export default Page;
