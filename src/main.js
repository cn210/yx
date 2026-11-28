/**
 * main.js — 入口
 * 读取 URL 参数（?quality=low|medium|high&debug=1），启动游戏。
 */
import { Game } from './game/Game.js';

const params = new URLSearchParams(location.search);
const quality = params.get('quality') ?? 'high';

const canvas = document.getElementById('viewport');
const game = new Game(canvas, quality);

game.init().then(() => {
  if (params.get('debug') === '1') {
    game.debugPanel.toggle();
  }
  console.info('%c OUTPOST 07 — Stage 1 ready', 'color:#5de3ff;font-weight:bold');
}).catch((err) => {
  console.error('[Game] 启动失败', err);
  const status = document.getElementById('load-status');
  if (status) status.textContent = `ERROR: ${err.message}`;
});
