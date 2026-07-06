"use client";

import { useEffect, useState, useMemo } from "react";
import { Calendar, Filter, Plus, X, Check, Bookmark, BookmarkCheck, Clock, Trophy, Building2, Globe, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getTrackedItems, trackItem, updateTrackedItemStatus, untrackItem, getAggregatedTimeline } from "../../actions";
import { allKnowledgeItems, getItemByKey, KnowledgeItem } from "@/data/knowledge-index";

const statusLabels: Record<string, string> = {
  tracking: "关注中",
  registered: "已报名",
  preparing: "备考中",
  applied: "已申请",
  interviewing: "面试中",
  admitted: "已录取",
  rejected: "未录取",
  waitlisted: "候补",
  deferred: "延迟",
  completed: "已完成",
};

const statusColors: Record<string, string> = {
  tracking: "bg-[#eaf4ff] text-blue-700 border-blue-200",
  registered: "bg-purple-50 text-purple-700 border-purple-200",
  preparing: "bg-[#fff7ec] text-[#f97316] border-[#f97316]",
  applied: "bg-indigo-50 text-indigo-700 border-indigo-200",
  interviewing: "bg-orange-50 text-orange-700 border-orange-200",
  admitted: "bg-[#eefff5] text-[#0cae51] border-[#17c964]",
  rejected: "bg-[#fff5f5] text-[#ef4444] border-[#ef4444]",
  waitlisted: "bg-yellow-50 text-yellow-700 border-yellow-200",
  deferred: "bg-gray-50 text-gray-700 border-gray-200",
  completed: "bg-green-100 text-green-800 border-green-300",
};

const typeIcons: Record<string, React.ReactNode> = {
  COMPETITION: <Trophy className="h-4 w-4" />,
  US_SCHOOL: <Building2 className="h-4 w-4" />,
  UK_SCHOOL: <Building2 className="h-4 w-4" />,
  HK_SCHOOL: <Building2 className="h-4 w-4" />,
  SYSTEM_MILESTONE: <Globe className="h-4 w-4" />,
  CUSTOM: <FileText className="h-4 w-4" />,
};

const typeLabels: Record<string, string> = {
  COMPETITION: "竞赛",
  US_SCHOOL: "美国学校",
  UK_SCHOOL: "英国学校",
  HK_SCHOOL: "香港学校",
  SYSTEM_MILESTONE: "申请系统",
  CUSTOM: "自定义",
};

type AutoEvent = { id: string; type: string; module: string; title: string; date: string; href: string };

