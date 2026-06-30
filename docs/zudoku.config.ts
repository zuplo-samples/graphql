import { graphqlPlugin } from "@zudoku/plugin-graphql";
import type { ZudokuConfig } from "zudoku";

// Where the GraphQL schema reference and playground mount in the portal.
const graphqlPath = "/graphql-api";

// The public GraphQL API this gateway proxies. The plugin introspects this
// URL at build time to render a typed schema reference and a playground.
const upstreamEndpoint = "https://countries.trevorblades.com/";

const config: ZudokuConfig = {
  site: {
    title: "GraphQL Gateway",
  },
  navigation: [
    {
      type: "category",
      label: "Documentation",
      items: ["introduction"],
    },
    {
      type: "link",
      label: "GraphQL API",
      to: graphqlPath,
    },
    {
      type: "link",
      label: "Gateway Routes",
      to: "/api",
    },
  ],
  redirects: [{ from: "/", to: "/introduction" }],
  apis: [
    {
      type: "file",
      input: "../config/routes.oas.json",
      path: "/api",
    },
  ],
  plugins: [
    graphqlPlugin({
      // Build-time introspection target for the typed schema reference.
      schema: upstreamEndpoint,
      // Where the schema docs and playground mount in the portal.
      path: graphqlPath,
      // Where the playground sends live queries. Point this at your deployed
      // gateway's /graphql route (e.g. https://<your-project>.zuplo.app/graphql)
      // to send playground traffic through Zuplo and exercise your policies.
      endpoint: upstreamEndpoint,
    }),
  ],
};

export default config;
