const FragShader = /*glsl*/`
// 分层色阶波浪（原 Shadertoy GLSL3 版移植）
// 移植说明：mainImage → main/vUv；正方形画布去掉 iResolution 比例；调色板数组改 if 链；
// 越界的调色板下标钳制到 0~3；未使用的 PF 调色板与 main 内死代码删除；
// 负底数幂改为 abs 版本（数学等价，规避 GLSL pow 未定义行为）；
// 显示方向改为纵向：交换 x/y 并把内容放大居中，使整幅构图完整可见（ART_FIT 按实测内容边界取 1.45）。
varying vec2 vUv;
uniform float uvScale;
uniform float uvMoveX;
uniform float uvMoveY;
uniform float uvScaleX;
uniform float uvScaleY;
uniform float brightness;
uniform float iTime;
uniform bool colorRev;
uniform bool useAlpha;

uniform float speed;
uniform float freq;
uniform float octaves;
uniform float edge;
uniform vec3 color1;
uniform vec3 color2;
uniform vec3 color3;
uniform vec3 color4;
uniform vec3 bgColor;
uniform bool colorRem;

// 原构图是横向长条（实测内容边界 x:0.30~0.90、y:0.34~0.66，内容中心 x=0.60、y=0.50）；
// 交换 x/y 转纵向后再旋转 180°（上下翻转），并以内容中心为锚点缩放（1.45 的一半），
// 四周留足边距，保证内容完整且不贴边框。
const vec2 ART_CENTER = vec2(0.6, 0.5);
const float ART_FIT = 0.725;

vec2 artUv(vec2 uv) {
    vec2 p = 1.0 - uv.yx;
    return (p - 0.5) / ART_FIT + ART_CENTER;
}

vec3 n_rand3(vec3 p) {
    vec3 r =
        fract(
            sin(
                vec3(
                    dot(p, vec3(127.1,311.7,371.8)),
                    dot(p, vec3(269.5,183.3,456.1)),
                    dot(p, vec3(352.5,207.3,198.67))
                )
            ) * 43758.5453
        ) * 2.0 - 1.0;
    return normalize(vec3(r.x/cos(r.x), r.y/cos(r.y), r.z/cos(r.z)));
}

float noise(vec3 p) {
    vec3 fv = fract(p);
    vec3 nv = vec3(floor(p));

    vec3 u = fv*fv*fv*(fv*(fv*6.0-15.0)+10.0);

    return (
        mix(
            mix(
                mix(
                    dot( n_rand3( nv+vec3(0.0,0.0,0.0) ), fv-vec3(0.0,0.0,0.0)),
                    dot( n_rand3( nv+vec3(1.0,0.0,0.0) ), fv-vec3(1.0,0.0,0.0)),
                    u.x
                ),
                mix(
                    dot( n_rand3( nv+vec3(0.0,1.0,0.0) ), fv-vec3(0.0,1.0,0.0)),
                    dot( n_rand3( nv+vec3(1.0,1.0,0.0) ), fv-vec3(1.0,1.0,0.0)),
                    u.x
                ),
                u.y
            ),
            mix(
                mix(
                    dot( n_rand3( nv+vec3(0.0,0.0,1.0) ), fv-vec3(0.0,0.0,1.0)),
                    dot( n_rand3( nv+vec3(1.0,0.0,1.0) ), fv-vec3(1.0,0.0,1.0)),
                    u.x
                ),
                mix(
                    dot( n_rand3( nv+vec3(0.0,1.0,1.0) ), fv-vec3(0.0,1.0,1.0)),
                    dot( n_rand3( nv+vec3(1.0,1.0,1.0) ), fv-vec3(1.0,1.0,1.0)),
                    u.x
                ),
                u.y
            ),
            u.z
       )
  );
}

float oct_noise(vec3 pos, float o) {
    float ns = 0.0;
    float d = 0.0;

    int io = int(o);
    float fo = fract(o);

    for(int i=0;i<=io;++i) {
        float v = pow(2.0,float(i));
        d += 1.0/v;
        ns += noise(pos*v)*(1.0/v);
    }

    float v = pow(2.0,float(io+1));
    d += 1.0*fo/v;
    ns += noise(pos*v)*(1.0*fo/v);

    return ns/d;
}

float posterize(float v, int n) {
    float fn = float(n);
    return floor(v*fn)/(fn-1.);
}

float f (vec2 uv) {
    vec2 pos = uv;
    pos *= freq;

    float t = iTime * speed;

    float base = (-pow(abs(uv.y-.5)*2.,2.)+pow(abs(uv.x+.1),8.)-pow(abs(uv.x+.1),10.))*10.-pow(abs(1.1-uv.x), 10.);
    float wave = oct_noise(vec3(pos+vec2(t*8.,0.), t*.5), max((1.-uv.x)*octaves, 0.0))/2.;
    float flares = pow(abs(sin(1.-(noise(vec3(pos*2.+vec2(t*16.,0.), t)))*3.141592653689)),4.)/16.;

    return base+wave+flares;
}

vec2 grad( vec2 x ) {
    vec2 h = vec2( 0.01, 0.0 );
    return vec2( f(x+h.xy) - f(x-h.xy),
                 f(x+h.yx) - f(x-h.yx) )/(2.0*h.x);
}

float border (vec2 uv) {
    float v = f( uv );
    vec2  g = grad( uv );
    float de = abs(v)/length(g);

    return smoothstep( 1.0*edge, 2.0*edge, de );
}

vec3 paletteColor(int idx) {
    if(idx <= 0) return color1;
    if(idx == 1) return color2;
    if(idx == 2) return color3;
    return color4;
}

void main(){
    vec2 mainUv = vec2(vUv.x * uvScaleX + uvMoveX, vUv.y * uvScaleY + uvMoveY) * uvScale;
    vec2 auv = artUv(mainUv);

    float value = f(auv);

    float b = step(.5, border(auv));
    float alpha = step(0., value);
    int idx = int(clamp(posterize(value, 4) * 4.0, 0.0, 3.0));
    vec3 col = paletteColor(idx) - vec3(1.0-alpha) - (1.0-b);

    if(alpha == 0.) col = bgColor;

    if(colorRem){ col = vec3(dot(col, vec3(0.299,0.587,0.114))); }
    col = max(vec3(0.), min(vec3(1.), col + brightness));
    if(colorRev){ col = 1.0 - col; }

    gl_FragColor = vec4(col, 1.0);
    if(useAlpha){ gl_FragColor.a = alpha; }
}`
export default FragShader
