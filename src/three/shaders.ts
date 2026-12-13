export const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`

/** shared displacement: p is a unit-sphere direction */
export const displace = /* glsl */ `
uniform float uTime;
uniform float uAmp;
uniform vec3 uMouse;
float disp(vec3 p){
  float t = uTime * 0.22;
  float n = snoise(p * 1.1 + vec3(0.0, t, 0.0)) * 0.62 + snoise(p * 2.3 - vec3(t, 0.0, t * 0.7)) * 0.38;
  float m = smoothstep(1.5, 0.0, distance(p, normalize(uMouse + vec3(0.0, 0.0, 0.0001))));
  return n * uAmp + m * 0.09;
}`

export const solidVert = /* glsl */ `
${noise}
${displace}
varying vec3 vN; varying vec3 vView; varying vec3 vViewPos; varying vec3 vObj;
void main(){
  vec3 n0 = normalize(position);
  vec3 t1 = normalize(cross(n0, vec3(0.0, 1.0, 0.001)));
  vec3 t2 = cross(n0, t1);
  float e = 0.025;
  vec3 a = n0 * (1.0 + disp(n0));
  vec3 q1 = normalize(n0 + t1 * e); vec3 b = q1 * (1.0 + disp(q1));
  vec3 q2 = normalize(n0 + t2 * e); vec3 c = q2 * (1.0 + disp(q2));
  vec3 nn = normalize(cross(b - a, c - a)); if (dot(nn, n0) < 0.0) nn = -nn;
  vec3 pos = a * 1.6;
  vObj = pos;
  vN = normalize(normalMatrix * nn);
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  vViewPos = mv.xyz; vView = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`

export const solidFrag = /* glsl */ `
varying vec3 vN; varying vec3 vView; varying vec3 vViewPos; varying vec3 vObj;
uniform vec3 uLight; uniform float uFlat; uniform float uOp; uniform float uSolidW;
void main(){
  vec3 smoothN = normalize(vN);
  vec3 flatN = normalize(cross(dFdx(vViewPos), dFdy(vViewPos)));
  vec3 n = normalize(mix(smoothN, flatN, uFlat));
  vec3 v = normalize(vView);
  float fres = pow(1.0 - max(dot(n, v), 0.0), 2.3);
  vec3 L = normalize(uLight);
  float diff = max(dot(n, L), 0.0);
  vec3 h = normalize(L + v);
  float spec = pow(max(dot(n, h), 0.0), 70.0);
  vec3 deep = vec3(0.02, 0.05, 0.16);
  vec3 blue = vec3(0.145, 0.388, 0.92);
  vec3 cyan = vec3(0.024, 0.714, 0.83);
  vec3 col = mix(deep, blue, diff * 0.85 + fres * 0.35);
  col = mix(col, cyan, fres * 0.95 + smoothstep(0.2, 1.6, vObj.y) * 0.12);
  col += spec * 0.85;
  float a = (0.16 + fres * 0.8 + spec) * uSolidW * uOp;
  gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
}`

export const wireVert = /* glsl */ `
${noise}
${displace}
varying vec3 vObj;
void main(){
  vec3 n0 = normalize(position);
  vec3 pos = n0 * (1.0 + disp(n0)) * 1.6;
  vObj = pos;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}`
export const wireFrag = /* glsl */ `
varying vec3 vObj; uniform float uWireW; uniform float uOp;
void main(){
  vec3 blue = vec3(0.145, 0.388, 0.92); vec3 cyan = vec3(0.024, 0.714, 0.83);
  vec3 col = mix(blue, cyan, smoothstep(-1.6, 1.6, vObj.y));
  gl_FragColor = vec4(col, uWireW * uOp * 0.8);
}`

export const pointsVert = /* glsl */ `
${noise}
${displace}
attribute float aRand;
uniform float uScatter; uniform float uPR; uniform float uPointsW;
varying float vR; varying float vA;
void main(){
  vec3 n0 = normalize(position);
  vec3 pos = n0 * (1.0 + disp(n0)) * 1.6;
  // "discover": points drift loose around the form
  vec3 dir = normalize(vec3(snoise(n0 * 3.0 + aRand), snoise(n0 * 3.0 + aRand + 7.0), snoise(n0 * 3.0 + aRand + 13.0)));
  pos += dir * uScatter * (0.5 + aRand * 2.6);
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_PointSize = (0.55 + aRand * 0.9) * uPR * (130.0 / -mv.z);
  vR = aRand; vA = uPointsW;
  gl_Position = projectionMatrix * mv;
}`
export const pointsFrag = /* glsl */ `
varying float vR; varying float vA; uniform float uOp;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  vec3 col = mix(vec3(0.024, 0.714, 0.83), vec3(0.8, 0.9, 1.0), vR * 0.6);
  gl_FragColor = vec4(col, a * a * vA * uOp * 0.9);
}`

export const dustVert = /* glsl */ `
attribute float aRand;
uniform float uTime; uniform float uPR; uniform float uVel;
varying float vA; varying float vR;
void main(){
  vec3 p = position;
  p.y = mod(p.y + uTime * (0.05 + aRand * 0.08) + 12.0, 24.0) - 12.0;
  p.x += sin(uTime * 0.2 + aRand * 20.0) * 0.25;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = (0.5 + aRand * 1.3) * uPR * (60.0 / -mv.z) * (1.0 + min(abs(uVel), 3.0) * 0.12);
  vA = smoothstep(-26.0, -6.0, mv.z) * (0.25 + aRand * 0.55);
  vR = aRand;
  gl_Position = projectionMatrix * mv;
}`
export const dustFrag = /* glsl */ `
varying float vA; varying float vR; uniform float uOp;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.05, d);
  vec3 col = mix(vec3(0.35, 0.55, 1.0), vec3(0.3, 0.9, 1.0), vR);
  gl_FragColor = vec4(col, a * vA * uOp);
}`
