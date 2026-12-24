import { LearningThroughContributionPage } from "@/components/pages/learning-through-contribution";
import { createPage } from "@/lib/page";

const { Page, generateMetadata } = createPage({
  name: "learningThroughContribution",
  component: LearningThroughContributionPage,
});

export { generateMetadata };
export default Page;
