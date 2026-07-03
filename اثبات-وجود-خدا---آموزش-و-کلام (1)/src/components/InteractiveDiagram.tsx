import React, { useState } from "react";
import { DiagramNode, DiagramLink } from "../types";
import { Sparkles, Info, ArrowLeftRight } from "lucide-react";

interface InteractiveDiagramProps {
  nodes: DiagramNode[];
  links: DiagramLink[];
  title: string;
}

export default function InteractiveDiagram({ nodes, links, title }: InteractiveDiagramProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(nodes[0]?.id || null);

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  // Nodes categorised by type
  const nodeStyles: { [key: string]: string } = {
    concept: "bg-blue-950/80 border-blue-500 text-blue-200 shadow-blue-900/20",
    premise: "bg-amber-950/80 border-amber-500 text-amber-200 shadow-amber-900/20",
    conclusion: "bg-emerald-950/80 border-emerald-500 text-emerald-200 shadow-emerald-900/20",
    objection: "bg-red-950/80 border-red-500 text-red-200 shadow-red-900/20",
    response: "bg-teal-950/80 border-teal-500 text-teal-200 shadow-teal-900/20"
  };

  const nodeTypesFarsi: { [key: string]: string } = {
    concept: "مفهوم پایه",
    premise: "مقدمه استدلال",
    conclusion: "نتیجه‌گیری برهان",
    objection: "شبهه / اشکال وارده",
    response: "پاسخ به اشکال"
  };

  return (
    <div className="bg-slate-900 border border-slate-800 p-5 md:p-6 rounded-2xl space-y-5 shadow-lg" id="interactive-diagram-container">
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <h4 className="text-sm font-bold text-slate-200 flex items-center gap-1.5 font-serif">
          <Sparkles className="h-4.5 w-4.5 text-amber-400" />
          نمودار مفهومی و متحرک استدلال: {title}
        </h4>
        <span className="text-[10px] text-slate-500">جهت تماشا روی خانه‌ها کلیک کنید</span>
      </div>

      {/* Grid mapping for nodes */}
      <div className="bg-slate-950 p-4 md:p-6 rounded-xl border border-slate-850 relative min-h-[160px] flex flex-col md:flex-row flex-wrap justify-center items-center gap-4">
        {nodes.map((node) => {
          const isSelected = node.id === selectedNodeId;
          const styleClass = nodeStyles[node.type] || "bg-slate-900 border-slate-700 text-slate-200";

          return (
            <div
              key={node.id}
              onClick={() => setSelectedNodeId(node.id)}
              className={`border-2 px-4 py-3 rounded-xl cursor-pointer transition-all duration-300 select-none text-xs md:text-sm text-center font-serif flex flex-col items-center justify-center gap-1 min-w-[140px] shadow-md hover:scale-[1.03] ${styleClass} ${
                isSelected 
                  ? "ring-2 ring-offset-2 ring-offset-slate-950 ring-amber-400 scale-[1.05]" 
                  : "opacity-80 hover:opacity-100"
              }`}
            >
              <span className="font-bold">{node.label}</span>
              <span className="text-[9px] opacity-70 font-sans">
                ({nodeTypesFarsi[node.type] || "موضوع"})
              </span>
            </div>
          );
        })}

        {/* Links listing for clarity */}
        {links && links.length > 0 && (
          <div className="w-full mt-4 pt-3 border-t border-slate-900/60 flex flex-wrap gap-4 justify-center">
            {links.map((link, idx) => {
              const fromNode = nodes.find(n => n.id === link.from);
              const toNode = nodes.find(n => n.id === link.to);
              if (!fromNode || !toNode) return null;

              return (
                <div key={idx} className="flex items-center gap-1 text-[10px] text-slate-500 font-sans">
                  <span>{fromNode.label}</span>
                  <ArrowLeftRight className="h-3 w-3 text-slate-600" />
                  <span className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-slate-400 text-[9px]">
                    {link.label || "منجر می‌شود به"}
                  </span>
                  <ArrowLeftRight className="h-3 w-3 text-slate-600" />
                  <span>{toNode.label}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Explanatory detail of the selected node */}
      {selectedNode && (
        <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-850 text-xs md:text-sm text-slate-300 leading-relaxed text-justify flex gap-2.5 items-start animate-fade-in">
          <Info className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-amber-200 font-serif block mb-1">
              توضیح {nodeTypesFarsi[selectedNode.type] || "موضوع"}: {selectedNode.label}
            </strong>
            {selectedNode.description}
          </div>
        </div>
      )}
    </div>
  );
}
