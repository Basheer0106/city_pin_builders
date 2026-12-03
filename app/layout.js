import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SiteShell from "./components/SiteShell";

const body = Plus_Jakarta_Sans({ variable: "--font-body", subsets: ["latin"] });

export const metadata = {
  title: "City Pin Builders | Plots, Land & Houses for Sale in Dharmapuri",
  description:
    "Plots, agricultural land, houses and new building projects in Dharmapuri, Tamil Nadu. Book a site visit with City Pin Builders.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={body.variable}>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
