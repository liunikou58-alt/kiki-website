import React, { useState, useContext } from 'react';
import {
  Users, Radio, Map, Activity, ShieldAlert, Copy, Check, Crown, Gamepad2,
  Trophy, Clock, Home, Presentation, Shield, Target, Zap, PlayCircle,
  MessageSquare, User, Award, Swords, Eye, Send, Pin, ChevronRight,
  TrendingUp, Star, Flame, Download, ArrowUp, ArrowDown, Calendar,
  UserPlus, Settings, Search, Hash, Globe, Monitor, Wifi, Languages
} from 'lucide-react';
import { GAMES, ROOMS, CLANS, LADDER, ACHIEVEMENTS, CHAT_MESSAGES, FORUM_POSTS, TOURNAMENTS } from './data';
import { i18n } from './i18n';

const LangContext = React.createContext();

/* --------------------------------------------------------
   SHARED UI ATOMS
-------------------------------------------------------- */
const GameBadge = ({ gameId }) => {
  const g = GAMES.find(x => x.id === gameId);
  if (!g) return null;
  return <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded" style={{ background: g.color + '20', color: g.color, border: `1px solid ${g.color}40` }}>{g.short}</span>;
};

const SectionTitle = ({ children, icon: Icon, count, action }) => (
  <div className="flex items-end justify-between mb-6">
    <h2 className="text-2xl font-bold text-white flex items-center gap-3 tracking-tight">
      {Icon && <Icon size={22} className="text-cyber-blue" />} {children}
      {count !== undefined && <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-neon-green/20 text-neon-green border border-neon-green"><Activity size={10} className="mr-1" />{count}</span>}
    </h2>
    {action}
  </div>
);

/* --------------------------------------------------------
   ROOM CARD
-------------------------------------------------------- */
const RoomCard = ({ room }) => {
  const t = useContext(LangContext);
  const [copied, setCopied] = useState(false);
  const g = GAMES.find(x => x.id === room.gameId);
  const handleCopy = () => { navigator.clipboard.writeText(room.ip); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const isLive = room.status === 'playing';

  return (
    <div className={`glass-panel overflow-hidden flex flex-col sm:flex-row transition-all duration-300 relative group cursor-pointer rounded-xl border ${isLive ? 'border-neon-green/30' : 'border-white/5'} hover:border-cyber-blue/40 shadow-lg hover:shadow-[0_0_20px_rgba(0,240,255,0.12)]`}>
      <div className="w-full sm:w-44 h-28 sm:h-auto relative overflow-hidden shrink-0 border-b sm:border-b-0 sm:border-r border-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian-900 via-obsidian-900/60 to-transparent z-10" />
        <img src={g?.img} alt={g?.name} className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute top-2.5 left-2.5 z-20 flex flex-col gap-1.5">
          {room.ranked && <span className="bg-cyber-purple/90 text-white text-[9px] px-1.5 py-0.5 rounded flex items-center gap-1 font-mono font-bold backdrop-blur-md"><Trophy size={9} /> RANKED</span>}
          {isLive && <span className="bg-neon-green/90 text-obsidian-900 text-[9px] px-1.5 py-0.5 rounded flex items-center gap-1 font-mono font-bold animate-pulse"><Radio size={9} /> LIVE</span>}
        </div>
        {room.spectators > 0 && <div className="absolute bottom-2 left-2.5 z-20 text-[9px] font-mono text-white/70 flex items-center gap-1 bg-black/60 px-1.5 py-0.5 rounded backdrop-blur-sm"><Eye size={9} />{room.spectators} {t('label_watching')}</div>}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between relative z-20">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-1 opacity-80">
              <Gamepad2 size={11} style={{ color: g?.color }} />
              <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: g?.color }}>{g?.name}</span>
            </div>
            <h3 className="text-base font-bold text-white tracking-tight mb-2">{room.title}</h3>
            <div className="flex items-center gap-3 text-xs text-gray-400 font-medium flex-wrap">
              <div className="flex items-center gap-1.5 bg-black/40 px-2 py-1 rounded border border-white/5">
                <Crown size={11} className="text-gold-500" />
                {room.clan && <span className="font-mono font-bold" style={{ color: g?.color }}>[{room.clan}]</span>}
                <span className="text-gray-200">{room.host}</span>
                {room.elo > 0 && <span className="text-[9px] text-cyber-blue ml-1 font-mono">{room.elo}</span>}
              </div>
              <div className="flex items-center gap-1 opacity-70"><Map size={11} /> {room.map}</div>
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-lg font-mono font-bold text-white flex items-center gap-1.5 justify-end"><Users size={14} className={room.players === room.max ? 'text-red-400' : 'text-neon-green'} />{room.players}/{room.max}</div>
            <div className="text-[9px] text-gray-500 uppercase font-mono mt-0.5">{isLive ? t('status_playing') : t('status_waiting')}</div>
          </div>
        </div>
        <div className="mt-3 flex justify-between items-end">
          <div className="flex gap-1.5 flex-wrap">{g?.tags.map((tag, i) => <span key={i} className="text-[9px] text-gray-400 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded font-mono">{tag}</span>)}</div>
          {isLive
            ? <button className="flex items-center gap-1.5 px-4 py-2 rounded font-mono text-xs font-bold bg-neon-green/10 text-neon-green border border-neon-green/30 hover:bg-neon-green/20 transition-all"><Eye size={13} /> {t('btn_spectate')}</button>
            : <button onClick={(e) => { e.stopPropagation(); handleCopy(); }} className={`relative overflow-hidden flex items-center gap-1.5 px-4 py-2 rounded font-mono text-xs font-bold transition-all duration-300 ${copied ? 'bg-neon-green/20 text-neon-green border border-neon-green' : 'bg-cyber-blue/10 text-cyber-blue border border-cyber-blue/30 hover:bg-cyber-blue/20 hover:border-cyber-blue'}`}>
                {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? t('btn_copied') : t('btn_copy_ip')}
              </button>
          }
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------
   1. LOBBY VIEW
-------------------------------------------------------- */
const LobbyView = () => {
  const t = useContext(LangContext);
  const [gameFilter, setGameFilter] = useState('all');
  const filtered = gameFilter === 'all' ? ROOMS : ROOMS.filter(r => r.gameId === gameFilter);
  const liveCount = ROOMS.filter(r => r.status === 'playing').length;

  return (
    <div className="animate-in fade-in duration-500">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: t('stat_online'), value: '2,431', icon: Globe, color: 'text-neon-green' },
          { label: t('stat_rooms'), value: ROOMS.length, icon: Monitor, color: 'text-cyber-blue' },
          { label: t('stat_live'), value: liveCount, icon: Radio, color: 'text-red-400' },
          { label: t('stat_spectating'), value: ROOMS.reduce((a, r) => a + r.spectators, 0), icon: Eye, color: 'text-cyber-purple' },
        ].map((s, i) => (
          <div key={i} className="glass-panel p-3 rounded-xl border border-white/5 flex items-center gap-3">
            <s.icon size={18} className={s.color} />
            <div><div className="text-lg font-mono font-bold text-white">{s.value}</div><div className="text-[9px] text-gray-500 uppercase tracking-wider">{s.label}</div></div>
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        <div className="flex-1 glass-panel p-4 rounded-xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Target size={120} /></div>
          <h3 className="text-xs font-bold text-white mb-3 flex items-center gap-2"><Zap size={14} className="text-gold-500" /> {t('bounties_title')}</h3>
          <div className="space-y-2 relative z-10">
            <div className="flex justify-between items-center bg-black/40 p-2.5 rounded-lg border border-white/5">
              <div><span className="text-sm text-gray-200">在《世紀帝國》中建立 1 次房間</span><span className="text-[9px] text-cyber-blue font-mono ml-2">+500 EXP</span></div>
              <span className="text-[10px] font-mono bg-white/10 px-2 py-0.5 rounded text-white">0/1</span>
            </div>
            <div className="flex justify-between items-center bg-black/40 p-2.5 rounded-lg border border-neon-green/30">
              <div><span className="text-sm text-gray-200 line-through opacity-50">獲得隊友的 2 個讚</span><span className="text-[9px] text-neon-green font-mono ml-2">DONE</span></div>
              <span className="text-[10px] font-mono bg-neon-green/20 border border-neon-green px-2 py-0.5 rounded text-neon-green flex items-center gap-1"><Check size={10} /></span>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-72 glass-panel border-cyber-purple/20 bg-cyber-purple/5 rounded-xl p-4 flex flex-col justify-center">
          <ShieldAlert className="text-cyber-purple mb-2" size={24} />
          <h4 className="font-bold text-white text-sm mb-1">{t('network_title')}</h4>
          <p className="text-[11px] text-gray-400 leading-relaxed mb-3">{t('network_desc')}</p>
          <button className="text-[9px] font-mono border border-cyber-purple text-cyber-purple hover:bg-cyber-purple/20 px-3 py-1.5 rounded uppercase font-bold self-start transition-colors flex items-center gap-1"><Download size={10} /> {t('btn_vlan')}</button>
        </div>
      </div>

      <SectionTitle icon={Swords} count="LIVE" action={<button className="bg-white text-obsidian-900 hover:bg-gray-200 px-5 py-2.5 rounded font-bold text-sm flex items-center gap-2"><Radio size={14} /> {t('btn_new_room')}</button>}>
        {t('title_lobby')}
      </SectionTitle>

      <div className="flex gap-2 mb-5 overflow-x-auto pb-2 scrollbar-hide">
        <button onClick={() => setGameFilter('all')} className={`px-4 py-2 rounded-full text-[11px] font-bold border whitespace-nowrap transition-all ${gameFilter === 'all' ? 'bg-white/10 text-white border-white/20' : 'bg-transparent text-gray-400 border-transparent hover:bg-white/5'}`}>{t('filter_all')}</button>
        {GAMES.map(g => (
          <button key={g.id} onClick={() => setGameFilter(g.id)} className={`px-4 py-2 rounded-full text-[11px] font-bold border whitespace-nowrap transition-all ${gameFilter === g.id ? 'bg-white/10 text-white border-white/20' : 'bg-transparent text-gray-400 border-transparent hover:bg-white/5'}`}>{g.short}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3">
        {filtered.map(r => <RoomCard key={r.id} room={r} />)}
      </div>
    </div>
  );
};

/* --------------------------------------------------------
   2. GAME HUB VIEW
-------------------------------------------------------- */
const GameHubView = () => {
  const t = useContext(LangContext);
  return (
  <div className="animate-in fade-in duration-500">
    <SectionTitle icon={Gamepad2}>{t('title_hub')}</SectionTitle>
    <p className="text-sm text-gray-400 mb-8 -mt-4">{t('desc_hub')}</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {GAMES.map(g => {
        const roomCount = ROOMS.filter(r => r.gameId === g.id).length;
        const liveCount = ROOMS.filter(r => r.gameId === g.id && r.status === 'playing').length;
        return (
          <div key={g.id} className="glass-panel rounded-xl overflow-hidden group cursor-pointer border border-white/5 hover:border-white/20 transition-all hover:shadow-lg">
            <div className="relative h-40 overflow-hidden">
              <img src={g.img} alt={g.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-obsidian-900/50 to-transparent" />
              <div className="absolute top-3 right-3 flex gap-1.5">
                {g.tags.map((tag, i) => <span key={i} className="text-[9px] font-mono bg-black/60 text-white/70 px-1.5 py-0.5 rounded backdrop-blur-sm">{tag}</span>)}
              </div>
              <div className="absolute bottom-3 left-4 z-10">
                <div className="text-[10px] font-mono uppercase tracking-widest mb-1" style={{ color: g.color }}>{g.type}</div>
                <h3 className="text-lg font-bold text-white">{g.name}</h3>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between border-t border-white/5">
              <div className="flex gap-4 text-xs text-gray-400">
                <span className="flex items-center gap-1"><Monitor size={12} /> {roomCount}</span>
                {liveCount > 0 && <span className="flex items-center gap-1 text-neon-green"><Radio size={12} /> {liveCount}</span>}
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded font-mono`} style={{ background: g.color + '20', color: g.color, border: `1px solid ${g.color}40` }}>Tier {g.tier}</span>
            </div>
          </div>
        );
      })}
    </div>
  </div>
)};

/* --------------------------------------------------------
   3. CLAN WARS VIEW
-------------------------------------------------------- */
const ClanView = () => {
  const t = useContext(LangContext);
  return (
  <div className="animate-in fade-in duration-500">
    <div className="flex flex-col md:flex-row gap-6 mb-8">
      <div className="w-40 h-40 shrink-0 relative flex items-center justify-center">
        <div className="absolute inset-0 bg-gold-500 rounded-full blur-[50px] opacity-20" />
        <img src="/shield.png" alt="Guild Shield" className="relative z-10 w-full object-contain filter drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]" />
      </div>
      <div className="flex flex-col justify-center">
        <div className="text-[10px] font-mono text-gold-500 tracking-[0.2em] mb-2 font-bold bg-gold-500/10 self-start px-2 py-1 rounded border border-gold-500/20">SEASON 12 LEADERBOARD</div>
        <h2 className="text-3xl font-bold text-white mb-3 tracking-tight">{t('title_clan')}</h2>
        <p className="text-sm text-gray-400 max-w-xl leading-relaxed">{t('desc_clan')}</p>
        <div className="mt-4 flex gap-3">
          <button className="bg-gold-500 text-obsidian-900 font-bold text-sm px-5 py-2 rounded hover:bg-yellow-400 shadow-[0_0_12px_rgba(232,185,35,0.4)]">{t('btn_create_clan')}</button>
          <button className="bg-transparent border border-white/20 text-white font-bold text-sm px-5 py-2 rounded hover:bg-white/5">{t('btn_join_clan')}</button>
        </div>
      </div>
    </div>

    <div className="glass-panel border-white/10 rounded-xl overflow-hidden">
      <div className="grid grid-cols-12 gap-3 border-b border-white/5 bg-black/40 p-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
        <div className="col-span-1 text-center">#</div><div className="col-span-3">{t('col_clan')}</div><div className="col-span-2">{t('col_leader')}</div><div className="col-span-2">{t('col_members')}</div><div className="col-span-2 text-right">{t('col_winrate')}</div><div className="col-span-2 text-right">{t('col_gp')}</div>
      </div>
      {CLANS.map((c, i) => (
        <div key={i} className={`grid grid-cols-12 gap-3 p-3 border-b border-white/5 items-center hover:bg-white/5 transition-colors ${i === 0 ? 'bg-gold-500/5' : ''}`}>
          <div className={`col-span-1 text-center font-mono text-base font-bold ${c.color}`}>{i === 0 ? <Crown className="mx-auto" size={18} /> : `#${c.rank}`}</div>
          <div className="col-span-3 flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-black flex items-center justify-center border border-white/10 font-mono text-[9px] font-bold text-white">[{c.tag}]</div>
            <span className={`font-bold text-sm ${i === 0 ? 'text-gold-500' : 'text-white'}`}>{c.name}</span>
          </div>
          <div className="col-span-2 text-sm text-gray-300">{c.owner}</div>
          <div className="col-span-2 text-sm text-gray-400 font-mono">{c.members}</div>
          <div className="col-span-2 text-right font-mono text-sm text-cyber-blue">{c.win}</div>
          <div className="col-span-2 text-right font-mono text-sm font-bold text-white">{c.pts.toLocaleString()} <span className="text-[9px] text-gray-500">GP</span></div>
        </div>
      ))}
    </div>
  </div>
)};

/* --------------------------------------------------------
   4. LADDER VIEW
-------------------------------------------------------- */
const LadderView = () => {
  const t = useContext(LangContext);
  return (
  <div className="animate-in fade-in duration-500">
    <SectionTitle icon={TrendingUp}>{t('title_ladder')}</SectionTitle>
    <p className="text-sm text-gray-400 mb-6 -mt-4">{t('desc_ladder')}</p>
    <div className="glass-panel rounded-xl overflow-hidden border border-white/10">
      <div className="grid grid-cols-12 gap-3 bg-black/40 p-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider border-b border-white/5">
        <div className="col-span-1 text-center">#</div><div className="col-span-3">{t('col_player')}</div><div className="col-span-2">{t('col_game')}</div><div className="col-span-1 text-center">{t('col_elo')}</div><div className="col-span-2 text-center">{t('col_wl')}</div><div className="col-span-1 text-center">{t('col_winrate')}</div><div className="col-span-2 text-center">{t('col_streak')}</div>
      </div>
      {LADDER.map((p, i) => {
        const winRate = Math.round(p.wins / (p.wins + p.losses) * 100);
        const isWin = p.streak.startsWith('W');
        return (
          <div key={i} className={`grid grid-cols-12 gap-3 p-3 border-b border-white/5 items-center hover:bg-white/5 transition-colors ${i < 3 ? 'bg-gold-500/5' : ''}`}>
            <div className={`col-span-1 text-center font-mono text-base font-bold ${i === 0 ? 'text-gold-500' : i === 1 ? 'text-gray-300' : i === 2 ? 'text-amber-600' : 'text-white'}`}>{i < 3 ? <Crown className="mx-auto" size={16} /> : `#${p.rank}`}</div>
            <div className="col-span-3 flex items-center gap-2">
              <span className="font-bold text-white text-sm">{p.clan && <span className="text-cyber-blue font-mono mr-1">[{p.clan}]</span>}{p.name}</span>
            </div>
            <div className="col-span-2"><GameBadge gameId={p.game} /></div>
            <div className="col-span-1 text-center font-mono text-sm font-bold text-cyber-blue">{p.elo}</div>
            <div className="col-span-2 text-center font-mono text-sm text-gray-300"><span className="text-neon-green">{p.wins}</span> / <span className="text-red-400">{p.losses}</span></div>
            <div className="col-span-1 text-center font-mono text-sm text-white">{winRate}%</div>
            <div className="col-span-2 text-center">
              <span className={`text-[10px] font-mono font-bold px-2 py-1 rounded ${isWin ? 'bg-neon-green/20 text-neon-green border border-neon-green/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                {isWin ? <ArrowUp size={10} className="inline mr-0.5" /> : <ArrowDown size={10} className="inline mr-0.5" />}{p.streak}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  </div>
)};

/* --------------------------------------------------------
   5. TOURNAMENT VIEW
-------------------------------------------------------- */
const TournamentView = () => {
  const t = useContext(LangContext);
  return (
  <div className="animate-in fade-in duration-500">
    <SectionTitle icon={Trophy}>{t('title_tourneys')}</SectionTitle>
    <p className="text-sm text-gray-400 mb-6 -mt-4">{t('desc_tourneys')}</p>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {TOURNAMENTS.map(tour => {
        const g = GAMES.find(x => x.id === tour.game);
        const statusColor = tour.status === 'Registration' ? 'text-neon-green' : tour.status === 'In Progress' ? 'text-gold-500' : 'text-cyber-blue';
        return (
          <div key={tour.id} className="glass-panel rounded-xl overflow-hidden border border-white/5 hover:border-white/20 transition-all group">
            <div className="relative h-36 overflow-hidden">
              <img src={tour.img} alt={tour.name} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-obsidian-900/30 to-transparent" />
              <div className="absolute top-3 right-3"><span className={`text-[10px] font-mono font-bold px-2 py-1 rounded bg-black/60 backdrop-blur-sm ${statusColor}`}>{tour.status.toUpperCase()}</span></div>
              <div className="absolute bottom-4 left-4"><h3 className="text-lg font-bold text-white">{tour.name}</h3></div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex justify-between text-sm text-gray-300">
                <div className="flex items-center gap-2"><Calendar size={13} /> {tour.startDate}</div>
                <div className="flex items-center gap-2"><Users size={13} /> {tour.participants}/{tour.max}</div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gold-500"><Award size={14} /> {tour.prize}</div>
              <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden"><div className="bg-cyber-blue h-full shadow-[0_0_8px_rgba(0,240,255,0.8)]" style={{ width: `${(tour.participants / tour.max) * 100}%` }} /></div>
              <button className={`w-full py-2.5 rounded font-bold text-sm transition-all ${tour.status === 'Registration' ? 'bg-white text-obsidian-900 hover:bg-gray-200' : 'bg-white/10 text-gray-400 cursor-not-allowed'}`}>
                {tour.status === 'Registration' ? t('btn_register') : tour.status === 'In Progress' ? t('btn_bracket') : t('btn_coming')}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  </div>
)};

/* --------------------------------------------------------
   6. ACADEMY VIEW
-------------------------------------------------------- */
const AcademyView = () => {
  const t = useContext(LangContext);
  return (
  <div className="animate-in fade-in duration-500">
    <div className="relative h-52 rounded-xl overflow-hidden mb-8 shadow-[0_0_25px_rgba(138,43,226,0.3)] group border border-cyber-purple/30">
      <img src="/banner.png" alt="Academy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 to-transparent" /><div className="absolute inset-0 bg-cyber-purple/20" />
      <div className="absolute bottom-6 left-6"><h2 className="text-2xl font-bold text-white mb-1 text-glow">{t('title_academy')}</h2><p className="text-gray-300 max-w-lg text-sm">{t('desc_academy')}</p></div>
    </div>
    <div className="flex items-center justify-between mb-5"><h3 className="text-lg font-bold text-white">{t('title_featured')}</h3><div className="flex gap-2">{GAMES.slice(0, 4).map(g => <button key={g.id} className="bg-white/10 text-white text-[10px] px-3 py-1 rounded hover:bg-white/20">{g.short}</button>)}</div></div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {[
        { title: '世紀帝國 II：2026 最新封建黑快攻萬用流程', author: 'Viper', views: '12K', game: 'aoe2', dur: '14:20' },
        { title: 'StarCraft ZvP 蜘蛛礦戰術全解析', author: 'Serral', views: '8.5K', game: 'sc', dur: '22:10' },
        { title: 'CS 1.6 de_dust2 A Site 煙霧彈完全指南', author: 'NaVi', views: '15K', game: 'cs16', dur: '11:05' },
        { title: 'WC3 DotA 新手英雄推薦 TOP 10', author: 'MoonFan', views: '6K', game: 'wc3', dur: '18:30' },
        { title: 'Diablo II 地獄難度速刷攻略 2026', author: 'MrLlama', views: '9K', game: 'd2r', dur: '25:40' },
        { title: '紅色警戒 2 蘇聯坦克流 Rush 教學', author: 'ZhiTong', views: '3K', game: 'ra2', dur: '16:55' },
      ].map((v, i) => {
        const g = GAMES.find(x => x.id === v.game);
        return (
          <div key={i} className="glass-panel rounded-xl overflow-hidden group cursor-pointer border border-white/5 hover:border-cyber-blue/30 shadow-lg">
            <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
              <img src={g?.img} className="w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity" alt="Thumb" />
              <PlayCircle size={42} className="absolute text-white opacity-80 group-hover:scale-110 group-hover:text-cyber-blue transition-all" />
              <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold">{v.dur}</div>
            </div>
            <div className="p-3">
              <h4 className="text-sm font-bold text-white mb-1 line-clamp-2">{v.title}</h4>
              <p className="text-xs text-gray-400 mb-2">{v.author} | {v.views} {t('label_views')}</p>
              <GameBadge gameId={v.game} />
            </div>
          </div>
        );
      })}
    </div>
  </div>
)};

/* --------------------------------------------------------
   7. FORUM VIEW
-------------------------------------------------------- */
const ForumView = () => {
  const t = useContext(LangContext);
  return (
  <div className="animate-in fade-in duration-500">
    <SectionTitle icon={MessageSquare} action={<button className="bg-white text-obsidian-900 hover:bg-gray-200 px-5 py-2 rounded font-bold text-sm flex items-center gap-2"><Send size={14} /> {t('btn_new_post')}</button>}>{t('title_forum')}</SectionTitle>
    <div className="glass-panel rounded-xl overflow-hidden border border-white/10">
      {FORUM_POSTS.map((p, i) => (
        <div key={p.id} className={`p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer flex gap-4 items-start ${p.pinned ? 'bg-gold-500/5' : ''}`}>
          {p.pinned && <Pin size={14} className="text-gold-500 shrink-0 mt-1" />}
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-white mb-1.5 line-clamp-1">{p.title}</h4>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-[11px] text-gray-400">{p.clan ? `[${p.clan}] ` : ''}{p.author}</span>
              <span className="text-[10px] text-gray-500">{p.time}</span>
              {p.game && <GameBadge gameId={p.game} />}
              {p.tags.map((tag, j) => <span key={j} className="text-[9px] text-gray-400 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded font-mono">{tag}</span>)}
            </div>
          </div>
          <div className="flex gap-5 text-[11px] text-gray-400 shrink-0 font-mono">
            <span className="flex items-center gap-1"><MessageSquare size={12} /> {p.replies}</span>
            <span className="flex items-center gap-1"><Eye size={12} /> {p.views}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
)};

/* --------------------------------------------------------
   8. PROFILE VIEW
-------------------------------------------------------- */
const ProfileView = () => {
  const t = useContext(LangContext);
  return (
  <div className="animate-in fade-in duration-500">
    <div className="glass-panel rounded-xl p-6 mb-6 border border-white/5 flex flex-col md:flex-row gap-6">
      <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-cyber-blue/50 shrink-0 relative shadow-[0_0_15px_rgba(0,240,255,0.3)]">
        <img src="/aoe.png" className="w-full h-full object-cover" alt="avatar" /><div className="absolute inset-0 border border-white/10 rounded-xl" />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <h2 className="text-2xl font-bold text-white">[FAZe] Commander K</h2>
          <span className="text-[10px] font-mono bg-gold-500/20 text-gold-500 border border-gold-500/30 px-2 py-0.5 rounded font-bold">LEGENDARY</span>
        </div>
        <div className="text-sm text-gray-400 mb-3">{t('level')} 42 MAGE — 台灣 — 2024</div>
        <div className="h-2 w-full max-w-sm bg-white/10 rounded-full overflow-hidden relative mb-1"><div className="absolute inset-y-0 left-0 bg-cyber-blue w-3/4 shadow-[0_0_10px_rgba(0,240,255,1)]" /></div>
        <div className="text-[10px] text-gray-500 font-mono">18,500 / 25,000 {t('exp_to_next')} 43</div>
      </div>
      <div className="grid grid-cols-3 gap-4 text-center shrink-0">
        {[{ v: '342', l: t('stat_wins'), c: 'text-neon-green' }, { v: '88', l: t('stat_losses'), c: 'text-red-400' }, { v: '79.5%', l: t('col_winrate'), c: 'text-cyber-blue' }].map((s, i) => (
          <div key={i}><div className={`text-xl font-mono font-bold ${s.c}`}>{s.v}</div><div className="text-[9px] text-gray-500 uppercase">{s.l}</div></div>
        ))}
      </div>
    </div>

    <SectionTitle icon={Award}>{t('title_achievements')}</SectionTitle>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
      {ACHIEVEMENTS.map(a => (
        <div key={a.id} className={`glass-panel p-4 rounded-xl border flex items-center gap-4 transition-all ${a.done ? 'border-gold-500/30 bg-gold-500/5' : 'border-white/5'}`}>
          <div className="w-12 h-12 rounded-lg overflow-hidden border border-white/10 shrink-0"><img src={a.icon} className="w-full h-full object-cover" alt="" /></div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <h4 className="text-sm font-bold text-white truncate">{a.name}</h4>
              <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded" style={{ background: a.color + '20', color: a.color, border: `1px solid ${a.color}40` }}>{a.rarity}</span>
            </div>
            <p className="text-[11px] text-gray-400 mb-2">{a.desc}</p>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all" style={{ width: `${(a.progress / a.total) * 100}%`, background: a.done ? '#e8b923' : a.color, boxShadow: `0 0 8px ${a.color}` }} />
            </div>
            <div className="text-[9px] text-gray-500 font-mono mt-1">{a.progress}/{a.total}</div>
          </div>
          {a.done && <Star size={20} className="text-gold-500 shrink-0" fill="#e8b923" />}
        </div>
      ))}
    </div>
  </div>
)};

/* --------------------------------------------------------
   9. LIVE CHAT PANEL
-------------------------------------------------------- */
const ChatPanel = ({ show, onToggle }) => {
  const t = useContext(LangContext);
  const [msg, setMsg] = useState('');
  if (!show) return null;
  return (
    <div className="fixed bottom-0 right-0 w-80 h-[480px] glass-panel border border-white/10 rounded-tl-xl z-50 flex flex-col shadow-[0_0_30px_rgba(0,0,0,0.5)]">
      <div className="p-3 border-b border-white/5 flex items-center justify-between shrink-0">
        <h4 className="text-sm font-bold text-white flex items-center gap-2"><Hash size={14} className="text-cyber-blue" /> {t('title_chat')}</h4>
        <button onClick={onToggle} className="text-gray-400 hover:text-white text-xs">✕</button>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar-hide">
        {CHAT_MESSAGES.map(m => (
          <div key={m.id} className={m.system ? 'bg-cyber-purple/10 border border-cyber-purple/20 p-2 rounded text-[11px] text-cyber-purple font-medium' : 'flex gap-2'}>
            {!m.system && <>
              <div className="w-7 h-7 rounded overflow-hidden border border-white/10 shrink-0"><img src={m.avatar} className="w-full h-full object-cover" alt="" /></div>
              <div>
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-[11px] font-bold text-white">{m.clan && <span className="text-cyber-blue">[{m.clan}] </span>}{m.user}</span>
                  <span className="text-[9px] text-gray-600">{m.time}</span>
                </div>
                <p className="text-[12px] text-gray-300 leading-relaxed">{m.msg}</p>
              </div>
            </>}
            {m.system && m.msg}
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-white/5 shrink-0">
        <div className="flex gap-2">
          <input value={msg} onChange={e => setMsg(e.target.value)} placeholder={t('placeholder_msg')} className="flex-1 bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-cyber-blue/50 outline-none" />
          <button className="bg-cyber-blue text-obsidian-900 px-3 py-2 rounded font-bold hover:bg-cyan-300 transition-colors"><Send size={14} /></button>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------
   MAIN APP LAYOUT
-------------------------------------------------------- */
export default function App() {
  const [activeTab, setActiveTab] = useState('lobby');
  const [chatOpen, setChatOpen] = useState(false);
  const [lang, setLang] = useState('zh');

  // Translation helper
  const t = (key) => i18n[lang][key] || key;

  const TABS = [
    { id: 'lobby', label: t('nav_lobby'), icon: Home, color: 'text-cyber-blue' },
    { id: 'games', label: t('nav_games'), icon: Gamepad2, color: 'text-neon-green' },
    { id: 'clan', label: t('nav_clan'), icon: Shield, color: 'text-gold-500' },
    { id: 'ladder', label: t('nav_ladder'), icon: TrendingUp, color: 'text-cyber-blue' },
    { id: 'tournament', label: t('nav_tournaments'), icon: Trophy, color: 'text-cyber-purple' },
    { id: 'academy', label: t('nav_academy'), icon: Presentation, color: 'text-cyber-purple' },
    { id: 'forum', label: t('nav_forum'), icon: MessageSquare, color: 'text-white' },
    { id: 'profile', label: t('nav_profile'), icon: User, color: 'text-white' },
  ];

  const toggleLang = () => setLang(lang === 'zh' ? 'en' : 'zh');

  return (
    <LangContext.Provider value={t}>
      <div className="min-h-screen text-gray-200 relative flex flex-col md:flex-row font-sans">
        <div className="pointer-events-none fixed inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay z-0" />

        {/* Sidebar */}
        <aside className="w-full md:w-56 border-b md:border-b-0 md:border-r border-white/5 bg-obsidian-900/60 backdrop-blur-xl shrink-0 flex flex-col sticky top-0 md:h-screen z-40 relative">
          <div className="flex items-center justify-between p-5 border-b border-white/10">
            <div className="flex items-center gap-2.5 cursor-pointer group">
              <div className="h-9 w-9 rounded-lg flex items-center justify-center relative shadow-[0_0_12px_rgba(0,240,255,0.4)] group-hover:scale-105 transition-transform border border-cyber-blue/30 overflow-hidden bg-obsidian-900">
                <div className="absolute inset-0 bg-cyber-blue rounded-lg blur-md opacity-30" />
                <img src="/logo.png" alt="Logo" className="w-full h-full object-cover relative z-10 p-0.5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white flex flex-col leading-none uppercase">
                KIKI GAME <span className="text-[8px] text-cyber-blue tracking-widest font-mono font-medium mt-0.5">NETWORK V3</span>
              </span>
            </div>
            {/* Lang Toggle */}
            <button onClick={toggleLang} className="text-gray-400 hover:text-white flex items-center gap-1 transition-colors group">
              <Languages size={14} className="group-hover:text-cyber-blue" />
              <span className="text-[9px] font-bold font-mono group-hover:text-cyber-blue">{t('lang_toggle')}</span>
            </button>
          </div>

          <nav className="flex-1 p-3 flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible scrollbar-hide">
            {TABS.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg font-medium transition-all whitespace-nowrap text-sm
                ${activeTab === tab.id ? 'bg-white/10 text-white border border-white/5' : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'}`}>
                <tab.icon size={16} className={activeTab === tab.id ? tab.color : ''} />
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            ))}
          </nav>

          {/* User Mini */}
          <div className="p-4 border-t border-white/5 hidden md:block mt-auto">
            <div className="flex items-center gap-2.5 bg-black/40 p-2.5 rounded-lg border border-white/10">
              <div className="w-9 h-9 rounded-lg overflow-hidden border border-cyber-blue/50 relative shrink-0"><img src="/aoe.png" className="w-full h-full object-cover" alt="avatar" /></div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-bold text-white truncate">[FAZe] Cmdr K</div>
                <div className="text-[8px] text-cyber-blue font-mono tracking-wider">LV.42 MAGE</div>
                <div className="h-1 w-full bg-white/10 rounded-full mt-1.5 overflow-hidden"><div className="h-full bg-cyber-blue w-3/4 shadow-[0_0_8px_rgba(0,240,255,1)]" /></div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 w-full max-w-5xl mx-auto px-5 py-8 md:py-10 relative z-10 min-h-screen pb-20">
          {activeTab === 'lobby' && <LobbyView />}
          {activeTab === 'games' && <GameHubView />}
          {activeTab === 'clan' && <ClanView />}
          {activeTab === 'ladder' && <LadderView />}
          {activeTab === 'tournament' && <TournamentView />}
          {activeTab === 'academy' && <AcademyView />}
          {activeTab === 'forum' && <ForumView />}
          {activeTab === 'profile' && <ProfileView />}
        </main>

        {/* Chat Toggle */}
        <button onClick={() => setChatOpen(!chatOpen)} className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all ${chatOpen ? 'bg-red-500 hover:bg-red-600' : 'bg-cyber-blue hover:bg-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.5)]'}`}>
          {chatOpen ? <span className="text-white font-bold">✕</span> : <MessageSquare size={20} className="text-obsidian-900" />}
        </button>
        <ChatPanel show={chatOpen} onToggle={() => setChatOpen(false)} />

        <style>{`
          @keyframes scan { from { transform: translateX(-100%) skewX(-15deg); } to { transform: translateX(200%) skewX(-15deg); } }
          .scrollbar-hide::-webkit-scrollbar { display: none; }
        `}</style>
      </div>
    </LangContext.Provider>
  );
}
