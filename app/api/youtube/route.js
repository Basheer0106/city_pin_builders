// Latest Shorts from the business's YouTube channel, for the "Watch Our Videos" section.
// Uses the channel's public feed, so no key or sign-in is needed. The channel is set by YOUTUBE_CHANNEL_ID
// (optional); by default it is @citypinbuilders-m. If YouTube cannot be reached the site shows its built-in reels.
const CHANNEL = process.env.YOUTUBE_CHANNEL_ID || "UCPL-N9yjFhwdU8Le8bkUleA";

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");

export async function GET() {
  const ok = { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=86400" };
  try {
    const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL}`, { next: { revalidate: 300 } });
    if (!r.ok) return Response.json({ reels: [] }, { headers: { "Cache-Control": "public, s-maxage=300" } });
    const xml = await r.text();
    const reels = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
      .map(([, e]) => ({
        id: e.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1],
        title: decode(e.match(/<title>([\s\S]*?)<\/title>/)?.[1] || ""),
        href: e.match(/<link rel="alternate" href="(.*?)"/)?.[1] || "",
        at: e.match(/<published>(.*?)<\/published>/)?.[1],
      }))
      .filter((v) => v.id && /\/shorts\//.test(v.href)) // Shorts only
      .sort((a, b) => (b.at || "").localeCompare(a.at || "")) // newest first
      .slice(0, 15)
      .map((v) => ({
        id: `yt${v.id}`,
        yt: v.id,
        title: v.title.replace(/#\S+/g, "").replace(/\s+/g, " ").trim().slice(0, 70) || "City Pin Builders",
        post: v.href,
        image: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
        date: v.at ? new Date(v.at).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "",
      }));
    return Response.json({ reels }, { headers: ok });
  } catch {
    return Response.json({ reels: [] }, { headers: { "Cache-Control": "public, s-maxage=300" } });
  }
}
