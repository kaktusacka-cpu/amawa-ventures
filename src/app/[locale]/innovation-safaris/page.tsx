import { InnovationSafarisPage } from "@/components/pages/innovation-safaris";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({
  name: "innovationSafaris",
  component: InnovationSafarisPage,
});

export { generateMetadata };
export default Page;
