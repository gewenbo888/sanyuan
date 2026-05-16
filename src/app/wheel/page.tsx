import type { Metadata } from "next";
import WheelView from "./WheelView";

export const metadata: Metadata = {
  title: "Trinity Wheel · Sanyuan",
  description: "An interactive constellation of all seventeen triads orbiting the meta-trinity.",
};

export default function WheelPage() {
  return <WheelView />;
}
