// import dayjs from "dayjs";

// export async function fetchContributionCalendar(username, from, to) {
//   const query = `
//     query($login: String!, $from: DateTime!, $to: DateTime!) {
//       user(login: $login) {
//         avatarUrl
//         name
//         login
//         contributionsCollection(from: $from, to: $to) {
//           contributionCalendar {
//             totalContributions
//             weeks {
//               contributionDays {
//                 date
//                 contributionCount
//                 color
//               }
//             }
//           }
//         }
//       }
//     }
//   `;

//   const variables = {
//     login: username,
//     from: dayjs(from).toISOString(),
//     to: dayjs(to).toISOString(),
//   };

//   const res = await fetch("https://api.github.com/graphql", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
//     },
//     body: JSON.stringify({ query, variables }),
//   });

//   const { data, errors } = await res.json();
//   console.log("GraphQL raw response:", { data, errors });

//   if (errors) throw new Error(errors.map((e) => e.message).join("; "));

//   if (!data || !data.user) {
//     throw new Error("No user data returned. Check token/username/scopes.");
//   }

//   const calendar = data.user.contributionsCollection.contributionCalendar;
//   const days = calendar.weeks.flatMap((w) => w.contributionDays);

//   return {
//     user: {
//       avatarUrl: data.user.avatarUrl,
//       name: data.user.name,
//       login: data.user.login,
//     },
//     total: calendar.totalContributions,
//     days,
//   };
// }

import dayjs from "dayjs";

/**
 * Fetch contribution calendar (heatmap data)
 */
export async function fetchContributionCalendar(username, from, to) {
  const query = `
    query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        avatarUrl
        name
        login
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                color
              }
            }
          }
        }
      }
    }
  `;

  const variables = {
    login: username,
    from: dayjs(from).toISOString(),
    to: dayjs(to).toISOString(),
  };

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
    },
    body: JSON.stringify({ query, variables }),
  });

  const { data, errors } = await res.json();
  console.log("GraphQL raw response:", { data, errors });

  if (errors) throw new Error(errors.map((e) => e.message).join("; "));
  if (!data || !data.user) {
    throw new Error("No user data returned. Check token/username/scopes.");
  }

  const calendar = data.user.contributionsCollection.contributionCalendar;
  const days = calendar.weeks.flatMap((w) => w.contributionDays);

  return {
    user: {
      avatarUrl: data.user.avatarUrl,
      name: data.user.name,
      login: data.user.login,
    },
    total: calendar.totalContributions,
    days,
  };
}

/**
 * Fetch repository contributions and languages
 */
export async function fetchRepoContribAndLangs(username, from, to) {
  const query = `
    query($login: String!) {
      user(login: $login) {
        repositories(first: 50, orderBy: {field: PUSHED_AT, direction: DESC}) {
          nodes {
            name
            defaultBranchRef {
              target {
                ... on Commit {
                  history(since: "${from}", until: "${to}") {
                    totalCount
                  }
                }
              }
            }
            languages(first: 5) {
              edges {
                size
                node {
                  name
                }
              }
            }
          }
        }
      }
    }
  `;

  const variables = { login: username };

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
    },
    body: JSON.stringify({ query, variables }),
  });

  const { data, errors } = await res.json();
  if (errors) throw new Error(errors.map((e) => e.message).join("; "));

  return data.user.repositories.nodes.map((r) => ({
    name: r.name,
    commits: r.defaultBranchRef?.target?.history?.totalCount ?? 0,
    languages: r.languages.edges.map((e) => ({
      name: e.node.name,
      size: e.size,
    })),
  }));
}

/**
 * Fetch recent user events (REST API, not GraphQL)
 * Used for hourly contribution charts
 */
export async function fetchUserEvents(username) {
  const res = await fetch(
    `https://api.github.com/users/${username}/events/public`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch user events");
  }

  const events = await res.json();
  // Only return PushEvents (commits)
  return events.filter((e) => e.type === "PushEvent");
}
