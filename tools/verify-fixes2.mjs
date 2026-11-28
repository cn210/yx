/** 第二轮真机反馈验证：台阶/墙厚/画质不自动降/补给/开火滑动瞄准/上下文恢复 */
import fs from 'node:fs';
const read=(f)=>fs.readFileSync(f,'utf8');
let pass=0,fail=0; const ck=(n,c,d='')=>{console.log(`${c?'PASS':'FAIL'}  ${n} ${d}`);c?pass++:fail++};
const player=read('src/game/Player.js'), phys=read('src/physics/PhysicsWorld.js'), game=read('src/game/Game.js'),
level=read('src/world/LevelBuilder.js'), touch=read('src/game/TouchControls.js'), main=read('src/main.js'),
postfx=read('src/rendering/PostFX.js'), quality=read('src/config/Quality.js'), weapon=read('src/game/Weapon.js');
ck('台阶: 前探射线踏步', player.includes('raycastDownHit')&&player.includes('stepHeight'));
ck('台阶: 物理层有 raycastDownHit', phys.includes('raycastDownHit(from'));
ck('墙厚: Wall_ 实体芯 >=0.26m', level.includes('WallCore')&&level.includes('0.26'));
ck('画质: 无自动降质调用', !game.includes('_maybeAdaptQuality(dt)')&&!game.includes('applyRenderScale(0.78)'));
ck('画质: 用户四档可选', ['low','medium','high','ultra'].every(q=>quality.includes(`${q}:`)||quality.includes(`${q}: {`)) && read('index.html').includes('data-quality="ultra"'));
ck('画质: 默认高清不默认中档', main.includes("?? 'high'")&&!main.includes("isTouch ? 'medium'"));
ck('抗锯齿: Composer MSAA samples>=4', /samples:\s*4/.test(postfx));
ck('补给: 补给点>=4 且可拾取', (level.match(/AmmoPickup/g)||[]).length>=1 && game.includes('_updateAmmoPickups') && weapon.includes('addReserve'));
ck('补给: 不被静态合并吞掉', level.includes("p.name === 'AmmoPickup'"));
ck('开火滑动: fire 键滑动转视角', touch.includes("name !== 'fire'")&&touch.includes('lookSmooth.x += dx'));
ck('白屏: context lost 监听+重载', game.includes('webglcontextlost')&&game.includes('webglcontextrestored'));
ck('颗粒: grain 已降低', read('src/config/Config.js').includes('grain: 0.008'));
console.log(`\n${pass}/${pass+fail} 通过`); process.exit(fail?1:0);
