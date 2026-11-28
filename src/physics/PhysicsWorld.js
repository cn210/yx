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

  /** 向下射线：判断是否站在地面上 */
  raycastDown(from, maxDistance = 1.2) {
    const ray = new CANNON.RaycastResult();
    const start = new CANNON.Vec3(from.x, from.y, from.z);
    const end = new CANNON.Vec3(from.x, from.y - maxDistance, from.z);
    this.world.raycastClosest(start, end, { skipBackfaces: true }, ray);
    return ray.hasHit;
  }

  /** 通用射线（阶段 3 射击命中）：返回 { hit, point, normal, body, distance } */
  raycast(origin, direction, maxDistance = 200) {
    const ray = new CANNON.RaycastResult();
    const start = new CANNON.Vec3(origin.x, origin.y, origin.z);
    const end = new CANNON.Vec3(
      origin.x + direction.x * maxDistance,
      origin.y + direction.y * maxDistance,
      origin.z + direction.z * maxDistance,
    );
    this.world.raycastClosest(start, end, { skipBackfaces: true }, ray);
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

  step(dt) {
    // 固定步长，避免不同帧率下物理解算不一致
    this.world.step(this.fixedStep, dt, this.maxSubSteps);
  }
}
