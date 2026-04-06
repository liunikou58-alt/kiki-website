// ==========================================
// KIKI GAME V3 - Central Data Store
// ==========================================

export const GAMES = [
  { id: 'aoe2', name: 'Age of Empires II', short: 'AOE II', type: 'RTS', img: '/aoe.png', color: '#e8b923', tags: ['TCP/IP','LAN'], tier: 1 },
  { id: 'sc', name: 'StarCraft: Remastered', short: 'SC:R', type: 'RTS', img: '/sc.png', color: '#00f0ff', tags: ['TCP/IP','LAN'], tier: 1 },
  { id: 'wc3', name: 'Warcraft III: TFT', short: 'WC3', type: 'RTS/MOBA', img: '/wc3.png', color: '#39ff14', tags: ['LAN','Custom Maps'], tier: 1 },
  { id: 'cs16', name: 'Counter-Strike 1.6', short: 'CS 1.6', type: 'FPS', img: '/cs.png', color: '#ff6b35', tags: ['TCP/IP','LAN'], tier: 1 },
  { id: 'd2r', name: 'Diablo II: Resurrected', short: 'D2R', type: 'ARPG', img: '/d2.png', color: '#dc2626', tags: ['TCP/IP','Online'], tier: 1 },
  { id: 'ra2', name: 'Red Alert 2', short: 'RA2', type: 'RTS', img: '/ra2.png', color: '#ef4444', tags: ['LAN','VLAN Required'], tier: 2 },
  { id: 'halo', name: 'Halo: Combat Evolved', short: 'Halo CE', type: 'FPS', img: '/halo.png', color: '#22c55e', tags: ['LAN'], tier: 2 },
];

export const ROOMS = [
  { id: 1, gameId: 'aoe2', title: '3v3 黑森林 禁快攻 (新手友善)', host: 'DarkKnight_99', clan: 'FAZe', map: 'Black Forest', players: 5, max: 6, ip: '211.75.123.44:47624', ranked: false, elo: 1420, spectators: 3, status: 'waiting' },
  { id: 2, gameId: 'sc', title: 'BGH 3v3 打噴嚏就踢 (高分局)', host: 'ZergKing', clan: 'GG', map: 'Big Game Hunters', players: 4, max: 6, ip: '122.116.45.188:6112', ranked: true, elo: 1780, spectators: 12, status: 'waiting' },
  { id: 3, gameId: 'wc3', title: 'Dota Allstars 5v5 -ap 只限中手', host: 'MoonFan', clan: null, map: 'DotA v6.83', players: 8, max: 10, ip: '114.34.11.202:6112', ranked: true, elo: 1550, spectators: 24, status: 'playing' },
  { id: 4, gameId: 'cs16', title: 'de_dust2 5v5 刀戰禁AWP', host: 'HeadShotKing', clan: 'NiP', map: 'de_dust2', players: 10, max: 10, ip: '220.130.22.15:27015', ranked: true, elo: 1650, spectators: 8, status: 'playing' },
  { id: 5, gameId: 'aoe2', title: '1v1 阿拉伯 單挑 輸了不准跑', host: 'ViperFanBoy', clan: 'RTS', map: 'Arabia', players: 1, max: 2, ip: '61.222.10.8:47624', ranked: true, elo: 1890, spectators: 0, status: 'waiting' },
  { id: 6, gameId: 'd2r', title: 'Hell Baal Runs 衝等團免費帶', host: 'SoloBarb', clan: null, map: 'Act V Hell', players: 3, max: 8, ip: '140.112.5.66:4000', ranked: false, elo: 0, spectators: 0, status: 'waiting' },
  { id: 7, gameId: 'ra2', title: '蘇聯 vs 盟軍 4v4 大地圖', host: 'TeslaTrooper', clan: 'USSR', map: 'Midtown Madness', players: 6, max: 8, ip: '10.147.20.5:1234', ranked: false, elo: 0, spectators: 2, status: 'waiting' },
  { id: 8, gameId: 'halo', title: 'Blood Gulch CTF 旗搶到爆', host: 'MasterChief117', clan: null, map: 'Blood Gulch', players: 12, max: 16, ip: '192.168.1.100:2302', ranked: false, elo: 0, spectators: 5, status: 'playing' },
];

export const CLANS = [
  { rank: 1, name: 'FAZe Clan', tag: 'FAZe', owner: 'Commander K', members: 48, win: '78%', pts: 12450, color: 'text-gold-500', games: ['aoe2','sc'] },
  { rank: 2, name: 'Zerg Swarm', tag: 'GG', owner: 'ZergKing', members: 32, win: '65%', pts: 9820, color: 'text-gray-300', games: ['sc','wc3'] },
  { rank: 3, name: 'RTS Lords', tag: 'RTS', owner: 'ViperFanBoy', members: 27, win: '62%', pts: 8110, color: 'text-amber-700', games: ['aoe2'] },
  { rank: 4, name: 'Night Patrol', tag: 'NiP', owner: 'HeadShotKing', members: 55, win: '71%', pts: 7200, color: 'text-white', games: ['cs16','halo'] },
  { rank: 5, name: 'Soviet Union', tag: 'USSR', owner: 'TeslaTrooper', members: 15, win: '45%', pts: 4300, color: 'text-white', games: ['ra2'] },
];

