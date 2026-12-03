// The owner's private area, at /admin. Kept out of search results.
export const metadata = {
  title: "City Pin Builders Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className="min-h-screen bg-[#e3eaf6] text-[14px] text-ink antialiased">{children}</div>;
}
