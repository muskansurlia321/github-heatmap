import dayjs from "dayjs";

export function hoursHistogramFromEvents(events, from, to) {
  const start = dayjs(from),
    end = dayjs(to);
  const hours = Array.from({ length: 24 }, (_, h) => ({ hour: h, count: 0 }));

  events
    .filter((e) => e.type === "PushEvent")
    .forEach((e) => {
      const t = dayjs(e.created_at);
      if (t.isBefore(start) || t.isAfter(end)) return;
      const commits = Array.isArray(e.payload?.commits)
        ? e.payload.commits.length
        : 1;
      hours[t.hour()].count += commits;
    });

  return hours;
}

export function reposBarData(repos) {
  return repos
    .filter((r) => r.commits > 0)
    .sort((a, b) => b.commits - a.commits)
    .slice(0, 10)
    .map((r) => ({ name: r.repo, commits: r.commits }));
}

export function languagePieData(repos) {
  const map = new Map();
  repos.forEach((r) => {
    r.languages.forEach((l) => {
      const prev = map.get(l.name) || {
        name: l.name,
        value: 0,
        color: l.color || undefined,
      };
      prev.value += l.size;
      map.set(l.name, prev);
    });
  });
  return Array.from(map.values())
    .sort((a, b) => b.value - a.value)
    .slice(0, 12);
}
