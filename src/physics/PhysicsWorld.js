/**
 * PhysicsWorld.js — cannon-es 物理世界封装
 *  - 固定步长积分（1/60，最多 4 子步）
 *  - 静态碰撞体由 LevelBuilder 提供的 THREE.Box3 生成
 *  - 提供射线检测接口（阶段 3 射击命中判定将复用）
 */
import * as THREE from 'three';
import * as CANNON from 'cannon-es';

export class PhysicsWorld {
  constructor() {
    const world = new CANNON.World({
      gravity: new CANNON.Vec3(0, -19.6, 0),
      allowSleep: true,
    });
    world.broadphase = new CANNON.SAPBroadphase(world);
    world.solver.iterations = 12;
    world.solver.tolerance = 0.001;
    world.defaultContactMaterial.friction = 0.06;
    world.defaultContactMaterial.restitution = 0.0;

    this.world = world;
    this.playerMaterial = new CANNON.Material('player');
    this.levelMaterial = new CANNON.Material('level');

    world.addContactMaterial(
      new CANNON.ContactMaterial(this.playerMaterial, this.levelMaterial, {
        friction: 0.0, // 摩擦在 Player 中手动模拟，避免贴墙卡住
        restitution: 0,
        contactEquationStiffness: 1e8,
      }),
    );

    this.accumulator = 0;
    this.fixedStep = 1 / 60;
    this.maxSubSteps = 4;
    this.staticBodies = [];
    this._ray = new CANNON.RaycastResult();
  }

  /** 添加静态盒体（来自 Box3） */
  addStaticBox(box3, name = 'static', { inflate = 0 } = {}) {
    const size = box3.getSize(new THREE.Vector3());
    const center = box3.getCenter(new THREE.Vector3());
    if (size.x < 0.02 || size.y < 0.02 || size.z < 0.02) return null;

    const shape = new CANNON.Box(
      new CANNON.Vec3(size.x / 2 + inflate, size.y / 2 + inflate, size.z / 2 + inflate),
    );
    const body = new CANNON.Body({
      mass: 0,
      shape,
      material: this.levelMaterial,
      collisionFilterGroup: 1,
      collisionFilterMask: 1 | 2,
    });
    body.position.set(center.x, center.y, center.z);
    // 【阶段 4 修复】静态体的 AABB 在构造函数里（位置还在原点时）就被缓存过一次，
    // 不重新计算的话 SAP 宽相位永远查不到这堵墙 —— 表现是“射线只在穿过世界原点附近
    // 时才命中”。阶段 3 的射击测试恰好都朝南墙（经过原点）所以没暴露。
    body.updateAABB();
    body.aabbNeedsUpdate = true;
    body.userData = { name };
    this.world.addBody(body);
    this.staticBodies.push(body);
    return body;
  }

  addGroundPlane(size = 200) {
    const body = new CANNON.Body({
      mass: 0,
      shape: new CANNON.Plane(),
      material: this.levelMaterial,
    });
    body.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    body.userData = { name: 'ground' };
    this.world.addBody(body);
    this.staticBodies.push(body);
    this.groundBody = body;
    return body;
  }

  /**
   * 向下射线：判断是否站在地面上。
   *
   * 【致命 bug 修复】原来的实现用 `skipBackfaces: true`，而地面是一个
   * `CANNON.Plane`（法线 +Y、只在 y=0 半空间）。射线从上往下打，命中点法线是
   * +Y，而射线方向也是 -Y —— 在 cannon-es 里这被判成"打到背面"，于是
   * **整块地面永远返回 hasHit=false**：
   *   - 玩家永远 grounded=false → 跳跃按钮完全按不动（现象就是这个）
   *   - 水平加速度被压到 25%（airborne 分支）→ 手感发飘
   *   - 角色靠物理体落到 y=radius 后停住，看起来"能站"，掩盖了这个问题
   * 死亡重生后 body 被瞬间放到 y=1.2，下落过程中偶然有一帧射线打到
   * 覆盖物（CoverWall / CenterPad 是 Box，能命中），于是"死两次之后跳一下突然能用"。
   *
   * 正确做法：向下射线不吃背面剔除（只关心"下面有没有面"），
   * 同时显式限定只和静态关卡（碰撞组 1）求交，避免打到角色自己。
   */
  /** 向下射线并返回命中点 Y（台阶辅助用）；没命中返回 null */
  raycastDownHit(from, maxDistance = 1.2) {
    const ray = new CANNON.RaycastResult();
    const start = new CANNON.Vec3(from.x, from.y, from.z);
    const end = new CANNON.Vec3(from.x, from.y - maxDistance, from.z);
    this.world.raycastClosest(start, end,
      { skipBackfaces: false, collisionFilterGroup: 1, collisionFilterMask: 1 }, ray);
    return ray.hasHit ? ray.hitPointWorld.y : null;
  }

