export async function onRequestGet({ env }) {
  const fallback = { views: "1,240+", source: "fallback" };

  if (!env.CF_ACCOUNT_ID || !env.CF_API_TOKEN) {
    return new Response(JSON.stringify(fallback), {
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const endDate = new Date().toISOString().split("T")[0];
    const startDate = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0];

    const query = `
      query GetSiteViews($accountTag: string!, $start: Date!, $end: Date!) {
        viewer {
          accounts(filter: { accountTag: $accountTag }) {
            rumPageloadEventsAdaptiveGroups(
              limit: 10
              filter: { date_geq: $start, date_leq: $end }
            ) {
              sum {
                visits
              }
              count
            }
          }
        }
      }
    `;

    const response = await fetch("https://api.cloudflare.com/client/v4/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.CF_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: {
          accountTag: env.CF_ACCOUNT_ID,
          start: startDate,
          end: endDate,
        },
      }),
    });

    const result = await response.json();
    const groups =
      result?.data?.viewer?.accounts?.[0]?.rumPageloadEventsAdaptiveGroups || [];

    const totalViews = groups.reduce((acc, g) => acc + (g.count || 0), 0);

    return new Response(
      JSON.stringify({
        views: totalViews > 0 ? totalViews.toLocaleString() : fallback.views,
        source: totalViews > 0 ? "cloudflare" : "fallback",
      }),
      {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "public, max-age=900",
        },
      }
    );
  } catch (err) {
    return new Response(JSON.stringify(fallback), {
      headers: { "Content-Type": "application/json" },
    });
  }
}
