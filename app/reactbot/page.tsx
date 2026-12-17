import type { Metadata } from "next";
import Workspace from "./workspace";
import "./site.css";

const title = "ReactBot para Windows | Agentes de código em equipe | ALLM4";
const description = "Planeje com Codex, implemente com Claude e revise com Antigravity na mesma conversa. Veja a simulação e baixe o ReactBot para Windows x64.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/reactbot/" },
  icons: { icon: "/reactbot/icon.png" },
  openGraph: { title, description, type: "website", url: "/reactbot/", images: ["/reactbot/icon.png"] },
  twitter: { card: "summary", title, description, images: ["/reactbot/icon.png"] },
};
export default function Page() { return <Workspace />; }
