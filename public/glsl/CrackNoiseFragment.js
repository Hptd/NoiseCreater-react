const FragShader = /*glsl*/`
// 冰裂纹（静态特效贴图）：双层 Worley 边缘裂纹网络 + 渗墨。
// 开启公共 Alpha 通道时，alpha 取裂纹覆盖值，可当裂纹遮罩使用。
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
uniform float fineScale;
uniform float warp;
uniform float width;
uniform float fineWidth;
uniform float fineAmount;
uniform float strength;
uniform float bleed;
uniform vec3 crackColor;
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

float vnoise(vec2 p){
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f*f*(3.0-2.0*f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p){
    float v = 0.0;
    float a = 0.5;
    for(int i = 0; i < 5; i++){
        v += a * vnoise(p);
        p = p * 2.03 + vec2(17.3, 9.1);
        a *= 0.5;
    }
    return v;
}

float worleyEdge(vec2 p){
    vec2 ip = floor(p);
    vec2 fp = fract(p);
    float f1 = 8.0;
    float f2 = 8.0;
    for(int j = -1; j <= 1; j++){
        for(int i = -1; i <= 1; i++){
            vec2 g = vec2(float(i), float(j));
            vec2 o = hash22(ip + g);
            vec2 d = g + o - fp;
            float dd = length(d);
            if(dd < f1){ f2 = f1; f1 = dd; }
            else if(dd < f2){ f2 = dd; }
        }
    }
    return f2 - f1;
}

void main(){
    vec2 mainUv = vec2(vUv.x * uvScaleX + uvMoveX, vUv.y * uvScaleY + uvMoveY) * uvScale;
    vec2 p = (mainUv - 0.5) * 2.0;

    vec2 q = p + warp * vec2(fbm(p * 1.8), fbm(p * 1.8 + 4.2));
    float e1 = worleyEdge(q * scale);
    float e2 = worleyEdge(q * fineScale + 3.7);
    float w1 = width + 0.025 * (width / 0.035) * fbm(p * 2.0);
    float w2 = fineWidth + 0.015 * (fineWidth / 0.018) * fbm(p * 3.0 + 7.0);
    float crack = clamp(smoothstep(w1 + 0.02, w1 - 0.02, e1) + smoothstep(w2 + 0.015, w2 - 0.015, e2) * fineAmount, 0.0, 1.0);
    float val = 0.75 + 0.25 * fbm(p * 4.0);

    vec3 col = mix(bgColor, crackColor, crack * val * strength);
    float halo = smoothstep(w1 * 2.5, w1, e1) * bleed;
    col = mix(col, crackColor, halo);

    if(colorRem){ col = vec3(dot(col, vec3(0.299, 0.587, 0.114))); }
    col = max(vec3(0.0), min(vec3(1.0), col + brightness));
    if(colorRev){ col = 1.0 - col; }

    gl_FragColor = vec4(col, 1.0);
    if(useAlpha){ gl_FragColor.a = crack; }
}`
export default FragShader
