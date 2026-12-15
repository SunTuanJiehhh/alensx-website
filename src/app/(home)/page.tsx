import ShoppingJourney from "@/components/home/ShoppingJourney";
import ResearchMethods from "@/components/home/ResearchMethods";
import ProductEntries from "@/components/home/ProductEntries";
import Reports from "@/components/home/Reports";
import Cases from "@/components/home/Cases";
import ResearchTeam from "@/components/home/ResearchTeam";
import Signup from "@/components/home/Signup";

export default function Home() {
  return (
    <main id="home-main">
      <ShoppingJourney />
      <Reports />
      <ProductEntries />
      <ResearchMethods />
      <Cases />
      <ResearchTeam />
      <Signup />
    </main>
  );
}
