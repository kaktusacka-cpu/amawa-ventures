import { Boost4marketPage } from "@/components/pages/boost4market";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({
  name: "boost4market",
  component: Boost4marketPage,
});

export { generateMetadata };
export default Page;
