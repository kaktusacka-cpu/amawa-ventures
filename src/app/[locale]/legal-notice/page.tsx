import { LegalNoticePage } from "@/components/pages/legal-notice";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({
  name: "legalNotice",
  component: LegalNoticePage,
  closing: false,
});

export { generateMetadata };
export default Page;
