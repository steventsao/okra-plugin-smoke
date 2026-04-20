export default {
  kind: "facet",
  runtime: "subagent",
  name: "github-smoke",
  version: 1,
  category: "parser",
  displayName: "GitHub Smoke",
  capabilities: [],
  allowedHosts: [],
  async ingest(ctx) {
    await ctx.log("info", "GitHub smoke plugin ran");
    return {
      payload: {
        pages: [
          {
            pageNumber: 1,
            blocks: [
              {
                id: "gh-smoke-1",
                type: "text",
                text: "GitHub smoke plugin installed.",
                bbox: { x: 0.08, y: 0.08, w: 0.62, h: 0.08 },
                pageNumber: 1
              }
            ]
          }
        ]
      },
      summary: { pages: 1, cost_usd: 0, duration_ms: 1 }
    };
  },
  citationAnchors(ctx) {
    const block = ctx.payload.pages?.[0]?.blocks?.[0];
    return [
      {
        id: block?.id || "gh-smoke-1",
        provider: "github-smoke",
        pageNumber: 1,
        type: "text",
        text: block?.text || "GitHub smoke plugin installed.",
        bbox: block?.bbox || { x: 0.08, y: 0.08, w: 0.62, h: 0.08 }
      }
    ];
  }
};
