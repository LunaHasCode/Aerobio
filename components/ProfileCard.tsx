'use client';
import { useEffect, useState } from 'react';
import type { LanyardData } from '@/types/lanyard';
import { getStatusColor, getStatusLabel, subscribeToLanyard } from '@/lib/lanyard';
import WindowTitle from './WindowTitle';

export default function ProfileCard() {
  const [lanyard, setLanyard] = useState<LanyardData | null>(null);
  const [status, setStatus] = useState<'loading' | 'live' | 'unavailable' | 'unconfigured'>('loading');
  const [visitors, setVisitors] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState('');
  useEffect(() => {
    const updateTime = () => setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    updateTime(); const timer = setInterval(updateTime, 1000); return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    const controller = new AbortController(); let unsubscribe: (() => void) | undefined;
    async function connect() {
      try {
        const response = await fetch('/api/lanyard', { signal: controller.signal });
        if (response.status === 503) { if (!controller.signal.aborted) setStatus('unconfigured'); return; }
        if (!response.ok) throw new Error();
        const { discordId } = await response.json();
        if (typeof discordId !== 'string') throw new Error();
        if (!controller.signal.aborted) unsubscribe = subscribeToLanyard(discordId, (presence) => { setLanyard(presence); setStatus('live'); }, () => setStatus('unavailable'));
      } catch { if (!controller.signal.aborted) setStatus('unavailable'); }
    }
    void connect(); return () => { controller.abort(); unsubscribe?.(); };
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/visitors', { signal: controller.signal }).then(r => r.ok ? r.json() : null)
      .then(data => { if (data && !controller.signal.aborted) setVisitors(data.count); }).catch(() => {});
    return () => controller.abort();
  }, []);
  const discordStatus = status === 'live' ? lanyard?.discord_status : undefined;
  const statusLabel = discordStatus ? getStatusLabel(discordStatus) : { loading: 'Connecting…', live: 'Unavailable', unavailable: 'Unavailable', unconfigured: 'Not configured' }[status];
  return (
    <section aria-labelledby="profile-title" className="window active glass">
      <WindowTitle id="profile-title" icon="profile">Account</WindowTitle>
      <div className="window-body">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="h-20 w-20 shrink-0 rounded-full border-4 border-white bg-black shadow-sm" role="img" aria-label="Black profile picture" />
          <span className="inline-flex items-center gap-1.5 border border-slate-300 bg-white px-2 py-1 text-slate-800">
            <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: discordStatus ? getStatusColor(discordStatus) : '#64748b' }} />
            Discord · {statusLabel}
          </span>
        </div>
        <div className="mt-3 min-w-0">
          <p className="break-words text-xl font-semibold text-slate-950">Luna</p>
          <p className="break-words text-sm text-slate-700">@TylerMckeown</p>
        </div>
        <nav aria-label="Social profiles" className="mt-3 flex flex-wrap gap-1.5">
          <a className="aero-link w-8 !px-0" href="https://github.com/LunaHasCode" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <span aria-hidden="true" className="icon-[simple-icons--github] text-base" />
          </a>
        </nav>
      </div>
      <div className="status-bar">
        <p className="status-bar-field">{visitors === null ? '—' : visitors.toLocaleString()} visits</p>
        <p className="status-bar-field">{currentTime || '—'}</p>
      </div>
    </section>
  );
}
