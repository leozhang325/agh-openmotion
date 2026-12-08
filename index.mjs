// OpenMotion MCP bridge plugin.
//
// This package is configuration-only: it never calls the OpenMotion service on
// its own. The remote endpoint and the credential placeholder live in
// ./mcp.json, and the user-facing instructions live in ./SETUP.md.

const plugin = {
  name: "openmotion",
  version: "0.0.1",
  description:
    "Bridge to a self-configured OpenMotion Streamable HTTP MCP endpoint at /mcp.",

  // Nothing to register locally: the host reads mcp.json and connects with the
  // address and Bearer token the user provides.
  apply() {},
};

export const openmotion = plugin;
export default plugin;
