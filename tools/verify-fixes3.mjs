import fs from 'node:fs'; const r=f=>fs.readFileSync(f,'utf8');
let p=0,f=0; const ck=(n,c)=>{console.log(`${c?'PASS':'FAIL'}  ${n}`);c?p++:f++};
const level=r('src/world/LevelBuilder.js'), shot=r('src/game/ShotSystem.js'), game=r('src/game/Game.js'),
vm=r('src/game/WeaponViewmodel.js'), html=r('index.html'), hud=r('src/ui/HUD.js'), enemy=r('src/game/EnemySystem.js');
ck('墙: 金属边框梁科技感(无实心芯)', level.includes('WallFrame') && !level.includes('WallCore') && level.includes('_wallGlowMat'));
ck('子弹: 枪口坐标转换到主世界', shot.includes('getMuzzleWorld(_muzzle).add(_origin)'));
ck('稳定: render 崩溃自愈+防死循环', game.includes('outpost-recover-at') && game.includes('recover-overlay'));
ck('稳定: forceContextRestore 尝试', game.includes('forceContextRestore'));
ck('UI: 弹药在顶部 hud-top 内', html.indexOf('ammo-block') > html.indexOf('hud-top') && html.indexOf('ammo-block') < html.indexOf('damage-layer'));
ck('UI: 任务面板(剩余敌人/击杀)', html.includes('hud-objective') && hud.includes('syncObjective'));
ck('UI: 按钮带文字标签', html.includes('tbtn-label'));
ck('换弹: 视图模型换弹动画', vm.includes('reload(duration') && vm.includes('reloadDip') && game.includes('this.weapon.reload?.'));
ck('打击感: 命中顿帧', game.includes('_hitStop') && game.includes('dt *= 0.08'));
ck('打击感: 震动反馈', game.includes('navigator.vibrate'));
ck('打击感: 击退增强', enemy.includes('part === \'head\' ? 3.2 : 2.3'));
ck('打击感: onHitConfirm 回调链', shot.includes('onHitConfirm') && game.includes('onHitConfirm'));
console.log(`\n${p}/${p+f} 通过`); process.exit(f?1:0);
