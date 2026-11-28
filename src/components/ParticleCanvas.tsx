import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import Lenis from 'lenis';

interface ParticleCanvasProps {
  highlightedCluster: number | null;
  onSectionChange: (activeSectionIndex: number) => void;
}

const NOISE = `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.); const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.; vec4 s1=floor(b1)*2.+1.; vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.); m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

export function ParticleCanvas({
  highlightedCluster,
  onSectionChange,
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const orbRef = useRef<HTMLDivElement | null>(null);
  const hiRef = useRef<{ value: number; target: number }>({ value: -5, target: 0 });
  const onSectionChangeRef = useRef(onSectionChange);
  onSectionChangeRef.current = onSectionChange;

  useEffect(() => {
    if (highlightedCluster !== null) {
      hiRef.current.value = highlightedCluster;
      hiRef.current.target = 1;
    } else {
      hiRef.current.target = 0;
    }
  }, [highlightedCluster]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const orb = orbRef.current;
    if (!canvas || !orb) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 760;
    const PR = Math.min(window.devicePixelRatio, 2);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(PR);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.2);

    const N = isMobile ? 14000 : 34000;
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const gauss = () => {
      let u = 0;
      let v = 0;
      while (!u) u = Math.random();
      while (!v) v = Math.random();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };

    const P0 = new Float32Array(N * 3);
    const P1 = new Float32Array(N * 3);
    const P2 = new Float32Array(N * 3);
    const P3 = new Float32Array(N * 3);
    const P4 = new Float32Array(N * 3);
    const aRand = new Float32Array(N);
    const aCluster = new Float32Array(N);
    const aScale = new Float32Array(N);
    const golden = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < N; i++) {
      const k = i * 3;
      // 0 — hollow torus ring facing camera (hero)
      {
        const R = 1.55;
        const r = 0.78 * (0.92 + Math.random() * 0.12);
        const u = Math.random() * Math.PI * 2;
        const v = Math.random() * Math.PI * 2;
        P0[k] = (R + r * Math.cos(v)) * Math.cos(u);
        P0[k + 1] = (R + r * Math.cos(v)) * Math.sin(u);
        P0[k + 2] = r * Math.sin(v) * 0.9;
      }
      // 1 — knowledge core: fibonacci sphere shell + inner nucleus
      {
        if (Math.random() < 0.86) {
          const y = 1 - (i / (N - 1)) * 2;
          const rad = Math.sqrt(1 - y * y);
          const th = golden * i;
          const R = 1.85;
          P1[k] = Math.cos(th) * rad * R;
          P1[k + 1] = y * R;
          P1[k + 2] = Math.sin(th) * rad * R;
        } else {
          const R = Math.cbrt(Math.random()) * 0.55;
          const th = Math.random() * Math.PI * 2;
          const ph = Math.acos(2 * Math.random() - 1);
          P1[k] = R * Math.sin(ph) * Math.cos(th);
          P1[k + 1] = R * Math.sin(ph) * Math.sin(th);
          P1[k + 2] = R * Math.cos(ph);
        }
      }
      // 2 — five platform clusters on a pentagon orbit + thin orbit ring
      {
        const c = i % 5;
        aCluster[i] = c;
        if (Math.random() < 0.9) {
          const ang = Math.PI / 2 - c * ((Math.PI * 2) / 5);
          const OR = 2.35;
          const cx = Math.cos(ang) * OR;
          const cy = Math.sin(ang) * OR * 0.82;
          const R = 0.52 * (0.9 + Math.random() * 0.15);
          const th = Math.random() * Math.PI * 2;
          const ph = Math.acos(2 * Math.random() - 1);
          P2[k] = cx + R * Math.sin(ph) * Math.cos(th);
          P2[k + 1] = cy + R * Math.sin(ph) * Math.sin(th);
          P2[k + 2] = R * Math.cos(ph);
        } else {
          aCluster[i] = -1;
          const a = Math.random() * Math.PI * 2;
          P2[k] = Math.cos(a) * 2.35 + gauss() * 0.02;
          P2[k + 1] = Math.sin(a) * 2.35 * 0.82 + gauss() * 0.02;
          P2[k + 2] = gauss() * 0.02;
        }
      }
      // 3 — DNA double helix (horizontal)
      {
        const L = 9.5;
        const x = rnd(-L / 2, L / 2);
        const R = 0.95;
        if (Math.random() < 0.74) {
          const s = Math.random() < 0.5 ? 0 : Math.PI;
          const a = x * 1.35 + s;
          P3[k] = x + gauss() * 0.03;
          P3[k + 1] = Math.cos(a) * R + gauss() * 0.05;
          P3[k + 2] = Math.sin(a) * R + gauss() * 0.05;
        } else {
          const xs = Math.round(x / 0.42) * 0.42;
          const a = xs * 1.35;
          const t = rnd(-1, 1);
          P3[k] = xs + gauss() * 0.015;
          P3[k + 1] = Math.cos(a) * R * t;
          P3[k + 2] = Math.sin(a) * R * t;
        }
      }
      // 4 — data horizon: rolling particle plane
      {
        const x = rnd(-8, 8);
        const z = rnd(-7, 2.6);
        P4[k] = x;
        P4[k + 1] = -1.85 + 0.28 * Math.sin(x * 0.8 + z * 0.3) + 0.22 * Math.cos(z * 1.1);
        P4[k + 2] = z;
      }

      aRand[i] = Math.random();
      aScale[i] = 0.45 + Math.pow(Math.random(), 2) * 1.25;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(P0, 3));
    geo.setAttribute('p1', new THREE.BufferAttribute(P1, 3));
    geo.setAttribute('p2', new THREE.BufferAttribute(P2, 3));
    geo.setAttribute('p3', new THREE.BufferAttribute(P3, 3));
    geo.setAttribute('p4', new THREE.BufferAttribute(P4, 3));
    geo.setAttribute('aRand', new THREE.BufferAttribute(aRand, 1));
    geo.setAttribute('aCluster', new THREE.BufferAttribute(aCluster, 1));
    geo.setAttribute('aScale', new THREE.BufferAttribute(aScale, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);

    const uniforms = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uSize: { value: isMobile ? 16 : 19 },
      uPR: { value: PR },
      uMouse: { value: new THREE.Vector3(99, 99, 0) },
      uMouseStr: { value: 0 },
      uHi: { value: -5 },
      uHiAmt: { value: 0 },
      uScroll: { value: 0 },
      cA: { value: new THREE.Color('#059669') },
      cB: { value: new THREE.Color('#0284c7') },
      cC: { value: new THREE.Color('#6d28d9') },
    };

    const mat = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      vertexShader: `
        uniform float uTime,uMorph,uSize,uPR,uMouseStr,uHi,uHiAmt;
        uniform vec3 uMouse,cA,cB,cC;
        attribute vec3 p1,p2,p3,p4; attribute float aRand,aCluster,aScale;
        varying vec3 vColor; varying float vAlpha;
        ${NOISE}
        vec3 rotZ(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
        void main(){
          float m=clamp(uMorph,0.,3.9999);
          float fi=floor(m), f=fract(m);
          float t=smoothstep(0.,1.,clamp(f*1.6-aRand*0.6,0.,1.));
          vec3 q2=rotZ(p2,uTime*0.06);
          vec3 a=position, b=p1;
          if(fi>0.5){a=p1;b=q2;}
          if(fi>1.5){a=q2;b=p3;}
          if(fi>2.5){a=p3;b=p4;}
          vec3 pos=mix(a,b,t);
          float mid=sin(t*3.14159);
          pos+=vec3(snoise(pos*.55+aRand*7.),snoise(pos*.55+19.),snoise(pos*.55+41.))*mid*.75;
          float n=snoise(pos*.6+vec3(0.,uTime*.16,uTime*.11));
          pos+=normalize(pos+1e-4)*n*.3;
          vec4 world=modelMatrix*vec4(pos,1.);
          vec3 d=world.xyz-uMouse; float dist=length(d.xy);
          float push=(1.-smoothstep(0.,1.35,dist))*uMouseStr;
          world.xy+=normalize(d.xy+1e-4)*push*.6; world.z+=push*.9;
          vec4 mv=viewMatrix*world;
          gl_Position=projectionMatrix*mv;
          float clusterW=1.-clamp(abs(uMorph-2.),0.,1.);
          float isHi=step(abs(aCluster-uHi),.1);
          float hi=isHi*clusterW*uHiAmt;
          float dim=clusterW*uHiAmt*(1.-isHi);
          gl_PointSize=uSize*aScale*(1.+hi*.9+push*.9)*uPR/(-mv.z);
          float g=clamp(pos.y*.22+.5+n*.18,0.,1.);
          vec3 col=mix(cC,cB,smoothstep(0.,.55,g)); col=mix(col,cA,smoothstep(.5,1.,g));
          col=mix(col,cA,hi*.6);
          vColor=col;
          vAlpha=(.55+.35*aRand)*(1.-dim*.75);
        }`,
      fragmentShader: `
        varying vec3 vColor; varying float vAlpha;
        void main(){
          float d=length(gl_PointCoord-.5); if(d>.5) discard;
          float a=smoothstep(.5,.05,d);
          gl_FragColor=vec4(vColor,a*vAlpha);
        }`,
    });

    const points = new THREE.Points(geo, mat);
    const group = new THREE.Group();
    group.add(points);
    scene.add(group);

    // Ambient dust field
    const DN = isMobile ? 260 : 600;
    const dpos = new Float32Array(DN * 3);
    for (let i = 0; i < DN; i++) {
      dpos[i * 3] = rnd(-14, 14);
      dpos[i * 3 + 1] = rnd(-9, 9);
      dpos[i * 3 + 2] = rnd(-10, 3);
    }
    const dgeo = new THREE.BufferGeometry();
    dgeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
    const dot = document.createElement('canvas');
    dot.width = dot.height = 64;
    const dc = dot.getContext('2d')!;
    const gr = dc.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    dc.fillStyle = gr;
    dc.fillRect(0, 0, 64, 64);
    const dustTexture = new THREE.CanvasTexture(dot);
    const dustMat = new THREE.PointsMaterial({
      size: 0.07,
      map: dustTexture,
      transparent: true,
      opacity: 0.28,
      color: 0x7c3aed,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const dust = new THREE.Points(dgeo, dustMat);
    scene.add(dust);

    // Scroll -> morph
    let meta: Array<{ c: number; shape: number; x: number; y: number; s: number }> = [];
    const measure = () => {
      const sections = [...document.querySelectorAll<HTMLElement>('main section')];
      meta = sections.map((s) => {
        const r = s.getBoundingClientRect();
        return {
          c: r.top + window.scrollY + r.height / 2,
          shape: Number(s.dataset.shape ?? 0),
          x: Number(s.dataset.x ?? 0),
          y: Number(s.dataset.y ?? 0),
          s: Number(s.dataset.s ?? 1),
        };
      });
    };
    measure();

    const target = { morph: 0, x: 0, y: 0, s: 1 };
    const cur = { morph: 0, x: 0, y: 0, s: 1 };
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    let lastActive = -1;

    const fromScroll = () => {
      if (!meta.length) return;
      const mid = window.scrollY + window.innerHeight / 2;
      let i = 0;
      while (i < meta.length - 1 && mid > meta[i + 1].c) i++;
      const A = meta[i];
      const B = meta[Math.min(i + 1, meta.length - 1)];
      let t = B === A ? 0 : (mid - A.c) / (B.c - A.c);
      t = Math.min(Math.max(t, 0), 1);
      const e = t * t * (3 - 2 * t);
      const mob = window.innerWidth < 760;
      target.morph = lerp(A.shape, B.shape, e);
      target.x = mob ? 0 : lerp(A.x, B.x, e);
      target.y = lerp(A.y, B.y, e);
      target.s = lerp(A.s, B.s, e) * (mob ? 0.62 : window.innerWidth < 1080 ? 0.8 : 1);

      const active = t > 0.5 ? i + 1 : i;
      if (active !== lastActive) {
        lastActive = active;
        onSectionChangeRef.current(active);
      }
    };
    fromScroll();

    // Smooth scroll
    let lenis: Lenis | null = null;
    const anchorHandlers: Array<{ el: HTMLAnchorElement; fn: (e: Event) => void }> = [];
    if (!reduce) {
      lenis = new Lenis({ duration: 1.25, smoothWheel: true });
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
        const fn = (e: Event) => {
          const id = a.getAttribute('href');
          if (id && id.length > 1) {
            e.preventDefault();
            lenis?.scrollTo(id, { offset: 0 });
          }
        };
        a.addEventListener('click', fn);
        anchorHandlers.push({ el: a, fn });
      });
    }
    window.addEventListener('scroll', fromScroll, { passive: true });

    // Pointer tracking
    const ndc = new THREE.Vector2();
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hit = new THREE.Vector3();
    const mouseWorld = new THREE.Vector3(99, 99, 0);
    let mouseStrT = 0;
    let lastMove = 0;
    let mx = 0;
    let my = 0;
    let ox = window.innerWidth / 2;
    let oy = window.innerHeight / 2;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX;
      my = e.clientY;
      ndc.set((mx / window.innerWidth) * 2 - 1, -(my / window.innerHeight) * 2 + 1);
      lastMove = performance.now();
      mouseStrT = 1;
      orb.style.opacity = '1';
    };
    const onPointerLeave = () => {
      mouseStrT = 0;
      orb.style.opacity = '0';
    };
    window.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      measure();
      fromScroll();
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('load', onResize);

    const clock = new THREE.Clock();
    let helixRot = 0;
    let rafId = 0;

    const frame = (now: number) => {
      lenis?.raf(now);
      const dt = Math.min(clock.getDelta(), 0.05);
      const speed = reduce ? 0.25 : 1;
      uniforms.uTime.value += dt * speed;
      const k = 1 - Math.pow(0.0016, dt);

      cur.morph = lerp(cur.morph, target.morph, k * 0.9);
      cur.x = lerp(cur.x, target.x, k);
      cur.y = lerp(cur.y, target.y, k);
      cur.s = lerp(cur.s, target.s, k);
      uniforms.uMorph.value = cur.morph;

      if (performance.now() - lastMove > 2600) mouseStrT = 0;
      uniforms.uMouseStr.value = lerp(uniforms.uMouseStr.value, mouseStrT, k * 0.6);
      uniforms.uHi.value = hiRef.current.value;
      uniforms.uHiAmt.value = lerp(uniforms.uHiAmt.value, hiRef.current.target, k);

      ray.setFromCamera(ndc, camera);
      if (ray.ray.intersectPlane(plane, hit)) mouseWorld.lerp(hit, k * 1.4);
      uniforms.uMouse.value.copy(mouseWorld);

      ox = lerp(ox, mx, k * 1.2);
      oy = lerp(oy, my, k * 1.2);
      orb.style.transform = `translate(${ox}px,${oy}px)`;

      const t = uniforms.uTime.value;
      const nx = ndc.x;
      const ny = ndc.y;
      group.position.set(cur.x, cur.y, 0);
      group.scale.setScalar(cur.s);

      const helixW = 1 - Math.min(Math.abs(cur.morph - 3), 1);
      const planeW = 1 - Math.min(Math.abs(cur.morph - 4), 1);
      group.rotation.x = lerp(
        group.rotation.x,
        ny * 0.22 - planeW * 0.08 + Math.sin(t * 0.2) * 0.06,
        k * 0.5
      );
      group.rotation.y = lerp(
        group.rotation.y,
        nx * 0.32 +
          Math.sin(t * 0.13) * 0.28 * (1 - helixW) +
          cur.morph * 0.35 * (1 - helixW - planeW),
        k * 0.5
      );
      group.rotation.z = Math.sin(t * 0.1) * 0.05;
      helixRot = helixW > 0 ? helixRot + dt * 0.3 * speed : 0;
      points.rotation.x = helixRot * helixW;

      dust.rotation.y = t * 0.01;
      dust.position.y = (window.scrollY / window.innerHeight) * 0.6;
      camera.position.x = lerp(camera.position.x, nx * 0.25, k * 0.4);
      camera.position.y = lerp(camera.position.y, ny * 0.18, k * 0.4);
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', fromScroll);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onResize);
      anchorHandlers.forEach(({ el, fn }) => el.removeEventListener('click', fn));
      lenis?.destroy();
      geo.dispose();
      mat.dispose();
      dgeo.dispose();
      dustMat.dispose();
      dustTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <>
      <canvas id="gl" ref={canvasRef} aria-hidden="true" />
      <div className="aura" />
      <div className="grain" />
      <div className="orb" id="orb" ref={orbRef} />
    </>
  );
}
