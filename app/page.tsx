import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MapSection } from "@/components/MapSection";
import { Ticket } from "@/components/Ticket";
import { Timeline } from "@/components/Timeline";
export default function Home() {
  return (<><Header /><main><Hero /><About /><Timeline /><MapSection /><Ticket /></main><Footer /></>);
}
