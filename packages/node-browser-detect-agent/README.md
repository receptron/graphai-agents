
# node_browser_detect_agent for GraphAI

test agent

### Install

```sh
yarn add node_browser_detect_agent
```


### Usage

```typescript
import { GraphAI } from "graphai";
import { nodeBrowserDetect2Agent, nodeBrowserDetectAgent } from "node_browser_detect_agent";

const agents = { nodeBrowserDetect2Agent, nodeBrowserDetectAgent };

const graph = new GraphAI(graph_data, agents);
const result = await graph.run();
```

### Agents description
- nodeBrowserDetectAgent - test agent
- nodeBrowserDetectAgent - test agent

### Input/Output/Params Schema & samples
 - [nodeBrowserDetectAgent](https://github.com/receptron/graphai/blob/main/docs/agentDocs/general/nodeBrowserDetectAgent.md)
 - [nodeBrowserDetectAgent](https://github.com/receptron/graphai/blob/main/docs/agentDocs/general/nodeBrowserDetectAgent.md)

### Input/Params example
 - nodeBrowserDetect2Agent



```typescript
{
  "inputs": {
    "b": "2"
  },
  "params": {
    "a": "1"
  }
}
```

 - nodeBrowserDetectAgent



```typescript
{
  "inputs": {
    "b": "2"
  },
  "params": {
    "a": "1"
  }
}
```