export const LADDER = [
  { rank: 1, name: 'Commander K', clan: 'FAZe', elo: 2150, wins: 342, losses: 88, streak: 'W12', game: 'aoe2' },
  { rank: 2, name: 'ZergKing', clan: 'GG', elo: 2080, wins: 280, losses: 102, streak: 'W5', game: 'sc' },
  { rank: 3, name: 'ViperFanBoy', clan: 'RTS', elo: 1980, wins: 198, losses: 77, streak: 'L1', game: 'aoe2' },
  { rank: 4, name: 'HeadShotKing', clan: 'NiP', elo: 1920, wins: 410, losses: 190, streak: 'W3', game: 'cs16' },
  { rank: 5, name: 'MoonFan', clan: null, elo: 1870, wins: 156, losses: 82, streak: 'W8', game: 'wc3' },
  { rank: 6, name: 'DarkKnight_99', clan: 'FAZe', elo: 1820, wins: 220, losses: 130, streak: 'L2', game: 'aoe2' },
  { rank: 7, name: 'TeslaTrooper', clan: 'USSR', elo: 1750, wins: 95, losses: 60, streak: 'W2', game: 'ra2' },
  { rank: 8, name: 'SoloBarb', clan: null, elo: 1680, wins: 130, losses: 100, streak: 'W1', game: 'd2r' },
];

export const ACHIEVEMENTS = [
  { id: 1, icon: '/aoe.png', name: '黑森林之王', desc: '在黑森林地圖贏得 50 場', progress: 42, total: 50, rarity: 'Epic', color: '#8a2be2' },
  { id: 2, icon: '/sc.png', name: '蟲族霸主', desc: '使用蟲族連勝 10 場', progress: 10, total: 10, rarity: 'Legendary', color: '#e8b923', done: true },
  { id: 3, icon: '/cs.png', name: '一槍斃命', desc: '在 CS 1.6 取得 100 次爆頭', progress: 67, total: 100, rarity: 'Rare', color: '#00f0ff' },
  { id: 4, icon: '/wc3.png', name: 'DotA 宗師', desc: '在 DotA 中取得 MVP 20 次', progress: 8, total: 20, rarity: 'Epic', color: '#39ff14' },
  { id: 5, icon: '/logo.png', name: '社群領袖', desc: '獲得 100 個隊友讚', progress: 100, total: 100, rarity: 'Legendary', color: '#e8b923', done: true },
  { id: 6, icon: '/logo.png', name: '永不放棄', desc: '累計遊戲時數達 500 小時', progress: 312, total: 500, rarity: 'Common', color: '#6b7280' },
];

export const CHAT_MESSAGES = [
  { id: 1, user: 'DarkKnight_99', clan: 'FAZe', msg: '有人要打 3v3 黑森林嗎？我已經開房了', time: '15:22', avatar: '/aoe.png' },
  { id: 2, user: 'ZergKing', clan: 'GG', msg: '剛才那場 BGH 好刺激！ZvP 差點被推掉', time: '15:23', avatar: '/sc.png' },
  { id: 3, user: 'MoonFan', clan: null, msg: 'DotA 房還差 2 個人，快來！', time: '15:24', avatar: '/wc3.png' },
  { id: 4, user: 'HeadShotKing', clan: 'NiP', msg: 'CS 1.6 dust2 房已滿，正在打！下一場約嗎？', time: '15:25', avatar: '/cs.png' },
  { id: 5, user: 'System', clan: null, msg: '[FAZe] Commander K 剛剛在天梯達成了 12 連勝！', time: '15:26', system: true },
  { id: 6, user: 'ViperFanBoy', clan: 'RTS', msg: '1v1 Arabia 有人想挑戰嗎？ELO 1800 以上限定', time: '15:27', avatar: '/aoe.png' },
  { id: 7, user: 'SoloBarb', clan: null, msg: 'D2R Hell Baal 團開跑，免費帶衝等！', time: '15:28', avatar: '/d2.png' },
];

export const FORUM_POSTS = [
  { id: 1, title: '2026 世紀帝國 II 最新 META 分析：哥德人為什麼突然變強了？', author: 'ViperFanBoy', clan: 'RTS', replies: 47, views: 1203, game: 'aoe2', pinned: true, tags: ['META','Guide'], time: '2 小時前' },
  { id: 2, title: 'CS 1.6 de_dust2 煙霧彈全攻略（附圖解）', author: 'HeadShotKing', clan: 'NiP', replies: 23, views: 856, game: 'cs16', pinned: false, tags: ['Guide','Smoke'], time: '5 小時前' },
  { id: 3, title: '新手求助：Radmin VPN 連線一直失敗怎麼辦？', author: 'NewbieGamer', clan: null, replies: 12, views: 445, game: null, pinned: false, tags: ['Help','VLAN'], time: '昨天' },
  { id: 4, title: 'DotA 6.83 版本蟲族英雄強度排行榜', author: 'MoonFan', clan: null, replies: 31, views: 980, game: 'wc3', pinned: false, tags: ['Tier List','DotA'], time: '2 天前' },
  { id: 5, title: '本週精華操作：Commander K 的封建 16 分鐘全滅紀錄', author: 'DarkKnight_99', clan: 'FAZe', replies: 56, views: 2100, game: 'aoe2', pinned: true, tags: ['Highlight','Pro Play'], time: '3 天前' },
];

export const TOURNAMENTS = [
  { id: 1, name: 'KIKI CUP Season 12 - AOE II 1v1', game: 'aoe2', status: 'Registration', participants: 24, max: 32, prize: '榮譽皇冠 + 限定頭框', startDate: '2026/04/15', img: '/aoe.png' },
  { id: 2, name: 'StarCraft Micro Challenge', game: 'sc', status: 'In Progress', participants: 16, max: 16, prize: '傳說級稱號「星際霸主」', startDate: '2026/04/01', img: '/sc.png' },
  { id: 3, name: 'CS 1.6 Retro Showdown 5v5', game: 'cs16', status: 'Upcoming', participants: 8, max: 16, prize: '戰隊專屬徽章', startDate: '2026/04/20', img: '/cs.png' },
];
