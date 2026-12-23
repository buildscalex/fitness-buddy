import * as THREE from "three";

/** What the camera must always show, in room units. The still pictures use the same frame. */
export const FRAME = { width: 12.8, height: 10.4 };

export type Room = {
  setGoal: (goal: number) => void;
  setYaw: (yaw: number) => void;
  render: (seconds: number, delta: number) => void;
  resize: (width: number, height: number, ratio: number) => void;
  dispose: () => void;
};

type Joint = { upper: THREE.Group; lower: THREE.Group };
type Person = { root: THREE.Group; hips: THREE.Group; torso: THREE.Group; head: THREE.Group; arms: Joint[]; legs: Joint[] };

/** All angles in radians. Pairs are [left, right]. */
type Pose = {
  thigh: number[];
  knee: number[];
  spread: number;
  lean: number;
  side: number;
  armForward: number[];
  armOut: number[];
  elbow: number[];
  elbowOut: number[];
  headTurn: number;
};

const REST: Pose = {
  thigh: [0, 0],
  knee: [0, 0],
  spread: 0.08,
  lean: 0,
  side: 0,
  armForward: [0, 0],
  armOut: [0.15, 0.15],
  elbow: [0, 0],
  elbowOut: [0, 0],
  headTurn: -0.25,
};

const THIGH = 0.48;
const SHIN = 0.5;

// Light for each goal: morning, midday, sunrise, late afternoon.
const LIGHT = [
  { sun: "#fff3df", from: [5, 10, 7], sky: "#dff7ff", power: 2.1 },
  { sun: "#ffffff", from: [3, 12, 5], sky: "#c9efff", power: 2.2 },
  { sun: "#ffd9c2", from: [7, 7, 5], sky: "#ffe3ea", power: 2.0 },
  { sun: "#ffdf9e", from: [8, 8, 2], sky: "#fff0bd", power: 2.1 },
];

const swing = (t: number) => (1 - Math.cos(t)) / 2;

function clientPose(goal: number, t: number): Pose {
  if (goal === 0) {
    const e = swing(t * 2.1);
    return { ...REST, thigh: [1.45 * e, 1.45 * e], knee: [1.95 * e, 1.95 * e], spread: 0.2, lean: 0.5 * e, armForward: [1.5 * e, 1.5 * e], armOut: [0.12, 0.12], elbow: [0.5, 0.5] };
  }
  if (goal === 1) {
    const e = swing(t * 1.8);
    const up = 1.5 + 1.35 * e;
    const bend = 1.5 - 1.3 * e;
    return { ...REST, spread: 0.12, armOut: [up, up], elbowOut: [bend, bend] };
  }
  if (goal === 2) {
    const e = swing(t * 0.9);
    return { ...REST, spread: 0.42, side: 0.15 + 0.5 * e, armOut: [2.7, 1 - 0.5 * e], headTurn: 0 };
  }
  const e = swing(t * 1.3);
  return { ...REST, thigh: [1.5 * e, 1.5 * e], knee: [1.6 * e, 1.6 * e], lean: 0.55 * Math.sin(Math.PI * e), armForward: [1.1, 1.1], armOut: [0.05, 0.05], elbow: [0.3, 0.3] };
}

function trainerPose(t: number): Pose {
  const clap = Math.sin(t * 4.2) * 0.1;
  return { ...REST, thigh: [0.05, 0.05], knee: [0.1, 0.1], lean: 0.06 + 0.04 * swing(t * 2.1), armForward: [1.05 + clap, 0.1], armOut: [0.15, 0.6], elbow: [1.1 - clap, 0.3], elbowOut: [0, -1.5], headTurn: 0 };
}

