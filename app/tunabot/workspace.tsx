"use client";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Download,
  FileCode2,
  Files,
  Folder,
  Gauge,
  ListTree,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { useSiteLanguage, translate } from "@/lib/i18n/runtime";
import { api, installer, latest, releaseTag, repository } from "@/lib/tunabot";
import { AgentAvatar, Mascot, colors, palettes } from "./mascot";

const STEP_MS = 5200;
const agents = ["Codex", "Claude", "Antigravity"] as const;

type Step = {
  id: number;
  role: string;
  action: string;
  summary: string;
  detail: string;
  files?: string[];
};

const steps: Step[] = [
  {
    id: 0,
    role: "Planejamento",
    action: "Localizando os filtros do relatório…",
    summary: "Vou exportar só o mês selecionado.",
    detail: "Vou reutilizar a consulta do relatório e testar datas, acentos e vírgulas.",
  },
  {
    id: 1,
    role: "Implementação",
    action: "Criando o botão e executando os testes…",
    summary: "Adicionei o botão CSV. Três testes passaram.",
    detail: "report.tsx · export.csv.ts · export.test.ts",
    files: ["report.tsx", "export.csv.ts", "export.test.ts"],
  },
  {
    id: 2,
    role: "Revisão",
    action: "Procurando regressões nos dados exportados…",
    summary: "Encontrei um erro em nomes com aspas.",
    detail: "Aspas dentro de um nome precisam ser duplicadas para manter o valor em uma única coluna.",
  },
  {
    id: 0,
    role: "Coordenação",
    action: "Conferindo a revisão com Claude…",
    summary: "Pedi ao Claude a correção e um novo teste.",
    detail: "Claude duplicou as aspas internas no CSV. Os quatro testes passaram.",
  },
  {
    id: 1,
    role: "Sua vez",
    action: "Confira o resultado antes de decidir.",
    summary: "O CSV está pronto para conferir.",
    detail: "4 testes passaram · 3 arquivos alterados",
  },
];

const roster = [
  {
    id: 0,
    stepIndex: 0,
    short: "Planeja",
    stepsLabel: "01 · 04",
    title: "Planeja e coordena",
    description:
      "Mapeia o pedido, define a abordagem e volta para coordenar a correção quando a revisão encontra um problema.",
  },
  {
    id: 1,
    stepIndex: 1,
    short: "Implementa",
    stepsLabel: "02",
    title: "Implementa e testa",
    description:
      "Edita os arquivos necessários, roda os testes da mudança e aplica os ajustes pedidos antes de entregar para você.",
  },
  {
    id: 2,
    stepIndex: 2,
    short: "Revisa",
    stepsLabel: "03",
    title: "Revisa o resultado",
    description:
      "Procura regressões e casos de borda no código produzido antes que o trabalho chegue à sua aprovação final.",
  },
] as const;

const threads = [
  {
    topic: "Relatório mensal",
    note: "Exportação CSV · Revisão concluída",
    status: "Revisão concluída",
    tone: "done" as const,
    members: [0, 1, 2],
    files: ["report.tsx", "export.csv.ts", "export.test.ts"],
  },
  {
    topic: "Filtros de vendas",
    note: "Filtro por região · Plano salvo",
    status: "Plano salvo",
    tone: "plan" as const,
    members: [0],
    files: ["sales-filter.ts", "regions.ts"],
  },
  {
    topic: "Importar produtos",
    note: "Validação de preços · Testes em andamento",
    status: "Testes em andamento",
    tone: "active" as const,
    members: [0, 1],
    files: ["import.ts", "price.test.ts"],
  },
] as const;

const quotas = [78, 56, 92] as const;
const request = "Adicione uma exportação em CSV ao relatório mensal.";

function QuotaRing({ value, color }: { value: number; color: string }) {
  const r = 13;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - value / 100);
  return (
    <svg className="rb-ring" width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r={r} fill="none" stroke="rgba(148,184,255,0.14)" strokeWidth="3" />
      <circle
        cx="16"
        cy="16"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
        transform="rotate(-90 16 16)"
      />
    </svg>
  );
}

function StepDetail({ step, t }: { step: Step; t: (s: string) => string }) {
  if (step.files) {
    return (
      <div className="rb-chips">
        {step.files.map((file) => (
          <span className="rb-chip" key={file}>
            <FileCode2 size={12} aria-hidden="true" />
            {file}
          </span>
        ))}
      </div>
    );
  }
  return <p>{t(step.detail)}</p>;
}

