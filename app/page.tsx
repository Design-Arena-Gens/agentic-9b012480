import SlideDeck from "@/components/SlideDeck";
import { slides } from "@/data/slides";

export default function Page() {
  return (
    <div className="min-h-screen grid">
      <SlideDeck slides={slides} />
    </div>
  );
}
