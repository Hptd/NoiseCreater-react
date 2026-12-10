const FragShader = /*glsl*/`
// 2D Fractal Brownian Motion Noise
// Made by Jacob Bingham (Zi7ar21) on August 1st, 2021 (Original from May 14th, 2020)
// Original: https://www.shadertoy.com/view/3dSBRh
// Shadertoy 版依赖 iChannel0 噪声纹理与 iChannel1~3 albedo 纹理；
// 此处 iChannel0 的纹理采样改用内置 hash 逐格生成，albedo 分支未参与最终输出已移除。
varying vec2 vUv;
uniform float uvScale;
uniform float uvMoveX;
uniform float uvMoveY;
uniform float uvScaleX;
uniform float uvScaleY;
uniform float brightness;
uniform bool colorRev;
uniform bool useAlpha;

uniform float fbmFreq;
uniform float octaves;
uniform float lacunarity;
uniform float gain;
uniform float warp;

// 原 scale(0.1) × texRes(256) 汇总为常量，颗粒大小统一由公共"噪波尺寸"控制
const float zoom = 25.6;

// Hash13 Hash without Sine: https://www.shadertoy.com/view/4djSRW
float hash(vec2 p, float t)
{
    vec3 p3 = vec3(p, t);
    p3  = fract(p3*0.1031);
    p3 += dot(p3, p3.zyx+31.32);
    return fract((p3.x+p3.y)*p3.z);
}

// Value Noise (manu210404's Improved Version)
float noise(vec2 p, float t)
{
    vec4 b = vec4(floor(p), ceil(p));
    vec2 f = smoothstep(0.0, 1.0, fract(p));
    return mix(mix(hash(b.xy, t), hash(b.zy, t), f.x), mix(hash(b.xw, t), hash(b.zw, t), f.x), f.y);
}

// Fractal Brownian Motion Noise
float fbm(vec2 pos, float octaves)
{
    float value = 0.0;
    float s = 1.0;
    float atten = 1.0;
    float t = 0.0;
    float weight = octaves;

    for(int i = 0; i < int(ceil(octaves)); i++)
    {
        t += atten * min(weight, 1.0);
        value += noise(pos*s, float(i)) * atten * min(weight, 1.0);
        s *= lacunarity;
        atten *= gain;
        weight -= 1.0;
    }
    if (t > 0.01)
       return value;

    return 0.0;
}

void main(){
    vec2 mainUv = vec2(vUv.x * uvScaleX + uvMoveX, vUv.y * uvScaleY + uvMoveY) * uvScale;

    vec2 cell = mainUv * zoom;

    float fbmSample = fbm(cell * fbmFreq, octaves);
    cell += (fbmSample * warp);

    // 原 texture(iChannel0, (floor(uv * textureRes) + 0.5) / textureRes).x
    float nz = hash(floor(cell), 0.0);

    nz = clamp(nz + brightness, 0.0, 1.0);
    if(colorRev){ nz = 1.0 - nz; }

    gl_FragColor = vec4(vec3(nz), 1.0);
    if(useAlpha){ gl_FragColor.a = nz; }
}`
export default FragShader