export default function Workspace() {
  const locale = useSiteLanguage();
  const t = (s: string) => translate(s, locale);
  const [url, setUrl] = useState(latest);
  const [tag, setTag] = useState<string | null>(null);
  const [index, go] = useState(0);
  const [playing, play] = useState(false);
  const [log, showLog] = useState(false);
  const [decision, decide] = useState<"" | "approved" | "changes">("");
  const [entry, setEntry] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const feed = useRef<HTMLDivElement>(null);
  const simRef = useRef<HTMLElement>(null);
  const rootRef = useRef<HTMLElement>(null);

  const step = steps[index];
  const done = index === steps.length - 1;
  const running = playing && !done && !log;
  const approved = decision === "approved";
  const activePalette = approved
    ? { main: "#34d399", light: "#a7f3d0", glow: "#34d399", rgb: "52, 211, 153" }
    : palettes[step.id];

  const standby = [0, 1, 2].filter((id) => id !== step.id);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const raf = requestAnimationFrame(() => play(!motion.matches));
    const stop = () => play(false);
    motion.addEventListener("change", stop);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);
    fetch(api, { credentials: "omit", signal: controller.signal, cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        setUrl(installer(data));
        setTag(releaseTag(data));
      })
      .catch(() => setUrl(latest))
      .finally(() => clearTimeout(timeout));

    return () => {
      cancelAnimationFrame(raf);
      motion.removeEventListener("change", stop);
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  useEffect(() => {
    const sync = () => {
      const u = new URL(location.href);
      u.searchParams.set("lang", document.documentElement.lang.split("-")[0]);
      history.replaceState(history.state, "", u);
    };
    sync();
    window.addEventListener("allm4:language", sync);
    return () => window.removeEventListener("allm4:language", sync);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => (n.dataset.visible = "true"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const item of entries) {
          if (item.isIntersecting) {
            (item.target as HTMLElement).dataset.visible = "true";
            io.unobserve(item.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => go((n) => Math.min(n + 1, steps.length - 1)), STEP_MS);
    return () => clearTimeout(timer);
  }, [index, running]);

  useEffect(() => {
    if (feed.current) feed.current.scrollTop = log ? 0 : feed.current.scrollHeight;
  }, [index, log, decision]);

  function jumpToStep(target: number, scrollToSim = false) {
    go(target);
    play(false);
    showLog(false);
    decide("");
    if (scrollToSim && simRef.current) {
      simRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function jumpToAgent(agentId: number, scrollToSim = false) {
    const found = roster.find((r) => r.id === agentId)?.stepIndex ?? 0;
    jumpToStep(found, scrollToSim);
  }

  function restart() {
    go(0);
    decide("");
    showLog(false);
    play(true);
  }

  function handleCardGlow(e: PointerEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  const activeThread = threads[entry];
  const decisionText =
    decision === "approved"
      ? "Resultado aprovado na simulação."
      : decision === "changes"
        ? "Pedi um ajuste na simulação."
        : "";

  const agentVars = {
    "--agent": activePalette.main,
    "--agent-light": activePalette.light,
    "--agent-glow": activePalette.glow,
    "--agent-rgb": activePalette.rgb,
  } as CSSProperties;

  return (
    <main className="rb" ref={rootRef} style={agentVars}>
      <div className="rb-backdrop" aria-hidden="true">
        <div className="rb-sky-glow" />
        <div className="rb-grid-mesh" />
        <span className="rb-mote rb-mote--1" />
        <span className="rb-mote rb-mote--2" />
        <span className="rb-mote rb-mote--3" />
        <span className="rb-mote rb-mote--4" />
        <span className="rb-mote rb-mote--5" />
      </div>

      <header className="rb-header" data-scrolled={scrolled}>
        <div className="rb-shell rb-header-inner">
          <a className="rb-home-link" href={"/?lang=" + locale}>
            <ArrowLeft size={16} aria-hidden="true" />
            <img src="/brand/allm4-mark.svg" width="28" height="24" alt="" />
            <span>ALLM4</span>
          </a>
          <nav className="rb-nav" aria-label="TunaBot">
            <a href="#equipe">{t("A equipe")}</a>
            <a href="#projetos">{t("Projetos e conversas")}</a>
            <a href="#guia">{t("Antes de começar")}</a>
            <a className="rb-nav-ext" href={repository} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <section className="rb-shell rb-hero">
        <div className="rb-intro">
          <div className="rb-brand">
            <span className="rb-brand-icon">
              <img src="/tunabot/icon.png" width="54" height="54" alt="" />
            </span>
            <span className="rb-brand-name">TunaBot</span>
            <span className="rb-pill">
              Windows x64{tag ? ` · ${tag}` : ""}
            </span>
          </div>

          <h1>
            <span>{t("Um pedido.")}</span>{" "}
            {t("Uma equipe de agentes trabalhando no seu projeto.")}
          </h1>

          <p>
            {t(
              "Você pede o plano a uma IA, copia para outra implementar e leva o código a uma terceira para revisar. No TunaBot, os agentes passam o trabalho entre si na mesma conversa.",
            )}
          </p>

          <div className="rb-links">
            <a className="rb-download" href={url}>
              <Download size={18} aria-hidden="true" />
              <span>{t("Baixar para Windows x64")}</span>
            </a>
            <a
              className="rb-secondary"
              href={repository}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{t("Ver no GitHub")}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="rb-roster" role="group" aria-label={t("Escolha sua equipe")}>
            {roster.map((member) => {
              const isCurrent = step.id === member.id && !approved;
              return (
                <button
                  key={member.id}
                  type="button"
                  className="rb-roster-chip"
                  data-active={isCurrent}
                  style={{ "--chip-rgb": palettes[member.id].rgb, "--chip": palettes[member.id].main } as CSSProperties}
                  onClick={() => jumpToAgent(member.id)}
                >
                  <AgentAvatar id={member.id} size={22} />
                  <strong>{agents[member.id]}</strong>
                  <span>{t(member.short)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rb-window-wrap">
          <div className="rb-aura" aria-hidden="true" />
          <section
            ref={simRef}
            className="rb-window"
            aria-label={t("Simulação local")}
            data-running={running}
            data-done={done}
            data-approved={approved}
          >
            <div className="rb-bar">
              <div className="rb-bar-left">
                <i className="rb-live-dot" aria-hidden="true" />
                <span className="rb-bar-title">{t("Simulação local")}</span>
                <span className="rb-step-counter">
                  {index + 1} / {steps.length}
                </span>
              </div>
              <div className="rb-bar-controls">
                <button type="button" disabled={done || log} onClick={() => play(!playing)}>
                  {running ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
                  <span>{t(running ? "Pausar" : "Reproduzir")}</span>
                </button>
                <button type="button" aria-label={t("Reiniciar")} title={t("Reiniciar")} onClick={restart}>
                  <RotateCcw size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="rb-stage" aria-live="polite">
              <div className="rb-stage-glow" aria-hidden="true" />
              <div className="rb-stage-cast">
                <button
                  type="button"
                  className="rb-standby rb-standby--left"
                  title={agents[standby[0]]}
                  aria-label={`${agents[standby[0]]} · ${t(roster[standby[0]].short)}`}
                  onClick={() => jumpToAgent(standby[0])}
                >
                  <AgentAvatar id={standby[0]} size={38} />
                </button>

                <div className="rb-mascot-slot" key={`${index}-${approved}`}>
                  <Mascot id={step.id} done={done} />
                </div>

                <button
                  type="button"
                  className="rb-standby rb-standby--right"
                  title={agents[standby[1]]}
                  aria-label={`${agents[standby[1]]} · ${t(roster[standby[1]].short)}`}
                  onClick={() => jumpToAgent(standby[1])}
                >
                  <AgentAvatar id={standby[1]} size={38} />
                </button>
              </div>

              <div className="rb-stage-badge">
                {approved ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    <strong>{t("Concluído")}</strong>
                  </>
                ) : (
                  <>
                    <i className="rb-badge-dot" aria-hidden="true" />
                    <strong>{done ? t("Sua vez") : agents[step.id]}</strong>
                    {!done && <span>· {t(step.role)}</span>}
                  </>
                )}
              </div>
              <p className="rb-stage-action">
                {t(approved ? "Resultado aprovado na simulação." : step.action)}
              </p>
            </div>

            <div className="rb-timeline" role="tablist" aria-label={t("Simulação local")}>
              {steps.map((s, i) => {
                const state = i < index ? "past" : i === index ? "current" : "future";
                const barColor = i === steps.length - 1 && approved ? "#34d399" : colors[s.id];
                return (
                  <button
                    key={s.role}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-current={i === index ? "step" : undefined}
                    aria-label={`${i + 1} · ${t(s.role)}`}
                    title={`${i + 1}. ${agents[s.id]} — ${t(s.role)}`}
                    style={{ "--seg-color": barColor } as CSSProperties}
                    data-state={state}
                    onClick={() => jumpToStep(i)}
                  >
                    <span className="rb-seg-track">
                      <span
                        className="rb-seg-fill"
                        key={state === "current" ? `fill-${index}` : undefined}
                        style={{ animationDuration: `${STEP_MS}ms` }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rb-feed" ref={feed} tabIndex={0}>
              {!log && <p className="rb-message">{t(request)}</p>}
              {log && (
                <div className="rb-log-head">
                  <h3>{t("Registro da simulação")}</h3>
                </div>
              )}
              {steps.slice(0, index + 1).map((s, i) =>
                log ? (
                  <article
                    key={s.role}
                    className="rb-log-item"
                    style={{ "--item-color": colors[s.id] } as CSSProperties}
                  >
                    <span className="rb-log-num">{i + 1}</span>
                    <div className="rb-log-body">
                      <div className="rb-log-meta">
                        <AgentAvatar id={s.id} size={18} />
                        <b>{agents[s.id]}</b>
                        <span>{t(s.role)}</span>
                      </div>
                      <p>{t(s.summary)}</p>
                      <div className="rb-log-detail">
                        <StepDetail step={s} t={t} />
                      </div>
                    </div>
                  </article>
                ) : (
                  <details
                    key={s.role}
                    className="rb-entry"
                    data-latest={i === index && !decision}
                    style={{ "--item-color": colors[s.id], "--item-rgb": palettes[s.id].rgb } as CSSProperties}
                    onToggle={(e) => {
                      if (e.currentTarget.open) {
                        play(false);
                        const box = feed.current;
                        if (box) {
                          box.scrollTop += Math.max(
                            0,
                            e.currentTarget.getBoundingClientRect().bottom - box.getBoundingClientRect().bottom + 12,
                          );
                        }
                      }
                    }}
                  >
                    <summary>
                      <AgentAvatar id={s.id} size={26} />
                      <span className="rb-entry-text">
                        <b>{agents[s.id]}</b>
                        <em className="rb-entry-role">{t(s.role)}</em>
                        <span className="rb-entry-summary">{t(s.summary)}</span>
                      </span>
                      <ChevronDown className="rb-chevron" size={16} aria-hidden="true" />
                    </summary>
                    <div className="rb-entry-detail">
                      <StepDetail step={s} t={t} />
                    </div>
                  </details>
                ),
              )}
              {decisionText && (
                <p className={`rb-message${approved ? " rb-message--approved" : ""}`}>
                  {approved && <Check size={14} aria-hidden="true" />}
                  {t(decisionText)}
                </p>
              )}
            </div>

            <div className="rb-composer">
              {done && !log && !decision ? (
                <div className="rb-decisions">
                  <button type="button" className="rb-approve" onClick={() => decide("approved")}>
                    <Check size={15} aria-hidden="true" />
                    <span>{t("Aprovar resultado")}</span>
                  </button>
                  <button type="button" className="rb-adjust" onClick={() => decide("changes")}>
                    <span>{t("Pedir ajustes")}</span>
                  </button>
                </div>
              ) : (
                <div className="rb-placeholder">
                  <span>{t("Mensagem de exemplo")}</span>
                  <span className="rb-send-icon" aria-hidden="true">
                    <ArrowUp size={14} />
                  </span>
                </div>
              )}
              <div className="rb-composer-actions">
                <button type="button" aria-expanded={log} onClick={() => showLog(!log)}>
                  <ListTree size={15} aria-hidden="true" />
                  <span>{t(log ? "Voltar à conversa" : "Ver registro")}</span>
                </button>
                {!done && !log && (
                  <button
                    type="button"
                    className="rb-next-btn"
                    onClick={() => {
                      play(false);
                      go(index + 1);
                    }}
                  >
                    <span>{t("Avançar")}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                )}
                {done && !log && (
                  <button type="button" className="rb-next-btn" onClick={restart}>
                    <RotateCcw size={14} aria-hidden="true" />
                    <span>{t("Reiniciar")}</span>
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>
      </section>

      <section className="rb-shell rb-team" id="equipe" data-reveal>
        <div className="rb-section-head">
          <span className="rb-kicker">
            <Sparkles size={14} aria-hidden="true" />
            {t("Fluxo em equipe")}
          </span>
          <h2>{t("Cada agente entra na hora certa.")}</h2>
          <p>
            {t(
              "Sem copiar e colar entre janelas. No fluxo padrão, cada etapa passa o contexto adiante com clareza — e você pode trocar o agente de qualquer etapa no aplicativo.",
            )}
          </p>
        </div>

        <div className="rb-team-grid">
          <div className="rb-flow-line rb-flow-line--1" aria-hidden="true">
            <span />
          </div>
          <div className="rb-flow-line rb-flow-line--2" aria-hidden="true">
            <span />
          </div>
          {roster.map((member, idx) => {
            const p = palettes[member.id];
            return (
              <article
                key={member.id}
                className="rb-team-card"
                data-reveal
                style={
                  {
                    "--card-color": p.main,
                    "--card-light": p.light,
                    "--card-rgb": p.rgb,
                    "--delay": `${idx * 90}ms`,
                  } as CSSProperties
                }
                onPointerMove={handleCardGlow}
                onClick={() => jumpToAgent(member.id, true)}
              >
                <div className="rb-team-top">
                  <span className="rb-team-step">{member.stepsLabel}</span>
                  <span className="rb-team-dot" aria-hidden="true" />
                </div>
                <div className="rb-team-art">
                  <Mascot id={member.id} className="rb-mascot--card" />
                </div>
                <div className="rb-team-copy">
                  <h3>{agents[member.id]}</h3>
                  <strong>{t(member.title)}</strong>
                  <p>{t(member.description)}</p>
                </div>
                <button
                  type="button"
                  className="rb-team-cta"
                  onClick={(e) => {
                    e.stopPropagation();
                    jumpToAgent(member.id, true);
                  }}
                >
                  <span>{t("Ver na simulação")}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="rb-shell rb-projects" id="projetos" data-reveal>
        <div className="rb-projects-copy">
          <span className="rb-kicker">
            <Folder size={14} aria-hidden="true" />
            {t("Projetos e conversas")}
          </span>
          <h2>{t("De volta ao ponto em que parou.")}</h2>
          <p>
            {t(
              "Abra um projeto e escolha a conversa que quer retomar. O registro guarda os arquivos alterados, os testes e as revisões de cada trabalho.",
            )}
          </p>
          <ul className="rb-points">
            <li>
              <Folder size={16} aria-hidden="true" />
              <span>{t("Conversas organizadas por pasta de projeto")}</span>
            </li>
            <li>
              <ListTree size={16} aria-hidden="true" />
              <span>{t("Histórico com arquivos alterados, testes e revisões")}</span>
            </li>
            <li>
              <Gauge size={16} aria-hidden="true" />
              <span>{t("Limites de cada provedor reunidos em um só lugar")}</span>
            </li>
          </ul>
        </div>

        <div className="rb-files" onPointerMove={handleCardGlow}>
          <div className="rb-files-head">
            <span className="rb-folder-badge" aria-hidden="true">
              <Folder size={16} />
            </span>
            <h3>{t("Loja de exemplo")}</h3>
            <span className="rb-count">{threads.length}</span>
          </div>

          <div className="rb-thread-list" role="group" aria-label={t("Loja de exemplo")}>
            {threads.map((item, i) => (
              <button
                key={item.topic}
                type="button"
                className="rb-thread-btn"
                aria-pressed={entry === i}
                onClick={() => setEntry(i)}
              >
                <span className={`rb-thread-dot rb-thread-dot--${item.tone}`} aria-hidden="true" />
                <span className="rb-thread-name">{t(item.topic)}</span>
                <span className="rb-thread-avatars" aria-hidden="true">
                  {item.members.map((m) => (
                    <AgentAvatar key={m} id={m} size={18} />
                  ))}
                </span>
                <ArrowRight className="rb-thread-arrow" size={15} aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="rb-thread-preview" aria-live="polite" key={entry}>
            <div className="rb-thread-preview-top">
              <Files size={15} aria-hidden="true" />
              <span className="rb-thread-note">{t(activeThread.note).split(" · ")[0]}</span>
              <span className={`rb-status rb-status--${activeThread.tone}`}>
                {t(activeThread.status)}
              </span>
            </div>
            <div className="rb-chips rb-chips--preview" aria-label={t("Arquivos de exemplo")}>
              {activeThread.files.map((file) => (
                <span className="rb-chip" key={file}>
                  <FileCode2 size={12} aria-hidden="true" />
                  {file}
                </span>
              ))}
            </div>
          </div>

          <div className="rb-quotas-wrap">
            <div className="rb-quotas">
              {agents.map((a, i) => (
                <div className="rb-quota" key={a}>
                  <QuotaRing value={quotas[i]} color={colors[i]} />
                  <div>
                    <span>{a}</span>
                    <strong>{quotas[i]}%</strong>
                  </div>
                </div>
              ))}
            </div>
            <small>{t("Franquia restante · valores ilustrativos")}</small>
          </div>
        </div>
      </section>

      <section className="rb-shell rb-guide" id="guia" data-reveal>
        <div className="rb-section-head rb-section-head--left">
          <span className="rb-kicker">
            <ShieldCheck size={14} aria-hidden="true" />
            {t("Transparência")}
          </span>
          <h2>{t("Antes de começar")}</h2>
        </div>

        <div className="rb-guide-grid">
          <article className="rb-guide-card" onPointerMove={handleCardGlow}>
            <span className="rb-guide-icon" aria-hidden="true">
              <SlidersHorizontal size={18} />
            </span>
            <h3>{t("Escolha sua equipe")}</h3>
            <p>
              {t(
                "O fluxo padrão usa Codex para planejar e coordenar, Claude para implementar e testar e Antigravity para revisar. Você pode trocar o agente de cada etapa.",
              )}
            </p>
          </article>

          <article className="rb-guide-card" onPointerMove={handleCardGlow}>
            <span className="rb-guide-icon rb-guide-icon--teal" aria-hidden="true">
              <ShieldCheck size={18} />
            </span>
            <h3>{t("Simulação ou agentes reais?")}</h3>
            <p>
              {t(
                "Esta simulação não altera arquivos, não executa testes e não usa franquia. No aplicativo, conecte suas próprias contas e acompanhe os limites de cada provedor.",
              )}
            </p>
          </article>
        </div>

        <div className="rb-callout" role="note">
          <AlertTriangle size={18} aria-hidden="true" />
          <strong>{t("Agentes reais podem editar seus arquivos antes da aprovação final.")}</strong>
        </div>
      </section>

      <section className="rb-shell rb-cta" data-reveal>
        <div className="rb-cta-card">
          <div className="rb-cta-glow" aria-hidden="true" />
          <div className="rb-cta-emblem" aria-hidden="true">
            <img src="/tunabot/icon.png" width="64" height="64" alt="" />
            <div className="rb-cta-trio">
              <AgentAvatar id={0} size={22} />
              <AgentAvatar id={1} size={22} />
              <AgentAvatar id={2} size={22} />
            </div>
          </div>
          <h2>{t("Coloque a equipe para trabalhar no seu Windows.")}</h2>
          <p>
            {t(
              "Conecte suas próprias contas, acompanhe cada etapa e aprove o resultado no mesmo lugar.",
            )}
          </p>
          <div className="rb-links rb-links--center">
            <a className="rb-download" href={url}>
              <Download size={18} aria-hidden="true" />
              <span>{t("Baixar para Windows x64")}</span>
            </a>
            <a
              className="rb-secondary"
              href={repository}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{t("Ver no GitHub")}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <footer className="rb-shell rb-footer">
        <a className="rb-footer-home" href={"/?lang=" + locale}>
          ← ALLM4
        </a>
        <div className="rb-footer-links">
          <a href={repository} target="_blank" rel="noopener noreferrer">
            TunaBot
          </a>
          <a href="https://github.com/openbot-hub/openbot" target="_blank" rel="noopener noreferrer">
            OpenBot
          </a>
          <a href="/tunabot/LICENSE.txt">PolyForm Noncommercial 1.0.0</a>
          <a href="https://tunabot-painel.allm4.workers.dev/" rel="nofollow">
            Remote Control
          </a>
        </div>
      </footer>
    </main>
  );
}
