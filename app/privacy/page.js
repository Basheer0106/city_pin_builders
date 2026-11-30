import LegalPage from "../components/LegalPage";
import { PRIVACY } from "../legal";

export const metadata = {
  title: "Privacy Policy | City Pin Builders",
  description: "How City Pin Builders Land & Home's collects, uses and protects the information you share when you enquire about plots, land and houses.",
};

export default function Page() {
  return <LegalPage doc={PRIVACY} other={{ href: "/terms", label: "Read the Terms & Conditions" }} />;
}