  raycastDown(from, maxDistance = 1.2) {
    const ray = new CANNON.RaycastResult();
    const start = new CANNON.Vec3(from.x, from.y, from.z);
    const end = new CANNON.Vec3(from.x, from.y - maxDistance, from.z);
    this.world.raycastClosest(
      start,
      end,
      { skipBackfaces: false, collisionFilterGroup: 1, collisionFilterMask: 1 },
      ray,
    );
    return ray.hasHit;
  }

  /**
   * 通用射线（阶段 3 射击命中 / 阶段 4 视线遮挡）：返回 { hit, point, normal, body, distance }
   *
   * 默认只和**静态场景**求交（碰撞组 1）。阶段 4 的敌人/玩家是组 2 的角色胶囊，
   * 它们不能出现在这条射线里，原因有两个：
   *   ① 敌人命中判定走 EnemySystem.raycast()（胶囊 + 头部球代理），不走刚体；
   *   ② 玩家自己的刚体就钉在相机脚下，不过滤的话每一枪都会“打中自己”。
   */
  raycast(origin, direction, maxDistance = 200, { mask = 1 } = {}) {
    const ray = new CANNON.RaycastResult();
    const start = new CANNON.Vec3(origin.x, origin.y, origin.z);
    const end = new CANNON.Vec3(
      origin.x + direction.x * maxDistance,
      origin.y + direction.y * maxDistance,
      origin.z + direction.z * maxDistance,
    );
    this.world.raycastClosest(
      start,
      end,
      { skipBackfaces: true, collisionFilterGroup: 1, collisionFilterMask: mask },
      ray,
    );
    if (!ray.hasHit) return { hit: false };
    return {
      hit: true,
      point: new THREE.Vector3(ray.hitPointWorld.x, ray.hitPointWorld.y, ray.hitPointWorld.z),
      normal: new THREE.Vector3(ray.hitNormalWorld.x, ray.hitNormalWorld.y, ray.hitNormalWorld.z),
      distance: ray.distance,
      body: ray.body,
      name: ray.body?.userData?.name ?? 'unknown',
    };
  }

  /**
   * 动态刚体（阶段 4：敌人）。
   * 用固定旋转的胶囊刚体 + 我们手动写 velocity，让 cannon-es 处理
   * 「撞墙会被挡住」这件事 —— 而不是每帧直接改 position（那样会穿墙）。
   */
  addCharacterBody({ radius = 0.42, height = 1.2, mass = 72, position = [0, 1, 0] } = {}) {
    const shape = new CANNON.Cylinder(radius, radius, height, 10);
    const body = new CANNON.Body({
      mass,
      shape,
      material: this.playerMaterial,
      fixedRotation: true,
      linearDamping: 0.28,
      allowSleep: false,
      collisionFilterGroup: 2,
      collisionFilterMask: 1, // 只和静态场景碰撞，敌人之间用分离力处理
    });
    body.position.set(...position);
    body.updateAABB();
    body.aabbNeedsUpdate = true;
    body.userData = { name: 'enemy' };
    this.world.addBody(body);
    return body;
  }

  /** 移除刚体（敌人死亡时彻底清理，避免僵尸碰撞体残留） */
  /** 动态盒刚体（可破坏物碎片）：真实物理滚动/弹跳，寿命由调用方管理 */
  addDynamicBox({ halfExtents = [0.09, 0.09, 0.09], mass = 0.6, position = [0, 1, 0], velocity = [0, 0, 0], name = 'debris' } = {}) {
    const body = new CANNON.Body({
      mass,
      shape: new CANNON.Box(new CANNON.Vec3(...halfExtents)),
      material: this.levelMaterial,
      position: new CANNON.Vec3(...position),
      velocity: new CANNON.Vec3(...velocity),
      angularVelocity: new CANNON.Vec3(Math.random() * 6 - 3, Math.random() * 6 - 3, Math.random() * 6 - 3),
    });
    body.userData = { name };
    this.world.addBody(body);
    return body;
  }

  removeBody(body) {
    if (!body) return;
    this.world.removeBody(body);
    const i = this.staticBodies.indexOf(body);
    if (i >= 0) this.staticBodies.splice(i, 1);
  }

  /** 射线检测指定刚体是否会挡住（用于敌人视线遮挡判断） */
  raycastAny(origin, direction, maxDistance = 200, options) {
    return this.raycast(origin, direction, maxDistance, options);
  }

  step(dt) {
    // 固定步长，避免不同帧率下物理解算不一致
    this.world.step(this.fixedStep, dt, this.maxSubSteps);
  }
}
