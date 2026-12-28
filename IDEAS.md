# Post ideas

A running log of posts I want to write. Check things off when published and
add links to the live URLs. Items marked *(verified)* came out of the vault
and have source notes.

## Series: Firewall & Local AI Infrastructure

Sources: `04-Decisions/network-topology.md`, `00-Inbox/Tailnet Lock - investigate.md`,
`01-Projects/infrastructure/LiteLLM-AI-Gateway.md`, `04-Decisions/email-sandbox-architecture.md`

- [ ] OPNsense firewall wrangling
- [ ] Tailscale interface setup - the advertised routes gotcha
- [ ] *(verified)* Homelab network topology - machine roles (Sanctum orchestrator, Grimoire inference), the December LAN resubnet, why the split works. Prerequisite context for the Tailscale posts.
- [ ] *(verified)* Tailnet Lock on OPNsense - does the plugin support it? Signed node approval, route-approval resistance. (Parked to new year.)
- [ ] *(verified)* LiteLLM gateway on k3s - proxy tracking every token between apps and providers (Anthropic, Google, Grimoire)
- [ ] *(verified)* Email as an injection surface - email-sandbox architecture; read-only summarizer agents so raw hostile bodies never reach the agent

## Series: Local Inference on Apple Silicon

Sources: `grimoire-setup/MLX Setup Guide.md`, `HomeLab/OmlxGovernor/TestResults.md`,
`AI_Knowledge_System_Design/cognitive_homeostasis_design.md`

- [ ] *(verified)* Why MLX beats llama.cpp/Ollama on Apple Silicon - unified memory, efficiency, conversion workflow
- [ ] OMLX local inference and gotchas
- [ ] *(verified)* Cognitive homeostasis - OOM control + governor work merged under the design story: three recurring pains (manual persistence, OOM, re-reading history), the Φ gate deferring admission *before* allocation
- [ ] *(verified)* Governor test-harness gotchas - oMLX's bundled interpreter, no pip, pytest plugin config, the `:8001` repo-server setup
- [ ] Remote access for local inference - exposing the lab's models outside the firewall

## Series: Agents & Knowledge

Sources: `AI_Knowledge_System_Design.md`, `03-Ideas/async-council-dispatch.md`,
`02-Research/llm-router-landscape-2026-04-09.md`, `02-Research/The-Shrinking-Layer-Applied.md`,
`02-Research/x402-ecosystem-2026-04-08.md`

- [ ] *(verified)* The agentic external brain - working memory vs. long-term memory, the propose-and-commit protocol against knowledge pollution
- [ ] *(verified)* Async council dispatch - fixing the dead-air problem with fire-and-forget orchestration (nocturnal-council, team-of-five)
- [ ] *(verified)* The unclaimed routing niche - hypothesis that no standalone 1–3B routing model exists (RouteLLM as neighbor)
- [ ] *(verified)* The Shrinking Layer, applied - DB Hurley's framework mapped onto my own work
- [ ] *(verified)* x402: payments as a native web primitive - HTTP 402 revived, no API keys

## Standalone

- [ ] PT-MAS - prefix-trained multi-agent systems. *Open question:* post about
      it or keep it patent-leaning for now? Probably fine to post either way -
      a blog post is prior art, but the claims live in the patents, not the prose.

## Done

_(nothing yet - the first post, "On the shoulders of giants", was the re-entry,
not an idea from this list)_