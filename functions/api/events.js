export async function onRequestGet() {
  const icalUrl =
    "https://www.meetup.com/aws-sbg-at-guru-nanak-dev-university-amritsar-campus/events/ical/";

  try {
    const res = await fetch(icalUrl, {
      cf: { cacheTtl: 3600, cacheEverything: true }
    });
    if (!res.ok) {
      return Response.json({ events: [] }, { status: 200 });
    }

    const raw = (await res.text()).replace(/\r?\n[ \t]/g, "");
    const blocks = raw.split("BEGIN:VEVENT").slice(1);
    const now = Date.now();

    const readField = (block, name) => {
      const match = block.match(new RegExp(`(?:^|\\n)${name}(?:;[^:]*)?:([^\\r\\n]+)`));
      return match ? match[1].replace(/\\,/g, ",").replace(/\\n/g, " ").trim() : "";
    };

    const parseIcalDate = (val) => {
      const m = val.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z?)$/);
      if (!m) return null;
      const iso = `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}${m[7] || "+05:30"}`;
      const d = new Date(iso);
      return Number.isNaN(d.getTime()) ? null : d;
    };

    const events = blocks
      .map((block) => {
        const title = readField(block, "SUMMARY");
        const start = parseIcalDate(readField(block, "DTSTART"));
        const url =
          readField(block, "URL") ||
          "https://www.meetup.com/aws-sbg-at-guru-nanak-dev-university-amritsar-campus/events/";
        const location = readField(block, "LOCATION");
        if (!title || !start || start.getTime() < now) return null;

        const formattedDate = start.toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit"
        });

        return {
          title,
          date: `${formattedDate} IST`,
          location: location.split(",")[0] || "Amritsar / Meetup",
          url,
          ts: start.getTime()
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.ts - b.ts)
      .map(({ ts, ...rest }) => rest);

    return new Response(JSON.stringify({ events }), {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "public, max-age=1800"
      }
    });
  } catch {
    return Response.json({ events: [] }, { status: 200 });
  }
}