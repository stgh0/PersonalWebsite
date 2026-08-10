// STYLE REMINDER: Route changes should feel like entering another gallery room — a short, quiet fade and lift, never a loading spectacle.
import { useLocation } from "wouter";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  return <div className="page-transition" key={location}>{children}</div>;
}
