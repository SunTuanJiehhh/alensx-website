import ShoppingJourney from "@/components/home/ShoppingJourney";
import WinCards from "@/components/home/WinCards";
import ResearchMethods from "@/components/home/ResearchMethods";
import ResearchLoop from "@/components/home/ResearchLoop";
import RecommendationSignals from "@/components/home/RecommendationSignals";
import ProductEntries from "@/components/home/ProductEntries";
import Reports from "@/components/home/Reports";
import Cases from "@/components/home/Cases";
import ResearchTeam from "@/components/home/ResearchTeam";
import Signup from "@/components/home/Signup";

export default function Home() {
  return (
    <main id="home-main">
      <ShoppingJourney />
      <ResearchMethods />
      <ResearchLoop />
      <RecommendationSignals />
      <ProductEntries />
      <WinCards />
      <Reports />
      <Cases />
      <ResearchTeam />
      <Signup />
    </main>
  );
}
