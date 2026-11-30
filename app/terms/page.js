import LegalPage from "../components/LegalPage";
import { TERMS } from "../legal";

export const metadata = {
  title: "Terms & Conditions | City Pin Builders",
  description: "The terms for using the City Pin Builders website, property listings and enquiry forms.",
};

export default function Page() {
  return <LegalPage doc={TERMS} other={{ href: "/privacy", label: "Read the Privacy Policy" }} />;
}
