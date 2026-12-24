import { CookiesPage } from "@/components/pages/cookies";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({
  name: "cookies",
  component: CookiesPage,
  closing: false,
});

export { generateMetadata };
export default Page;
