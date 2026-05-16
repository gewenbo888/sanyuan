import type { Metadata } from "next";
import AboutView from "./AboutView";

export const metadata: Metadata = {
  title: "About · Sanyuan",
  description: "About the Triadic Atlas — its origins, sources, and place in the Psyverse.",
};

export default function AboutPage() {
  return <AboutView />;
}
