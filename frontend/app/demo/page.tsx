'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, CalendarDays, Users, Boxes, Briefcase, Search, ChevronRight } from 'lucide-react';

// Fictional records only. Keep this route independent of tenant data and auth.
const sections = [
  { title: 'Bookings', icon: CalendarDays, columns: ['Client', 'Service', 'Time', 'Status'], rows: [
    ['Maya Rao', 'Consultation', '09:30', 'Completed', 'Initial mobility review completed. Follow-up in two weeks.'],
    ['Alex Singh', 'Recovery session', '11:00', 'Confirmed', 'Room 2 reserved for a 45-minute visit.'],
    ['Sam Roy', 'Consultation', '13:30', 'Pending', 'Awaiting confirmation of the afternoon slot.'],
    ['Diya Shah', 'Mobility review', '15:00', 'Confirmed', 'Bring the exercise plan from the first visit.'],
    ['Leo Das', 'Recovery session', '16:30', 'Confirmed', 'Room 1 reserved for a 45-minute visit.']
  ] },
  { title: 'Leads', icon: Users, columns: ['Name', 'Interest', 'Source', 'Stage'], rows: [
    ['Sam Roy', 'Consultation', 'Website', 'Contacted', 'Offered the 13:30 appointment.'],
    ['Ira Sen', 'Mobility review', 'Referral', 'New', 'Asked about weekend availability.'],
    ['Nina Dev', 'Recovery session', 'Website', 'Qualified', 'Prefers weekday mornings.']
  ] },
  { title: 'Inventory', icon: Boxes, columns: ['Item', 'Available', 'Reorder at', 'Stock'], rows: [
    ['Welcome kits', '12 kits', '5 kits', 'In stock', 'Issued to first-time visitors.'],
    ['Resistance bands', '3 sets', '5 sets', 'Low stock', 'Reorder 10 sets before the next group class.'],
    ['Hand towels', '24 towels', '8 towels', 'In stock', 'Used during recovery sessions.']
  ] },
  { title: 'Services', icon: Briefcase, columns: ['Service', 'Duration', 'Fee', 'Status'], rows: [
    ['Consultation', '30 min', '₹600', 'Active', 'Initial review and care planning.'],
    ['Mobility review', '30 min', '₹500', 'Active', 'Progress review and exercise adjustments.'],
    ['Recovery session', '45 min', '₹900', 'Active', 'Guided recovery with a practitioner.']
  ] }
];

export default function Demo() {
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState('');
  const [selected, select] = useState<string | null>(null);
  const section = sections[tab];
  const rows = section.rows.filter(row => row.slice(0,4).join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  return <main className="min-h-screen bg-slate-950 text-white">
    <div className="mx-auto max-w-5xl px-4 py-7 sm:px-8">
      <header className="flex items-center justify-between border-b border-slate-800 pb-6">
        <Link href="/" className="flex items-center gap-2 font-bold"><ArrowLeft size={17}/> OpsFlow</Link>
        <span className="rounded-full bg-indigo-400/15 px-3 py-1 text-xs font-semibold text-indigo-200">Read-only demo</span>
      </header>
      <h1 className="mt-10 text-3xl font-bold tracking-tight">ZenCare Wellness</h1>
      <p className="mt-2 text-sm text-slate-300">Explore a sample workday. Select a section, then open a record for details.</p>
      <div className="my-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {sections.map(({title,icon: Icon,rows},i) => <button key={title} aria-pressed={tab===i}
          onClick={()=>{setTab(i);setQuery('');select(null)}}
          className={'cursor-pointer rounded-2xl border p-4 text-left transition '+(tab===i?'border-indigo-400 bg-indigo-600':'border-slate-700 bg-slate-900 hover:border-indigo-400')}>
          <Icon size={20}/><span className="mt-4 block text-2xl font-semibold">{rows.length}</span>{title}
        </button>)}
      </div>
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">{section.title}</h2>
          <label className="flex items-center gap-2 rounded-lg border border-slate-600 px-3 py-2 focus-within:border-indigo-300">
            <Search size={16}/><input aria-label="Search records" className="w-40 bg-transparent text-sm outline-none" placeholder="Search records" value={query} onChange={e=>{setQuery(e.target.value);select(null)}}/>
          </label>
        </div>
        <div className="mt-6 hidden grid-cols-[2fr_2fr_1fr_1.2fr_20px] gap-3 text-xs uppercase tracking-wider text-slate-400 sm:grid">
          {section.columns.map(c=><span key={c}>{c}</span>)}
        </div>
        {rows.map(([name,detail,value,status,note])=><div key={name} className="mt-3 border-t border-slate-800">
          <button aria-expanded={selected===name} onClick={()=>select(selected===name?null:name)}
            className="grid w-full cursor-pointer grid-cols-2 items-center gap-3 pt-4 pb-2 text-left text-sm hover:text-indigo-200 sm:grid-cols-[2fr_2fr_1fr_1.2fr_20px]">
            <strong>{name}</strong><span>{detail}</span><span>{value}</span>
            <span className={['Low stock','Pending'].includes(status)?'text-amber-300':'text-emerald-300'}>{status}</span>
            <ChevronRight size={16} className={'hidden sm:block '+(selected===name?'rotate-90':'')}/>
          </button>
          {selected===name && <p className="mt-2 rounded-lg bg-slate-800 p-4 text-sm text-slate-200">{note}</p>}
        </div>)}
        {!rows.length && <p role="status" className="py-6 text-slate-300">No matching records. <button className="underline" onClick={()=>setQuery('')}>Clear search</button></p>}
      </section>
      <p className="mt-6 text-sm text-slate-400">All records are fictional. <Link className="text-indigo-300 underline" href="/login">Sign in to your workspace</Link></p>
    </div>
  </main>;
}
