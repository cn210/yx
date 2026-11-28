/**
 * main.js — 入口
 *
 * URL 参数：
 *   ?quality=low|medium|high   画质档位（手机默认 medium，桌面默认 high）
 *   ?touch=1|0                 强制开启/关闭触屏界面（便于桌面调试手机布局）
 *   ?debug=1                   启动后自动打开 F1 诊断面板
 */
import { Game } from './game/Game.js';
import { isTouchDevice } from './game/TouchControls.js';

const params = new URLSearchParams(location.search);
const isTouch = params.get('touch') === '1' || (params.get('touch') !== '0' && isTouchDevice());
const quality = params.get('quality') ?? (isTouch ? 'medium' : 'high');

if (isTouch) document.body.classList.add('touch-ui');

const canvas = document.getElementById('viewport');
const game = new Game(canvas, quality, { touchMode: isTouch });

game
  .init()
  .then(() => {
    if (params.get('debug') === '1') game.debugPanel.toggle();
    console.info('%c OUTPOST 07 — ready', 'color:#5de3ff;font-weight:bold');
  })
  .catch((err) => {
    console.error('[Game] 启动失败', err);
    const status = document.getElementById('load-status');
    if (status) status.textContent = `ERROR: ${err.message}`;
  });
