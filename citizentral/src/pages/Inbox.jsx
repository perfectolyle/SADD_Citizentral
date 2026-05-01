import { useProcess } from '../hooks/useProcess';
import CitizenLayout from '../layouts/CitizenLayout';

export default function Inbox() {
  const { inbox, markMessageRead } = useProcess();

  return (
    <CitizenLayout>
      <div className="max-w-[1240px] mx-auto min-h-[calc(100vh-10rem)] flex flex-col md:flex-row gap-6">
        
        {/* Left Column: Message List */}
        <aside className="w-full md:w-96 flex flex-col bg-surface-container-low rounded-[2rem] border border-outline-variant/10 shadow-lg overflow-hidden flex-shrink-0">
          <div className="p-8 border-b border-outline-variant/10">
            <h1 className="text-3xl font-black text-on-surface tracking-tight mb-2">Secure Inbox</h1>
            <p className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">End-to-End Encrypted</p>
          </div>
          
          <div className="flex-1 overflow-y-auto no-scrollbar">
            {inbox && inbox.length > 0 ? inbox.map(msg => (
              <div 
                key={msg.id} 
                onClick={() => markMessageRead(msg.id)}
                className={`p-6 border-b border-outline-variant/5 cursor-pointer transition-colors relative ${!msg.read ? 'bg-primary/10 hover:bg-primary/20' : 'hover:bg-surface-container'}`}
              >
                {!msg.read && <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"></div>}
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${!msg.read ? 'text-primary' : 'text-on-surface-variant'}`}>Official Notice</span>
                  <span className="text-[10px] text-on-surface-variant">{new Date(msg.date).toLocaleDateString()}</span>
                </div>
                <h3 className={`text-base leading-tight mb-2 ${!msg.read ? 'font-bold text-on-surface' : 'font-medium text-on-surface-variant'}`}>
                  {msg.title}
                </h3>
                <p className="text-sm text-on-surface-variant line-clamp-2 opacity-80 leading-relaxed">
                  {msg.body}
                </p>
              </div>
            )) : (
              <div className="p-8 text-center text-on-surface-variant">No messages.</div>
            )}
            
            {/* Hardcoded Old Message for Visual Consistency */}
            <div className="p-6 border-b border-outline-variant/5 cursor-pointer transition-colors hover:bg-surface-container">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">System Message</span>
                <span className="text-[10px] text-on-surface-variant">May 15, 2024</span>
              </div>
              <h3 className="text-base leading-tight mb-2 font-medium text-on-surface-variant">
                Welcome to Citizen Central
              </h3>
              <p className="text-sm text-on-surface-variant line-clamp-2 opacity-80 leading-relaxed">
                Your digital identity is confirmed. Please complete your profile to access all features.
              </p>
            </div>
          </div>
        </aside>

        {/* Right Column: Message View */}
        <main className="flex-1 bg-surface-container-lowest rounded-[2rem] border border-outline-variant/10 shadow-lg flex flex-col overflow-hidden relative">
          
          {inbox && inbox.length > 0 ? (
            <div className="flex-1 overflow-y-auto no-scrollbar p-8 md:p-12">
              <div className="mb-10">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                  <span className="material-symbols-outlined text-sm">verified_user</span>
                  Verified GovSender
                </div>
                <h2 className="text-4xl font-black text-on-surface tracking-tighter leading-tight mb-4">{inbox[0].title}</h2>
                <div className="flex items-center justify-between border-y border-outline-variant/10 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-xl text-on-primary shadow-sm">
                      <span className="material-symbols-outlined">account_balance</span>
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">System Registry</p>
                      <p className="text-xs text-on-surface-variant">noreply@gov.ph</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-on-surface-variant">{new Date(inbox[0].date).toLocaleString()}</span>
                </div>
              </div>
              
              <div className="prose prose-invert max-w-none text-on-surface-variant leading-relaxed">
                <p className="text-lg">{inbox[0].body}</p>
                <p>This document is cryptographically verified via the GovPH System.</p>
              </div>
            </div>
          ) : (
             <div className="flex-1 flex flex-col items-center justify-center text-on-surface-variant p-8 text-center">
                <span className="material-symbols-outlined text-6xl mb-4 opacity-20">inbox</span>
                <p>Select a message to view details</p>
             </div>
          )}

        </main>
      </div>
    </CitizenLayout>
  );
}
