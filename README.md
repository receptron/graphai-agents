# GraphAI extra agents

[AgentsList](https://github.com/receptron/graphai-agents/tree/main/docs/agentDocs)


# Contribution


## create agent skelton

in sub dir

```
npm create -s  graphai-agent@latest  
```

## flow

- Create an agent in a suitable dir.
- After completing the implementation, update packages/agents/
- It will be included in the meta package @graphai/extra-agents
- Run `yarn generate` and commit the result. It rebuilds `lib`, the package READMEs and `docs/agentDocs`; CI fails when that changes a file. Files left over from a removed agent are not detected: delete them yourself. Documents of agents that `packages/agents` does not export are not checked either.
