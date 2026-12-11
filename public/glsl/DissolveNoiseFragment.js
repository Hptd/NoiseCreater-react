const FragShader = /*glsl*/`
// 溶解噪波（静态灰度特效贴图）：纯分形随机噪声 + 对比拉伸。
// 开启公共 Alpha 通道时，alpha 取噪波值，可当溶解/遮罩贴图使用。
varying vec2 vUv;
uniform float uvScale;
uniform float uvMoveX;
uniform float uvMoveY;
uniform float uvScaleX;
uniform float uvScaleY;
uniform float brightness;
uniform bool colorRev;
uniform bool useAlpha;

uniform float contrast;
uniform float octaves;
uniform float seed;

float hash21(vec2 p){
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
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
    float ws = 0.0;
    for(int i = 0; i < 8; i++){
        if(float(i) < octaves){
            v += a * vnoise(p);
            ws += a;
        }
        p = p * 2.03 + vec2(17.3, 9.1);
        a *= 0.5;
    }
    return v / max(ws, 0.0001);
}

void main(){
    vec2 mainUv = vec2(vUv.x * uvScaleX + uvMoveX, vUv.y * uvScaleY + uvMoveY) * uvScale;
    vec2 p = (mainUv - 0.5) * 2.0;
    p += vec2(seed * 13.7, seed * 7.3);

    float f = fbm(p * 3.0);
    f = clamp((f - 0.5) * contrast + 0.5, 0.0, 1.0);

    vec3 col = vec3(f);
    col = max(vec3(0.0), min(vec3(1.0), col + brightness));
    if(colorRev){ col = 1.0 - col; }

    gl_FragColor = vec4(col, 1.0);
    if(useAlpha){ gl_FragColor.a = f; }
}`
export default FragShader
