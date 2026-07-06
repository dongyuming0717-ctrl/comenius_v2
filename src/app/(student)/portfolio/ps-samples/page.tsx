import { BookOpen, Lock } from "lucide-react";

const samples = [
  { subject: "Economics", title: "From Market Stalls to Market Theory", excerpt: "Growing up helping at my family's market stall in Chengdu, I didn't realize I was learning economics. Every morning, my grandmother adjusted vegetable prices based on what the neighboring stalls were charging...", strength: "Personal story → academic interest pipeline" },
  { subject: "Engineering", title: "Building Bridges — Literally and Metaphorically", excerpt: "When the flood destroyed the footbridge connecting our village to the main road, I was 14. The adults debated who should fix it. I borrowed my uncle's tools and started measuring...", strength: "Shows initiative + technical passion" },
  { subject: "Medicine", title: "The Night Shift That Changed Everything", excerpt: "Volunteering at the local hospital, I spent most of my time filing paperwork. Then one night, a patient asked me to sit with him. He talked about his life. I realized medicine isn't just about treating bodies...", strength: "Emotional depth + genuine insight" },
];

export default function PSSamplesPage() {
  return (
    <div className="max-w-3xl mx-auto p-5 space-y-5">
      <div>
        <h1 className="text-xl font-bold text-[#176de7]">PS Sample Library</h1>
        <p className="text-sm text-[#909898] mt-1">Successful personal statements from past students (anonymized and shared with permission)</p>
      </div>
      <div className="space-y-4">
        {samples.map((s, i) => (
          <div key={i} className="bg-white rounded-[5px] border p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] px-2 py-0.5 rounded-[10px] bg-[#eaf4ff] text-[#176de7] font-bold">{s.subject}</span>
              <Lock className="h-3.5 w-3.5 text-[#94a3b8]" title="Anonymized" />
            </div>
            <h2 className="text-sm font-semibold text-[#111827] mb-1">{s.title}</h2>
            <p className="text-[12px] text-[#42526b] italic mb-2">"{s.excerpt}..."</p>
            <p className="text-[10px] text-[#94a3b8]">Why it works: {s.strength}</p>
          </div>
        ))}
      </div>
      <p className="text-center text-[11px] text-[#94a3b8]">More samples coming soon. Contribute yours after you get accepted!</p>
    </div>
  );
}
