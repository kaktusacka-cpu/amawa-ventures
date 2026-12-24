import { BuildingStrongerBusinessesPage } from "@/components/pages/building-stronger-businesses";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({
  name: "buildingStrongerBusinesses",
  component: BuildingStrongerBusinessesPage,
});

export { generateMetadata };
export default Page;
