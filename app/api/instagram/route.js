// Latest reels from the business's own Instagram account, for the "Watch Our Videos" section.
// Uses Instagram's official API. It needs INSTAGRAM_ACCESS_TOKEN in the hosting environment (see README.md).
// Without it, or if Instagram cannot be reached, it answers with an empty list and the site shows its built-in reels.
export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const headers = { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" };
  if (!token) return Response.json({ reels: [] }, { headers });
  try {
    const fields = "id,caption,media_type,media_product_type,thumbnail_url,permalink,timestamp";
    const r = await fetch(`https://graph.instagram.com/me/media?fields=${fields}&limit=30&access_token=${encodeURIComponent(token)}`, { cache: "no-store" });
    if (!r.ok) return Response.json({ reels: [] }, { headers: { "Cache-Control": "public, s-maxage=300" } });
    const { data = [] } = await r.json();
    const reels = data
      .filter((m) => m.media_type === "VIDEO" && /\/reels?\//.test(m.permalink || ""))
      .slice(0, 12)
      .map((m) => ({
        id: `ig${m.id}`,
        title: (m.caption || "Instagram reel").split("\n")[0].replace(/#\S+/g, "").trim().slice(0, 70) || "Instagram reel",
        post: m.permalink,
        image: m.thumbnail_url || "",
        date: new Date(m.timestamp).toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      }));
    return Response.json({ reels }, { headers });
  } catch {
    return Response.json({ reels: [] }, { headers: { "Cache-Control": "public, s-maxage=300" } });
  }
}
