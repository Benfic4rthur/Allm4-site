"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUp, Check, ChevronDown, Download, Files, Folder, ListTree, Pause, Play, RotateCcw } from "lucide-react";
import { useSiteLanguage, translate } from "@/lib/i18n/runtime";
import { api, installer, latest, repository } from "@/lib/reactbot";
import { Mascot, colors } from "./mascot";

const agents = ["Codex", "Claude", "Antigravity"];
const steps = [
  {id:0,role:"Planejamento",action:"Localizando os filtros do relatório…",summary:"Vou exportar só o mês selecionado.",detail:"Vou reutilizar a consulta do relatório e testar datas, acentos e vírgulas."},
  {id:1,role:"Implementação",action:"Criando o botão e executando os testes…",summary:"Adicionei o botão CSV. Três testes passaram.",detail:"report.tsx · export.csv.ts · export.test.ts"},
  {id:2,role:"Revisão",action:"Procurando regressões nos dados exportados…",summary:"Encontrei um erro em nomes com aspas.",detail:"Aspas dentro de um nome precisam ser duplicadas para manter o valor em uma única coluna."},
  {id:0,role:"Coordenação",action:"Conferindo a revisão com Claude…",summary:"Pedi ao Claude a correção e um novo teste.",detail:"Claude duplicou as aspas internas no CSV. Os quatro testes passaram."},
  {id:1,role:"Sua vez",action:"Confira o resultado antes de decidir.",summary:"O CSV está pronto para conferir.",detail:"4 testes passaram · 3 arquivos alterados"}
];
const request = "Adicione uma exportação em CSV ao relatório mensal.";
export default function Workspace(){
  const locale=useSiteLanguage();
  const t=(s:string)=>translate(s,locale);
  const [url,setUrl]=useState(latest);
  const [index,go]=useState(0);
  const [playing,play]=useState(false);
  const [log,showLog]=useState(false);
  const [decision,decide]=useState("");
  const [entry,setEntry]=useState(0);
  const feed=useRef<HTMLDivElement>(null);
  const step=steps[index];
  const done=index===steps.length-1;
  const running=playing&&!done&&!log;
  useEffect(()=>{
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    play(!motion.matches);
    const stop=()=>play(false);
    motion.addEventListener("change",stop);
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),7000);
    fetch(api,{credentials:"omit",signal:controller.signal,cache:"no-store"})
      .then(r=>r.ok?r.json():null).then(data=>setUrl(installer(data))).catch(()=>setUrl(latest))
      .finally(()=>clearTimeout(timeout));
    return ()=>{motion.removeEventListener("change",stop);clearTimeout(timeout);controller.abort()};
  },[]);
  useEffect(()=>{
    const sync=()=>{const u=new URL(location.href);u.searchParams.set("lang",document.documentElement.lang.split("-")[0]);history.replaceState(history.state,"",u)};
    sync();window.addEventListener("allm4:language",sync);
    return ()=>window.removeEventListener("allm4:language",sync);
  },[]);
  useEffect(()=>{
    if(!running)return;
    const timer=setTimeout(()=>go(n=>Math.min(n+1,steps.length-1)),5200);
    return ()=>clearTimeout(timer);
  },[index,running]);
  useEffect(()=>{if(feed.current)feed.current.scrollTop=log?0:feed.current.scrollHeight},[index,log,decision]);
  function restart(){go(0);decide("");showLog(false);play(true)}
  const choices=["Aprovar resultado","Pedir ajustes"];
  const topics=["Relatório mensal","Filtros de vendas","Importar produtos"];
  const notes=["Exportação CSV · Revisão concluída","Filtro por região · Plano salvo","Validação de preços · Testes em andamento"];
  return <main className="rb">
    <header><a href={"/?lang="+locale}><ArrowLeft size={16}/> <img src="/brand/allm4-mark.svg" width="30" height="26" alt=""/> ALLM4</a>
      <a href="#projetos">{t("Projetos e conversas")}</a><a href={repository}>GitHub ↗</a></header>
    <div className="rb-hero">
      <div className="rb-intro">
        <div className="rb-brand"><img src="/reactbot/icon.png" width="52" height="52" alt=""/>ReactBot</div>
        <h1><span>{t("Um pedido.")}</span> {t("Uma equipe de agentes trabalhando no seu projeto.")}</h1>
        <p>{t("Você pede o plano a uma IA, copia para outra implementar e leva o código a uma terceira para revisar. No ReactBot, os agentes passam o trabalho entre si na mesma conversa.")}</p>
        <div className="rb-links"><a className="rb-download" href={url}><Download size={18}/>{t("Baixar para Windows x64")}</a><a href={repository}>{t("Ver no GitHub")} ↗</a></div>
      </div>
      <section className="rb-window" aria-label={t("Simulação local")} data-running={running}>
        <div className="rb-bar"><span><i/>{t("Simulação local")}</span>
          <button disabled={done||log} onClick={()=>play(!playing)}>{running?<Pause/>:<Play/>}{t(running?"Pausar":"Reproduzir")}</button>
          <button aria-label={t("Reiniciar")} title={t("Reiniciar")} onClick={restart}><RotateCcw/></button>
        </div>
        <div className="rb-stage" aria-live="polite">
          <div key={index}><Mascot id={step.id} done={done}/></div>
          <strong>{done?t("Sua vez"):agents[step.id]}</strong>{!done&&<span> · {t(step.role)}</span>}
          <p>{t(step.action)}</p>
        </div>
        <div className="rb-timeline">{steps.map((s,i)=><button key={s.role} style={{color:colors[s.id]}} aria-current={i===index?"step":undefined} aria-label={(i+1)+" · "+t(s.role)} onClick={()=>{go(i);play(false);showLog(false);decide("")}}><span style={{opacity:i<=index?1:.18}}/></button>)}</div>
        <div className="rb-feed" ref={feed} tabIndex={0}>
          {!log&&<p className="rb-message">{t(request)}</p>}
          {log&&<h3>{t("Registro da simulação")}</h3>}
          {steps.slice(0,index+1).map((s,i)=>log?<article key={s.role}><b>{i+1} · {agents[s.id]} · {t(s.role)}</b><p>{t(s.summary)}</p><small>{t(s.detail)}</small></article>:
            <details key={s.role} onToggle={e=>{if(e.currentTarget.open){play(false);const box=feed.current;if(box)box.scrollTop+=Math.max(0,e.currentTarget.getBoundingClientRect().bottom-box.getBoundingClientRect().bottom)}}}>
              <summary><i style={{background:colors[s.id]}}/><span><b>{agents[s.id]}</b> {t(s.summary)}</span><ChevronDown/></summary><p>{t(s.detail)}</p>
            </details>)}
          {decision&&<p className="rb-message">{t(decision)}</p>}
        </div>
        <div className="rb-composer">
          {done&&!log&&!decision?<div>{choices.map((choice,i)=><button key={choice} onClick={()=>decide(i?"Pedi um ajuste na simulação.":"Resultado aprovado na simulação.")}>{i===0&&<Check/>}{t(choice)}</button>)}</div>:
          <div className="rb-placeholder">{t("Mensagem de exemplo")}<ArrowUp/></div>}
          <div><button aria-expanded={log} onClick={()=>showLog(!log)}><ListTree/>{t(log?"Voltar à conversa":"Ver registro")}</button>
          {!done&&!log&&<button onClick={()=>{play(false);go(index+1)}}>{t("Avançar")}<ArrowRight/></button>}
          {done&&!log&&<button onClick={restart}>{t("Reiniciar")}</button>}</div>
        </div>
      </section>
    </div>
    <section className="rb-projects" id="projetos">
      <div><h2>{t("De volta ao ponto em que parou.")}</h2><p>{t("Abra um projeto e escolha a conversa que quer retomar. O registro guarda os arquivos alterados, os testes e as revisões de cada trabalho.")}</p></div>
      <div className="rb-files"><h3><Folder/>{t("Loja de exemplo")}</h3>
        {topics.map((topic,i)=><button key={topic} aria-pressed={entry===i} onClick={()=>setEntry(i)}>{t(topic)}<ArrowRight/></button>)}
        <p aria-live="polite"><Files/>{t(notes[entry])}</p>
        <div className="rb-quotas">{agents.map((a,i)=><span key={a}><i style={{background:"conic-gradient("+colors[i]+" "+[78,56,92][i]+"%,#393b42 0)"}}/>{a} {[78,56,92][i]}%</span>)}</div>
        <small>{t("Franquia restante · valores ilustrativos")}</small>
      </div>
    </section>
    <section className="rb-guide"><h2>{t("Antes de começar")}</h2>
      <div><h3>{t("Escolha sua equipe")}</h3><p>{t("O fluxo padrão usa Codex para planejar e coordenar, Claude para implementar e testar e Antigravity para revisar. Você pode trocar o agente de cada etapa.")}</p>
      <h3>{t("Simulação ou agentes reais?")}</h3><p>{t("Esta simulação não altera arquivos, não executa testes e não usa franquia. No aplicativo, conecte suas próprias contas e acompanhe os limites de cada provedor.")}</p>
      <p><strong>{t("Agentes reais podem editar seus arquivos antes da aprovação final.")}</strong></p></div>
    </section>
    <footer><a href={"/?lang="+locale}>← ALLM4</a><a href={repository}>ReactBot</a><a href="https://github.com/openbot-hub/openbot">OpenBot</a><a href="/reactbot/LICENSE.txt">PolyForm Noncommercial 1.0.0</a></footer>
  </main>
}
