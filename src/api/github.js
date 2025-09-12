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

/***************************************************************************************************** */

// import dayjs from "dayjs";

// /**
//  * Fetch contribution calendar (heatmap data)
//  */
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

// /**
//  * Fetch repository contributions and languages
//  */
// export async function fetchRepoContribAndLangs(username, from, to) {
//   const query = `
//     query($login: String!) {
//       user(login: $login) {
//         repositories(first: 50, orderBy: {field: PUSHED_AT, direction: DESC}) {
//           nodes {
//             name
//             defaultBranchRef {
//               target {
//                 ... on Commit {
//                   history(since: "${from}", until: "${to}") {
//                     totalCount
//                   }
//                 }
//               }
//             }
//             languages(first: 5) {
//               edges {
//                 size
//                 node {
//                   name
//                 }
//               }
//             }
//           }
//         }
//       }
//     }
//   `;

//   const variables = { login: username };

//   const res = await fetch("https://api.github.com/graphql", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
//     },
//     body: JSON.stringify({ query, variables }),
//   });

//   const { data, errors } = await res.json();
//   if (errors) throw new Error(errors.map((e) => e.message).join("; "));

//   return data.user.repositories.nodes.map((r) => ({
//     name: r.name,
//     commits: r.defaultBranchRef?.target?.history?.totalCount ?? 0,
//     languages: r.languages.edges.map((e) => ({
//       name: e.node.name,
//       size: e.size,
//     })),
//   }));
// }

// /**
//  * Fetch recent user events (REST API, not GraphQL)
//  * Used for hourly contribution charts
//  */
// export async function fetchUserEvents(username) {
//   const res = await fetch(
//     `https://api.github.com/users/${username}/events/public`,
//     {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
//       },
//     }
//   );

//   if (!res.ok) {
//     throw new Error("Failed to fetch user events");
//   }

//   const events = await res.json();
//   // Only return PushEvents (commits)
//   return events.filter((e) => e.type === "PushEvent");
// }

/*************************************************************************************************************************** */

// import dayjs from "dayjs";

// /**
//  * Fetch contribution calendar (heatmap data)
//  */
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

// /**
//  * Fetch repository contributions, languages, and stars ⭐
//  */
// export async function fetchRepoContribAndLangs(username, from, to) {
//   const query = `
//     query($login: String!, $from: GitTimestamp, $to: GitTimestamp) {
//       user(login: $login) {
//         repositories(first: 50, orderBy: {field: PUSHED_AT, direction: DESC}) {
//           nodes {
//             name
//             stargazerCount
//             defaultBranchRef {
//               target {
//                 ... on Commit {
//                   history(since: $from, until: $to) {
//                     totalCount
//                   }
//                 }
//               }
//             }
//             languages(first: 5, orderBy: {field: SIZE, direction: DESC}) {
//               edges {
//                 size
//                 node {
//                   name
//                 }
//               }
//             }
//           }
//         }
//       }
//     }
//   `;

//   const variables = { login: username, from, to };

//   const res = await fetch("https://api.github.com/graphql", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
//     },
//     body: JSON.stringify({ query, variables }),
//   });

//   const { data, errors } = await res.json();
//   if (errors) throw new Error(errors.map((e) => e.message).join("; "));

//   return data.user.repositories.nodes.map((r) => ({
//     name: r.name,
//     commits: r.defaultBranchRef?.target?.history?.totalCount ?? 0,
//     stars: r.stargazerCount ?? 0,
//     languages: r.languages.edges.map((e) => ({
//       name: e.node.name,
//       size: e.size,
//     })),
//   }));
// }

// /**
//  * Fetch recent user events (REST API, not GraphQL)
//  * Used for hourly contribution charts
//  */
// export async function fetchUserEvents(username) {
//   const res = await fetch(
//     `https://api.github.com/users/${username}/events/public`,
//     {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
//       },
//     }
//   );

//   if (!res.ok) {
//     throw new Error("Failed to fetch user events");
//   }

//   const events = await res.json();
//   // Only return PushEvents (commits)
//   return events.filter((e) => e.type === "PushEvent");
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
 * Fetch repository contributions, languages, and stars ⭐
 */
export async function fetchRepoContribAndLangs(username, from, to) {
  const query = `
    query($login: String!, $from: GitTimestamp, $to: GitTimestamp) {
      user(login: $login) {
        repositories(first: 50, orderBy: {field: PUSHED_AT, direction: DESC}) {
          nodes {
            name
            stargazerCount
            defaultBranchRef {
              target {
                ... on Commit {
                  history(since: $from, until: $to) {                   
                    totalCount
                  }
                }
              }
            }
            languages(first: 5, orderBy: {field: SIZE, direction: DESC}) {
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

  const variables = { login: username, from, to };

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
    stars: r.stargazerCount ?? 0,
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

/**
 * ✅ NEW FEATURE: Fetch all user repos (for Tech Stack filter)
 */
// export async function fetchUserRepos(username) {
//   const res = await fetch(
//     `https://api.github.com/users/${username}/repos?per_page=100`,
//     {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
//       },
//     }
//   );

//   if (!res.ok) {
//     throw new Error("Failed to fetch user repositories");
//   }

//   const repos = await res.json();

//   return repos.map((repo) => ({
//     name: repo.name,
//     language: repo.language,
//     stars: repo.stargazers_count,
//     forks: repo.forks_count,
//     updatedAt: repo.updated_at,
//     // ⬇️ collect both primary and all detected languages
//     primaryLanguage: repo.language?.toLowerCase() ?? "",
//     languages: [], // will fill later
//     url: repo.html_url,
//   }));

/**
 * ✅ Fetch all user repos (for Tech Stack filter)
 */
export async function fetchUserRepos(username) {
  const res = await fetch(
    `https://api.github.com/users/${username}/repos?per_page=100`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch user repositories");
  }

  const repos = await res.json();

  // 🔥 Fetch languages for each repo
  const detailedRepos = await Promise.all(
    repos.map(async (repo) => {
      let langs = {};
      try {
        const langsRes = await fetch(repo.languages_url, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
          },
        });
        langs = langsRes.ok ? await langsRes.json() : {};
      } catch (err) {
        console.error("Failed to fetch languages for", repo.name, err);
      }

      return {
        name: repo.name,
        language: repo.language?.toLowerCase() ?? "",
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.updated_at,
        primaryLanguage: repo.language?.toLowerCase() ?? "",
        languages: Object.keys(langs).map((l) => l.toLowerCase()), // 👈 filled properly
        url: repo.html_url,
      };
    })
  );

  return detailedRepos;
}
