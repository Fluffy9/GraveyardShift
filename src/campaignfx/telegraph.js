// Shared floor-telegraph pieces: the ring/disc shader every warning circle uses, and the two world colours.
import * as THREE from 'three';
import { scene } from '../render.js';

export const AMBER = new THREE.Color(0xffb85b), CYAN = new THREE.Color(0x7de3ff);
export const realmColor = realm => (realm ? CYAN : AMBER);

export const TELE = new THREE.PlaneGeometry(1, 1);
// uniforms: r (ring radius), w (band width), fill (charging disc 0..1 of r), size (plane size in world units), color, alpha
export function teleMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { color: { value: new THREE.Color() }, alpha: { value: 1 }, r: { value: 1 }, w: { value: 0.8 }, fill: { value: 0 }, size: { value: 1 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `uniform vec3 color; uniform float alpha, r, w, fill, size; varying vec2 vUv;
      void main(){ float d = length(vUv - 0.5) * size;                           // world-space distance from the centre
        float band = step(r - w * 0.5, d) * step(d, r + w * 0.5);             // the hit band
        float disc = step(d, r * fill) * 0.35;                                // charging fill
        float edge = step(r - 0.08, d) * step(d, r + 0.08) * 0.6;             // thin outline
        float a = max(band, max(disc, edge)) * alpha; if (a < 0.01) discard;
        gl_FragColor = vec4(color * (1.0 + band * 0.6), a); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
}

// A growable pool of flat telegraph planes at height y. pool.get(i) creates up to i; pool.hideFrom(n) hides the rest.
export function telePool(y) {
  const list = [];
  return {
    list,
    get(i) {
      while (list.length <= i) { const m = new THREE.Mesh(TELE, teleMaterial()); m.rotation.x = -Math.PI / 2; m.position.y = y; m.renderOrder = 3; scene.add(m); list.push(m); }
      return list[i];
    },
    hideFrom(n) { for (let i = n; i < list.length; i++) list[i].visible = false; },
  };
}
