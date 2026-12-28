
# @graphai/samples_template for GraphAI



### Install

```sh
yarn add @graphai/samples_template
```


### Usage

```typescript
import { GraphAI } from "graphai";
import { templateAgent } from "@graphai/samples_template";

const agents = { templateAgent };

const graph = new GraphAI(graph_data, agents);
const result = await graph.run();
```

### Agents description
- templateAgent - Template Agent

### Input/Output/Params Schema & samples
 - [templateAgent](https://github.com/receptron/graphai-agents/blob/main/docs/agentDocs/template/templateAgent.md)











