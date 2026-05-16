import type { Metadata } from "next";
import TheoryView from "./TheoryView";

export const metadata: Metadata = {
  title: "Theory · Sanyuan",
  description: "Why the trinity. Why three. The philosophical and mathematical foundations of the Triadic Atlas.",
};

export default function TheoryPage() {
  return <TheoryView />;
}
