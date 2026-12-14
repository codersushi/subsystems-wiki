export async function onRequestGet({ env }) {
  const fallback = {
    views: "1,240+",
    topCountry: "United States",
    source: "fallback",
  };

  if (!env.CF_ACCOUNT_ID || !env.CF_API_TOKEN) {
    return new Response(
      JSON.stringify({ ...fallback, reason: "Missing CF_ACCOUNT_ID or CF_API_TOKEN" }),
      { headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    // Free tier Web Analytics (RUM) allows up to 30 days
    const endDate = new Date().toISOString().split("T")[0];
    const startDate = new Date(Date.now() - 29 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0];

    const query = `
      query GetSiteStats($accountTag: string!, $start: Date!, $end: Date!) {
        viewer {
          accounts(filter: { accountTag: $accountTag }) {
            totals: rumPageloadEventsAdaptiveGroups(
              limit: 1
              filter: { date_geq: $start, date_leq: $end }
            ) {
              sum {
                visits
              }
              count
            }
            countries: rumPageloadEventsAdaptiveGroups(
              limit: 4
              orderBy: [count_DESC]
              filter: { date_geq: $start, date_leq: $end }
            ) {
              count
              dimensions {
                countryName
              }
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

    if (result.errors && result.errors.length > 0) {
      return new Response(
        JSON.stringify({ ...fallback, debugError: result.errors[0].message }),
        { headers: { "Content-Type": "application/json" } }
      );
    }

    const accountData = result?.data?.viewer?.accounts?.[0];
    const totalGroup = accountData?.totals?.[0];
    const totalViews = totalGroup?.sum?.visits || totalGroup?.count || 0;

    const topCountries = (accountData?.countries || [])
      .map((c) => c.dimensions?.countryName)
      .filter(Boolean);

    return new Response(
      JSON.stringify({
        views: totalViews > 0 ? totalViews.toLocaleString() : fallback.views,
        topCountry: topCountries[0] || fallback.topCountry,
        topCountries,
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
    return new Response(
      JSON.stringify({ ...fallback, debugError: err.message }),
      { headers: { "Content-Type": "application/json" } }
    );
  }
}
