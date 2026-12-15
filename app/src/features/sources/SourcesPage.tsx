import { useState, type ReactNode } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, ExternalLink, Inbox, ChevronDown, CalendarDays, Layers, BookOpen } from "lucide-react";
import { PageContainer } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { Button, Input } from "@/components/ui/primitives";
import { intake, latestCheck as latest, reviewPeriod, INTAKE_ORIGINS, getIntakeOrigin, parseIntakeOrigin, filterIntakeEntries, type IntakeEntry } from "@/lib/intake";
import { resourceById, topics, topicBySlug } from "@/lib/content";
import { calendarLabel, inPeriod, sourceDay, timelineGroups } from "@/lib/source-timeline";
import { cn } from "@/lib/utils";

const statuses = [
  ["all", "All sources"], ["imported", "Added to library"], ["existing", "Already in library"], ["needs-review", "Queued for review"],
] as const;
const origins = INTAKE_ORIGINS.filter(o => intake.entries.some(e => getIntakeOrigin(e) === o.value));
const days = [...new Set(intake.entries.map(sourceDay).filter(Boolean))].sort().reverse();
const months = [...new Set(days.map(d => d.slice(0,7)))];

function Filter({label,value,onChange,children}: {
  label: string; value: string; onChange: (value: string) => void; children: ReactNode;
}) {
  return <label className="flex min-w-0 flex-col gap-1 text-sm font-semibold">
    {label}
    <span className="relative block">
      <select aria-label={label} className="h-11 w-full min-w-0 appearance-none truncate rounded-lg border border-border bg-surface pl-3 pr-9 text-base font-normal"
        value={value} onChange={e=>onChange(e.target.value)}>{children}</select>
      <ChevronDown className="pointer-events-none absolute right-3 top-3.5" size={16}/>
    </span>
  </label>;
}

