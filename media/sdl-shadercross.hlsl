static float4 gl_FragCoord;
static float4 color;

struct SPIRV_Cross_Input
{
    float4 gl_FragCoord : SV_Position;
};

struct SPIRV_Cross_Output
{
    float4 color : SV_Target0;
};

void main_inner()
{
    float2 p = (gl_FragCoord.xy / 384.0f.xx) - 1.0f.xx;
    p = mul(p, float2x2(float2(0.800000011920928955078125f, 0.60000002384185791015625f), float2(-0.60000002384185791015625f, 0.800000011920928955078125f)));
    float2 f = abs(frac(p * 3.0f) - 0.5f.xx);
    float t = step(0.23999999463558197021484375f, f.x) + step(0.23999999463558197021484375f, f.y);
    float3 c = lerp(float3(0.0199999995529651641845703125f, 0.12999999523162841796875f, 0.1599999964237213134765625f), float3(0.699999988079071044921875f, 0.10999999940395355224609375f, 0.07999999821186065673828125f), (0.5f * t).xxx);
    c += (float3(0.75f, 0.680000007152557373046875f, 0.4099999964237213134765625f) * (step(0.467999994754791259765625f, f.x) + step(0.467999994754791259765625f, f.y)));
    c *= (0.829999983310699462890625f + (0.17000000178813934326171875f * sin(900.0f * (p.x + p.y))));
    color = float4(clamp(c, 0.0f.xxx, 1.0f.xxx), 1.0f);
}

SPIRV_Cross_Output main(SPIRV_Cross_Input stage_input)
{
    gl_FragCoord = stage_input.gl_FragCoord;
    gl_FragCoord.w = 1.0 / gl_FragCoord.w;
    main_inner();
    SPIRV_Cross_Output stage_output;
    stage_output.color = color;
    return stage_output;
}
