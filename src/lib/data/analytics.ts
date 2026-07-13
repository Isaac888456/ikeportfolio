import "server-only";

import { connectToDatabase } from "@/lib/mongodb";
import { PageView } from "@/models/PageView";

export interface AnalyticsOverview {
  total: number;
  last7: number;
  last30: number;
  daily: { day: string; count: number }[]; // last 14 days, oldest→newest
  topPaths: { path: string; count: number }[];
  topReferrers: { referrer: string; count: number }[];
}

function dayKey(offsetDays: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - offsetDays);
  return d.toISOString().slice(0, 10);
}

export async function getAnalyticsOverview(): Promise<AnalyticsOverview> {
  await connectToDatabase();

  const since7 = dayKey(6);
  const since30 = dayKey(29);

  const [total, last7, last30, dailyRaw, topPaths, topReferrers] =
    await Promise.all([
      PageView.countDocuments(),
      PageView.countDocuments({ day: { $gte: since7 } }),
      PageView.countDocuments({ day: { $gte: since30 } }),
      PageView.aggregate<{ _id: string; count: number }>([
        { $match: { day: { $gte: dayKey(13) } } },
        { $group: { _id: "$day", count: { $sum: 1 } } },
      ]),
      PageView.aggregate<{ _id: string; count: number }>([
        { $match: { day: { $gte: since30 } } },
        { $group: { _id: "$path", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 8 },
      ]),
      PageView.aggregate<{ _id: string; count: number }>([
        { $match: { day: { $gte: since30 }, referrer: { $ne: "" } } },
        { $group: { _id: "$referrer", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 6 },
      ]),
    ]);

  // Build a continuous 14-day series so gaps render as zero.
  const counts = new Map(dailyRaw.map((d) => [d._id, d.count]));
  const daily = Array.from({ length: 14 }, (_, i) => {
    const day = dayKey(13 - i);
    return { day, count: counts.get(day) ?? 0 };
  });

  return {
    total,
    last7,
    last30,
    daily,
    topPaths: topPaths.map((p) => ({ path: p._id, count: p.count })),
    topReferrers: topReferrers.map((r) => ({
      referrer: r._id,
      count: r.count,
    })),
  };
}