export function createRoom(canvas: HTMLCanvasElement, { detail = "high" }: { detail?: "high" | "low" } = {}): Room {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const world = new THREE.Group();
  scene.add(world);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 80);
  camera.position.set(12, 10.2, 12);
  camera.lookAt(0, 1.72, 0);

  scene.add(new THREE.HemisphereLight("#ffffff", "#c9b5ff", 1.75));
  const sun = new THREE.DirectionalLight("#fff3df", 2.1);
  sun.position.set(5, 10, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(detail === "high" ? 2048 : 1024);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
  scene.add(sun);

  const segments = detail === "high" ? 28 : 16;
  const paint = (color: string, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.72, ...extra });
  const violet = paint("#5a14c8");
  const violetSoft = paint("#8a4df5");
  const lime = paint("#a8e60f");
  const limeSoft = paint("#c8f64f");
  const deep = paint("#24064f");
  const white = paint("#ffffff");
  const wood = paint("#d9a878");
  const green = paint("#3fae5a");
  const hair = paint("#2b1410");
  const skinA = paint("#e9a77c");
  const skinB = paint("#c98258");
  const glass = new THREE.MeshBasicMaterial({ color: "#dff7ff" });

  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0, parent: THREE.Object3D = world) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const cylinder = (top: number, bottom: number, h: number, m: THREE.Material, x: number, y: number, z: number, p?: THREE.Object3D) =>
    add(new THREE.CylinderGeometry(top, bottom, h, segments), m, x, y, z, p);
  const ball = (r: number, m: THREE.Material, x: number, y: number, z: number, p?: THREE.Object3D) => add(new THREE.SphereGeometry(r, segments, segments), m, x, y, z, p);
  /** A box with soft, rounded edges. */
  const block = (w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0, round = 0.12, p?: THREE.Object3D) => {
    const r = Math.min(round, w / 2.01, h / 2.01, d / 2.01);
    const a = w / 2 - r;
    const b = h / 2 - r;
    const shape = new THREE.Shape();
    shape.absarc(a, b, r, 0, Math.PI / 2);
    shape.absarc(-a, b, r, Math.PI / 2, Math.PI);
    shape.absarc(-a, -b, r, Math.PI, Math.PI * 1.5);
    shape.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2);
    const bevel = r * 0.45;
    const depth = d - 2 * bevel;
    const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 6 });
    geometry.translate(0, 0, -depth / 2);
    return add(geometry, m, x, y, z, p);
  };

  // Floor and walls
  block(8.4, 0.4, 8.4, paint("#f4d9b8"), 0, -0.2, 0, 0.15);
  const gap = paint("#dfbd95");
  for (let i = -3; i < 4; i++) block(8.1, 0.012, 0.025, gap, 0, 0.008, i * 1.05, 0.005);
  block(8.4, 4.6, 0.3, paint("#b593ff"), 0, 2.1, -4.2, 0.1);
  block(0.3, 4.6, 8.4, paint("#cbb3ff"), -4.2, 2.1, 0, 0.1);
  block(8.1, 0.22, 0.08, white, 0, 0.12, -4, 0.03);
  block(0.08, 0.22, 8.1, white, -4, 0.12, 0, 0.03);

  // Window and curtains
  block(2.7, 2.1, 0.14, white, 1.75, 2.6, -4, 0.1);
  add(new THREE.PlaneGeometry(2.36, 1.76), glass, 1.75, 2.6, -3.9).castShadow = false;
  block(0.08, 1.8, 0.1, white, 1.75, 2.6, -3.88, 0.03);
  block(2.4, 0.08, 0.1, white, 1.75, 2.6, -3.88, 0.03);
  for (const x of [0.2, 3.3]) for (let i = 0; i < 4; i++) cylinder(0.1, 0.12, 2.7, violet, x + (i - 1.5) * 0.13, 2.45, -3.8);
  cylinder(0.04, 0.04, 3.7, lime, 1.75, 3.82, -3.8).rotation.z = Math.PI / 2;

  // The front door we came through
  block(0.16, 3.3, 1.75, lime, -4.02, 1.65, 2.3, 0.06);
  block(0.16, 3.05, 1.45, violet, -3.94, 1.55, 2.3, 0.05);
  ball(0.09, lime, -3.8, 1.5, 1.75);

  // Sofa
  const sofa = new THREE.Group();
  sofa.position.set(-2.95, 0, -1.4);
  sofa.rotation.y = Math.PI / 2;
  world.add(sofa);
  block(3.3, 0.55, 1.35, lime, 0, 0.45, 0, 0.18, sofa);
  block(3.3, 1.25, 0.42, lime, 0, 0.95, -0.55, 0.2, sofa);
  for (const x of [-1.65, 1.65]) block(0.42, 0.95, 1.4, lime, x, 0.6, 0, 0.18, sofa);
  for (const x of [-0.7, 0.7]) block(1.32, 0.3, 1.05, limeSoft, x, 0.82, 0.12, 0.14, sofa);
  block(0.55, 0.55, 0.22, white, 1.02, 1.18, -0.08, 0.12, sofa).rotation.set(-0.25, -0.1, -0.15);

  // Shelf, picture, plant and lamp
  block(2.1, 0.12, 0.5, wood, -1.95, 2.35, -3.8, 0.04);
  const books: [number, number, THREE.Material][] = [[-2.7, 0.7, violet], [-2.5, 0.58, lime], [-2.32, 0.66, white], [-2.12, 0.5, violetSoft]];
  for (const [x, h, m] of books) block(0.15, h, 0.34, m, x, 2.41 + h / 2, -3.8, 0.03);
  ball(0.2, lime, -1.4, 2.6, -3.75);
  block(1, 1, 0.07, white, -1.95, 3.55, -4, 0.05);
  cylinder(0.28, 0.28, 0.04, lime, -1.95, 3.55, -3.94).rotation.x = Math.PI / 2;
  cylinder(0.36, 0.26, 0.62, violet, 3.4, 0.31, -3.3);
  const leaf = new THREE.SphereGeometry(0.5, 14, 10);
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4;
    const l = add(leaf, green, 3.4 + Math.cos(a) * 0.3, 1.25, -3.3 + Math.sin(a) * 0.3);
    l.scale.set(0.2, 1.05, 0.09);
    l.rotation.set(Math.sin(a) * 0.6, -a, -Math.cos(a) * 0.65);
  }
  cylinder(0.34, 0.38, 0.08, deep, -3.45, 0.04, -3.45);
  cylinder(0.035, 0.035, 2.5, deep, -3.45, 1.25, -3.45);
  add(new THREE.CylinderGeometry(0.26, 0.46, 0.52, segments, 1, true), paint("#fff6d8", { emissive: "#ffd98a", emissiveIntensity: 0.7, side: THREE.DoubleSide }), -3.45, 2.65, -3.45);

  // Mat, kit and chair
  block(1.9, 3.5, 0.07, violetSoft, 0.55, 0.05, 0.35, 0.12).rotation.x = Math.PI / 2;
  const dumbbell = (parent: THREE.Object3D, size: number, m: THREE.Material) => {
    cylinder(0.055 * size, 0.055 * size, 0.6 * size, white, 0, 0, 0, parent).rotation.z = Math.PI / 2;
    for (const s of [-0.3, 0.3]) cylinder(0.2 * size, 0.2 * size, 0.2 * size, m, s * size, 0, 0, parent).rotation.z = Math.PI / 2;
  };
  const floorKit: [number, number, number, THREE.Material][] = [[3, 1.2, 0.5, violet], [3.1, 1.85, 0.25, lime]];
  for (const [x, z, turn, m] of floorKit) {
    const g = new THREE.Group();
    g.position.set(x, 0.2, z);
    g.rotation.y = turn;
    world.add(g);
    dumbbell(g, 1, m);
  }
  ball(0.3, deep, -1.6, 0.29, 3.1);
  add(new THREE.TorusGeometry(0.17, 0.05, 12, 24), deep, -1.6, 0.62, 3.1);
  ball(0.62, lime, 3, 0.62, -1.3);
  const chair = new THREE.Group();
  chair.position.set(0.55, 0, -0.25);
  world.add(chair);
  block(0.95, 0.12, 0.9, wood, 0, 0.72, 0, 0.05, chair);
  block(0.95, 1, 0.12, wood, 0, 1.25, -0.42, 0.06, chair);
  for (const x of [-0.38, 0.38]) for (const z of [-0.35, 0.35]) cylinder(0.045, 0.04, 0.7, deep, x, 0.35, z, chair);

  // People
  const limb = (parent: THREE.Object3D, x: number, y: number, r: number, a: number, b: number, mA: THREE.Material, mB: THREE.Material): Joint => {
    const upper = new THREE.Group();
    upper.position.set(x, y, 0);
    parent.add(upper);
    add(new THREE.CapsuleGeometry(r, a, 6, 16), mA, 0, -a / 2, 0, upper);
    const lower = new THREE.Group();
    lower.position.y = -a;
    upper.add(lower);
    add(new THREE.CapsuleGeometry(r * 0.88, b, 6, 16), mB, 0, -b / 2, 0, lower);
    return { upper, lower };
  };
  const person = (top: THREE.Material, skin: THREE.Material, shorts: THREE.Material, band: THREE.Material): Person => {
    const root = new THREE.Group();
    const hips = new THREE.Group();
    const torso = new THREE.Group();
    const head = new THREE.Group();
    world.add(root);
    root.add(hips);
    hips.add(torso);
    torso.add(head);
    head.position.y = 1.18;
    add(new THREE.CapsuleGeometry(0.27, 0.5, 8, segments), top, 0, 0.42, 0, torso).scale.set(1.08, 1, 0.82);
    ball(0.27, shorts, 0, 0.02, 0, torso).scale.set(1.08, 0.8, 0.9);
    cylinder(0.1, 0.1, 0.2, skin, 0, -0.25, 0, head);
    ball(0.32, skin, 0, 0.08, 0, head);
    add(new THREE.SphereGeometry(0.345, segments, 18, 0, Math.PI * 2, 0, 1.45), hair, 0, 0.12, -0.035, head).rotation.x = -0.32;
    const headband = add(new THREE.TorusGeometry(0.315, 0.05, 12, 32), band, 0, 0.2, 0, head);
    headband.rotation.x = Math.PI / 2 - 0.12;
    headband.scale.z = 1.4;
    for (const x of [-0.11, 0.11]) ball(0.036, deep, x, 0.06, 0.302, head);
    add(new THREE.TorusGeometry(0.085, 0.017, 8, 16, Math.PI), deep, 0, -0.03, 0.295, head).rotation.z = Math.PI;
    const arms = [-1, 1].map((s) => {
      const j = limb(torso, s * 0.36, 0.75, 0.095, 0.4, 0.38, top, skin);
      ball(0.1, skin, 0, -0.43, 0, j.lower);
      return j;
    });
    const legs = [-1, 1].map((s) => {
      const j = limb(hips, s * 0.16, -0.02, 0.135, THIGH, SHIN, shorts, skin);
      block(0.2, 0.15, 0.38, white, 0, -SHIN - 0.1, 0.08, 0.07, j.lower);
      return j;
    });
    return { root, hips, torso, head, arms, legs };
  };

  const client = person(white, skinA, violet, violet);
  client.root.position.set(0.55, 0.08, 0.55);
  client.root.rotation.y = -0.12;
  ball(0.16, hair, 0, 0.33, -0.3, client.head);

  const trainer = person(violet, skinB, deep, lime);
  trainer.root.position.set(-1.15, 0, 1.75);
  trainer.root.rotation.y = 1.45;
  const spike = new THREE.ConeGeometry(0.1, 0.3, 10);
  for (let i = 0; i < 7; i++) {
    const a = -0.9 + i * 0.3;
    const s = add(spike, hair, Math.sin(a) * 0.24, 0.42 + Math.cos(a) * 0.05, -0.02 - (i % 2) * 0.1, trainer.head);
    s.rotation.set(-0.35, 0, -a * 0.75);
  }
  add(new THREE.TorusGeometry(0.25, 0.07, 10, 24, Math.PI * 1.15), white, 0, 0.8, -0.03, trainer.torso).rotation.set(Math.PI / 2 + 0.3, 0, -0.25);

  const weights = client.arms.map(({ lower }) => {
    const g = new THREE.Group();
    g.position.y = -0.45;
    lower.add(g);
    dumbbell(g, 0.66, lime);
    return g;
  });

  const apply = (p: Person, pose: Pose) => {
    const reach = [0, 1].map((i) => 0.2 + (THIGH * Math.cos(pose.thigh[i]) + SHIN * Math.cos(pose.thigh[i] - pose.knee[i])) * Math.cos(pose.spread));
    p.hips.position.y = Math.max(...reach);
    p.torso.rotation.set(pose.lean, 0, pose.side);
    p.head.rotation.y = pose.headTurn;
    [-1, 1].forEach((s, i) => {
      p.legs[i].upper.rotation.set(-pose.thigh[i], 0, s * pose.spread);
      p.legs[i].lower.rotation.x = pose.knee[i];
      p.arms[i].upper.rotation.set(-pose.armForward[i], 0, s * pose.armOut[i]);
      p.arms[i].lower.rotation.set(-pose.elbow[i], 0, s * pose.elbowOut[i]);
    });
  };

  let goal = 0;
  let yaw = 0;
  let yawTarget = 0;
  const now = structuredClone(REST);
  const props = { weights: 0, chair: 0 };
  const sunColor = new THREE.Color();
  const skyColor = new THREE.Color();
  const sunFrom = new THREE.Vector3();

  const ease = (pose: Pose, k: number) => {
    for (const key of Object.keys(pose) as (keyof Pose)[]) {
      const to = pose[key];
      const from = now[key];
      if (Array.isArray(to) && Array.isArray(from)) to.forEach((v, i) => (from[i] += (v - from[i]) * k));
      else (now[key] as number) = (from as number) + ((to as number) - (from as number)) * k;
    }
  };

  return {
    setGoal: (next) => (goal = next),
    setYaw: (next) => (yawTarget = THREE.MathUtils.clamp(next, -0.55, 0.55)),
    render(t, delta) {
      // A delta of Infinity jumps straight to the final pose. The still pictures use this.
      const k = (speed: number) => 1 - Math.exp(-delta * speed);
      ease(clientPose(goal, t), k(9));
      apply(client, now);
      apply(trainer, trainerPose(t));

      props.weights += ((goal === 1 ? 1 : 0) - props.weights) * k(8);
      props.chair += ((goal === 3 ? 1 : 0) - props.chair) * k(8);
      weights.forEach((w) => {
        w.visible = props.weights > 0.02;
        w.scale.setScalar(Math.max(props.weights, 0.001));
      });
      chair.visible = props.chair > 0.02;
      chair.scale.setScalar(Math.max(props.chair, 0.001));
      const sit = goal === 3 ? swing(t * 1.3) * 0.42 : 0;
      client.root.position.z += (0.55 - sit - client.root.position.z) * k(9);

      const light = LIGHT[goal];
      sun.color.lerp(sunColor.set(light.sun), k(4));
      sun.position.lerp(sunFrom.fromArray(light.from), k(4));
      sun.intensity += (light.power - sun.intensity) * k(4);
      glass.color.lerp(skyColor.set(light.sky), k(4));

      yaw += (yawTarget - yaw) * k(6);
      world.rotation.y = yaw + (delta === Infinity ? 0 : Math.sin(t * 0.35) * 0.05);
      renderer.render(scene, camera);
    },
    resize(width, height, ratio) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      const viewHeight = Math.max(FRAME.height, (FRAME.width * height) / width);
      const viewWidth = (viewHeight * width) / height;
      Object.assign(camera, { left: -viewWidth / 2, right: viewWidth / 2, top: viewHeight / 2, bottom: -viewHeight / 2 });
      camera.updateProjectionMatrix();
    },
    dispose() {
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.geometry.dispose();
        for (const m of [o.material].flat()) m.dispose();
      });
      sun.dispose();
      renderer.dispose();
    },
  };
}