export default function TimelinePage() {
  const [trackedItems, setTrackedItems] = useState<any[]>([]);
  const [autoEvents, setAutoEvents] = useState<AutoEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState("全部");
  const [filterCountry, setFilterCountry] = useState("全部");
  const [filterStatus, setFilterStatus] = useState("全部");
  const [showAddForm, setShowAddForm] = useState(false);
  const [collapsedDates, setCollapsedDates] = useState<Set<string>>(new Set());
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newType, setNewType] = useState("CUSTOM");
  const [newNotes, setNewNotes] = useState("");

  const loadItems = async () => {
    const items = await getTrackedItems();
    setTrackedItems(items);
    setLoading(false);
  };

  useEffect(() => {
    loadItems();
    getAggregatedTimeline().then(setAutoEvents).catch(() => {});
  }, []);

  // Enrich tracked items with knowledge base data
  const enrichedItems = useMemo(() => {
    return trackedItems.map((item) => {
      const knowledge = getItemByKey(item.itemKey);
      const dateStr = knowledge?.dates?.[0]?.date ?? "";
      return { ...item, knowledge, dateStr };
    }).filter((item) => {
      if (filterCategory !== "全部") {
        const cats = filterCategory === "申请" ? ["US_SCHOOL", "UK_SCHOOL", "HK_SCHOOL", "SYSTEM_MILESTONE"] : ["COMPETITION"];
        if (!cats.includes(item.itemType)) return false;
      }
      if (filterCountry !== "全部" && item.knowledge?.country !== filterCountry) return false;
      if (filterStatus === "即将到来" && !["tracking", "registered", "preparing"].includes(item.status)) return false;
      if (filterStatus === "已完成" && !["completed", "admitted", "applied"].includes(item.status)) return false;
      return true;
    }).sort((a, b) => (a.dateStr || "9999").localeCompare(b.dateStr || "9999"));
  }, [trackedItems, filterCategory, filterCountry, filterStatus]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    // Cycle: tracking -> registered -> preparing -> applied -> completed
    await updateTrackedItemStatus(id, newStatus);
    setTrackedItems((prev) => prev.map((t) => t.id === id ? { ...t, status: newStatus } : t));
  };

  const handleUntrack = async (id: string) => {
    await untrackItem(id);
    setTrackedItems((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddCustom = async () => {
    if (!newTitle || !newDate) return;
    const itemKey = `custom_${Date.now()}`;
    await trackItem(itemKey, "CUSTOM", newNotes);
    setShowAddForm(false);
    setNewTitle("");
    setNewDate("");
    setNewNotes("");
    loadItems();
  };

  // Group by month
  const grouped = useMemo(() => {
    const groups: Record<string, any[]> = {};
    enrichedItems.forEach((item) => {
      const date = item.dateStr;
      if (!date) return;
      const d = new Date(date);
      const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      if (!groups[monthKey]) groups[monthKey] = [];
      groups[monthKey].push(item);
    });
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [enrichedItems]);

  const monthNames: Record<string, string> = {
    "01": "1月", "02": "2月", "03": "3月", "04": "4月", "05": "5月", "06": "6月",
    "07": "7月", "08": "8月", "09": "9月", "10": "10月", "11": "11月", "12": "12月",
  };

  if (loading) {
    return <div className="p-5 max-w-6xl mx-auto"><p className="text-[#8a98aa] text-sm">Loading...</p></div>;
  }

  return (
    <div className="p-5 space-y-5 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[30px] font-extrabold text-[#176de7]">我的申请时间线</h1>
          <p className="text-[14px] text-[#8a98aa] mt-1">已追踪 {trackedItems.length} 个 deadline</p>
        </div>
        <Button onClick={() => setShowAddForm(!showAddForm)} variant="outline" size="sm">
          <Plus className="h-4 w-4 mr-1" /> 添加自定义
        </Button>
      </div>

      {/* Auto-Aggregated Events */}
      {autoEvents.length > 0 && (
        <Card className="border-[#176de7]/20 bg-[#eaf4ff]/50">
          <CardHeader className="pb-2"><CardTitle className="text-[14px] flex items-center gap-2"><Clock className="h-4 w-4 text-[#176de7]" /> Recent Activity (auto-generated from your portfolio)</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-1.5 max-h-64 overflow-y-auto">
              {autoEvents.slice(0, 15).map((e) => {
                const daysUntil = Math.ceil((new Date(e.date).getTime() - Date.now()) / 86400000);
                const isUrgent = daysUntil <= 7 && daysUntil >= 0;
                const isOverdue = daysUntil < 0;
                return (
                  <a key={e.id} href={e.href} className="flex items-center gap-2.5 py-1.5 px-2 rounded-[6px] hover:bg-white/80 transition-colors text-[12px] group">
                    <span className={`text-[11px] w-20 tabular-nums shrink-0 ${isUrgent ? "text-red-500 font-semibold" : isOverdue ? "text-[#94a3b8]" : "text-[#8a98aa]"}`}>
                      {e.date}
                      {isUrgent && <span className="ml-1 text-[10px]">({daysUntil}d)</span>}
                      {isOverdue && <span className="ml-1 text-[10px]">(past)</span>}
                    </span>
                    <span className="text-[11px] px-1.5 py-0.5 rounded-[10px] bg-white border border-[#e1e6ed] shrink-0 w-16 text-center">{e.module}</span>
                    <span className="text-[#176de7] group-hover:underline truncate">{e.title}</span>
                    <span className="text-[#94a3b8] opacity-0 group-hover:opacity-100 ml-auto shrink-0">→</span>
                  </a>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Custom Add Form */}
      {showAddForm && (
        <Card className="border-[#176de7]">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-[#176de7]">添加自定义 Deadline</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowAddForm(false)}><X className="h-4 w-4" /></Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="标题 (e.g. 递交推荐信)" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
              <Input type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} />
            </div>
            <Textarea placeholder="备注 (可选)" value={newNotes} onChange={(e) => setNewNotes(e.target.value)} className="h-20" />
            <Button onClick={handleAddCustom} disabled={!newTitle || !newDate} className="bg-[#176de7]">
              <Plus className="h-4 w-4 mr-1" /> 添加
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <Tabs value={filterCategory} onValueChange={setFilterCategory}>
          <TabsList>
            <TabsTrigger value="全部">全部</TabsTrigger>
            <TabsTrigger value="申请">申请</TabsTrigger>
            <TabsTrigger value="竞赛">竞赛</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="w-px h-6 bg-[#e5e7eb]" />
        {["全部", "US", "UK", "HK"].map((c) => (
          <button key={c} onClick={() => setFilterCountry(c)}
            className={`px-3 py-1.5 rounded-[10px] text-[12px] font-bold transition-colors ${
              filterCountry === c ? "bg-[#176de7] text-white" : "bg-[#F4F3F3] text-[#8a98aa] hover:bg-[#e5e7eb]"
            }`}>
            {c === "全部" ? "全部地区" : c === "US" ? "🇺🇸 美国" : c === "UK" ? "🇬🇧 英国" : "🇭🇰 香港"}
          </button>
        ))}
        <div className="w-px h-6 bg-[#e5e7eb]" />
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-36 h-8 text-xs">
            <SelectValue placeholder="全部状态" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="全部">全部状态</SelectItem>
            <SelectItem value="即将到来">⏳ 即将到来</SelectItem>
            <SelectItem value="已完成">✅ 已完成</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Timeline */}
      {grouped.length === 0 ? (
        <div className="text-center py-16">
          <Calendar className="h-12 w-12 text-[#cbd5e1] mx-auto mb-3" />
          <p className="text-[#8a98aa] text-sm">暂无追踪的 deadline</p>
          <p className="text-[#cbd5e1] text-[12px] mt-1">去竞赛知识库或学校页面，点击"追踪"按钮添加</p>
        </div>
      ) : (
        <div className="relative">
          {grouped.map(([monthKey, items]) => (
            <div key={monthKey} className="mb-8">
              {/* Month Header */}
              <div className="sticky top-0 z-10 bg-[#F4F3F3] px-4 py-2 rounded-[6px] mb-3">
                <h3 className="text-[20px] font-extrabold text-[#176de7]">
                  {monthKey.split("-")[0]}年{monthNames[monthKey.split("-")[1]] ?? monthKey.split("-")[1] + "月"}
                  <span className="text-[14px] font-normal text-[#8a98aa] ml-2">{items.length} 项</span>
                </h3>
              </div>

              {/* Items — group by date, collapse ≥3 */}
              <div className="space-y-2 ml-4 border-l-2 border-[#cbd5e1] pl-6">
                {(() => {
                  // Group by exact date
                  const dateGroups = new Map<string, any[]>();
                  items.forEach((item) => {
                    const d = item.dateStr || "unknown";
                    if (!dateGroups.has(d)) dateGroups.set(d, []);
                    dateGroups.get(d)!.push(item);
                  });

                  return Array.from(dateGroups.entries()).map(([dateStr, groupItems]) => {
                    const isCollapsed = groupItems.length >= 3 && collapsedDates.has(dateStr);
                    const canCollapse = groupItems.length >= 3;
                    const day = dateStr !== "unknown" ? new Date(dateStr).getDate() : "?";

                    if (canCollapse && isCollapsed) {
                      return (
                        <div key={dateStr} className="relative pb-3">
                          <div className="absolute -left-[29px] top-1 w-3 h-3 rounded-[10px] border-2 border-[#176de7] bg-[#176de7]" />
                          <Card className="bg-[#F4F3F3] cursor-pointer hover:bg-[#e5e7eb] transition-colors" onClick={() => {
                            const next = new Set(collapsedDates);
                            next.delete(dateStr);
                            setCollapsedDates(next);
                          }}>
                            <CardContent className="p-3 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="text-xs font-mono text-[#8a98aa] bg-[#F4F3F3] px-1.5 py-0.5 rounded">{day}日</span>
                                <p className="text-[14px] font-bold text-[#176de7]">{groupItems.length} 项截止</p>
                                <Badge variant="outline" className="text-xs">{groupItems.map((i: any) => i.knowledge?.nameZh ?? i.itemKey.split("_")[0]).slice(0, 3).join(", ")}{groupItems.length > 3 ? ` +${groupItems.length - 3}项` : ""}</Badge>
                              </div>
                              <span className="text-xs text-[#8a98aa]">点击展开 ▼</span>
                            </CardContent>
                          </Card>
                        </div>
                      );
                    }

                    // Expanded items
                    return groupItems.map((item: any) => (
                      <div key={item.id} className="relative pb-3 group">
                        <div className="absolute -left-[29px] top-1 w-3 h-3 rounded-[10px] border-2 border-[#176de7] bg-white" />
                        {/* Collapse button for large groups */}
                        {canCollapse && groupItems.indexOf(item) === 0 && (
                          <button className="text-xs text-[#176de7] mb-1 hover:underline" onClick={() => {
                            const next = new Set(collapsedDates);
                            next.add(dateStr);
                            setCollapsedDates(next);
                          }}>
                            收起此组 ({groupItems.length}项)
                          </button>
                        )}
                        <Card className={`${item.status === "completed" ? "opacity-60" : ""}`}>
                          <CardContent className="p-3">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap mb-1">
                                  <span className="text-xs font-mono text-[#8a98aa] bg-[#F4F3F3] px-1.5 py-0.5 rounded">{day}日</span>
                                  <Badge className={`text-xs border ${typeColors[item.status] ?? "bg-gray-50"}`}>
                                    {typeIcons[item.itemType]}
                                    <span className="ml-1">{typeLabels[item.itemType] ?? item.itemType}</span>
                                  </Badge>
                                  <Badge variant="outline" className={`text-xs ${statusColors[item.status] ?? ""}`}
                                    onClick={() => {
                                      const cycle = ["tracking", "registered", "preparing", "applied", "completed"];
                                      const idx = cycle.indexOf(item.status);
                                      const next = cycle[(idx + 1) % cycle.length];
                                      handleStatusChange(item.id, next);
                                    }}
                                    style={{ cursor: "pointer" }}>
                                    {statusLabels[item.status] ?? item.status}
                                  </Badge>
                                </div>
                                <p className="text-[14px] font-bold text-[#176de7]">
                                  {item.knowledge?.nameZh ?? item.knowledge?.name ?? item.itemKey.replace(/_/g, " ")}
                                </p>
                                {item.knowledge?.dates?.[0]?.label && (
                                  <p className="text-xs text-[#8a98aa] mt-0.5">
                                    {item.knowledge.dates[0].labelZh ?? item.knowledge.dates[0].label}
                                    {item.knowledge.dates[0].notes && ` · ${item.knowledge.dates[0].notes}`}
                                  </p>
                                )}
                                {item.notes && <p className="text-xs text-[#8a98aa] mt-1">📝 {item.notes}</p>}
                              </div>
                              <Button variant="ghost" size="sm" onClick={() => handleUntrack(item.id)}
                                className="text-[#8a98aa] hover:text-red-500 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                <X className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    ));
                  });
                })()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Reuse typeColors from top
const typeColors: Record<string, string> = {
  ...statusColors,
};
