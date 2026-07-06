"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getActivities, createActivity, deleteActivity, updateActivitySortOrder, updateActivity } from "../actions";
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, rectSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Plus, Trash2, Edit3, X } from "lucide-react";

type ActivityRecord = { id: string; name: string; type: string; organization: string | null; role: string | null; description: string; startDate: Date; endDate: Date | null; hoursPerWeek: number | null; weeksPerYear: number | null; ongoing: boolean; volunteerHours: number | null; sortOrder: number; };
const typeLabels: Record<string, string> = { ACADEMIC: "Academic", SPORTS: "Sports", ARTS: "Arts", LEADERSHIP: "Leadership", SERVICE: "Community Service", INTERNSHIP: "Internship", OTHER: "Other" };
const activityTypes = Object.keys(typeLabels);
const typeIcon: Record<string, string> = { ACADEMIC: "📚", SPORTS: "⚽", ARTS: "🎨", LEADERSHIP: "👑", SERVICE: "❤️", INTERNSHIP: "💼", OTHER: "📌" };
const typeBorder: Record<string, string> = { ACADEMIC: "border-t-blue-500", SPORTS: "border-t-green-500", ARTS: "border-t-purple-500", LEADERSHIP: "border-t-orange-400", SERVICE: "border-t-red-500", INTERNSHIP: "border-t-blue-500", OTHER: "border-t-slate-400" };
const typeBg: Record<string, string> = { ACADEMIC: "bg-blue-50", SPORTS: "bg-green-50", ARTS: "bg-purple-50", LEADERSHIP: "bg-orange-50", SERVICE: "bg-red-50", INTERNSHIP: "bg-blue-50", OTHER: "bg-slate-50" };

