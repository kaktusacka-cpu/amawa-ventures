import { ContactPage } from "@/components/pages/contact";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({
  name: "contact",
  component: ContactPage,
  closing: false,
});

export { generateMetadata };
export default Page;