export function SourcesPage() {
  const [params,setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const status = params.get("status") || "all";
  const domain = params.get("domain") ?? "";
  const origin = parseIntakeOrigin(params.get("origin"));
  const period = params.get("when") ?? "";
  const byTopic = params.get("group") === "topic";
  const compact = params.has("compact");
  const scoped = filterIntakeEntries(intake.entries,{query,domain,origin},slug=>topicBySlug.get(slug)?.title)
    .filter(entry=>inPeriod(entry,period,latest));
  const filtered = filterIntakeEntries(scoped,{status});
  const groups = timelineGroups(filtered,byTopic);
  function update(key:string,value:string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key,value);
    else next.delete(key);
    setParams(next,{replace:key==="q"});
  }
  const {coverage} = intake;
  return <PageContainer className="max-w-[1140px]">
    <header className="flex flex-wrap items-baseline justify-between gap-2">
      <h1 className="font-display text-4xl font-semibold tracking-tight">Sources &amp; inbox</h1>
      {latest && <span className="text-sm text-muted-foreground">{period==="latest" ? reviewPeriod : "Updated "+calendarLabel(latest)}</span>}
    </header>
    <p className="mt-2 max-w-[76ch] leading-relaxed text-muted-foreground">
      Dates use Vietnam time. “First seen” marks when a post entered the inbox.
    </p>
    <div className="mt-4 grid min-w-0 grid-cols-2 gap-3 lg:grid-cols-[1fr_1.35fr_1fr]">
      <div className="relative col-span-2 lg:col-span-3">
        <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"/>
        <Input type="search" aria-label="Search source inventory" value={query} onChange={e=>update("q",e.target.value)}
          placeholder="Find a post, author, note or URL" className="h-12 rounded-lg pl-11 text-base"/>
      </div>
      <Filter label="Collected from" value={origin} onChange={v=>update("origin",v)}>
        <option value="">All origins</option>
        {origins.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
      </Filter>
      <div className="order-last col-span-2 lg:order-none lg:col-span-1">
        <Filter label="Research domain" value={domain} onChange={v=>update("domain",v)}>
          <option value="">All topics</option>
          {topics.map(t=><option key={t.slug} value={t.slug}>{t.title}</option>)}
        </Filter>
      </div>
      <Filter label="Date" value={period} onChange={v=>update("when",v)}>
        <option value="">All dates</option>
        {latest && <option value="latest">Latest check</option>}
        <option value="known">Repost or save dates only</option>
        {months.map(m=><optgroup key={m} label={calendarLabel(m)}>
          <option value={m}>{calendarLabel(m)}</option>
          {days.filter(d=>d.startsWith(m)).map(d=><option key={d} value={d}>{calendarLabel(d)}</option>)}
        </optgroup>)}
        <option value="unknown">Date unknown</option>
      </Filter>
    </div>
    <div role="group" aria-label="Source status" className="mt-3 flex flex-wrap gap-x-3 border-b border-border/30">
      {statuses.map(([key,label])=><button key={key} type="button" aria-pressed={status===key} onClick={()=>update("status",key==="all"?"":key)}
        className={cn("min-h-11 border-b-[3px] px-1 text-sm",status===key?"border-foreground font-semibold":"border-transparent text-muted-foreground hover:text-foreground")}>
        {label} <span className="ml-1 tabular-nums">{key==="all"?scoped.length:scoped.filter(e=>e.status===key).length}</span>
      </button>)}
    </div>
    <div className="my-2 flex flex-wrap items-center justify-between gap-x-2">
      <div className="flex rounded-lg border border-border bg-surface p-0.5" role="group" aria-label="Group sources">
        {([["day","By date",CalendarDays],["topic","By topic",Layers]] as const).map(([key,label,Icon])=>{
          const active = (key==="topic")===byTopic;
          return <button key={key} aria-pressed={active} onClick={()=>update("group",key==="day"?"":key)}
            className={cn("inline-flex min-h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold",active && "bg-accent text-accent-foreground")}><Icon size={16}/>{label}</button>;
        })}
      </div>
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <label className="flex min-h-11 cursor-pointer items-center gap-2"><input type="checkbox" aria-label="Compact view" checked={compact} onChange={()=>update("compact",compact?"":"1")} className="h-4 w-4 accent-primary"/>Compact<span className="-ml-1 hidden sm:inline">view</span></label>
        {!!params.size && <Button variant="ghost" onClick={()=>setParams({})}>Clear filters</Button>}
      </div>
    </div>
    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 text-sm text-muted-foreground">
      <span aria-live="polite">{filtered.length} public references</span>
      <details className="max-w-[75ch]">
        <summary className="cursor-pointer text-right font-semibold underline underline-offset-4">Dates and coverage</summary>
        <div className="mt-2 space-y-2 rounded-lg border border-border/40 bg-surface p-4 text-base leading-relaxed">
          {(!origin||origin==="x") && <p>{coverage.xStatus}</p>}
          {(!origin||origin==="bookmarks") && <p>{coverage.bookmarkStatus}</p>}
          {(!origin||origin==="linkedin") && <p>{coverage.linkedinStatus}</p>}
          {(!origin||origin==="edge") && <p>{coverage.edgeUniqueUrls} distinct URLs from {coverage.edgeTabs} Edge tabs.</p>}
          <p>Only public resources appear here. Publication dates are shown separately in the Library.</p>
        </div>
      </details>
    </div>
    {!filtered.length ? <EmptyState icon={Inbox} title="No matching sources" description="Try a different search, date, topic or source."/> :
      <SourceGroups key={[query,status,domain,origin,period,byTopic].join("|")} groups={groups} count={filtered.length} byTopic={byTopic} compact={compact}/>}
  </PageContainer>;
}

function SourceGroups({groups,count,byTopic,compact}: {
  groups: ReturnType<typeof timelineGroups>; count:number; byTopic:boolean; compact:boolean;
}) {
  const [limit,setLimit] = useState(50);
  let remaining = limit;
  return <>
    {groups.map(({key,items})=>{
      if (remaining<=0) return null;
      const visible = items.slice(0,remaining);
      remaining -= visible.length;
      const topic = byTopic ? topicBySlug.get(key) : null;
      const heading = byTopic ? topic?.title || "Uncategorized" : calendarLabel(key);
      return <section key={key} className="mb-7" aria-label={heading}>
        <div className="mb-2 flex items-center gap-2.5">
          {topic && <span aria-hidden className="h-5 w-1.5 rounded" style={{backgroundColor:topic.color}}/>}
          <h2 className="font-display text-xl font-semibold">{heading}</h2>
          <span className="text-sm tabular-nums text-muted-foreground">{items.length}</span>
        </div>
        <div className="divide-y divide-border/20 rounded-xl border border-border/40 bg-surface px-4 sm:px-6">
          {visible.map(e=><SourceRow key={e.id} entry={e} compact={compact}/>)}
        </div>
      </section>;
    })}
    {count>limit && <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-muted-foreground">Showing {limit} of {count}</p>
      <Button variant="secondary" onClick={()=>setLimit(n=>n+50)}>Show 50 more sources</Button>
    </div>}
  </>;
}

function SourceRow({entry:e,compact}:{entry:IntakeEntry;compact:boolean}) {
  const topic = e.domainSlug ? topicBySlug.get(e.domainSlug) : undefined;
  const origin = getIntakeOrigin(e);
  const resource = e.resourceId ? resourceById.get(e.resourceId) : undefined;
  const date = sourceDay(e);
  const verb = e.activityDay ? origin==="x" ? "Reposted" : "Saved" : "First seen";
  const summary = resource?.summary || e.note;
  return <article data-source-origin={origin} data-source-id={e.id}
    className={cn("grid min-w-0 gap-2 [overflow-wrap:anywhere] sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-5",compact?"py-3":"py-5")}>
    <div className="min-w-0">
      <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
        {date && <time dateTime={date} className={cn(e.activityDay && "font-semibold text-foreground")}>{verb} {calendarLabel(date)}</time>}
        <span>{e.source}</span>
        {topic && <Link to={"/topics/"+topic.slug} className="font-semibold underline decoration-border/30 underline-offset-4 hover:text-foreground">{topic.short}</Link>}
      </div>
      <h2 className="text-lg font-semibold leading-snug">
        {resource ? <Link to={"/resource/"+resource.id} className="hover:underline">{e.title}</Link> :
          <a href={e.url} target="_blank" rel="noreferrer" className="hover:underline">{e.title}</a>}
      </h2>
      {!compact && <p className="mt-1.5 max-w-[76ch] text-base leading-relaxed text-muted-foreground">{summary}</p>}
    </div>
    <div className="flex items-center gap-2 self-start">
      {resource ? <Link to={"/resource/"+resource.id} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border/40 px-3 text-sm font-semibold hover:bg-muted"><BookOpen size={16}/>Reading notes</Link> :
        <span className="text-sm text-muted-foreground">Queued for review</span>}
      <a href={e.url} target="_blank" rel="noreferrer" aria-label={"Open source: "+e.title}
        className="flex h-11 w-11 items-center justify-center rounded-lg border border-border/40 hover:bg-muted"><ExternalLink size={17}/></a>
    </div>
  </article>;
}
