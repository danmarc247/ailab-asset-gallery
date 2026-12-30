@fragment
fn main(@builtin(position) pos: vec4f) -> @location(0) vec4f {
    let p = pos.xy / 384.0 - vec2f(1.0);
    let d = p.y + 0.46 * sin(4.0 * p.x);
    let c = vec3f(0.04, 0.04, 0.15) + vec3f(0.1, 0.81, 0.95) * exp(-4.0 * abs(d)) * (0.52 + 0.48 * cos(120.0 * d));
    return vec4f(c, 1.0);
}

