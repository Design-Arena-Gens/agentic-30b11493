'use client';

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion, type Transition } from "framer-motion";
import {
  Activity,
  Bot,
  Brain,
  Clock3,
  CloudCog,
  Database,
  Globe,
  Infinity as InfinityIcon,
  Link2,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

type Provider = {
  id: string;
  name: string;
  model: string;
  color: string;
  description: string;
  latency: string;
  load: number;
  defaultEnabled?: boolean;
};

const PROVIDERS: Provider[] = [
  {
    id: "openai",
    name: "OpenAI",
    model: "GPT-4.1 Turbo",
    color: "from-sky-400/40 to-blue-500/60",
    description: "High-context reasoning stack",
    latency: "180ms",
    load: 42,
    defaultEnabled: true,
  },
  {
    id: "anthropic",
    name: "Anthropic",
    model: "Claude 3.5 Sonnet",
    color: "from-amber-300/40 to-orange-500/40",
    description: "Safety-first deep insight engine",
    latency: "220ms",
    load: 31,
    defaultEnabled: true,
  },
  {
    id: "mistral",
    name: "Mistral",
    model: "Large 2",
    color: "from-purple-400/40 to-fuchsia-500/40",
    description: "Multilingual synthesis accelerator",
    latency: "145ms",
    load: 18,
  },
  {
    id: "gemini",
    name: "Google Gemini",
    model: "1.5 Pro",
    color: "from-cyan-300/30 to-emerald-500/30",
    description: "Realtime multimodal interpreter",
    latency: "205ms",
    load: 24,
    defaultEnabled: true,
  },
  {
    id: "azure",
    name: "Azure OpenAI",
    model: "Orchestrator",
    color: "from-indigo-400/30 to-slate-500/30",
    description: "Enterprise policy & compliance layer",
    latency: "162ms",
    load: 27,
  },
  {
    id: "custom",
    name: "Custom Agent Pod",
    model: "Internal Synth v7",
    color: "from-rose-400/30 to-red-500/30",
    description: "Organization-specific heuristics",
    latency: "198ms",
    load: 12,
  },
];

const KNOWLEDGE_STREAMS = [
  {
    id: "breakthrough",
    title: "Pricing Experiment Breakthrough",
    source: "Growth Lab",
    summary:
      "Identified 14% uplift with dynamic bundling for Pro-tier users across EU market.",
    timestamp: "2m ago",
    catalysts: ["Claude 3.5 Sonnet", "Custom Agent Pod"],
  },
  {
    id: "qa",
    title: "Conversation Guardrail Update",
    source: "Compliance Hub",
    summary:
      "Updated sensitive-topic taxonomy synced to all frontline agents with zero downtime.",
    timestamp: "9m ago",
    catalysts: ["Azure OpenAI"],
  },
  {
    id: "memory",
    title: "Client Persona Unification",
    source: "Unified Memory",
    summary:
      "Merged 287 fragmented client insights into a single adaptive profile.",
    timestamp: "24m ago",
    catalysts: ["GPT-4.1 Turbo", "Gemini 1.5 Pro"],
  },
];

const MIRRORED_THREADS = [
  {
    id: "growth",
    label: "Growth Pod",
    owner: "Nova (OS Agent)",
    lastSynced: "Streaming live",
    color: "border-emerald-400/50",
    messages: [
      {
        author: "Nova • Agent",
        type: "agent",
        content:
          "Pushing the new pricing hypothesis to the shared vault. Requesting validation from compliance mesh.",
      },
      {
        author: "You",
        type: "human",
        content:
          "Cross-link with the Claude insight from Tuesday to reinforce the narrative for leadership.",
      },
    ],
  },
  {
    id: "operations",
    label: "Operations HQ",
    owner: "Helix (Ops Bot)",
    lastSynced: "6s ago",
    color: "border-cyan-400/50",
    messages: [
      {
        author: "Helix • Agent",
        type: "agent",
        content:
          "Received Growth Pod update. Auto-generating rollout checklist synced to Ops dashboard.",
      },
      {
        author: "You",
        type: "human",
        content:
          "Anchor that checklist to the memory graph so future shifts don’t repeat the baseline questions.",
      },
    ],
  },
];

const NETWORK_NODES = [
  { name: "Memory Vault", x: 45, y: 46, pulse: 1.1 },
  { name: "Context Engine", x: 68, y: 28, pulse: 0.9 },
  { name: "Realtime Mesh", x: 24, y: 65, pulse: 1.05 },
  { name: "Compliance Lens", x: 77, y: 63, pulse: 0.95 },
  { name: "Insights Stream", x: 31, y: 28, pulse: 1.15 },
  { name: "Ops Sync", x: 58, y: 72, pulse: 0.98 },
];

const SPRING: Transition = { type: "spring", stiffness: 140, damping: 18 };

export default function Home() {
  const [providers, setProviders] = useState(
    PROVIDERS.map((provider) => ({
      ...provider,
      connected: provider.defaultEnabled ?? false,
    }))
  );
  const [syncIntensity, setSyncIntensity] = useState(72);
  const [activeMoment, setActiveMoment] = useState(0);

  const connectedCount = useMemo(
    () => providers.filter((provider) => provider.connected).length,
    [providers]
  );

  const collaborationScore = useMemo(() => {
    if (connectedCount === 0) return 0;
    const loadTotal = providers.reduce(
      (acc, provider) => acc + (provider.connected ? provider.load : 0),
      0
    );
    return Math.min(
      100,
      Math.round(loadTotal / connectedCount + syncIntensity * 0.35)
    );
  }, [providers, connectedCount, syncIntensity]);

  const knowledgeRetention = useMemo(
    () => Math.min(99, Math.round(connectedCount * 12 + syncIntensity * 0.4)),
    [connectedCount, syncIntensity]
  );

  const toggleProvider = (id: string) => {
    setProviders((prev) =>
      prev.map((provider) =>
        provider.id === id
          ? { ...provider, connected: !provider.connected }
          : provider
      )
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMoment((prev) => (prev + 1) % KNOWLEDGE_STREAMS.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-[1400px] flex-col gap-12 px-6 py-12 sm:px-10 lg:py-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-sky-500/20 via-transparent to-transparent blur-3xl" />

      <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/60 px-4 py-1 text-xs uppercase tracking-[0.3em] text-slate-300">
            <Sparkles className="h-3 w-3 text-sky-300" />
            Unified Agentic Control
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Connect every LLM & agent to a shared, living memory.
          </h1>
          <p className="max-w-3xl text-lg text-slate-300 sm:text-xl">
            Lock insights once, reuse everywhere. Agentic Control Center syncs
            breakthroughs, guardrails, and context across providers so every
            conversation starts smarter than the last.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-right text-sm text-slate-300 sm:text-base">
          <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 px-5 py-4">
            <div className="text-xs uppercase tracking-widest text-slate-400">
              Active Providers
            </div>
            <div className="mt-2 text-3xl font-semibold text-sky-300">
              {connectedCount}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 px-5 py-4">
            <div className="text-xs uppercase tracking-widest text-slate-400">
              Knowledge Retention
            </div>
            <div className="mt-2 text-3xl font-semibold text-emerald-300">
              {knowledgeRetention}%
            </div>
          </div>
        </div>
      </header>

      <main className="grid gap-8 xl:grid-cols-[2fr,3fr] xl:items-start">
        <section className="space-y-8">
          <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl shadow-sky-500/5 lg:p-8">
            <header className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-white sm:text-2xl">
                  Provider Mesh
                </h2>
                <p className="text-sm text-slate-300 sm:text-base">
                  Activate which LLMs and agents stream into the unified memory
                  lattice.
                </p>
              </div>
              <div className="flex items-center gap-1 rounded-full border border-slate-700/60 bg-slate-900 px-3 py-1 text-xs uppercase tracking-widest text-slate-300">
                <Link2 className="h-3 w-3 text-sky-300" />
                {collaborationScore}% sync health
              </div>
            </header>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {providers.map((provider, index) => (
                <motion.button
                  key={provider.id}
                  layout
                  transition={SPRING}
                  onClick={() => toggleProvider(provider.id)}
                  className={`group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/80 p-5 text-left transition duration-300 hover:border-slate-200/20 ${
                    provider.connected
                      ? "ring-2 ring-offset-2 ring-offset-slate-950 ring-sky-400/60"
                      : ""
                  }`}
                >
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${provider.color} opacity-0 transition duration-300 group-hover:opacity-100`}
                    initial={false}
                    animate={{ opacity: provider.connected ? 0.35 : 0 }}
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-sm uppercase tracking-wider text-slate-300">
                        <motion.span
                          layout="position"
                          transition={SPRING}
                          className={`inline-flex h-6 items-center rounded-full border px-2 ${
                            provider.connected
                              ? "border-emerald-300/60 bg-emerald-500/10 text-emerald-200"
                              : "border-slate-700/70 bg-slate-900/80 text-slate-400"
                          }`}
                        >
                          {provider.connected ? "Streaming" : "Standby"}
                        </motion.span>
                        <span>#{index + 1}</span>
                      </div>
                      <h3 className="mt-3 text-lg font-semibold text-white">
                        {provider.name}
                      </h3>
                      <p className="text-sm text-slate-300">{provider.model}</p>
                    </div>
                    <Bot className="h-6 w-6 text-slate-400" />
                  </div>
                  <p className="relative mt-4 text-sm text-slate-300">
                    {provider.description}
                  </p>
                  <div className="relative mt-5 flex items-center justify-between text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-sky-300" />
                      <span>{provider.latency}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-emerald-300" />
                      <span>Load {provider.load}%</span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl shadow-fuchsia-500/5 lg:p-8">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white sm:text-2xl">
                  Sync Dynamics
                </h2>
                <p className="text-sm text-slate-300 sm:text-base">
                  Control how aggressively discoveries ripple across every
                  provider.
                </p>
              </div>
              <div className="flex flex-col items-end text-right text-xs text-slate-300">
                <span className="uppercase tracking-widest text-slate-400">
                  Mirroring latency
                </span>
                <span className="mt-1 flex items-center gap-1 text-base text-emerald-200">
                  <Zap className="h-4 w-4" />
                  {(220 - syncIntensity).toFixed(0)}ms
                </span>
              </div>
            </header>
            <div className="mt-6 space-y-6">
              <div>
                <label
                  htmlFor="syncIntensity"
                  className="flex items-center justify-between text-xs uppercase tracking-widest text-slate-400"
                >
                  Sync intensity
                  <span className="text-sm text-sky-300">{syncIntensity}%</span>
                </label>
                <input
                  id="syncIntensity"
                  type="range"
                  min={30}
                  max={100}
                  value={syncIntensity}
                  onChange={(event) => setSyncIntensity(Number(event.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-800 accent-sky-400"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <MetricTile
                  label="Memory coverage"
                  value={`${knowledgeRetention}%`}
                  icon={<Database className="h-4 w-4 text-sky-300" />}
                  tone="bg-sky-500/10 border-sky-400/30 text-sky-200"
                />
                <MetricTile
                  label="Cross-thread reuse"
                  value={`${Math.min(100, Math.round(syncIntensity * 0.8 + connectedCount * 10))}%`}
                  icon={<CloudCog className="h-4 w-4 text-emerald-300" />}
                  tone="bg-emerald-500/10 border-emerald-400/30 text-emerald-200"
                />
                <MetricTile
                  label="Signal resilience"
                  value={`${Math.min(100, 68 + Math.round(connectedCount * 4))}%`}
                  icon={<InfinityIcon className="h-4 w-4 text-fuchsia-300" />}
                  tone="bg-fuchsia-500/10 border-fuchsia-400/30 text-fuchsia-200"
                />
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl shadow-emerald-500/5 lg:p-8">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white sm:text-2xl">
                  Breakthrough Timeline
                </h2>
                <p className="text-sm text-slate-300 sm:text-base">
                  Real-time cache of insights promoted to the global vault.
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-950 px-4 py-1 text-xs uppercase tracking-widest text-slate-300">
                <Brain className="h-4 w-4 text-emerald-200" />
                {connectedCount * 3 + 8} active threads
              </div>
            </header>
            <div className="mt-6 space-y-4">
              <AnimatePresence mode="wait">
                {KNOWLEDGE_STREAMS.map((stream, index) => {
                  const isActive = activeMoment === index;
                  return (
                    <motion.article
                      key={stream.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, delay: index * 0.05 }}
                      className={`rounded-2xl border border-slate-800/80 bg-slate-950/40 p-5 transition ${
                        isActive ? "ring-2 ring-emerald-400/60" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 text-xs text-slate-300">
                        <span>{stream.source}</span>
                        <span className="flex items-center gap-2 text-slate-400">
                          <Clock3
                            className={`h-4 w-4 ${
                              isActive ? "text-emerald-200" : "text-slate-500"
                            }`}
                          />
                          {stream.timestamp}
                        </span>
                      </div>
                      <h3 className="mt-3 text-lg font-medium text-white">
                        {stream.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-300">
                        {stream.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300">
                        {stream.catalysts.map((catalyst) => (
                          <span
                            key={catalyst}
                            className="inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900 px-3 py-1"
                          >
                            <Sparkles className="h-3 w-3 text-amber-300" />
                            {catalyst}
                          </span>
                        ))}
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section className="space-y-8">
          <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-purple-500/5 lg:p-10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white sm:text-2xl">
                  Live Knowledge Mesh
                </h2>
                <p className="text-sm text-slate-300 sm:text-base">
                  Nodes pulse as insights replicate across every provider.
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-950 px-4 py-1 text-xs uppercase tracking-widest text-slate-300">
                <Link2 className="h-4 w-4 text-sky-200" />
                {connectedCount * 26 + 120} links
              </div>
            </div>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/60">
              <motion.div
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900"
                animate={{
                  backgroundPosition: ["0% 0%", "100% 100%"],
                }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-5 rounded-2xl border border-slate-800/70 bg-black/20 backdrop-blur-sm" />

              <motion.div
                className="absolute left-1/2 top-1/2 z-10 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-sky-400/40 bg-slate-950/70 text-center shadow-2xl shadow-sky-500/30"
                animate={{
                  boxShadow: [
                    "0 0 120px rgba(56, 189, 248, 0.25)",
                    "0 0 160px rgba(59, 130, 246, 0.35)",
                    "0 0 120px rgba(56, 189, 248, 0.25)",
                  ],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="text-xs uppercase tracking-widest text-slate-300">
                  Shared Vault
                </div>
                <div className="mt-2 text-2xl font-semibold text-sky-200">
                  {knowledgeRetention}%
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  retention fidelity
                </div>
              </motion.div>

              {NETWORK_NODES.map((node) => (
                <motion.div
                  key={node.name}
                  className="absolute flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-950/70 text-center shadow-lg shadow-slate-900/80"
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                  }}
                  animate={{
                    y: [
                      "-6%",
                      "6%",
                    ],
                    scale: [1, node.pulse, 1],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                  }}
                >
                  <div className="text-[10px] uppercase tracking-[0.3em] text-slate-400">
                    Node
                  </div>
                  <div className="mt-1 text-sm font-medium text-white">
                    {node.name}
                  </div>
                  <div className="mt-2 h-1.5 w-16 overflow-hidden rounded-full bg-slate-800">
                    <motion.span
                      className="block h-full bg-gradient-to-r from-sky-400 to-emerald-300"
                      animate={{ width: ["30%", "95%", "45%"] }}
                      transition={{
                        duration: 3.5,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl shadow-emerald-500/5 lg:p-8">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white sm:text-2xl">
                  Thread Mirroring
                </h2>
                <p className="text-sm text-slate-300 sm:text-base">
                  Two-way memory keeps every agent aligned in realtime.
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-950 px-4 py-1 text-xs uppercase tracking-widest text-slate-300">
                <Globe className="h-4 w-4 text-emerald-200" />
                Always-on
              </div>
            </header>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {MIRRORED_THREADS.map((thread) => (
                <div
                  key={thread.id}
                  className={`relative flex flex-col gap-4 rounded-2xl border bg-slate-950/60 p-5 ${thread.color}`}
                >
                  <div className="flex items-center justify-between text-xs uppercase tracking-widest text-slate-400">
                    <span>{thread.label}</span>
                    <span>{thread.lastSynced}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-200">
                    <span>{thread.owner}</span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-700/60 px-3 py-1 text-xs uppercase tracking-widest text-slate-400">
                      <Link2 className="h-3 w-3 text-sky-300" />
                      mirrored
                    </span>
                  </div>
                  <div className="space-y-3">
                    {thread.messages.map((message, index) => (
                      <div
                        key={index}
                        className={`rounded-xl border border-slate-800/70 bg-slate-900/80 p-4 text-sm ${
                          message.type === "agent"
                            ? "shadow-[0_0_25px_rgba(56,189,248,0.15)]"
                            : "shadow-[0_0_25px_rgba(16,185,129,0.12)]"
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs uppercase tracking-widest text-slate-400">
                          <span>{message.author}</span>
                          <span>{message.type === "agent" ? "Agent" : "Human"}</span>
                        </div>
                        <p className="mt-2 text-slate-200">{message.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

type MetricTileProps = {
  label: string;
  value: string;
  icon: ReactNode;
  tone: string;
};

function MetricTile({ label, value, icon, tone }: MetricTileProps) {
  return (
    <div
      className={`rounded-2xl border bg-slate-950/70 px-4 py-4 text-sm text-slate-200 ${tone}`}
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-widest text-slate-300">
        <span>{label}</span>
        <span className="flex items-center gap-1 text-slate-200">{icon}</span>
      </div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
}
