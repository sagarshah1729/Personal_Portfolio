import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Cursor from "@/components/Cursor";
import Altimeter from "@/components/Altimeter";
import Hero from "@/components/Hero";
import Ascent from "@/components/Ascent";
import Payload from "@/components/Payload";
import Capabilities from "@/components/Capabilities";
import Transmissions from "@/components/Transmissions";
import Crew from "@/components/Crew";
import Docking from "@/components/Docking";

export default function Home() {
  return (
    <SmoothScroll>
      <Preloader />
      <Nav />
      <Cursor />
      <Altimeter />
      <main>
        <Hero />
        <Ascent />
        <Payload />
        <Capabilities />
        <Transmissions />
        <Crew />
        <Docking />
      </main>
    </SmoothScroll>
  );
}
