import * as THREE from "three";
import { shaderMaterial } from "@react-three/drei";

// Texture neutre de repli pour éviter toute désynchronisation WebGL
function createFallbackTexture(r = 128, g = 128, b = 128, a = 255): THREE.DataTexture {
  const data = new Uint8Array([r, g, b, a]);
  const texture = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
  texture.needsUpdate = true;
  return texture;
}

const defaultTexture = createFallbackTexture();

export const DistortionMaterial = shaderMaterial(
  {
    uTexture1: defaultTexture,
    uTexture2: defaultTexture,
    uDisp: defaultTexture,
    uProgress: 0.0,
    uIntensity: 0.38,
    uTime: 0.0,
    uOpacity: 1.0,
    uResolution: new THREE.Vector2(1, 1),
  },
  // Vertex Shader
  `
    varying vec2 vUv;

    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  // Fragment Shader avec distorsion liquide et aberration chromatique
  `
    uniform sampler2D uTexture1;
    uniform sampler2D uTexture2;
    uniform sampler2D uDisp;
    uniform float uProgress;
    uniform float uIntensity;
    uniform float uTime;
    uniform float uOpacity;
    varying vec2 vUv;

    // Simplex Noise 2D fluide pour distorsion organique Awwwards
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

    float snoise(vec2 v) {
      const vec4 C = vec4(
        0.211324865405187,
        0.366025403784439,
        -0.577350269189626,
        0.024390243902439
      );
      vec2 i  = floor(v + dot(v, C.yy));
      vec2 x0 = v - i + dot(i, C.xx);
      vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod289(i);
      vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
      vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
      m = m * m;
      m = m * m;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
      vec3 g;
      g.x  = a0.x * x0.x + h.x * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    void main() {
      vec2 uv = vUv;

      // Calcul du déplacement liquide organique
      float noise = snoise(uv * 3.5 + vec2(uTime * 0.35, uTime * 0.25));
      vec4 disp = texture2D(uDisp, uv);
      float displacement = (disp.r > 0.01) ? disp.r : (noise * 0.5 + 0.5);

      // Distorsion maximale au point culminant de la transition (uProgress = 0.5)
      float factor = sin(uProgress * 3.14159265);
      vec2 uvDisplaced1 = uv + vec2(displacement * factor * uIntensity, displacement * factor * uIntensity * 0.7);
      vec2 uvDisplaced2 = uv - vec2((1.0 - displacement) * factor * uIntensity, (1.0 - displacement) * factor * uIntensity * 0.7);

      // Aberration chromatique subtile (RGB shift)
      float r1 = texture2D(uTexture1, uvDisplaced1 + vec2(0.006 * factor, 0.0)).r;
      float g1 = texture2D(uTexture1, uvDisplaced1).g;
      float b1 = texture2D(uTexture1, uvDisplaced1 - vec2(0.006 * factor, 0.0)).b;
      vec4 color1 = vec4(r1, g1, b1, 1.0);

      float r2 = texture2D(uTexture2, uvDisplaced2 + vec2(0.006 * factor, 0.0)).r;
      float g2 = texture2D(uTexture2, uvDisplaced2).g;
      float b2 = texture2D(uTexture2, uvDisplaced2 - vec2(0.006 * factor, 0.0)).b;
      vec4 color2 = vec4(r2, g2, b2, 1.0);

      // Fondu enchaîné distordu
      vec4 finalColor = mix(color1, color2, uProgress);

      // Vignette sombre minérale sur les bords
      float vignette = distance(uv, vec2(0.5));
      vignette = smoothstep(0.4, 0.85, vignette);
      finalColor.rgb = mix(finalColor.rgb, vec3(0.07, 0.15, 0.11), vignette * 0.35);

      gl_FragColor = vec4(finalColor.rgb, finalColor.a * uOpacity);
    }
  `
);

export type DistortionMaterialInstance = THREE.ShaderMaterial & {
  uTexture1: THREE.Texture;
  uTexture2: THREE.Texture;
  uDisp: THREE.Texture;
  uProgress: number;
  uIntensity: number;
  uTime: number;
  uOpacity: number;
  uResolution: THREE.Vector2;
};
