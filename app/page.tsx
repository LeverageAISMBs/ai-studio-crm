import db from '@/lib/db';
import { Lead, Script } from '@/types';
import { Map, Search, Mail, Settings, User, FileText, Link2, Phone } from 'lucide-react';

export default function Home() {
  const leads = db.prepare('SELECT * FROM leads ORDER BY lead_score DESC').all() as any[];
  const mainLead = leads.length > 0 ? leads[0] : null;

  const getCustomFields = (leadId: string) => {
    return db.prepare(`
      SELECT cf.name, cfv.value 
      FROM custom_field_values cfv
      JOIN custom_fields cf ON cf.id = cfv.field_id
      WHERE cfv.entity_id = ?
    `).all(leadId) as any[];
  };

  const mainLeadFields = mainLead ? getCustomFields(mainLead.id) : [];

  const script = db.prepare("SELECT * FROM scripts WHERE name = 'Reputation Repair Pitch'").get() as any;

  return (
    <div className="flex h-screen w-full bg-[#0A0A0B] text-[#E4E4E7] font-sans overflow-hidden">
      {/* Side Nav */}
      <nav className="w-16 flex flex-col items-center py-6 bg-[#111114] border-r border-[#1E1E22] space-y-8 min-h-full">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-900/20">
          S
        </div>
        <div className="space-y-6 opacity-40 flex-col flex items-center">
          <Map className="w-5 h-5 text-current cursor-pointer hover:opacity-100 transition-opacity" />
          <Search className="w-5 h-5 text-current cursor-pointer hover:opacity-100 transition-opacity" />
          <Mail className="w-5 h-5 text-current cursor-pointer hover:opacity-100 transition-opacity" />
          <FileText className="w-5 h-5 text-current cursor-pointer hover:opacity-100 transition-opacity" />
          <Settings className="w-5 h-5 text-current cursor-pointer hover:opacity-100 transition-opacity" />
        </div>
        <div className="mt-auto opacity-20">
          <User className="w-6 h-6 text-current" />
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 border-b border-[#1E1E22] flex items-center justify-between px-6 bg-[#0D0D10] shrink-0">
          <div className="flex items-center space-x-4">
            <h1 className="text-lg font-semibold tracking-tight text-white">
              Nexus CRM <span className="text-[#71717A] font-normal">/ Market Analysis</span>
            </h1>
            <div className="bg-[#1E1E22] px-3 py-1 rounded text-xs text-[#A1A1AA] border border-[#27272A]">
              v2.4.0 Live
            </div>
          </div>
          <div className="flex space-x-3">
            <button className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 transition-colors rounded text-sm font-medium text-white shadow-lg shadow-indigo-900/40">
              + New Lead
            </button>
            <button className="px-4 py-1.5 bg-[#1E1E22] hover:bg-[#27272A] transition-colors border border-[#27272A] rounded text-sm text-[#E4E4E7]">
              Import Data
            </button>
          </div>
        </header>

        {/* KPI Row */}
        <div className="h-24 grid grid-cols-4 gap-px bg-[#1E1E22] border-b border-[#1E1E22] shrink-0">
          <div className="bg-[#0D0D10] p-4 flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-widest text-[#71717A] font-bold mb-1">Active Pipeline</span>
            <span className="text-2xl font-light text-white flex items-baseline">
              $1.2M <span className="text-xs text-emerald-500 font-bold ml-2">+12%</span>
            </span>
          </div>
          <div className="bg-[#0D0D10] p-4 flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-widest text-[#71717A] font-bold mb-1">Lead Research Velocity</span>
            <span className="text-2xl font-light text-white flex items-baseline">
              482 <span className="text-xs text-[#71717A] font-normal ml-2">/ day</span>
            </span>
          </div>
          <div className="bg-[#0D0D10] p-4 flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-widest text-[#71717A] font-bold mb-1">Conversion Rate</span>
            <span className="text-2xl font-light text-white flex items-baseline">
              24.8% <span className="text-xs text-amber-500 font-bold ml-2">-2%</span>
            </span>
          </div>
          <div className="bg-[#0D0D10] p-4 flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-widest text-[#71717A] font-bold mb-1">API Integration Status</span>
            <span className="text-sm font-medium text-emerald-500 flex items-center mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span> 6 Connected
            </span>
          </div>
        </div>

        {/* Workspace */}
        <main className="flex-1 flex overflow-hidden">
          {/* Queue Sidebar */}
          <aside className="w-80 border-r border-[#1E1E22] flex flex-col bg-[#0A0A0B] shrink-0">
            <div className="p-4 border-b border-[#1E1E22] flex justify-between items-center shrink-0 bg-[#0D0D10]">
              <span className="text-xs font-bold text-[#71717A] uppercase tracking-widest">Grants Pass Queue</span>
              <span className="text-[10px] px-2 py-0.5 bg-[#1E1E22] text-[#A1A1AA] rounded border border-[#27272A]">FILTERED</span>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              {leads.map((lead, idx) => {
                const isActive = idx === 0;
                return (
                  <div 
                    key={lead.id} 
                    className={`p-4 border-b border-[#1E1E22] cursor-pointer transition-colors ${
                      isActive 
                        ? 'bg-indigo-900/10 border-l-2 border-l-indigo-500' 
                        : 'hover:bg-[#111114] border-l-2 border-l-transparent'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <h3 className={`font-semibold ${isActive ? 'text-white' : 'text-[#A1A1AA]'}`}>{lead.company}</h3>
                      <span className={`text-[10px] font-bold uppercase ${
                        lead.status === 'Qualified' ? 'text-emerald-400' :
                        lead.status === 'Contacted' ? 'text-amber-500' :
                        lead.status === 'New' && lead.lead_score > 92 ? 'text-amber-500' :
                        lead.status === 'New' && lead.lead_score <= 92 && lead.lead_score > 90 ? 'text-indigo-400' :
                        'text-[#52525B]'
                      }`}>
                        {lead.status === 'Qualified' ? 'High Priority' :
                         lead.status === 'Contacted' ? 'Warm' :
                         lead.status === 'New' && lead.lead_score > 92 ? 'Warm' :
                         lead.status === 'New' && lead.lead_score <= 92 && lead.lead_score > 90 ? 'Researching' :
                         'Cold'}
                      </span>
                    </div>
                    <p className={`text-xs mt-1 ${isActive ? 'text-[#71717A] italic' : 'text-[#52525B]'}`}>
                      {lead.rating} rating • {lead.review_count} reviews • {lead.website ? 'Has website' : 'Missing website'}
                    </p>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Main Detail Section */}
          <section className="flex-1 bg-[#0D0D10] p-6 flex flex-col space-y-6 overflow-y-auto custom-scrollbar">
            {mainLead && (
              <>
                {/* Profile Header */}
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-3">
                      <h2 className="text-2xl font-bold text-white">{mainLead.first_name} {mainLead.last_name}</h2>
                      <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 text-[10px] rounded border border-emerald-500/20 font-bold uppercase tracking-wide">
                        {mainLead.status}
                      </span>
                    </div>
                    <p className="text-[#71717A] text-sm">Grants Pass, Oregon • Attorney at {mainLead.company}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="w-8 h-8 rounded bg-[#1E1E22] hover:bg-[#27272A] transition-colors flex items-center justify-center border border-[#27272A] text-[#A1A1AA]">
                      <Link2 className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded bg-[#1E1E22] hover:bg-[#27272A] transition-colors flex items-center justify-center border border-[#27272A] text-[#A1A1AA]">
                      <Mail className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded bg-[#1E1E22] hover:bg-[#27272A] transition-colors flex items-center justify-center border border-[#27272A] text-[#A1A1AA]">
                      <Phone className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* CRM Fields & Insights */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Custom Fields Card */}
                  <div className="bg-[#111114] p-4 rounded-lg border border-[#1E1E22]">
                    <h4 className="text-[10px] text-[#71717A] font-bold uppercase tracking-widest mb-4">Custom CRM Fields</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {mainLeadFields.map((field, i) => (
                        <div key={i} className={`flex justify-between text-xs pb-2 ${i < mainLeadFields.length - 1 ? 'border-b border-[#1E1E22]' : ''}`}>
                          <span className="text-[#52525B]">{field.name}</span>
                          <span className={`${field.value.includes('Critical') ? 'text-amber-500' : 'text-white'}`}>{field.value}</span>
                        </div>
                      ))}
                      <div className="flex justify-between text-xs pb-1">
                        <span className="text-[#52525B]">Last Campaign Action</span>
                        <span className="text-emerald-400">Viewed pitch 2h ago</span>
                      </div>
                    </div>
                  </div>

                  {/* Insights Card */}
                  <div className="bg-[#111114] p-4 rounded-lg border border-[#1E1E22]">
                    <h4 className="text-[10px] text-[#71717A] font-bold uppercase tracking-widest mb-4">Third-Party Insights</h4>
                    <div className="flex space-x-4">
                      <div className="flex-1 text-center py-3 bg-[#0D0D10] rounded border border-[#1E1E22]">
                        <div className="text-xs text-indigo-400 font-medium mb-1">LinkedIn</div>
                        <div className="text-[10px] text-[#52525B]">248 Connects</div>
                      </div>
                      <div className="flex-1 text-center py-3 bg-[#0D0D10] rounded border border-[#1E1E22]">
                        <div className="text-xs text-emerald-400 font-medium mb-1">Salesforce</div>
                        <div className="text-[10px] text-[#52525B]">Synced 10m ago</div>
                      </div>
                      <div className="flex-1 text-center py-3 bg-[#0D0D10] rounded border border-[#1E1E22]">
                        <div className="text-xs text-amber-500 font-medium mb-1">Clearbit</div>
                        <div className="text-[10px] text-[#52525B]">Firmographic: High</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Script Display */}
                <div className="flex-1 bg-[#111114] rounded-lg border border-[#1E1E22] p-5 flex flex-col">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-[10px] text-[#71717A] font-bold uppercase tracking-widest">Active Sales Script: {script?.name || 'Reputation Repair Pitch'}</h4>
                    <span className="text-[10px] text-indigo-400 hover:text-indigo-300 underline cursor-pointer transition-colors">Edit Script</span>
                  </div>
                  
                  <div className="flex-1 bg-[#0D0D10] p-5 rounded border border-[#1E1E22] text-sm text-[#A1A1AA] leading-relaxed italic relative">
                    <div className="absolute top-0 right-0 p-2 opacity-30">
                      <FileText className="w-6 h-6 text-[#71717A]" />
                    </div>
                    {/* Render script with naive replacement for demo */}
                    {script?.content.replace('{{first_name}}', mainLead.first_name).replace('{{rating}}', mainLead.rating.toFixed(1)) || 
                    `"${mainLead.first_name}, I noticed you only have a single 1.0-star rating. In a market as tight as Grants Pass, that's effectively a barrier to entry. We've built a system that specifically targets your digital authority. I'd love to show you how we can automate review capture from your successful cases to bury that negative mark within 30 days..."`}
                  </div>
                  
                  <button className="mt-5 w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded font-bold text-sm transition-all shadow-[0_0_15px_rgba(79,70,229,0.2)] hover:shadow-[0_0_20px_rgba(79,70,229,0.3)]">
                    Launch Outreach Sequence
                  </button>
                </div>
              </>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
