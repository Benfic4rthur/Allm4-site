import type { Metadata } from "next";
import Workspace from "./workspace";
import "./site.css";

const title = "TunaBot para Windows | Agentes de código em equipe | ALLM4";
const description = "Planeje com Codex, implemente com Claude e revise com Antigravity na mesma conversa. Veja a simulação e baixe o TunaBot para Windows x64.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/tunabot/" },
  icons: { icon: "/tunabot/icon.png" },
  openGraph: { title, description, type: "website", url: "/tunabot/", images: ["/tunabot/icon.png"] },
  twitter: { card: "summary", title, description, images: ["/tunabot/icon.png"] },
};
export default function Page() { return <Workspace />; }
