import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PasionSection from "./components/PasionSection";
import MaterialSection from "./components/MaterialSection";
import QuoteSection from "./components/QuoteSection";
import Footer from "./components/Footer";
import LoginForm from "./components/LoginForm";
import PixelatedOverlay from "./components/PixelatedOverlay";

const ALLOWED = ["fanny faber", "cristian ayala", "tom\u00e1s ayala", "tomas ayala", "sebasti\u00e1n ayala", "sebastian ayala"];

function normalize(str: string) {
  return str.trim().toLowerCase().replace(/\s+/g, " ");
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ name?: string }>;
}) {
  const { name } = await searchParams;

  if (!name || !ALLOWED.includes(normalize(name))) {
    return <LoginForm />;
  }

  const raw = name.trim().replace(/\s+/g, " ");
  const normalized = normalize(raw);
  const isBlocked = normalized === "tom\u00e1s ayala" || normalized === "tomas ayala" || normalized === "sebasti\u00e1n ayala" || normalized === "sebastian ayala";
  const userName = normalized === "fanny faber" ? "Mamita" : normalized === "cristian ayala" ? "Papito" : raw;
  const isMasculine = normalized === "cristian ayala";

  const content = (
    <>
      <Navbar name={userName} />
      <Hero name={userName} isMasculine={isMasculine} />
      <PasionSection />
      <MaterialSection />
      <QuoteSection />
      <Footer />
    </>
  );

  return isBlocked ? <PixelatedOverlay>{content}</PixelatedOverlay> : content;
}
