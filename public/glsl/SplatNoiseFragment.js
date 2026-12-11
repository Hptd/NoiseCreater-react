const FragShader = /*glsl*/`
// 墨点飞溅（静态特效贴图）：多层墨斑 + 卫星小星 + 渗墨。
// 每个墨点/小星按自身随机值从 4 色渐变取色；底色可自定义。
// 开启公共 Alpha 通道时，alpha 取墨点/小星覆盖值，可当遮罩/溶解贴图使用。
varying vec2 vUv;
uniform float uvScale;
uniform float uvMoveX;
uniform float uvMoveY;
uniform float uvScaleX;
uniform float uvScaleY;
uniform float brightness;
uniform bool colorRev;
uniform bool useAlpha;

uniform float scale;
uniform float size;
uniform float prob;
uniform float spike;
uniform float bleed;
uniform float seed;
uniform float starCount;
uniform float starSize;
uniform vec3 color1;
uniform vec3 color2;
uniform vec3 color3;
uniform vec3 color4;
uniform vec3 bgColor;
uniform bool colorRem;

float hash21(vec2 p){
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

vec2 hash22(vec2 p){
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return fract(sin(p) * 43758.5453);
}

vec3 palette4(float t){
    t = clamp(t, 0.0, 1.0);
    if(t < 0.3333){
        return mix(color1, color2, t * 3.0);
    }
    if(t < 0.6666){
        return mix(color2, color3, (t - 0.3333) * 3.0);
    }
    return mix(color3, color4, (t - 0.6666) * 3.0);
}

vec4 splatLayer(vec2 p, float sc, float sd){
    vec2 g = p * sc + vec2(sd * 3.1, sd * 7.7);
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float h = hash21(id + sd);
    float alive = step(h, prob);
    vec3 cellInk = palette4(hash21(id + sd + 17.77));
    vec2 c = (hash22(id + sd * 1.7) - 0.5) * 0.6;
    vec2 d = f - c;
    float dist = length(d);
    float ang = atan(d.y, d.x);
    float wob = 0.60 + 0.40 * spike * sin(ang * 6.0 + h * 30.0);
    float rad = (0.10 + 0.20 * hash21(id + sd * 4.3)) * wob * size;
    float dropA = smoothstep(rad, rad * 0.92, dist) * alive * 0.90;
    float bleedA = smoothstep(rad * 1.35, rad * 0.95, dist) * alive * 0.25 * bleed;
    vec4 acc = vec4(cellInk * (dropA + bleedA), dropA + bleedA);
    for(int k = 0; k < 10; k++){
        if(float(k) < starCount){
            float fk = float(k);
            vec2 sp = (hash22(id + fk * 7.7 + sd) - 0.5) * 0.9;
            float sdist = length(f - sp);
            float srad = 0.012 * starSize;
            float starA = smoothstep(srad, 0.0, sdist) * step(0.70, hash21(id + fk * 3.1 + sd)) * alive * 0.70;
            vec3 starInk = palette4(hash21(id + fk * 5.9 + sd + 33.3));
            acc += vec4(starInk * starA, starA);
        }
    }
    return acc;
}

void main(){
    vec2 mainUv = vec2(vUv.x * uvScaleX + uvMoveX, vUv.y * uvScaleY + uvMoveY) * uvScale;
    vec2 p = (mainUv - 0.5) * 2.0 * scale;

    vec4 a = splatLayer(p, 5.0, 1.0 + seed)
           + splatLayer(p * 1.35, 8.0, 2.0 + seed) * 0.6
           + splatLayer(p * 0.7, 11.0, 3.0 + seed) * 0.35;

    float s = clamp(a.a, 0.0, 1.0);
    vec3 ink = a.rgb / max(a.a, 0.00001);
    vec3 col = mix(bgColor, ink, s * 0.92);

    if(colorRem){ col = vec3(dot(col, vec3(0.299, 0.587, 0.114))); }
    col = max(vec3(0.0), min(vec3(1.0), col + brightness));
    if(colorRev){ col = 1.0 - col; }

    gl_FragColor = vec4(col, 1.0);
    if(useAlpha){ gl_FragColor.a = s; }
}`
export default FragShader