function SortableCard({ a, onDelete, onEdit }: { a: ActivityRecord; onDelete: (id: string) => void; onEdit: (a: ActivityRecord) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: a.id });
  const dur = a.hoursPerWeek && a.weeksPerYear ? `${a.hoursPerWeek * a.weeksPerYear}h` : null;
  const months = a.endDate ? Math.max(1, Math.round((new Date(a.endDate).getTime() - new Date(a.startDate).getTime()) / (30 * 86400000))) : a.ongoing ? null : null;
  return (
    <div ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition }} className={`bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden group hover:shadow-md transition-shadow border-t-4 ${typeBorder[a.type] || typeBorder.OTHER}`}>
      {/* Top color bar area with type icon + drag */}
      <div className={`px-4 pt-3 pb-2 flex items-start justify-between ${typeBg[a.type] || typeBg.OTHER}`}>
        <div className="flex items-center gap-2">
          <span className="text-2xl">{typeIcon[a.type] || "📌"}</span>
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border-2 bg-white ${a.type === "SPORTS" ? "text-green-600 border-green-300" : a.type === "ARTS" ? "text-purple-600 border-purple-300" : a.type === "LEADERSHIP" ? "text-orange-600 border-orange-300" : a.type === "SERVICE" ? "text-red-600 border-red-300" : "text-blue-600 border-blue-300"}`}>{typeLabels[a.type]}</span>
        </div>
        <div className="flex items-center gap-0.5">
          <button {...attributes} {...listeners} className="cursor-grab text-slate-400 hover:text-slate-600 p-0.5"><GripVertical className="h-3.5 w-3.5" /></button>
          <button onClick={() => onEdit(a)} className="p-0.5 text-slate-400 hover:text-blue-500"><Edit3 className="h-3.5 w-3.5" /></button>
          <button onClick={() => onDelete(a.id)} className="p-0.5 text-slate-400 hover:text-red-500"><Trash2 className="h-3.5 w-3.5" /></button>
        </div>
      </div>
      {/* Card body */}
      <div className="p-4">
        <b className="text-slate-900 block text-base">{a.name}</b>
        {a.description && <p className="text-sm text-slate-600 mt-1.5 line-clamp-3">{a.description}</p>}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-xs text-slate-500">
          {a.role && <span>👤 <b>{a.role}</b></span>}
          {a.organization && <span>🏛️ {a.organization}</span>}
          {dur && <span>⏱️ <b>{dur}</b></span>}
          {months && <span>📅 {months} months</span>}
          {a.type === "SERVICE" && a.volunteerHours && <span className="text-red-500 font-semibold">❤️ {a.volunteerHours}h volunteer</span>}
          {a.ongoing && <span className="text-green-500 font-semibold">● Ongoing</span>}
        </div>
        <div className="text-xs text-slate-400 mt-2">{new Date(a.startDate).toLocaleDateString("zh-CN")}{a.endDate ? ` → ${new Date(a.endDate).toLocaleDateString("zh-CN")}` : ""}</div>
      </div>
    </div>
  );
}

export default function ActivitiesPage() {
  const router = useRouter();
  const [activities, setActivities] = useState<ActivityRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", type: "ACADEMIC", organization: "", role: "", description: "", startDate: "", endDate: "", hoursPerWeek: "", weeksPerYear: "", volunteerHours: "", ongoing: false });
  const [editingId, setEditingId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  useEffect(() => { getActivities().then((a) => { setActivities(a); setLoading(false); }).catch(() => setLoading(false)); }, []);

  const totalService = activities.filter((a) => a.type === "SERVICE").reduce((s, a) => s + (a.volunteerHours ?? 0), 0);
  const totalHours = activities.reduce((s, a) => s + ((a.hoursPerWeek ?? 0) * (a.weeksPerYear ?? 0)), 0);
  const ongoing = activities.filter(a => a.ongoing).length;

  function editActivity(a: ActivityRecord) { setForm({ name: a.name, type: a.type, organization: a.organization || "", role: a.role || "", description: a.description, startDate: new Date(a.startDate).toISOString().split("T")[0], endDate: a.endDate ? new Date(a.endDate).toISOString().split("T")[0] : "", hoursPerWeek: a.hoursPerWeek?.toString() || "", weeksPerYear: a.weeksPerYear?.toString() || "", volunteerHours: a.volunteerHours?.toString() || "", ongoing: a.ongoing }); setEditingId(a.id); setShowForm(true); }

  async function handleSave() {
    if (!form.name || !form.startDate) return;
    const data = { name: form.name, type: form.type, organization: form.organization || undefined, role: form.role || undefined, description: form.description, hoursPerWeek: form.hoursPerWeek ? Number(form.hoursPerWeek) : undefined, weeksPerYear: form.weeksPerYear ? Number(form.weeksPerYear) : undefined, endDate: form.endDate ? new Date(form.endDate) : undefined, ongoing: form.ongoing, volunteerHours: form.volunteerHours ? Number(form.volunteerHours) : undefined, startDate: new Date(form.startDate) };
    if (editingId) { await updateActivity(editingId, data); } else { await createActivity(data); }
    const updated = await getActivities(); setActivities(updated);
    setShowForm(false); setEditingId(null); setForm({ name: "", type: "ACADEMIC", organization: "", role: "", description: "", startDate: "", endDate: "", hoursPerWeek: "", weeksPerYear: "", volunteerHours: "", ongoing: false }); router.refresh();
  }
  async function handleDelete(id: string) { await deleteActivity(id); setActivities((prev) => prev.filter((a) => a.id !== id)); }
  async function handleDragEnd(event: any) { const { active, over } = event; if (!over || active.id === over.id) return; const old = activities.findIndex((a) => a.id === active.id), n = activities.findIndex((a) => a.id === over.id); const reordered = [...activities]; const [moved] = reordered.splice(old, 1); reordered.splice(n, 0, moved); setActivities(reordered.map((a, i) => ({ ...a, sortOrder: i }))); await updateActivitySortOrder(reordered.map((a, i) => ({ id: a.id, sortOrder: i }))); }

  if (loading) return <div className="flex items-center justify-center h-full text-sm text-slate-400">Loading...</div>;

  return (
    <div className="p-4 max-w-5xl">
      {/* ── Welcome ── */}
      <div className="flex justify-between items-start mb-8">
        <div><div className="text-sm text-slate-500 mt-1">🏃 Extracurricular Activities</div><h1 className="text-[30px] leading-9 font-extrabold text-slate-900">Activities</h1></div>
        <button onClick={() => { setShowForm(!showForm); setEditingId(null); }} className="mt-4 bg-blue-600 text-white rounded-md px-4 py-2 shadow-sm font-bold text-sm">{showForm ? <X className="h-4 w-4" /> : <><Plus className="h-4 w-4 inline mr-1" />Add Activity</>}</button>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-slate-200 rounded-md shadow-sm p-4 flex items-center gap-3 border-l-4 border-l-blue-500"><div className="w-10 h-10 rounded-md bg-blue-50 flex items-center justify-center text-2xl">📋</div><div><div className="text-2xl font-extrabold text-slate-900">{activities.length}</div><div className="text-xs text-slate-500">Total</div></div></div>
        <div className="bg-white border border-slate-200 rounded-md shadow-sm p-4 flex items-center gap-3 border-l-4 border-l-green-500"><div className="w-10 h-10 rounded-md bg-green-50 flex items-center justify-center text-2xl">⏱️</div><div><div className="text-2xl font-extrabold text-slate-900">{totalHours}</div><div className="text-xs text-slate-500">Hours</div></div></div>
        <div className="bg-white border border-slate-200 rounded-md shadow-sm p-4 flex items-center gap-3 border-l-4 border-l-red-400"><div className="w-10 h-10 rounded-md bg-red-50 flex items-center justify-center text-2xl">❤️</div><div><div className="text-2xl font-extrabold text-slate-900">{totalService}</div><div className="text-xs text-slate-500">Service</div></div></div>
        <div className="bg-white border border-slate-200 rounded-md shadow-sm p-4 flex items-center gap-3 border-l-4 border-l-orange-400"><div className="w-10 h-10 rounded-md bg-orange-50 flex items-center justify-center text-2xl">🔄</div><div><div className="text-2xl font-extrabold text-slate-900">{ongoing}</div><div className="text-xs text-slate-500">Ongoing</div></div></div>
      </div>

      {/* ── Quick Add Panel ── */}
      {showForm && (
        <div className="bg-white border border-slate-200 rounded-md shadow-sm p-4 mb-8">
          <div className="flex justify-between items-center mb-3"><h2 className="font-bold text-xl text-slate-600">{editingId ? "✏️ Edit" : "➕ New Activity"}</h2><button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600"><X className="h-4 w-4" /></button></div>
          <div className="grid grid-cols-2 gap-3 mb-3"><input className="h-9 rounded-md border border-slate-300 px-3 text-sm" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Activity name *" /><select className="h-9 rounded-md border border-slate-300 px-3 text-sm bg-white" value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}>{activityTypes.map((t) => <option key={t} value={t}>{typeLabels[t]}</option>)}</select></div>
          <div className="grid grid-cols-2 gap-3 mb-3"><input className="h-9 rounded-md border border-slate-300 px-3 text-sm" value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} placeholder="Role" /><input className="h-9 rounded-md border border-slate-300 px-3 text-sm" value={form.organization} onChange={(e) => setForm((f) => ({ ...f, organization: e.target.value }))} placeholder="Organization" /></div>
          <textarea className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm resize-none mb-3" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="What you did, impact, skills gained..." rows={2} />
          <div className="grid grid-cols-4 gap-3 mb-3"><input className="h-9 rounded-md border border-slate-300 px-3 text-sm" type="date" value={form.startDate} onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))} /><input className="h-9 rounded-md border border-slate-300 px-3 text-sm" type="date" value={form.endDate} onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))} disabled={form.ongoing} /><label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={form.ongoing} onChange={(e) => setForm((f) => ({ ...f, ongoing: e.target.checked }))} className="rounded" />Ongoing</label><div className="grid grid-cols-2 gap-2"><input className="h-9 rounded-md border border-slate-300 px-2 text-sm" type="number" value={form.hoursPerWeek} onChange={(e) => setForm((f) => ({ ...f, hoursPerWeek: e.target.value }))} placeholder="h/wk" /><input className="h-9 rounded-md border border-slate-300 px-2 text-sm" type="number" value={form.weeksPerYear} onChange={(e) => setForm((f) => ({ ...f, weeksPerYear: e.target.value }))} placeholder="wk/yr" /></div></div>
          <button onClick={handleSave} disabled={!form.name || !form.startDate} className="bg-blue-600 text-white rounded-md px-5 py-2 text-sm font-bold shadow-sm disabled:opacity-40">{editingId ? "Update" : "Save"} Activity</button>
        </div>
      )}

      {/* ── Activity CARDS (not list!) ── */}
      <section className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden mb-8">
        <div className="flex justify-between items-center p-4"><h2 className="font-bold text-xl text-slate-600">All Activities</h2><span className="text-sm text-slate-400 font-semibold">{activities.length} total</span></div>
        <div className="border-t bg-slate-50 p-4">
          {activities.length === 0 ? <div className="text-center py-12 text-sm text-slate-400">No activities yet. Click + Add Activity above.</div> : (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={activities.map((a) => a.id)} strategy={rectSortingStrategy}>
                <div className="grid grid-cols-3 gap-4">{activities.map((a) => <SortableCard key={a.id} a={a} onDelete={handleDelete} onEdit={editActivity} />)}</div>
              </SortableContext>
            </DndContext>
          )}
        </div>
      </section>
    </div>
  );
}
