export const path = __dirname + "/sample";

const filesystemServer = __dirname + "/../../../node_modules/@modelcontextprotocol/server-filesystem/dist/index.js";

export const mcpConfig = {
  // npx is avoided: on Windows, npm 11.21 quotes the command, and the .cmd files of Yarn 1 then resolve to the wrong folder.
  filesystem: {
    command: process.execPath,
    args: [filesystemServer, path],
  },
  filesystem2: {
    command: filesystemServer,
    args: [path],
  },
  playwright: {
    command: "npx",
    args: ["@playwright/mcp@latest", "--browser", "chrome"],
  },
};
