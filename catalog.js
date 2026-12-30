const catalog = [
  {
    "id": "abyss-pack",
    "title": "Bathyscope",
    "tool": "Three.js + Csound",
    "url": "https://github.com/mrdoob/three.js",
    "category": "Workflows",
    "prompt": "Animate a diving robot from one concept with light shafts and sonar.",
    "caption": "Local FLUX and TRELLIS.2 turn a diving robot concept into a 3D character. A shader lights the deep sea. The sonar rings and the Csound pings share the same timeline.",
    "image": "media/abyss-pack.webp",
    "file": "media/abyss-pack.mp4",
    "command": "python3 ailab.py make diver output",
    "info": {
      "Input": "JSON source",
      "Output": "diver.zip",
      "Run time": "51.55 s · including preview",
      "Flux-image": "verified local model output",
      "Trellis-model": "verified local model output",
      "Frames": "144",
      "Drift": "16.31",
      "Seconds": "6",
      "Renderer": "Three.js · offline Chromium",
      "Audio": "Csound · stereo 48 kHz",
      "Helpers": "python3 → gltf-transform → node → blender → gltfpack → glslc → spirv-val → spirv-cross → xvfb-run → oiiotool → ktx → csound → esbuild → ffmpeg → ffprobe",
      "Alias": "diver",
      "Pipeline": "FLUX → TRELLIS.2 → glTF Transform → gltfpack → Shaderc → Cinder → KTX-Software → Three.js → Csound → FFmpeg",
      "Edit starter": "python3 ailab.py make copy diver diver.json",
      "Local kit": "Offline Three.js scene, GLB model, KTX2 texture, WAV, Csound score, contact sheet and MP4",
      "Public sample": "MP4 · 1152 × 648 · 24 fps · stereo, GLB, KTX2 and WAV",
      "Download": "MP4 · 4,269,359 bytes",
      "SHA-256": "6765eb679dacc397efed82fad161a58f685cf387364a923611ea8ca8a4acc5ba"
    },
    "related": [
      [
        "FLUX",
        "https://blackforestlabs.ai"
      ],
      [
        "TRELLIS.2",
        "https://github.com/microsoft/TRELLIS.2"
      ],
      [
        "glTF Transform",
        "https://gltf-transform.dev"
      ],
      [
        "gltfpack",
        "https://meshoptimizer.org/gltf"
      ],
      [
        "Shaderc",
        "https://github.com/google/shaderc"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ],
      [
        "KTX-Software",
        "https://github.com/KhronosGroup/KTX-Software"
      ],
      [
        "Three.js",
        "https://github.com/mrdoob/three.js"
      ],
      [
        "Csound",
        "https://csound.com"
      ],
      [
        "FFmpeg",
        "https://ffmpeg.org"
      ]
    ],
    "crop": false,
    "pair": false,
    "parts": [
      {
        "label": "Model",
        "file": "media/abyss-pack.glb",
        "sha256": "465e051b8dc0178c99e1a9ee77a310777a3b82e1b2e793a397b7e6d9cdc4f107"
      },
      {
        "label": "Texture",
        "file": "media/abyss-pack.ktx2",
        "sha256": "726c987ed79adfab0c4be163af54f24813fc33488ca535b46dbe344c1a068783"
      },
      {
        "label": "Sound",
        "file": "media/abyss-pack.wav",
        "sha256": "9e6a420de2d20c71ee5e4bb24ca425a49498201be8de61e15579df86314ca690"
      }
    ]
  },
  {
    "id": "dock-pack",
    "title": "Launch bay",
    "tool": "Three.js + Csound",
    "url": "https://github.com/mrdoob/three.js",
    "category": "Workflows",
    "prompt": "Build a spaceship launch kit with a starfield, a 3D ship, engine sounds and a trailer.",
    "caption": "An OpenSCAD hull gets a Blender cockpit and engines. Three.js flies the ship across a Cinder-rendered starfield with an original Csound engine sweep.",
    "image": "media/dock-pack.webp",
    "file": "media/dock-pack.mp4",
    "command": "python3 ailab.py make launch output",
    "info": {
      "Input": "SCAD source",
      "Output": "launch.zip",
      "Run time": "30.0 s · including preview",
      "Pipeline": "OpenSCAD → Blender → gltfpack → Shaderc → SPIRV-Cross → Cinder → KTX-Software → Three.js → Csound → FFmpeg",
      "Frames": "144",
      "Drift": "22.15",
      "Seconds": "6",
      "Renderer": "Three.js · offline Chromium",
      "Audio": "Csound · stereo 48 kHz",
      "Helpers": "openscad → blender → gltfpack → node → glslc → spirv-val → spirv-cross → xvfb-run → oiiotool → ktx → csound → esbuild → ffmpeg → ffprobe",
      "Alias": "launch",
      "Edit starter": "python3 ailab.py make copy launch ship.scad",
      "Local kit": "Offline Three.js scene, GLB model, KTX2 texture, WAV, Csound score, contact sheet and MP4",
      "Public sample": "MP4 · 1152 × 648 · 24 fps · stereo, GLB, KTX2 and WAV",
      "Download": "MP4 · 2,327,871 bytes",
      "SHA-256": "d337690d59821c6d6ca50755e79874064ff4f8f9c72fefcc67379a32420d582f"
    },
    "related": [
      [
        "OpenSCAD",
        "https://openscad.org"
      ],
      [
        "Blender",
        "https://www.blender.org"
      ],
      [
        "gltfpack",
        "https://meshoptimizer.org/gltf"
      ],
      [
        "Shaderc",
        "https://github.com/google/shaderc"
      ],
      [
        "SPIRV-Cross",
        "https://github.com/KhronosGroup/SPIRV-Cross"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ],
      [
        "KTX-Software",
        "https://github.com/KhronosGroup/KTX-Software"
      ],
      [
        "Three.js",
        "https://github.com/mrdoob/three.js"
      ],
      [
        "Csound",
        "https://csound.com"
      ],
      [
        "FFmpeg",
        "https://ffmpeg.org"
      ]
    ],
    "crop": false,
    "pair": false,
    "parts": [
      {
        "label": "Model",
        "file": "media/dock-pack.glb",
        "sha256": "14425f7e3e396b8ccab29f5cd61e93395d1803f30186301b53af0ff75fa0485b"
      },
      {
        "label": "Texture",
        "file": "media/dock-pack.ktx2",
        "sha256": "e468b1817dff9f68ce9cba5a5faa82a785d35b1d7bb6f6ff561399b6b9328362"
      },
      {
        "label": "Sound",
        "file": "media/dock-pack.wav",
        "sha256": "5bf8e88bc10f0dfd1322fcb439aa2b93310c66600a705687a6d60922a8b6eccd"
      }
    ]
  },
  {
    "id": "alpine-pack",
    "title": "Last ascent",
    "tool": "Three.js + Csound",
    "url": "https://github.com/mrdoob/three.js",
    "category": "Workflows",
    "prompt": "Make an alpine title sequence with a moving train, 3D lettering and track sounds.",
    "caption": "A locally animated mountain railway passes under an extruded Coldtype title. The still becomes a reflection map for the gold lettering. Csound adds the wheels and whistle.",
    "image": "media/alpine-pack.webp",
    "file": "media/alpine-pack.mp4",
    "command": "python3 ailab.py make rail output",
    "info": {
      "Input": "JSON source",
      "Output": "alpine.zip",
      "Run time": "55.29 s · including preview",
      "Pipeline": "FLUX → LTX → Coldtype → Inkscape → Blender → gltfpack → KTX-Software → Three.js → Csound → FFmpeg",
      "Flux-image": "verified local model output",
      "Ltx-animate": "verified local model output",
      "Frames": "144",
      "Drift": "30.16",
      "Seconds": "6",
      "Renderer": "Three.js · offline Chromium",
      "Audio": "Csound · stereo 48 kHz",
      "Helpers": "python3 → python → inkscape → blender → gltfpack → node → oiiotool → ktx → csound → esbuild → ffmpeg → ffprobe",
      "Alias": "rail",
      "Edit starter": "python3 ailab.py make copy rail rail.json",
      "Local kit": "Offline Three.js scene, GLB model, KTX2 texture, WAV, Csound score, contact sheet and MP4",
      "Public sample": "MP4 · 1152 × 648 · 24 fps · stereo, GLB, KTX2 and WAV",
      "Download": "MP4 · 3,847,404 bytes",
      "SHA-256": "a41291eee1a19e318f7ac171e70d734ddaf617c19dd1abeb767a35d0d634c4d0"
    },
    "related": [
      [
        "FLUX",
        "https://blackforestlabs.ai"
      ],
      [
        "LTX",
        "https://github.com/Lightricks/LTX-2"
      ],
      [
        "Coldtype",
        "https://github.com/coldtype/coldtype"
      ],
      [
        "Inkscape",
        "https://inkscape.org"
      ],
      [
        "Blender",
        "https://www.blender.org"
      ],
      [
        "gltfpack",
        "https://meshoptimizer.org/gltf"
      ],
      [
        "KTX-Software",
        "https://github.com/KhronosGroup/KTX-Software"
      ],
      [
        "Three.js",
        "https://github.com/mrdoob/three.js"
      ],
      [
        "Csound",
        "https://csound.com"
      ],
      [
        "FFmpeg",
        "https://ffmpeg.org"
      ]
    ],
    "crop": false,
    "pair": false,
    "parts": [
      {
        "label": "Model",
        "file": "media/alpine-pack.glb",
        "sha256": "42cfc3c60ad9cf7567ac2ec4b2afb483402c49e1e01f0b7f2547457fd2f85d1b"
      },
      {
        "label": "Texture",
        "file": "media/alpine-pack.ktx2",
        "sha256": "964b33136928fd049aa1fb9001a1fe621bbf364ecebe1a10dea285d996bf623d"
      },
      {
        "label": "Sound",
        "file": "media/alpine-pack.wav",
        "sha256": "c5b7a3356e4d8844973690f66701d9bfc1d6e34bce51ebe18f33d5e2785079b3"
      }
    ]
  },
  {
    "id": "rose-window",
    "title": "Rose window",
    "tool": "SVG + Inkscape + KTX-Software",
    "url": "https://www.w3.org/TR/SVG2/",
    "category": "Workflows",
    "prompt": "Cut a stained glass rose window into a game texture.",
    "caption": "A polar SVG design becomes an illuminated rosette. Inkscape rasterizes the glass and KTX builds a texture with mipmaps.",
    "image": "media/rose-window.webp",
    "file": "media/rose-window.ktx2",
    "command": "python3 ailab.py make rose output",
    "info": {
      "Input": "JSON source",
      "Output": "window.ktx2",
      "Run time": "1.22 s · including preview",
      "Pipeline": "SVG → Inkscape → KTX-Software",
      "Helpers": "inkscape → ktx",
      "Alias": "rose",
      "Edit starter": "python3 ailab.py make copy rose rose.json",
      "Download": "KTX2 · 4,194,780 bytes",
      "SHA-256": "1e5acb1ed621ee0e8e2b4e5fa71c6655f6241582ccb75ca042981f44ed35364f"
    },
    "related": [
      [
        "SVG",
        "https://www.w3.org/TR/SVG2/"
      ],
      [
        "Inkscape",
        "https://inkscape.org"
      ],
      [
        "KTX-Software",
        "https://github.com/KhronosGroup/KTX-Software"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "lunar-print",
    "title": "Moon phase",
    "tool": "Mitsuba 3 + Coldtype + Inkscape + OpenImageIO",
    "url": "https://www.mitsuba-renderer.org",
    "category": "Workflows",
    "prompt": "Typeset an exhibition poster around a physically rendered lunar installation.",
    "caption": "Mitsuba lights the moons. Coldtype and Inkscape supply a transparent type layer. OpenImageIO composites the print.",
    "image": "media/lunar-print.webp",
    "file": "media/lunar-print.png",
    "command": "python3 ailab.py make moon output",
    "info": {
      "Input": "XML source",
      "Output": "print.png",
      "Run time": "8.99 s · including preview",
      "Pipeline": "Mitsuba 3 → Coldtype → Inkscape → OpenImageIO",
      "Helpers": "mitsuba → oiiotool → python → inkscape",
      "Alias": "moon",
      "Edit starter": "python3 ailab.py make copy moon moons.xml",
      "Download": "PNG · 516,380 bytes",
      "SHA-256": "d4b5a4321c8573955c5a8dee1791e20b2610d82459b25865a54ed847564b6df1"
    },
    "related": [
      [
        "Mitsuba 3",
        "https://www.mitsuba-renderer.org"
      ],
      [
        "Coldtype",
        "https://github.com/coldtype/coldtype"
      ],
      [
        "Inkscape",
        "https://inkscape.org"
      ],
      [
        "OpenImageIO",
        "https://openimageio.readthedocs.io"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "light-sweep",
    "title": "Headland",
    "tool": "Shaderc + SPIRV-Tools + SPIRV-Cross + Cinder + FFmpeg",
    "url": "https://github.com/google/shaderc",
    "category": "Workflows",
    "prompt": "Loop a lighthouse beam across a coastal night sky.",
    "caption": "A rotating lighthouse beam runs through Shaderc and SPIRV-Tools. SPIRV-Cross hands the optimized shader to Cinder for the final loop.",
    "image": "media/light-sweep.webp",
    "file": "media/light-sweep.mp4",
    "command": "python3 ailab.py make beacon output",
    "info": {
      "Input": "FRAG source",
      "Output": "loop.mp4",
      "Run time": "7.36 s · including preview",
      "Pipeline": "Shaderc → SPIRV-Tools → SPIRV-Cross → Cinder → FFmpeg",
      "Frames": "72",
      "Drift": "9.92",
      "Fps": "24",
      "Helpers": "glslc → spirv-opt → spirv-val → spirv-cross → xvfb-run → ffmpeg",
      "Alias": "beacon",
      "Edit starter": "python3 ailab.py make copy beacon headland.frag",
      "Download": "MP4 · 352,203 bytes",
      "SHA-256": "f115b27d19a92e6c19d6a9e529c35e612a65e7df86586dc685afad9ded9580b1"
    },
    "related": [
      [
        "Shaderc",
        "https://github.com/google/shaderc"
      ],
      [
        "SPIRV-Tools",
        "https://github.com/KhronosGroup/SPIRV-Tools"
      ],
      [
        "SPIRV-Cross",
        "https://github.com/KhronosGroup/SPIRV-Cross"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ],
      [
        "FFmpeg",
        "https://ffmpeg.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "quicksilver",
    "title": "Quicksilver",
    "tool": "SPlisHSPlasH + splashsurf + Blender + gltfpack",
    "url": "https://github.com/InteractiveComputerGraphics/SPlisHSPlasH",
    "category": "Workflows",
    "prompt": "Freeze a collision of liquid metal into a 3D game prop.",
    "caption": "Two streams collide in SPlisHSPlasH. splashsurf reconstructs the last particle cache, Blender renders the metallic surface and gltfpack packs the result.",
    "image": "media/quicksilver.webp",
    "file": "media/quicksilver.glb",
    "command": "python3 ailab.py make splash output",
    "info": {
      "Input": "JSON source",
      "Output": "packed.glb",
      "Run time": "18.28 s · including preview",
      "Pipeline": "SPlisHSPlasH → splashsurf → Blender → gltfpack",
      "Before bytes": "877000",
      "After bytes": "585160",
      "Clips": "0",
      "Triangles": "48624",
      "Warnings": "0",
      "Helpers": "SPHSimulator → splashsurf → blender → gltfpack → node",
      "Alias": "splash",
      "Edit starter": "python3 ailab.py make copy splash crash.json",
      "Download": "GLB · 585,160 bytes",
      "SHA-256": "a121030a89acac3e1ccc300850bdc6b00bd3a5516269c087c40cf8e1feff176f"
    },
    "related": [
      [
        "SPlisHSPlasH",
        "https://github.com/InteractiveComputerGraphics/SPlisHSPlasH"
      ],
      [
        "splashsurf",
        "https://github.com/InteractiveComputerGraphics/splashsurf"
      ],
      [
        "Blender",
        "https://www.blender.org"
      ],
      [
        "gltfpack",
        "https://meshoptimizer.org/gltf"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "night-train",
    "title": "Night train",
    "tool": "p5.js + Coldtype + Inkscape + OpenImageIO",
    "url": "https://github.com/processing/p5.js",
    "category": "Workflows",
    "prompt": "Print a celestial railway poster in two inks.",
    "caption": "p5.js draws the railway. Coldtype sets the title, Inkscape rasterizes the vector lettering and OpenImageIO composites the print.",
    "image": "media/night-train.webp",
    "file": "media/night-train.png",
    "command": "python3 ailab.py make poster output",
    "info": {
      "Input": "CJS source",
      "Output": "poster.png",
      "Run time": "7.59 s · including preview",
      "Pipeline": "p5.js → Coldtype → Inkscape → OpenImageIO",
      "Helpers": "node → python → inkscape → oiiotool",
      "Alias": "poster",
      "Edit starter": "python3 ailab.py make copy poster train.cjs",
      "Download": "PNG · 221,753 bytes",
      "SHA-256": "e20ec00f90be9d2be330c7ac468797210d7f2653036c5600e28585166f31871b"
    },
    "related": [
      [
        "p5.js",
        "https://github.com/processing/p5.js"
      ],
      [
        "Coldtype",
        "https://github.com/coldtype/coldtype"
      ],
      [
        "Inkscape",
        "https://inkscape.org"
      ],
      [
        "OpenImageIO",
        "https://openimageio.readthedocs.io"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "shaderc",
    "title": "Shaderc",
    "tool": "Shaderc",
    "url": "https://github.com/google/shaderc",
    "category": "Shaders",
    "prompt": "Compile fluid marble highlights into a Vulkan fragment.",
    "caption": "Shaderc → SPIRV-Tools → SPIRV-Cross → Cinder. The preview was rendered on AILAB.",
    "image": "media/shaderc.webp",
    "file": "media/shaderc.spv",
    "command": "python3 ailab.py geometry sample shaderc output",
    "info": {
      "Input": "FRAG source",
      "Output": "shader.spv",
      "Run time": "0.6 s · including preview",
      "Engine": "Shaderc",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Bytes": "2488",
      "Helpers": "glslc → spirv-val → spirv-cross → xvfb-run",
      "Source": "marble.frag",
      "Alias": "glsl",
      "Download": "SPV · 2,488 bytes",
      "SHA-256": "6c835dae5c950fd1cc89db3dcc4feecf3aad0954790a654f338ef84d479093fd"
    },
    "related": [
      [
        "SPIRV-Tools",
        "https://github.com/KhronosGroup/SPIRV-Tools"
      ],
      [
        "SPIRV-Cross",
        "https://github.com/KhronosGroup/SPIRV-Cross"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "warden",
    "title": "Ivory Warden",
    "tool": "Blender + MPFB 2.0.18",
    "url": "https://www.blender.org",
    "category": "Characters",
    "prompt": "Build a ivory warden for the white scene. Give it a walk animation.",
    "caption": "A sculpted, rigged character with articulated parts. The still shows the surface treatment. The animation uses the exported rig.",
    "image": "media/warden.webp",
    "file": "media/warden.mp4",
    "command": "python3 ailab.py game-asset character build warden output --detail hero --finish ivory --stage white --motion walk --portrait --video",
    "info": {
      "Renderer": "Blender 5.3.1 · Cycles",
      "Mesh": "206,600 triangles · 0 glTF errors",
      "Action": "walk",
      "Operators": "HumanService.create_human, HumanService.add_builtin_rig, GAIT_OT_create, GAIT_OT_bake_one, OBJECT_OT_boolean_auto_difference, EYEANIM_OT_blink",
      "Motion": "Moveset Free by NoMicro Studio, https://moveset3d.com/",
      "Download": "MP4 · 351,602 bytes",
      "SHA-256": "3798730e125dc8758516dc08f14a7364c6b82de7f06daf24a8a6d07ca32b10d3"
    },
    "related": [
      [
        "MPFB 2.0.18",
        "https://extensions.blender.org/add-ons/mpfb/"
      ],
      [
        "Moveset Free 1.3.14",
        "https://extensions.blender.org/add-ons/moveset/"
      ],
      [
        "Eye Animation 2.0.0",
        "https://extensions.blender.org/add-ons/eye-animation/"
      ],
      [
        "Bool Tool 2.1.0",
        "https://extensions.blender.org/add-ons/bool-tool/"
      ]
    ],
    "crop": true,
    "pair": false
  },
  {
    "id": "minimax-video",
    "title": "Origami fox",
    "tool": "MiniMax H3",
    "url": "https://huggingface.co/MiniMaxAI",
    "category": "Motion",
    "prompt": "Close shot of a small glowing origami fox made of folded amber paper crossing a mossy log at night in a deep green ancient forest. Tiny fireflies drift. The fox pauses, turns its head toward the camera. Soft cinematic lighting, tactile stop-motion look, shallow focus.",
    "caption": "Animate a folded paper creature in a miniature forest.",
    "image": "media/minimax-video.webp",
    "file": "media/minimax-video.mp4",
    "command": "python3 ailab.py run minimax-video --prompt \"Close shot of a small glowing origami fox made of folded amber paper crossing a mossy log at night in a deep green ancient forest. Tiny fireflies drift. The fox pauses, turns its head toward the camera. Soft cinematic lighting, tactile stop-motion look, shallow focus.\"",
    "info": {
      "Engine": "ComfyUI MiniMax-H3 turbo on cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync",
      "Run time": "85.062 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "31,831 MiB peak in sampled device totals, including other jobs",
      "Source file": "video.mp4 · SHA-256 d51423384bf97c8c21d69a0bb93694a20d178dee241339fd32d6a8f721340dcc",
      "Download": "MP4 · 1,081,447 bytes",
      "SHA-256": "5ba98050de25dfefaad263e1ac3c27acc0df077830e66bdeaa30efb5cc7ba590"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "pearl",
    "title": "Amethyst orbit",
    "tool": "Fidget + Blender + gltfpack",
    "url": "https://github.com/mkeeter/fidget",
    "category": "Workflows",
    "prompt": "Sculpt a violet pearl in two interlocking waves.",
    "caption": "Fidget extracts two braided distance fields and a central sphere. Blender adds the violet coating and studio lighting. gltfpack compresses the GLB.",
    "image": "media/pearl.webp",
    "file": "media/pearl.glb",
    "command": "python3 ailab.py make gem output",
    "info": {
      "Input": "RHAI source",
      "Output": "packed.glb",
      "Run time": "45.74 s · including preview",
      "Pipeline": "Fidget → Blender → gltfpack",
      "Before bytes": "4902292",
      "After bytes": "3677160",
      "Clips": "0",
      "Triangles": "204204",
      "Warnings": "0",
      "Helpers": "fidget-cli → blender → gltfpack → node",
      "Alias": "gem",
      "Edit starter": "python3 ailab.py make copy gem pearl.rhai",
      "Download": "GLB · 3,677,160 bytes",
      "SHA-256": "6075b13fbeabed8343318de4ecfa938d4fb0f4b2c31cee87637905b388d3f26f"
    },
    "related": [
      [
        "Fidget",
        "https://github.com/mkeeter/fidget"
      ],
      [
        "Blender",
        "https://www.blender.org"
      ],
      [
        "gltfpack",
        "https://meshoptimizer.org/gltf"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "spirv-tools",
    "title": "SPIRV-Tools",
    "tool": "SPIRV-Tools",
    "url": "https://github.com/KhronosGroup/SPIRV-Tools",
    "category": "Shaders",
    "prompt": "Optimize and validate a neon tunnel and measure the image difference.",
    "caption": "SPIRV-Tools → SPIRV-Cross → Cinder. The preview was rendered on AILAB. 393 of 589,824 pixels changed. Mean absolute error per channel is 0.00022 on a 0–255 scale.",
    "image": "media/spirv-tools.webp",
    "file": "media/spirv-tools.spv",
    "command": "python3 ailab.py geometry sample spirv-tools output",
    "info": {
      "Input": "FRAG source",
      "Output": "shader.spv",
      "Run time": "1.0 s · including preview",
      "Engine": "SPIRV-Tools",
      "Before bytes": "2420",
      "After bytes": "1584",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Mean channel error": "0.00022",
      "Changed pixels": "393",
      "Bytes": "1584",
      "Helpers": "glslc → spirv-dis → spirv-as → spirv-opt → spirv-val → spirv-cross → xvfb-run",
      "Source": "tunnel.frag",
      "Size reduction": "34.5%",
      "Download": "SPV · 1,584 bytes",
      "SHA-256": "bbc9e57dd2801ba45031e59d5e7c3663ffb35dabbd50fd85e8a9e94aeb82ccd1"
    },
    "related": [
      [
        "SPIRV-Cross",
        "https://github.com/KhronosGroup/SPIRV-Cross"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "trellis-model",
    "title": "Ice cream express",
    "tool": "TRELLIS.2",
    "url": "https://github.com/microsoft/TRELLIS.2",
    "category": "3D",
    "prompt": "Reconstruct a miniature ice cream truck as a textured GLB from one picture.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/trellis-model.webp",
    "file": "media/trellis-model.glb",
    "command": "python3 ailab.py run trellis-model --input ice.png",
    "info": {
      "Engine": "ComfyUI TRELLIS.2 on cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync",
      "Run time": "231.187 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "22,891 MiB peak in sampled device totals, including other jobs",
      "Source file": "model.glb · SHA-256 642a0829e4478a27f0c65828e0a26f44a9358f0420cfebb295f9d872f49bd184",
      "Download": "GLB · 13,724,700 bytes",
      "SHA-256": "642a0829e4478a27f0c65828e0a26f44a9358f0420cfebb295f9d872f49bd184"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "sonar",
    "title": "Deep signal",
    "tool": "Csound + FFmpeg",
    "url": "https://csound.com",
    "category": "Workflows",
    "prompt": "Animate a deep sonar pulse with synchronized sound.",
    "caption": "Csound synthesizes an original stereo sonar signal. FFmpeg plots its left and right channels on an oscilloscope and synchronizes the video.",
    "image": "media/sonar.webp",
    "file": "media/sonar.mp4",
    "command": "python3 ailab.py make ping output",
    "info": {
      "Input": "CSD source",
      "Output": "signal.mp4",
      "Run time": "8.07 s · including preview",
      "Pipeline": "Csound → FFmpeg",
      "Frames": "179",
      "Drift": "22.3",
      "Helpers": "csound → ffmpeg → ffprobe",
      "Alias": "ping",
      "Edit starter": "python3 ailab.py make copy ping pulse.csd",
      "Download": "MP4 · 8,997,807 bytes",
      "SHA-256": "decf1fd8edef85ca293333103254f5b4101d1918df4b56c2fe8ca8b39e6db3c9"
    },
    "related": [
      [
        "Csound",
        "https://csound.com"
      ],
      [
        "FFmpeg",
        "https://ffmpeg.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "aperture",
    "title": "Brass aperture",
    "tool": "OpenSCAD + Blender + gltfpack",
    "url": "https://openscad.org",
    "category": "Workflows",
    "prompt": "Machine a brass turbine for a starship engine.",
    "caption": "OpenSCAD sweeps the turbine blades. Blender bevels the edges and renders the brass finish. gltfpack prepares a validated game mesh.",
    "image": "media/aperture.webp",
    "file": "media/aperture.glb",
    "command": "python3 ailab.py make fan output",
    "info": {
      "Input": "SCAD source",
      "Output": "packed.glb",
      "Run time": "28.18 s · including preview",
      "Pipeline": "OpenSCAD → Blender → gltfpack",
      "Before bytes": "1800628",
      "After bytes": "669892",
      "Clips": "0",
      "Triangles": "55260",
      "Warnings": "0",
      "Helpers": "openscad → blender → gltfpack → node",
      "Alias": "fan",
      "Edit starter": "python3 ailab.py make copy fan aperture.scad",
      "Download": "GLB · 669,892 bytes",
      "SHA-256": "dc25a2c60b60d3535925d75fe5e3dc3ab9ad8a5f018de764384d09d2d464144b"
    },
    "related": [
      [
        "OpenSCAD",
        "https://openscad.org"
      ],
      [
        "Blender",
        "https://www.blender.org"
      ],
      [
        "gltfpack",
        "https://meshoptimizer.org/gltf"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "ltx-animate",
    "title": "Deep current",
    "tool": "LTX-2.5",
    "url": "https://github.com/Lightricks/LTX-2",
    "category": "Motion",
    "prompt": "The jellyfish gently contracts its bell, rises slowly and trails its long glowing tentacles. Fixed underwater camera.",
    "caption": "Animate a still asset into an in-world insert.",
    "image": "media/ltx-animate.webp",
    "file": "media/ltx-animate.mp4",
    "command": "python3 ailab.py run ltx-animate --prompt \"The jellyfish gently contracts its bell, rises slowly and trails its long glowing tentacles. Fixed underwater camera.\" --input reef.png",
    "info": {
      "Engine": "ComfyUI LTX-2.5 distilled image-to-video on cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync",
      "Run time": "84.672 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "31,660 MiB peak in sampled device totals, including other jobs",
      "Source file": "video.mp4 · SHA-256 1e636a3ae4735cc55428a3c2ff914bff3760b636886c0195a4f8e6aed56a8a0e",
      "Download": "MP4 · 1,533,247 bytes",
      "SHA-256": "c79c115299ea1ea77d486a53f6b97253c9827ba3917daf2867d8e06f63a036b1"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "ming-edit",
    "title": "Lisboa",
    "tool": "Ming Image",
    "url": "https://huggingface.co/inclusionAI",
    "category": "Images",
    "prompt": "Add the word \"LISBOA\" across the sky in tall bold cream block lettering. Preserve the street, cable car and overall graphic style.",
    "caption": "Add lettering to an illustrated travel poster.",
    "image": "media/ming-edit.webp",
    "file": "media/ming-edit.png",
    "command": "python3 ailab.py run ming-edit --prompt \"Add the word \\\"LISBOA\\\" across the sky in tall bold cream block lettering. Preserve the street, cable car and overall graphic style.\" --input subway.png",
    "info": {
      "Engine": "ComfyUI Ming Image 0.2 Design edit on cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync",
      "Run time": "50.531 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "30,508 MiB peak in sampled device totals, including other jobs",
      "Source file": "image.png · SHA-256 5b8d5f090f09eadf8d7bf325e80755de63e1ec6cf3940dd1ffcfbe3dfd148334",
      "Download": "PNG · 1,818,116 bytes",
      "SHA-256": "683406eeb75a6c0d776f5ae194e415271a49de243b25e0fe03fff797fb85ef3a"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "cables",
    "title": "cables.gl",
    "tool": "cables.gl",
    "url": "https://github.com/cables-gl/cables",
    "category": "Design",
    "prompt": "Trace the cables.gl Lissajous operator as a luminous interference ribbon.",
    "caption": "The cables.gl Lissajous operator supplies 3D spline coordinates to a local canvas renderer.",
    "image": "media/cables.webp",
    "file": "media/cables.png",
    "command": "python3 ailab.py geometry sample cables output",
    "info": {
      "Input": "trusted local JS",
      "Output": "print.png",
      "Run time": "7.85 s · including preview",
      "Width": "900",
      "Height": "900",
      "Helpers": "node",
      "Download": "PNG · 344,759 bytes",
      "SHA-256": "ff47afb63ba01c5c079081eade104d17cad65cb834c1c387b6850f1cc3ee9bcf"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "glslang",
    "title": "glslang",
    "tool": "glslang",
    "url": "https://github.com/KhronosGroup/glslang",
    "category": "Shaders",
    "prompt": "Validate an aurora sky and compile it to Vulkan bytecode.",
    "caption": "glslang → SPIRV-Tools → SPIRV-Cross → Cinder. The preview was rendered on AILAB.",
    "image": "media/glslang.webp",
    "file": "media/glslang.spv",
    "command": "python3 ailab.py geometry sample glslang output",
    "info": {
      "Input": "FRAG source",
      "Output": "shader.spv",
      "Run time": "0.48 s · including preview",
      "Engine": "glslang",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Bytes": "3172",
      "Helpers": "glslang → spirv-val → spirv-cross → xvfb-run",
      "Source": "aurora.frag",
      "Download": "SPV · 3,172 bytes",
      "SHA-256": "acf759ba5bd8eef6b4378146c5e79cef68f5f69787c5173789b4969162c39cd0"
    },
    "related": [
      [
        "SPIRV-Tools",
        "https://github.com/KhronosGroup/SPIRV-Tools"
      ],
      [
        "SPIRV-Cross",
        "https://github.com/KhronosGroup/SPIRV-Cross"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "vcc",
    "title": "Vcc / Shady IR",
    "tool": "Vcc / Shady IR",
    "url": "https://github.com/shady-gang/shady",
    "category": "Shaders",
    "prompt": "Compile C into a binary weave fragment shader.",
    "caption": "Vcc / Shady IR → SPIRV-Tools → SPIRV-Cross → Cinder. The preview was rendered on AILAB.",
    "image": "media/vcc.webp",
    "file": "media/vcc.spv",
    "command": "python3 ailab.py geometry sample vcc output",
    "info": {
      "Input": "C source",
      "Output": "shader.spv",
      "Run time": "1.8 s · including preview",
      "Engine": "Vcc / Shady IR",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Bytes": "2364",
      "Helpers": "vcc → spirv-val → spirv-cross → xvfb-run",
      "Source": "loom.c",
      "Download": "SPV · 2,364 bytes",
      "SHA-256": "45181135ecb006fbea344a46209e82aff869e78e54300923e2e3cdcbb940cd18"
    },
    "related": [
      [
        "SPIRV-Tools",
        "https://github.com/KhronosGroup/SPIRV-Tools"
      ],
      [
        "SPIRV-Cross",
        "https://github.com/KhronosGroup/SPIRV-Cross"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "shader-cli",
    "title": "shader-cli",
    "tool": "shader-cli",
    "url": "https://github.com/ReScienceLab/shader-cli",
    "category": "Shaders",
    "prompt": "Layer fluted glass and halftone over a gradient in the offline Shader Lab renderer.",
    "caption": "The CLI project engine builds the layers. A local copy of Shader Lab renders them through Three.js with its WebGL backend.",
    "image": "media/shader-cli.webp",
    "file": "media/shader-cli.png",
    "command": "python3 ailab.py geometry sample shader-cli output",
    "info": {
      "Input": "JSON source",
      "Output": "result.png",
      "Run time": "9.24 s · including preview",
      "Engine": "shader-cli",
      "Renderer": "Local Shader Lab · Three.js WebGL fallback",
      "Bytes": "1798280",
      "Helpers": "node",
      "Source": "lab.json",
      "Download": "PNG · 1,664,880 bytes",
      "SHA-256": "13f18433aacbde96dc1211d8ac0857b9dd036caeaeb7fee02e89828727d1d91e"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "tixl",
    "title": "TiXL Core",
    "tool": "TiXL Core",
    "url": "https://github.com/tixl3d/tixl",
    "category": "Design",
    "prompt": "Use TiXL Core Perlin noise to draw a luminous layered wave field.",
    "caption": "TiXL Core.dll evaluates Perlin noise on the CPU. Pillow draws the result as layered contours. This sample exercises the library independently of the editor.",
    "image": "media/tixl.webp",
    "file": "media/tixl.png",
    "command": "python3 ailab.py geometry sample tixl output",
    "info": {
      "Input": "text integer seed",
      "Output": "field.png",
      "Run time": "2.69 s · including preview",
      "Seed": "57",
      "Engine": "TiXL Core.dll · MathUtils.PerlinNoise",
      "Renderer": "Pillow",
      "Width": "900",
      "Height": "900",
      "Helpers": "dotnet",
      "Download": "PNG · 1,123,292 bytes",
      "SHA-256": "5a96a120425059a236ad5aed24abdc94c162348c988a125fda58c41b39afa02a"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "flux-image",
    "title": "Sunlit ceramic",
    "tool": "FLUX.3 Klein",
    "url": "https://blackforestlabs.ai",
    "category": "Images",
    "prompt": "A photograph of a yellow ceramic mug on a blue wooden table in morning sunlight. Soft shadows, shallow depth of field, a plain pale wall behind it.",
    "caption": "Render a product still from a text brief.",
    "image": "media/flux-image.webp",
    "file": "media/flux-image.png",
    "command": "python3 ailab.py run flux-image --prompt \"A photograph of a yellow ceramic mug on a blue wooden table in morning sunlight. Soft shadows, shallow depth of field, a plain pale wall behind it.\"",
    "info": {
      "Engine": "ComfyUI FLUX.3 Klein distilled on cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync",
      "Run time": "17.797 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "13,752 MiB peak in sampled device totals, including other jobs",
      "Source file": "image.png · SHA-256 7e3d434445b62f2e717c1e4573c9be824b4737f18da085cd078798985bf3109f",
      "Download": "PNG · 1,346,304 bytes",
      "SHA-256": "eca0e83ba7e0c492c005c6df9fcb1ca45ed0b94ccf4e6598d01e1b58d02878a3"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "ming-image",
    "title": "Station open day",
    "tool": "Ming Image",
    "url": "https://huggingface.co/inclusionAI",
    "category": "Images",
    "prompt": "A clean poster for a space station open day. Dark blue background, one large orange circle in the center and the headline \"AXIS 07\" in bold white capital letters above it.",
    "caption": "Generate a spatial layout with lettering and graphic shapes.",
    "image": "media/ming-image.webp",
    "file": "media/ming-image.png",
    "command": "python3 ailab.py run ming-image --prompt \"A clean poster for a space station open day. Dark blue background, one large orange circle in the center and the headline \\\"AXIS 07\\\" in bold white capital letters above it.\"",
    "info": {
      "Engine": "ComfyUI Ming Image 0.2 Design on cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync",
      "Run time": "24.453 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "27,850 MiB peak in sampled device totals, including other jobs",
      "Source file": "image.png · SHA-256 42f0ec3b5b59ff3793069afd35b6594767c8f785937a22a08be6b07c3fdd128b",
      "Download": "PNG · 549,692 bytes",
      "SHA-256": "abf72fe015fc074e2c986318ad89d119496fa08ccfe8a9354ddaa2e4434f74e5"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "ltx-video",
    "title": "Pendulum study",
    "tool": "LTX-2.5",
    "url": "https://github.com/Lightricks/LTX-2",
    "category": "Motion",
    "prompt": "A close-up of a small brass bell hanging in front of a dark green wall. It swings to the left and rings once with a clear bright tone, then slowly comes to rest. Soft side light, still camera.",
    "caption": "Animate a single subject from a text prompt.",
    "image": "media/ltx-video.webp",
    "file": "media/ltx-video.mp4",
    "command": "python3 ailab.py run ltx-video --prompt \"A close-up of a small brass bell hanging in front of a dark green wall. It swings to the left and rings once with a clear bright tone, then slowly comes to rest. Soft side light, still camera.\"",
    "info": {
      "Engine": "ComfyUI LTX-2.5 distilled on cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync",
      "Run time": "47.078 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "31,656 MiB peak in sampled device totals, including other jobs",
      "Source file": "video.mp4 · SHA-256 e75a0792dd6e0c1916fffc64bba1deeb294564c4f39b694a696af9a142a50324",
      "Download": "MP4 · 569,875 bytes",
      "SHA-256": "82536713e18c66325177d7af5827a98b860fcc82095f24dd2ba921c10df2ce74"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "flux-edit",
    "title": "Crate repaint",
    "tool": "FLUX.3 Klein",
    "url": "https://blackforestlabs.ai",
    "category": "Images",
    "prompt": "Change the grey-blue painted metal of the crate to bright red. Keep the orange parts, the glowing light, the camera angle, the background and all other parts of the image completely unchanged.",
    "caption": "Change the finish of a prop while preserving the original framing.",
    "image": "media/flux-edit.webp",
    "file": "media/flux-edit.png",
    "command": "python3 ailab.py run flux-edit --prompt \"Change the grey-blue painted metal of the crate to bright red. Keep the orange parts, the glowing light, the camera angle, the background and all other parts of the image completely unchanged.\" --input crate.png",
    "info": {
      "Engine": "ComfyUI FLUX.3 Klein distilled edit on cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync",
      "Run time": "25.594 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "14,820 MiB peak in sampled device totals, including other jobs",
      "Source file": "image.png · SHA-256 3ad5175e4705a6d106f17ff7143fdea938b230fccdef7e6c94bf58bb9b108a84",
      "Download": "PNG · 1,139,708 bytes",
      "SHA-256": "8d953905472e025e900e25e4d98931ed22e522a29fbc5cf2299ca5254d9ed936"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "minimax-animate",
    "title": "Through the clouds",
    "tool": "MiniMax H3",
    "url": "https://huggingface.co/MiniMaxAI",
    "category": "Motion",
    "prompt": "The red biplane flies steadily along the ridge. Its propeller spins, clouds drift behind it, and the camera follows the plane smoothly.",
    "caption": "Drive an image-to-video shot from an existing prop.",
    "image": "media/minimax-animate.webp",
    "file": "media/minimax-animate.mp4",
    "command": "python3 ailab.py run minimax-animate --prompt \"The red biplane flies steadily along the ridge. Its propeller spins, clouds drift behind it, and the camera follows the plane smoothly.\" --input station.png",
    "info": {
      "Engine": "ComfyUI MiniMax-H3 turbo image-to-video on cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync",
      "Run time": "67.89 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "31,735 MiB peak in sampled device totals, including other jobs",
      "Source file": "video.mp4 · SHA-256 be9e1d9acca48677b9357db6b0a602b12e5bc049a000a0e73c9aa587b34ccd29",
      "Download": "MP4 · 993,642 bytes",
      "SHA-256": "08b6f12a5e6d119a194083e16acbefbd421c29a21bf9b4ed02f39a3a27229fa3"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "processing-loop",
    "title": "Orbital loop",
    "tool": "Processing",
    "url": "https://github.com/processing/processing4",
    "category": "Motion",
    "prompt": "Render a procedural P3D animation and encode its frames into a short loop.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/processing-loop.webp",
    "file": "media/processing-loop.mp4",
    "command": "python3 ailab.py run processing-loop",
    "info": {
      "Engine": "Processing P3D on NVIDIA GeForce RTX 5090/PCIe/SSE2 + FFmpeg h264_nvenc",
      "Run time": "48.625 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "3,863 MiB peak in sampled device totals, including other jobs",
      "Source file": "loop.mp4 · SHA-256 ee9022f635caed7b88e96d450edab3482d11b5804d8979906083d31ea5bc624d",
      "Download": "MP4 · 1,083,310 bytes",
      "SHA-256": "dd5c0d7960736ea50a02737dc98a6e8026f0f14a98a2b9313e14f56d48b6d57a"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "sound",
    "title": "Airlock",
    "tool": "Csound",
    "url": "https://csound.com",
    "category": "Audio",
    "prompt": "Synthesize a short mechanical locking cue for an airlock.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/sound.webp",
    "file": "media/sound.wav",
    "command": "python3 ailab.py run sound",
    "info": {
      "Engine": "WSL Ubuntu Csound offline PCM",
      "Run time": "1.234 s · original test, including setup",
      "Host GPU": "3,614 MiB peak in sampled device totals, including other jobs",
      "Source file": "lock.wav · SHA-256 ab1ac7a6ac75e3f9a831b612a86dbc9a7be021474d7c376f1f229801cb795fcf",
      "Download": "WAV · 480,078 bytes",
      "SHA-256": "dc265c4a2e6794261120e217e33c8c6ca61b3cff48e45b89fbc37b032d01bf90"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "chuck-lantern",
    "title": "Lantern",
    "tool": "ChucK",
    "url": "https://chuck.stanford.edu",
    "category": "Audio",
    "prompt": "Make a small, bright lantern cue with timed synthesized notes.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/chuck-lantern.webp",
    "file": "media/chuck-lantern.wav",
    "command": "python3 ailab.py run chuck-lantern",
    "info": {
      "Engine": "WSL Ubuntu ChucK offline",
      "Run time": "1.25 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "3,808 MiB peak in sampled device totals, including other jobs",
      "Source file": "lantern.wav · SHA-256 bb97ed205d5835403d921846764797894851cfab6d761478a0a8f713c64c5dd3",
      "Download": "WAV · 3,840,078 bytes",
      "SHA-256": "665eef96eb3546c19bb6b8de78af580876ce5db2c7080e95d6742cf3d27121e7"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "pd-cue",
    "title": "Control pulse",
    "tool": "Pure Data",
    "url": "https://puredata.info",
    "category": "Audio",
    "prompt": "Render a patch as a short offline interface cue.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/pd-cue.webp",
    "file": "media/pd-cue.wav",
    "command": "python3 ailab.py run pd-cue",
    "info": {
      "Engine": "WSL Ubuntu Pure Data offline batch",
      "Run time": "0.797 s · original test, including setup",
      "Host GPU": "3,791 MiB peak in sampled device totals, including other jobs",
      "Source file": "cue.wav · SHA-256 7974f1afdc36c7ddb96d84712c45093cdf01f79bed0ab03f68c5e7dc2751b51a",
      "Download": "WAV · 480,078 bytes",
      "SHA-256": "9b71048a5466962c41a10cfc5e001a8bce21eeaf7a720e657b6cc2acf1cd2be8"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "sc-groove",
    "title": "Clockwork",
    "tool": "SuperCollider",
    "url": "https://supercollider.github.io",
    "category": "Audio",
    "prompt": "Synthesize a rhythmic groove using a non-real-time score.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/sc-groove.webp",
    "file": "media/sc-groove.wav",
    "command": "python3 ailab.py run sc-groove",
    "info": {
      "Engine": "WSL Ubuntu SuperCollider scsynth offline",
      "Run time": "1.282 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "3,800 MiB peak in sampled device totals, including other jobs",
      "Source file": "groove.wav · SHA-256 5049402cc851eefe279d11a59ef1f75cc8e97411993590133d7edcda0f2732ae",
      "Download": "WAV · 3,648,334 bytes",
      "SHA-256": "c6bc53e2f409ecce639d531a80d06f5b6672dc5f8ac5be731b07923e9c03dca8"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "tidal-loop",
    "title": "Pattern engine",
    "tool": "TidalCycles",
    "url": "https://tidalcycles.org",
    "category": "Audio",
    "prompt": "Schedule a repeating pattern and render the events with SuperCollider.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/tidal-loop.webp",
    "file": "media/tidal-loop.wav",
    "command": "python3 ailab.py run tidal-loop",
    "info": {
      "Engine": "WSL Ubuntu tidal-core 1.10.2 + SuperCollider scsynth offline",
      "Run time": "1.844 s · original test, including setup",
      "Host GPU": "3,800 MiB peak in sampled device totals, including other jobs",
      "Source file": "loop.wav · SHA-256 25491b41e69a762f149b1c1be013938b279ca9c236f35059b9b064ede97a66bb",
      "Download": "WAV · 6,720,334 bytes",
      "SHA-256": "3f9bff45ba40ee38f01b8c0b27528ff9b17dddf8f96ac618627d2bf70a38cf34"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "nodebox-pair",
    "title": "Twin orbits",
    "tool": "NodeBox",
    "url": "https://www.nodebox.net",
    "category": "Audio",
    "prompt": "Create a geometric image and a sine-wave sound from one patch.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/nodebox-pair.webp",
    "file": "media/nodebox-pair.wav",
    "command": "python3 ailab.py run nodebox-pair",
    "info": {
      "Engine": "WSL NodeBox 3.2.0 Canvas + SineWave / Java Sound PCM",
      "Run time": "4.766 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "3,816 MiB peak in sampled device totals, including other jobs",
      "Source file": "orbit.wav · SHA-256 1c86192fbfffa83140de6e7f0e955bbb27ed0a240a449eae5f5edda14c252b71",
      "Download": "WAV · 1,536,078 bytes",
      "SHA-256": "84bbfdf4b545bd984ce414f7c1c487f3f9e86f4a2e1e038a7baaa5c597b07a44"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "reaper-mix",
    "title": "Lock mix",
    "tool": "REAPER",
    "url": "https://www.reaper.fm",
    "category": "Audio",
    "prompt": "Mix the mechanical locking cue into a stereo game sound.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/reaper-mix.webp",
    "file": "media/reaper-mix.wav",
    "command": "python3 ailab.py run reaper-mix",
    "info": {
      "Engine": "REAPER 7 offline render, private configuration",
      "Run time": "17.969 s · original test, including setup",
      "Host GPU": "3,612 MiB peak in sampled device totals, including other jobs",
      "Source file": "mix.wav · SHA-256 1d777f615a234a6185e8a88809d60e3159a959507b8b0677be0f8099a5284976",
      "Download": "WAV · 480,078 bytes",
      "SHA-256": "bf04e97566c3dbb213b3d258b2696516eaa243a7e813fb6910ccbe6cffaa01d7"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "voice-line",
    "title": "Station online",
    "tool": "Voicebox",
    "url": "https://github.com/jamiepine/voicebox",
    "category": "Audio",
    "prompt": "Speak “Research station online. All systems operational.” using a downloaded local voice.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/voice-line.webp",
    "file": "media/voice-line.wav",
    "command": "python3 ailab.py run voice-line",
    "info": {
      "Engine": "Voicebox kokoro:af_heart on cuda",
      "Run time": "0.766 s · original test, including setup",
      "Host GPU": "3,458 MiB peak in sampled device totals, including other jobs",
      "Source file": "voice.wav · SHA-256 d241be7c11a4f451ba05d29fe087ec9e34c662d87e84c770871a8822627dd2d4",
      "Download": "WAV · 157,518 bytes",
      "SHA-256": "306fd8c57106c594be953a407e0fad7f18dfd8929ca733ce86c321cc8d720e71"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "preview",
    "title": "Signal check",
    "tool": "FFmpeg + Csound",
    "url": "https://ffmpeg.org",
    "category": "Motion",
    "prompt": "Combine an airlock insignia and the lock sound into an H.264 preview.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/preview.webp",
    "file": "media/preview.mp4",
    "command": "python3 ailab.py run preview --input preview.png",
    "info": {
      "Engine": "WSL Ubuntu Csound + Windows FFmpeg h264_nvenc",
      "Run time": "5.297 s · original test, including setup",
      "Host GPU": "4,597 MiB peak in sampled device totals, including other jobs",
      "Source file": "preview.mp4 · SHA-256 0a820a289a92a113dd335d5ac4ec5fece2aa897432e04f1d4440f4a47698b99b",
      "Download": "MP4 · 116,530 bytes",
      "SHA-256": "645cdc2a199c393622670b6696613218a2193f7491d9f51a86e99bb5f84f59ab"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "pbr",
    "title": "Steel deck",
    "tool": "KTX + Python",
    "url": "https://github.com/KhronosGroup/KTX-Software",
    "category": "Materials",
    "prompt": "Generate a steel deck with color, normal and packed surface maps for glTF.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/pbr.webp",
    "file": "media/pbr.glb",
    "command": "python3 ailab.py run pbr",
    "info": {
      "Engine": "CPU procedural steel + WSL KTX UASTC + KHR_texture_basisu",
      "Run time": "7.641 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "3,808 MiB peak in sampled device totals, including other jobs",
      "Source file": "deck.glb · SHA-256 4350600c61bb0d8247566d0b264e117960ee5d73c5032d3294cb6546758729be",
      "Download": "GLB · 1,051,688 bytes",
      "SHA-256": "4350600c61bb0d8247566d0b264e117960ee5d73c5032d3294cb6546758729be"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "texture",
    "title": "Texture round trip",
    "tool": "OpenImageIO + KTX",
    "url": "https://openimageio.readthedocs.io",
    "category": "Materials",
    "prompt": "Convert a contour pattern to a linear image and a compressed GPU texture.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/texture.webp",
    "file": "media/texture.ktx2",
    "command": "python3 ailab.py run texture --input texture.png",
    "info": {
      "Engine": "WSL Ubuntu OpenImageIO 2.5.19.1 + KTX UASTC",
      "Run time": "5.547 s · original test, including setup",
      "Host GPU": "4,910 MiB peak in sampled device totals, including other jobs",
      "Source file": "color.ktx2 · SHA-256 15bcb4158f94874bb618b0e690ef2b6bb708df9dac6e2fafd5efeb29c6217136",
      "Download": "KTX2 · 786,896 bytes",
      "SHA-256": "15bcb4158f94874bb618b0e690ef2b6bb708df9dac6e2fafd5efeb29c6217136"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "optimize-svg",
    "title": "Path cleanup",
    "tool": "Inkscape",
    "url": "https://inkscape.org",
    "category": "Design",
    "prompt": "Clean up an SVG and compare both rasterizations.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/optimize-svg.webp",
    "file": "media/optimize-svg.svg",
    "command": "python3 ailab.py run optimize-svg",
    "info": {
      "Engine": "WSL Ubuntu Inkscape Scour, CPU",
      "Run time": "4.406 s · original test, including setup",
      "Host GPU": "3,808 MiB peak in sampled device totals, including other jobs",
      "Source file": "optimized.svg · SHA-256 3f414dbb6a861b3adbd64c4a0cdef6028a7351db98fd891f94991c5b3c8d62b1",
      "Download": "SVG · 687 bytes",
      "SHA-256": "3f414dbb6a861b3adbd64c4a0cdef6028a7351db98fd891f94991c5b3c8d62b1"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "krita-filter",
    "title": "Paint filter",
    "tool": "Krita",
    "url": "https://krita.org",
    "category": "Images",
    "prompt": "Apply the local paint filter to a pentagonal print.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/krita-filter.webp",
    "file": "media/krita-filter.png",
    "command": "python3 ailab.py run krita-filter --input krita-filter.png",
    "info": {
      "Engine": "WSL Ubuntu Krita 6.0.1",
      "Run time": "28.281 s · original test, including setup",
      "Host GPU": "14,358 MiB peak in sampled device totals, including other jobs",
      "Source file": "filtered.png · SHA-256 2334dc2c9f4d939bdefbfa736339967d0a128a5581d8077419f1e523b7052c48",
      "Download": "PNG · 16,622 bytes",
      "SHA-256": "a2c63812d052a6437d02392fd299f12fd3a27f644ce061bb2db587f2cc067e65"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "affinity-export",
    "title": "Vector proof",
    "tool": "Affinity",
    "url": "https://www.affinity.studio",
    "category": "Design",
    "prompt": "Export a vector design to a raster proof.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/affinity-export.webp",
    "file": "media/affinity-export.png",
    "command": "python3 ailab.py run affinity-export",
    "info": {
      "Engine": "Affinity local MCP script",
      "Run time": "3.485 s · original test, including setup",
      "Host GPU": "3,993 MiB peak in sampled device totals, including other jobs",
      "Source file": "design.png · SHA-256 8677da74cf74f85bf0fbef202a6a75330f7c83448c5dc79aa42a499d3d41b665",
      "Download": "PNG · 28,735 bytes",
      "SHA-256": "f56f102e927a1b462150fb9e86a343eb722088ce98b6cf7b85e621eb6dce93e9"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "tile-map",
    "title": "Station layout",
    "tool": "Tiled",
    "url": "https://www.mapeditor.org",
    "category": "Design",
    "prompt": "Render the station tile map for a top-down game.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/tile-map.webp",
    "file": "media/tile-map.png",
    "command": "python3 ailab.py run tile-map",
    "info": {
      "Engine": "WSL Ubuntu Tiled export + tmxrasterizer",
      "Run time": "0.875 s · original test, including setup",
      "Host GPU": "3,604 MiB peak in sampled device totals, including other jobs",
      "Source file": "map.png · SHA-256 f463ba694041f842c0f2c78210f3b34d4693266250d76b603fd9b88402ced301",
      "Download": "PNG · 12,505 bytes",
      "SHA-256": "a38632005172f701c6ee2014dc6e83042dbca10eef267096110d8cfd228e989d"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "font-atlas",
    "title": "Glyph atlas",
    "tool": "MSDF Atlas Generator",
    "url": "https://github.com/Chlumsky/msdf-atlas-gen",
    "category": "Design",
    "prompt": "Pack a bold typeface into a multi-channel distance field atlas.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/font-atlas.webp",
    "file": "media/font-atlas.png",
    "command": "python3 ailab.py run font-atlas",
    "info": {
      "Engine": "WSL Ubuntu MSDF Atlas Generator, 40 px per em, 4 px range",
      "Run time": "0.859 s · original test, including setup",
      "Host GPU": "3,604 MiB peak in sampled device totals, including other jobs",
      "Source file": "atlas.png · SHA-256 315d31b389082b0950032f91afec817a59fb08caef15233f039d51b5febe8a60",
      "Download": "PNG · 84,553 bytes",
      "SHA-256": "f1b343cbe34ad3c00552cb81631f7a234b610a5f0f48be89283dda2b8fcfd199"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "icon-set",
    "title": "Icon family",
    "tool": "ImageMagick",
    "url": "https://imagemagick.org",
    "category": "Design",
    "prompt": "Scale one symbol to a family of game icons.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/icon-set.webp",
    "file": "media/icon-set.png",
    "command": "python3 ailab.py run icon-set --input icon-set.png",
    "info": {
      "Engine": "WSL Ubuntu ImageMagick CPU",
      "Run time": "14.156 s · original test, including setup",
      "Host GPU": "4,235 MiB peak in sampled device totals, including other jobs",
      "Source file": "icon-128.png · SHA-256 215ff0771414995a4f42307a77eabf1d108e1591570f5a0c05eb506acfdc4d45",
      "Download": "PNG · 8,929 bytes",
      "SHA-256": "fbc27b391555bc73ff3726c2d2f4791c5009915c509a4bc5338d0e016d455e2d"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "maps",
    "title": "Relief pass",
    "tool": "Laigter",
    "url": "https://github.com/azagaya/laigter",
    "category": "Materials",
    "prompt": "Derive a tangent-space normal map from a tiled panel.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/maps.webp",
    "file": "media/maps.png",
    "command": "python3 ailab.py run maps --input maps.png",
    "info": {
      "Engine": "WSL Ubuntu Laigter, no GUI",
      "Run time": "8.157 s · original test, including setup",
      "Host GPU": "19,379 MiB peak in sampled device totals, including other jobs",
      "Source file": "input_n.png · SHA-256 7547b3860f0b2db85a4039ccd8ec75897336810c2c29420a3139792e8cfbab48",
      "Download": "PNG · 327,846 bytes",
      "SHA-256": "903878ec8d73826c2317e1223495c28249ea12dac275bc3676fc6d5f981ad7a1"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "mount",
    "title": "Bracket",
    "tool": "OpenSCAD",
    "url": "https://openscad.org",
    "category": "3D",
    "prompt": "Compile a drilled mechanical mount into a solid STL.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/mount.webp",
    "file": "media/mount.stl",
    "command": "python3 ailab.py run mount",
    "info": {
      "Engine": "WSL Ubuntu OpenSCAD CGAL binary STL",
      "Run time": "1.032 s · original test, including setup",
      "Host GPU": "3,614 MiB peak in sampled device totals, including other jobs",
      "Source file": "mount.stl · SHA-256 93cd24de972a28fb168bff01f80fb07b3a7b5b12a483cbe57640e6f6ab38327b",
      "Download": "STL · 109,684 bytes",
      "SHA-256": "93cd24de972a28fb168bff01f80fb07b3a7b5b12a483cbe57640e6f6ab38327b"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "model",
    "title": "Mount conversion",
    "tool": "Blender + OpenSCAD",
    "url": "https://www.blender.org",
    "category": "3D",
    "prompt": "Convert a mechanical mount from STL into a GLB.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/model.webp",
    "file": "media/model.glb",
    "command": "python3 ailab.py run model",
    "info": {
      "Engine": "WSL Ubuntu OpenSCAD CGAL + background Blender bpy",
      "Run time": "4.343 s · original test, including setup",
      "Host GPU": "3,614 MiB peak in sampled device totals, including other jobs",
      "Source file": "mount.glb · SHA-256 77664e7774dd421f78ab2e30c5a4077bf3325a6b243a0c5094c491712f57a6ee",
      "Download": "GLB · 93,340 bytes",
      "SHA-256": "77664e7774dd421f78ab2e30c5a4077bf3325a6b243a0c5094c491712f57a6ee"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "shader",
    "title": "Frame shader",
    "tool": "glslc + SPIRV-Cross",
    "url": "https://github.com/KhronosGroup/SPIRV-Cross",
    "category": "Design",
    "prompt": "Compile the square-frame fragment shader and inspect the generated Metal code.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/shader.webp",
    "file": "media/shader.spv",
    "command": "python3 ailab.py run shader",
    "info": {
      "Engine": "WSL Ubuntu Vulkan 1.2 shader tools, CPU",
      "Run time": "1.0 s · original test, including setup",
      "Host GPU": "3,596 MiB peak in sampled device totals, including other jobs",
      "Source file": "shader.spv · SHA-256 ef1827948aba1b6e855c9858257aa5500c744ec13c9d1aa44f2b6ccaf5c6fb0c",
      "Download": "SPV · 1,028 bytes",
      "SHA-256": "ef1827948aba1b6e855c9858257aa5500c744ec13c9d1aa44f2b6ccaf5c6fb0c"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "gpu-capture",
    "title": "Clear pass",
    "tool": "RenderDoc",
    "url": "https://renderdoc.org",
    "category": "Design",
    "prompt": "Inspect the clear color in a captured D3D11 frame.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/gpu-capture.webp",
    "file": "media/gpu-capture.webp",
    "command": "python3 ailab.py run gpu-capture",
    "info": {
      "Engine": "RenderDoc replay, driver D3D11",
      "Run time": "1.578 s · original test, including setup",
      "Host GPU": "3,620 MiB peak in sampled device totals, including other jobs",
      "Source file": "capture.rdc · SHA-256 9b31669d329e734a09c10e647ee8078117c8840768256de2768ef8cda841cc5b",
      "Clear color": "[33, 204, 229, 255]",
      "Download": "WEBP · 1,020 bytes",
      "SHA-256": "b40f3bee8f4f714aaf084e7df4994051e346ebfea80b4da45d8c59fe2a83a3b6"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "neon",
    "title": "Night watch",
    "tool": "Blender + MPFB 2.0.18",
    "url": "https://www.blender.org",
    "category": "Characters",
    "prompt": "Build a midnight warden for the alley scene. Give it a walk animation.",
    "caption": "A sculpted, rigged character with articulated parts. The still shows the surface treatment. The animation uses the exported rig.",
    "image": "media/neon.webp",
    "file": "media/neon.mp4",
    "command": "python3 ailab.py game-asset character build warden output --detail hero --finish midnight --stage alley --motion walk --portrait --video",
    "info": {
      "Renderer": "Blender 5.3.1 · Cycles",
      "Mesh": "215,808 triangles · 0 glTF errors",
      "Action": "walk",
      "Operators": "HumanService.create_human, HumanService.add_builtin_rig, GAIT_OT_create, GAIT_OT_bake_one, OBJECT_OT_boolean_auto_difference, EYEANIM_OT_blink",
      "Motion": "Moveset Free by NoMicro Studio, https://moveset3d.com/",
      "Download": "MP4 · 368,984 bytes",
      "SHA-256": "77b9ca9512001796f276a843168c7757d73f83fd08dc3241143e3b435ce1dc98"
    },
    "related": [
      [
        "MPFB 2.0.18",
        "https://extensions.blender.org/add-ons/mpfb/"
      ],
      [
        "Moveset Free 1.3.14",
        "https://extensions.blender.org/add-ons/moveset/"
      ],
      [
        "Eye Animation 2.0.0",
        "https://extensions.blender.org/add-ons/eye-animation/"
      ],
      [
        "Bool Tool 2.1.0",
        "https://extensions.blender.org/add-ons/bool-tool/"
      ]
    ],
    "crop": true,
    "pair": false
  },
  {
    "id": "patina",
    "title": "Weathered sentinel",
    "tool": "Blender + MPFB 2.0.18",
    "url": "https://www.blender.org",
    "category": "Characters",
    "prompt": "Build a patina warden for the reactor scene. Give it a walk animation.",
    "caption": "A portrait study of worn ceramic armor and oxidized metal under reactor lights.",
    "image": "media/patina.webp",
    "file": "media/patina.webp",
    "command": "python3 ailab.py game-asset character build warden output --detail hero --finish patina --stage reactor --motion walk --portrait",
    "info": {
      "Renderer": "Blender 5.3.1 · Cycles",
      "Mesh": "206,600 triangles · 0 glTF errors",
      "Action": "walk",
      "Operators": "HumanService.create_human, HumanService.add_builtin_rig, GAIT_OT_create, GAIT_OT_bake_one, OBJECT_OT_boolean_auto_difference, EYEANIM_OT_blink",
      "Motion": "Moveset Free by NoMicro Studio, https://moveset3d.com/",
      "Download": "WEBP · 117,738 bytes",
      "SHA-256": "3d8e156787c8e9124957f06f5920c47f2b400b9119eb9b3ac6780dcfa33265db"
    },
    "related": [
      [
        "MPFB 2.0.18",
        "https://extensions.blender.org/add-ons/mpfb/"
      ],
      [
        "Moveset Free 1.3.14",
        "https://extensions.blender.org/add-ons/moveset/"
      ],
      [
        "Eye Animation 2.0.0",
        "https://extensions.blender.org/add-ons/eye-animation/"
      ],
      [
        "Bool Tool 2.1.0",
        "https://extensions.blender.org/add-ons/bool-tool/"
      ]
    ],
    "crop": true,
    "pair": false
  },
  {
    "id": "hound",
    "title": "Copper hound",
    "tool": "Blender + dR Gaitkeeper 0.10.3",
    "url": "https://www.blender.org",
    "category": "Characters",
    "prompt": "Build a signal hound for the studio scene. Give it a trot animation.",
    "caption": "A sculpted, rigged character with articulated parts. The still shows the surface treatment. The animation uses the exported rig.",
    "image": "media/hound.webp",
    "file": "media/hound.mp4",
    "command": "python3 ailab.py game-asset character build hound output --detail hero --finish signal --stage studio --motion trot --video",
    "info": {
      "Renderer": "Blender 5.3.1 · Cycles",
      "Mesh": "156,128 triangles · 0 glTF errors",
      "Action": "trot",
      "Operators": "CREATURE_RIG_OT_add, CREATURE_RIG_OT_generate_motion, OBJECT_OT_boolean_auto_difference, EYEANIM_OT_blink",
      "Download": "MP4 · 419,625 bytes",
      "SHA-256": "c93700b10a21958ac0e83efed12a0911afff7622b878186ba8716f7de8a6f960"
    },
    "related": [
      [
        "dR Gaitkeeper 0.10.3",
        "https://extensions.blender.org/add-ons/gaitkeeper/"
      ],
      [
        "Eye Animation 2.0.0",
        "https://extensions.blender.org/add-ons/eye-animation/"
      ],
      [
        "Bool Tool 2.1.0",
        "https://extensions.blender.org/add-ons/bool-tool/"
      ]
    ],
    "crop": true,
    "pair": false
  },
  {
    "id": "courier",
    "title": "Street courier",
    "tool": "Blender + True RoboAnimator 1.0.1",
    "url": "https://www.blender.org",
    "category": "Characters",
    "prompt": "Build a midnight courier for the alley scene. Give it a roll animation.",
    "caption": "A sculpted, rigged character with articulated parts. The still shows the surface treatment. The animation uses the exported rig.",
    "image": "media/courier.webp",
    "file": "media/courier.mp4",
    "command": "python3 ailab.py game-asset character build courier output --detail hero --finish midnight --stage alley --motion roll --video",
    "info": {
      "Renderer": "Blender 5.3.1 · Cycles",
      "Mesh": "49,700 triangles · 0 glTF errors",
      "Action": "roll",
      "Operators": "TRUE_ROBOANIMATOR_OT_build_cache, TRUE_ROBOANIMATOR_OT_bake_wheels, OBJECT_OT_boolean_auto_difference, EYEANIM_OT_blink",
      "Download": "MP4 · 290,724 bytes",
      "SHA-256": "4623558ce19e2b408d8e4f43a8586ccbc9c550c93f316757c0bbc1c19c0448c1"
    },
    "related": [
      [
        "True RoboAnimator 1.0.1",
        "https://extensions.blender.org/add-ons/true-roboanimator/"
      ],
      [
        "Eye Animation 2.0.0",
        "https://extensions.blender.org/add-ons/eye-animation/"
      ],
      [
        "Bool Tool 2.1.0",
        "https://extensions.blender.org/add-ons/bool-tool/"
      ]
    ],
    "crop": true,
    "pair": false
  },
  {
    "id": "mechanic",
    "title": "Workshop mechanic",
    "tool": "Blender + MPFB 2.0.18",
    "url": "https://www.blender.org",
    "category": "Characters",
    "prompt": "Build a signal mechanic for the studio scene. Give it a walk animation.",
    "caption": "A sculpted, rigged character with articulated parts. The still shows the surface treatment. The animation uses the exported rig.",
    "image": "media/mechanic.webp",
    "file": "media/mechanic.mp4",
    "command": "python3 ailab.py game-asset character build mechanic output --detail hero --finish signal --stage studio --motion walk --video",
    "info": {
      "Renderer": "Blender 5.3.1 · Cycles",
      "Mesh": "60,348 triangles · 0 glTF errors",
      "Action": "walk",
      "Operators": "HumanService.create_human, HumanService.add_builtin_rig, OBJECT_OT_transfer_vertex_groups_from_active, HumanService.add_mhclo_asset, GAIT_OT_create, GAIT_OT_bake_one",
      "Motion": "Moveset Free by NoMicro Studio, https://moveset3d.com/",
      "Download": "MP4 · 194,464 bytes",
      "SHA-256": "1f42c30d8509c3ed53ab5dff641f92722bb16e759b8b65588dda86c577bcd01d"
    },
    "related": [
      [
        "MPFB 2.0.18",
        "https://extensions.blender.org/add-ons/mpfb/"
      ],
      [
        "Moveset Free 1.3.14",
        "https://extensions.blender.org/add-ons/moveset/"
      ],
      [
        "Vertex Group Assistant 1.0.2",
        "https://extensions.blender.org/add-ons/vertex-group-assistant/"
      ]
    ],
    "crop": true,
    "pair": false
  },
  {
    "id": "kestrel",
    "title": "Kestrel",
    "tool": "Blender + dR Gaitkeeper 0.10.3",
    "url": "https://www.blender.org",
    "category": "Characters",
    "prompt": "Build a jade kestrel for the studio scene. Give it a fly animation.",
    "caption": "A sculpted, rigged character with articulated parts. The still shows the surface treatment. The animation uses the exported rig.",
    "image": "media/kestrel.webp",
    "file": "media/kestrel.mp4",
    "command": "python3 ailab.py game-asset character build kestrel output --detail hero --finish jade --stage studio --motion fly --video",
    "info": {
      "Renderer": "Blender 5.3.1 · Cycles",
      "Mesh": "81,488 triangles · 0 glTF errors",
      "Action": "fly",
      "Operators": "CREATURE_RIG_OT_add, CREATURE_RIG_OT_generate_motion, OBJECT_OT_boolean_auto_difference, EYEANIM_OT_blink",
      "Download": "MP4 · 191,910 bytes",
      "SHA-256": "c9e57b35c44ef7eb01ab8f2783fb5f22dd7b644ee430b236809d45b6d62ec865"
    },
    "related": [
      [
        "dR Gaitkeeper 0.10.3",
        "https://extensions.blender.org/add-ons/gaitkeeper/"
      ],
      [
        "Eye Animation 2.0.0",
        "https://extensions.blender.org/add-ons/eye-animation/"
      ],
      [
        "Bool Tool 2.1.0",
        "https://extensions.blender.org/add-ons/bool-tool/"
      ]
    ],
    "crop": true,
    "pair": false
  },
  {
    "id": "boltfactory",
    "title": "Fasteners",
    "tool": "BoltFactory",
    "url": "https://extensions.blender.org/add-ons/boltfactory/",
    "category": "Blender",
    "prompt": "Make threaded hex, cap and spline bolts with a matching nut.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/boltfactory.webp",
    "file": "media/boltfactory.webp",
    "command": "python3 ailab.py game-asset build boltfactory output",
    "info": {
      "Version": "0.7.1",
      "Environment": "Blender · Cycles · local test",
      "Operator": "MESH_OT_bolt_add",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "143610",
      "Download": "WEBP · 18,230 bytes",
      "SHA-256": "649a936455987aeeb6348bf20d89840ead926a5d607f428ef9f27124cc082839"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "mecanica_blender",
    "title": "Reduction drive",
    "tool": "Mecânica Automática",
    "url": "https://extensions.blender.org/add-ons/mecanica-blender/",
    "category": "Blender",
    "prompt": "Make three involute gears with bored hubs.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/mecanica_blender.webp",
    "file": "media/mecanica_blender.webp",
    "command": "python3 ailab.py game-asset build mecanica_blender output",
    "info": {
      "Version": "1.23.0",
      "Environment": "Blender · Cycles · local test",
      "Operator": "MECH_OT_add_gear",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "27904",
      "Download": "WEBP · 15,308 bytes",
      "SHA-256": "3f36ffeedf3a54f5f0eea28f14eb88b7c98aac1dadad1f88b49ad2754f4388f7"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "tech_cables",
    "title": "Induction coil",
    "tool": "Tech Cables",
    "url": "https://extensions.blender.org/add-ons/tech-cables/",
    "category": "Blender",
    "prompt": "Make strand bundles wound around a toroidal core.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/tech_cables.webp",
    "file": "media/tech_cables.webp",
    "command": "python3 ailab.py game-asset build tech_cables output",
    "info": {
      "Version": "1.5.2",
      "Environment": "Blender · Cycles · local test",
      "Operator": "TECH_CABLES_OT_generate",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "455976",
      "Download": "WEBP · 40,588 bytes",
      "SHA-256": "17e9936f845a0ac70e0f90c52e7f0c4d07e3201701b591c030af7ce78ae48202"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "discombobulator",
    "title": "Coolant panel",
    "tool": "Discombobulator",
    "url": "https://extensions.blender.org/add-ons/discombobulator/",
    "category": "Blender",
    "prompt": "Make raised service panels and recessed channels.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/discombobulator.webp",
    "file": "media/discombobulator.webp",
    "command": "python3 ailab.py game-asset build discombobulator output",
    "info": {
      "Version": "0.1.0",
      "Environment": "Blender · Cycles · local test",
      "Operator": "DISCOMBOBULATE_OT_ops",
      "Extension license": "GPL-2.0-or-later",
      "Triangles": "20070",
      "Download": "WEBP · 22,692 bytes",
      "SHA-256": "ffa4dac3125ddf319b45b90aca8d90963d648c09cb8824f011e4bc366e920555"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "extra_mesh_objects",
    "title": "Intake grille",
    "tool": "Extra Mesh Objects",
    "url": "https://extensions.blender.org/add-ons/extra-mesh-objects/",
    "category": "Blender",
    "prompt": "Make a thick honeycomb screen for vents and barriers.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/extra_mesh_objects.webp",
    "file": "media/extra_mesh_objects.webp",
    "command": "python3 ailab.py game-asset build extra_mesh_objects output",
    "info": {
      "Version": "0.4.1",
      "Environment": "Blender · Cycles · local test",
      "Operator": "MESH_OT_honeycomb_add",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "28988",
      "Download": "WEBP · 18,096 bytes",
      "SHA-256": "1b0fe414f43153b14dce139c7a666d36a99c0e48bbd090c09fb89c7103f28193"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "extra_curve_objectes",
    "title": "Braided seal",
    "tool": "Extra Curve Objects",
    "url": "https://extensions.blender.org/add-ons/extra-curve-objectes/",
    "category": "Blender",
    "prompt": "Make a continuous four-by-nine torus knot.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/extra_curve_objectes.webp",
    "file": "media/extra_curve_objectes.webp",
    "command": "python3 ailab.py game-asset build extra_curve_objectes output",
    "info": {
      "Version": "0.2.0",
      "Environment": "Blender · Cycles · local test",
      "Operator": "CURVE_OT_torus_knot_plus",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "137952",
      "Download": "WEBP · 19,760 bytes",
      "SHA-256": "e16dc1d6dadd3df587a4c664b408c3ed1b1a31a0e9eeab2b671a53f2e8aba80e"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "geodesic_domes",
    "title": "Sensor cage",
    "tool": "Geodesic Domes",
    "url": "https://extensions.blender.org/add-ons/geodesic-domes/",
    "category": "Blender",
    "prompt": "Make a hexagonal strut shell for beacons and shields.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/geodesic_domes.webp",
    "file": "media/geodesic_domes.webp",
    "command": "python3 ailab.py game-asset build geodesic_domes output",
    "info": {
      "Version": "0.3.6",
      "Environment": "Blender · Cycles · local test",
      "Operator": "MESH_OT_generate_geodesic_dome",
      "Extension license": "GPL-2.0-or-later",
      "Triangles": "186240",
      "Download": "WEBP · 38,134 bytes",
      "SHA-256": "f6adc904441dc99009a0f08e3e200fcc13275676537ed2b00fd5a98f4c5efa3c"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "tpms_lab",
    "title": "Heat exchanger",
    "tool": "TPMS Lab",
    "url": "https://extensions.blender.org/add-ons/tpms-lab/",
    "category": "Blender",
    "prompt": "Make a continuous minimal surface with open passages.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/tpms_lab.webp",
    "file": "media/tpms_lab.webp",
    "command": "python3 ailab.py game-asset build tpms_lab output",
    "info": {
      "Version": "1.0.0",
      "Environment": "Blender · Cycles · local test",
      "Operator": "MESH_OT_tpms_lab_add",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "144636",
      "Download": "WEBP · 14,092 bytes",
      "SHA-256": "c107540983336161bf716f7f7fdebe0167dbf3e8be1ee00ed122657dbad07ec6"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "cell_fracture",
    "title": "Breach fragments",
    "tool": "Cell Fracture",
    "url": "https://extensions.blender.org/add-ons/cell-fracture/",
    "category": "Blender",
    "prompt": "Make a shattered containment shell with separated pieces.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/cell_fracture.webp",
    "file": "media/cell_fracture.webp",
    "command": "python3 ailab.py game-asset build cell_fracture output",
    "info": {
      "Version": "0.2.1",
      "Environment": "Blender · Cycles · local test",
      "Operator": "OBJECT_OT_add_fracture_cell_objects",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "6415",
      "Download": "WEBP · 13,950 bytes",
      "SHA-256": "94d32aeaebf49e14cc6abe012d3023a34e91ffb8f4733f1d71655c778166b5bb"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "weathered_board",
    "title": "Worn decking",
    "tool": "Weathered Board",
    "url": "https://extensions.blender.org/add-ons/weathered-board/",
    "category": "Blender",
    "prompt": "Make five planks with individually eroded grain.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/weathered_board.webp",
    "file": "media/weathered_board.webp",
    "command": "python3 ailab.py game-asset build weathered_board output",
    "info": {
      "Version": "0.1.6",
      "Environment": "Blender · Cycles · local test",
      "Operator": "WBOARD_OT_add",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "907440",
      "Download": "WEBP · 22,680 bytes",
      "SHA-256": "7069fcdf4f7d7c07bad43e4129e2e8d192aa326febaeab7f0c6c2513cbe6bbe4"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "stair_builder",
    "title": "Service stair",
    "tool": "Stair Builder",
    "url": "https://extensions.blender.org/add-ons/stair-builder/",
    "category": "Blender",
    "prompt": "Make a spiral flight with column, treads and guardrail.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/stair_builder.webp",
    "file": "media/stair_builder.webp",
    "command": "python3 ailab.py game-asset build stair_builder output",
    "info": {
      "Version": "1.13.0",
      "Environment": "Blender · Cycles · local test",
      "Operator": "MESH_OT_stair_add",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "25680",
      "Download": "WEBP · 11,362 bytes",
      "SHA-256": "51068e905317c692454669a600c7a02054fa7db6d1c14adf8c2e45b8637d9ba4"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "arch_generator",
    "title": "Gate arcade",
    "tool": "Arch Generator",
    "url": "https://extensions.blender.org/add-ons/arch-generator/",
    "category": "Blender",
    "prompt": "Make three connected cusped arches on carved piers.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/arch_generator.webp",
    "file": "media/arch_generator.webp",
    "command": "python3 ailab.py game-asset build arch_generator output",
    "info": {
      "Version": "1.0.1",
      "Environment": "Blender · Cycles · local test",
      "Operator": "MESH_OT_arch_create",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "10708",
      "Download": "WEBP · 10,974 bytes",
      "SHA-256": "348150928ec93e66703b2216402b95b2017083bbc134a497cd4b864e20556d3f"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "archimesh",
    "title": "Work light",
    "tool": "Archimesh",
    "url": "https://extensions.blender.org/add-ons/archimesh/",
    "category": "Blender",
    "prompt": "Make a turned lamp base, shade and internal fittings.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/archimesh.webp",
    "file": "media/archimesh.webp",
    "command": "python3 ailab.py game-asset build archimesh output",
    "info": {
      "Version": "1.2.5",
      "Environment": "Blender · Cycles · local test",
      "Operator": "MESH_OT_archimesh_light",
      "Extension license": "GPL-2.0-or-later",
      "Triangles": "4976",
      "Download": "WEBP · 5,174 bytes",
      "SHA-256": "97b920993b603dfc80724bd9ae26d150132958389626d596e5599bfba188052d"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "maze_generator",
    "title": "Facility plan",
    "tool": "Maze Generator",
    "url": "https://extensions.blender.org/add-ons/maze-generator/",
    "category": "Blender",
    "prompt": "Make a seeded modular labyrinth for encounter layouts.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/maze_generator.webp",
    "file": "media/maze_generator.webp",
    "command": "python3 ailab.py game-asset build maze_generator output",
    "info": {
      "Version": "0.3.1",
      "Environment": "Blender · Cycles · local test",
      "Operator": "OBJECT_OT_generate_maze",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "15996",
      "Download": "WEBP · 20,868 bytes",
      "SHA-256": "5219efdec66fd7dd0f04e925a6bcc8f6da61076af14f3388f5135cf910408e25"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "trzx_megacity",
    "title": "Industrial district",
    "tool": "TRZX Megacity",
    "url": "https://extensions.blender.org/add-ons/trzx-megacity/",
    "category": "Blender",
    "prompt": "Make a street grid with layered building facades.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/trzx_megacity.webp",
    "file": "media/trzx_megacity.webp",
    "command": "python3 ailab.py game-asset build trzx_megacity output",
    "info": {
      "Version": "0.8.1",
      "Environment": "Blender · Cycles · local test",
      "Operator": "TRZX_MC_OT_generate_city",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "5468",
      "Download": "WEBP · 17,906 bytes",
      "SHA-256": "7da64e3e76c8096b22360403d6a6aab27368dce10e5178f7e1ad627faf7571c2"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "tessera_mosaic",
    "title": "Glazed inlay",
    "tool": "Tessera – Mosaic & Tile Studio",
    "url": "https://extensions.blender.org/add-ons/tessera-mosaic/",
    "category": "Blender",
    "prompt": "Make eight-point tilework for floors and wall panels.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/tessera_mosaic.webp",
    "file": "media/tessera_mosaic.webp",
    "command": "python3 ailab.py game-asset build tessera_mosaic output",
    "info": {
      "Version": "1.0.0",
      "Environment": "Blender · Cycles · local test",
      "Operator": "TESSERA_OT_add_panel",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "20722",
      "Download": "WEBP · 28,562 bytes",
      "SHA-256": "a2c365b69554e843a17c0fd3586fb61c34634cc3efdda11d027c3c39a21e3890"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "antlandscape",
    "title": "Basalt ridge",
    "tool": "A.N.T.Landscape",
    "url": "https://extensions.blender.org/add-ons/antlandscape/",
    "category": "Blender",
    "prompt": "Make ridged terrain with altitude bands.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/antlandscape.webp",
    "file": "media/antlandscape.webp",
    "command": "python3 ailab.py game-asset build antlandscape output",
    "info": {
      "Version": "0.2.0",
      "Environment": "Blender · Cycles · local test",
      "Operator": "MESH_OT_landscape_add",
      "Extension license": "GPL-2.0-or-later",
      "Triangles": "79202",
      "Download": "WEBP · 10,628 bytes",
      "SHA-256": "d745c334286105aa31f9d27ff50a0d452993710348e104e7032de26a78f47b50"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "sapling_tree_gen",
    "title": "Canopy study",
    "tool": "Sapling Tree Gen",
    "url": "https://extensions.blender.org/add-ons/sapling-tree-gen/",
    "category": "Blender",
    "prompt": "Make a branching tree with a separate leaf canopy.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/sapling_tree_gen.webp",
    "file": "media/sapling_tree_gen.webp",
    "command": "python3 ailab.py game-asset build sapling_tree_gen output",
    "info": {
      "Version": "1.3.4",
      "Environment": "Blender · Cycles · local test",
      "Operator": "CURVE_OT_tree_add",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "115580",
      "Download": "WEBP · 14,330 bytes",
      "SHA-256": "1933ab41917799985f9ce1c3463c3c13e481fb77ea043ff31666ac553d55e626"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "ivygen",
    "title": "Reclaimed column",
    "tool": "IvyGen",
    "url": "https://extensions.blender.org/add-ons/ivygen/",
    "category": "Blender",
    "prompt": "Make climbing stems and leaves adhering to a pier.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/ivygen.webp",
    "file": "media/ivygen.webp",
    "command": "python3 ailab.py game-asset build ivygen output",
    "info": {
      "Version": "0.1.5",
      "Environment": "Blender · Cycles · local test",
      "Operator": "CURVE_OT_ivy_gen",
      "Extension license": "GPL-2.0-or-later",
      "Triangles": "58176",
      "Download": "WEBP · 13,050 bytes",
      "SHA-256": "5b57707e40851e25ff2db71a4f4847e6742c96e88db5fc7ad689bfcb0f2ef4df"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "shell_lab",
    "title": "Spiral carapace",
    "tool": "Shell Lab",
    "url": "https://extensions.blender.org/add-ons/shell-lab/",
    "category": "Blender",
    "prompt": "Make a ribbed shell with a flared lip.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/shell_lab.webp",
    "file": "media/shell_lab.webp",
    "command": "python3 ailab.py game-asset build shell_lab output",
    "info": {
      "Version": "1.0.0",
      "Environment": "Blender · Cycles · local test",
      "Operator": "SHELL_LAB_OT_generate",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "282560",
      "Download": "WEBP · 16,392 bytes",
      "SHA-256": "d0398a124616334c93c00be2ad8f491d21710ce5ac553dea293623ccb095660f"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "mandelbulb",
    "title": "Ore sample",
    "tool": "Mandelbulb Generator",
    "url": "https://extensions.blender.org/add-ons/mandelbulb/",
    "category": "Blender",
    "prompt": "Make a deeply folded fractal mineral.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/mandelbulb.webp",
    "file": "media/mandelbulb.webp",
    "command": "python3 ailab.py game-asset build mandelbulb output",
    "info": {
      "Version": "1.1.0",
      "Environment": "Blender · Cycles · local test",
      "Operator": "MESH_OT_add_mandelbulb",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "107566",
      "Download": "WEBP · 29,766 bytes",
      "SHA-256": "ea8521ec7e17b49df1eba90b596a1aaf88452a868e71321826386b197aab2bb1"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "math_art",
    "title": "Containment lattice",
    "tool": "Math Art",
    "url": "https://extensions.blender.org/add-ons/math-art/",
    "category": "Blender",
    "prompt": "Make nested hyperbolic cells with rounded junctions.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/math_art.webp",
    "file": "media/math_art.webp",
    "command": "python3 ailab.py game-asset build math_art output",
    "info": {
      "Version": "1.24.1",
      "Environment": "Blender · Cycles · local test",
      "Operator": "MESH_OT_hyperbolic_honeycomb_add",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "318800",
      "Download": "WEBP · 48,718 bytes",
      "SHA-256": "1fcb622f9d4e3520cfbe113edbf697f02b596d0c0767fee4559eb719505dd850"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "strange_attractors",
    "title": "Flux trace",
    "tool": "Strange Attractors",
    "url": "https://extensions.blender.org/add-ons/strange-attractors/",
    "category": "Blender",
    "prompt": "Make a Lorenz trajectory swept into a filament.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/strange_attractors.webp",
    "file": "media/strange_attractors.webp",
    "command": "python3 ailab.py game-asset build strange_attractors output",
    "info": {
      "Version": "2.1.0",
      "Environment": "Blender · Cycles · local test",
      "Operator": "CURVE_OT_lorenz_attractor_add",
      "Extension license": "GPL-2.0-or-later",
      "Triangles": "67184",
      "Download": "WEBP · 24,340 bytes",
      "SHA-256": "9414a397fe54e5816492a7ec3ca2aa9951b0bc3f4cde4ca7928f66b10fb9964a"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "orbit_planets",
    "title": "Ringed giant",
    "tool": "Orbit Planets",
    "url": "https://extensions.blender.org/add-ons/orbit-planets/",
    "category": "Blender",
    "prompt": "Make a gas giant with rings and a moon.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/orbit_planets.webp",
    "file": "media/orbit_planets.webp",
    "command": "python3 ailab.py game-asset build orbit_planets output",
    "info": {
      "Version": "1.1.1",
      "Environment": "Blender · Cycles · local test",
      "Operator": "ORBIT_PLANETS_OT_spawn",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "58496",
      "Download": "WEBP · 9,914 bytes",
      "SHA-256": "42ecef7634ee015451006eeb1b67a041cd509db676675a4077c5ead28a5e55a2"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "shiva_img2mat",
    "title": "Enamel palette",
    "tool": "Image to Mat",
    "url": "https://extensions.blender.org/add-ons/shiva-img2mat/",
    "category": "Blender",
    "prompt": "Make material swatches extracted from the FLUX paint sample.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/shiva_img2mat.webp",
    "file": "media/shiva_img2mat.webp",
    "command": "python3 ailab.py game-asset build shiva_img2mat output",
    "info": {
      "Version": "1.0.0",
      "Environment": "Blender · Cycles · local test",
      "Operator": "IMG2MAT_OT_generate",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "9600",
      "Download": "WEBP · 10,202 bytes",
      "SHA-256": "39ebd5c4ac47b72a25852d982aa90fe3a6de2d955e078b131f1f9991f62f21f4"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "ailab_plates",
    "title": "Salvage plates",
    "tool": "AILAB Plates",
    "url": "https://www.blender.org",
    "category": "Blender",
    "prompt": "Make packed FLUX enamel and Ming signage on modular hardware.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The operator and extension version identify the generator.",
    "image": "media/ailab_plates.webp",
    "file": "media/ailab_plates.webp",
    "command": "python3 ailab.py game-asset build ailab_plates output",
    "info": {
      "Version": "1.0.0",
      "Environment": "Blender · Cycles · local test",
      "Operator": "MESH_OT_ailab_plate",
      "Extension license": "GPL-3.0-or-later",
      "Triangles": "2672",
      "Download": "WEBP · 22,750 bytes",
      "SHA-256": "03752ce61b7b9e0a63e68628fa65781940729206289228e42d75073d39b844ed"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "relay",
    "title": "Field relay",
    "tool": "Field relay",
    "url": "https://www.blender.org",
    "category": "Blender",
    "prompt": "Make four extensions in one portable salvage unit.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The combined prop draws on the extensions below.",
    "image": "media/relay.webp",
    "file": "media/relay.webp",
    "command": "python3 ailab.py game-asset build relay output",
    "info": {
      "Version": "1.0.0",
      "Environment": "Blender · Cycles · local test",
      "Triangles": "21298",
      "Download": "WEBP · 24,774 bytes",
      "SHA-256": "82e506cf238255ad9c1245b2ccee0e87bb9503248b1ffa08a6f43aa14e63d601"
    },
    "related": [
      [
        "AILAB Plates",
        "https://www.blender.org"
      ],
      [
        "Extra Mesh Objects",
        "https://extensions.blender.org/add-ons/extra-mesh-objects/"
      ],
      [
        "Mecânica Automática",
        "https://extensions.blender.org/add-ons/mecanica-blender/"
      ],
      [
        "BoltFactory",
        "https://extensions.blender.org/add-ons/boltfactory/"
      ]
    ],
    "crop": false,
    "pair": false
  },
  {
    "id": "gate",
    "title": "Tidegate",
    "tool": "Tidegate",
    "url": "https://www.blender.org",
    "category": "Blender",
    "prompt": "Make a flooded arcade, stone stair and luminous beacon.",
    "caption": "The local Blender recipe builds the scene and renders a proof of the asset. The combined prop draws on the extensions below.",
    "image": "media/gate.webp",
    "file": "media/gate.webp",
    "command": "python3 ailab.py game-asset build gate output",
    "info": {
      "Version": "1.0.0",
      "Environment": "Blender · Cycles · local test",
      "Triangles": "88107",
      "Download": "WEBP · 29,840 bytes",
      "SHA-256": "6936e4ee033d96cb706c4de8eec0b1b2373ec6117cca1de7ced64ddd29a402c0"
    },
    "related": [
      [
        "A.N.T.Landscape",
        "https://extensions.blender.org/add-ons/antlandscape/"
      ],
      [
        "Arch Generator",
        "https://extensions.blender.org/add-ons/arch-generator/"
      ],
      [
        "IvyGen",
        "https://extensions.blender.org/add-ons/ivygen/"
      ],
      [
        "Sapling Tree Gen",
        "https://extensions.blender.org/add-ons/sapling-tree-gen/"
      ],
      [
        "Stair Builder",
        "https://extensions.blender.org/add-ons/stair-builder/"
      ],
      [
        "Geodesic Domes",
        "https://extensions.blender.org/add-ons/geodesic-domes/"
      ]
    ],
    "crop": false,
    "pair": false
  },
  {
    "id": "cinder",
    "title": "Folded terrain",
    "tool": "Cinder",
    "url": "https://github.com/cinder/Cinder",
    "category": "Design",
    "prompt": "Render a procedural terrain study with the C++ graphics toolkit.",
    "caption": "Local framework smoke test. The asset was rendered from a project or script supplied with the toolchain.",
    "image": "media/cinder.webp",
    "file": "media/cinder.png",
    "command": "python3 ailab.py render cinder terrain output.png",
    "info": {
      "Renderer": "Cinder",
      "Test": "Passed · built locally",
      "Download": "PNG · 603,235 bytes",
      "SHA-256": "812c76515835bbfbff887a8cef1615c3e668f3a21998ed63bee1374d86309dcb"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "openframeworks",
    "title": "Drift",
    "tool": "openFrameworks",
    "url": "https://openframeworks.cc",
    "category": "Design",
    "prompt": "Generate a layered drift study from a C++ sketch.",
    "caption": "Local framework smoke test. The asset was rendered from a project or script supplied with the toolchain.",
    "image": "media/openframeworks.webp",
    "file": "media/openframeworks.png",
    "command": "python3 ailab.py render openframeworks drift output.png",
    "info": {
      "Renderer": "openFrameworks",
      "Test": "Passed · built locally",
      "Download": "PNG · 960,249 bytes",
      "SHA-256": "d110fa9ced4ad02a1bbe00f5d84b939a895df77b1a2cd99b6313d75dc9a4a253"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "nap",
    "title": "Wind and sand",
    "tool": "NAP",
    "url": "https://github.com/napframework/nap",
    "category": "Design",
    "prompt": "Render the dunes example as a real-time engine still.",
    "caption": "Local framework smoke test. The asset was rendered from a project or script supplied with the toolchain.",
    "image": "media/nap.webp",
    "file": "media/nap.png",
    "command": "python3 ailab.py render nap dunes output.png",
    "info": {
      "Renderer": "NAP",
      "Test": "Passed · built locally",
      "Download": "PNG · 606,354 bytes",
      "SHA-256": "5752aab1cdbafe5b7b7587d57b26d6979484f3313fffd8ffd0e06e6e2385e3bd"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "blender-nodes",
    "title": "Node study",
    "tool": "Blender Geometry Nodes",
    "url": "https://www.blender.org",
    "category": "3D",
    "prompt": "Build procedural geometry with a Blender node graph.",
    "caption": "Local framework smoke test. The asset was rendered from a project or script supplied with the toolchain.",
    "image": "media/blender-nodes.webp",
    "file": "media/blender-nodes.glb",
    "command": "python3 ailab.py render blender-nodes scene.py output.glb",
    "info": {
      "Renderer": "Blender Geometry Nodes",
      "Test": "Passed · built locally",
      "Download": "GLB · 658,612 bytes",
      "SHA-256": "423b2870e997f30671a01f3fa025b11df8696218f068758421b4cda8b2c161fa"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "kodelife",
    "title": "Shader pass",
    "tool": "KodeLife",
    "url": "https://hexler.net/kodelife",
    "category": "Design",
    "prompt": "Capture a fragment shader from a KodeLife project.",
    "caption": "Local framework smoke test. The asset was rendered from a project or script supplied with the toolchain.",
    "image": "media/kodelife.webp",
    "file": "media/kodelife.png",
    "command": "python3 ailab.py render kodelife effect.klproj output.png",
    "info": {
      "Renderer": "KodeLife",
      "Test": "Passed · built locally",
      "Download": "PNG · 1,261,179 bytes",
      "SHA-256": "714f9f8437176a8b3bbf0d44e159547270111d992fc0ad33a6a0f0e1bcca65ac"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "hg-sdf",
    "title": "Reliquary",
    "tool": "hg_sdf",
    "url": "https://mercury.sexy/hg_sdf",
    "category": "Design",
    "prompt": "Raymarch a solid from signed distance functions.",
    "caption": "Local framework smoke test. The asset was rendered from a project or script supplied with the toolchain.",
    "image": "media/hg-sdf.webp",
    "file": "media/hg-sdf.png",
    "command": "python3 ailab.py render hg-sdf reliquary.glsl output.png",
    "info": {
      "Renderer": "hg_sdf",
      "Test": "Passed · built locally",
      "Download": "PNG · 205,631 bytes",
      "SHA-256": "3a3c7bd6bb2bcbd2460e6373315975611c436da5ef4aaa60967108cc9b1b5e3f"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "godot",
    "title": "Game scene",
    "tool": "Godot",
    "url": "https://godotengine.org",
    "category": "Design",
    "prompt": "Render the example game scene and check its web export.",
    "caption": "Local framework smoke test. The asset was rendered from a project or script supplied with the toolchain.",
    "image": "media/godot.webp",
    "file": "media/godot.png",
    "command": "python3 ailab.py render godot project output.png",
    "info": {
      "Renderer": "Godot",
      "Test": "Passed · built locally",
      "Download": "PNG · 790,362 bytes",
      "SHA-256": "1f3ac9fedb3b7919ad64b69436807e1b996f13b05e36edecbc4d42cc686735d8"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "structure-synth",
    "title": "Recursion",
    "tool": "Structure Synth",
    "url": "https://structuresynth.sourceforge.net",
    "category": "3D",
    "prompt": "Expand a recursive sketch and export a GLB.",
    "caption": "Local framework smoke test. The asset was rendered from a project or script supplied with the toolchain.",
    "image": "media/structure-synth.webp",
    "file": "media/structure-synth.glb",
    "command": "python3 ailab.py render structure-synth tower.es output.glb",
    "info": {
      "Renderer": "Structure Synth",
      "Test": "Passed · built locally",
      "Download": "GLB · 25,577,020 bytes",
      "SHA-256": "f90782b4d588a4cc907012b6399b311f8fa9c35ed0f7f34165b1e640aefe1f38"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "remotion",
    "title": "Motion study",
    "tool": "Remotion",
    "url": "https://www.remotion.dev",
    "category": "Motion",
    "prompt": "Render a two-second composition from React.",
    "caption": "Local framework smoke test. The asset was rendered from a project or script supplied with the toolchain.",
    "image": "media/remotion.webp",
    "file": "media/remotion.mp4",
    "command": "python3 ailab.py render remotion project Intro output.mp4",
    "info": {
      "Renderer": "Remotion",
      "Test": "Passed · built locally",
      "Download": "MP4 · 1,620,813 bytes",
      "SHA-256": "0a2cd91ae234ce9428670786996962836d6e01eb2bfd6616f79c60b853637409"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "overtone",
    "title": "Signal study",
    "tool": "Overtone",
    "url": "https://github.com/overtone/overtone",
    "category": "Audio",
    "prompt": "Synthesize a stereo sound from Clojure and SuperCollider.",
    "caption": "Local framework smoke test. The asset was rendered from a project or script supplied with the toolchain.",
    "image": "media/overtone.webp",
    "file": "media/overtone.wav",
    "command": "python3 ailab.py render overtone score.clj output.wav",
    "info": {
      "Renderer": "Overtone",
      "Test": "Passed · built locally",
      "Download": "WAV · 7,488,486 bytes",
      "SHA-256": "b675c1e96ac5469c7030808925a475e5baa9bb45971de6552858dc13c8a8864a"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "three-relay",
    "title": "Relay station",
    "tool": "Three.js",
    "url": "https://github.com/mrdoob/three.js",
    "category": "Workflows",
    "prompt": "Show the relay scene in two local browser renderers.",
    "caption": "Independent renderer outputs from the same scene and camera.",
    "image": "media/three-relay.webp",
    "file": "media/three-relay.webp",
    "command": "python3 ailab.py pipeline relay",
    "info": {
      "Renderer": "WebGL + WebGPU",
      "Inputs": "Local procedural materials and geometry",
      "Download": "WEBP · 61,812 bytes",
      "SHA-256": "0dfa9f1716172b570b4819dccbe6af71609ba0c3fd1129de37394f07680a2f2b"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "three-turntable",
    "title": "Material turntable",
    "tool": "Three.js",
    "url": "https://github.com/mrdoob/three.js",
    "category": "Workflows",
    "prompt": "Show the turntable scene in two local browser renderers.",
    "caption": "Independent renderer outputs from the same scene and camera.",
    "image": "media/three-turntable.webp",
    "file": "media/three-turntable.webp",
    "command": "python3 ailab.py pipeline turntable",
    "info": {
      "Renderer": "WebGL + WebGPU",
      "Inputs": "Local procedural materials and geometry",
      "Download": "WEBP · 44,168 bytes",
      "SHA-256": "c85d4efe184157862008a3754c04a821899fbfe645bf4e3ca23c87ed5a41e6eb"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "blender",
    "title": "Blender",
    "tool": "Blender",
    "url": "https://www.blender.org",
    "category": "3D",
    "prompt": "Build a skinned character and bake its gait with the Blender plug-ins.",
    "caption": "Build a skinned character and bake its gait with the Blender plug-ins. The preview comes from the test run. The download contains the asset.glb output.",
    "image": "media/blender.webp",
    "file": "media/blender.glb",
    "command": "python3 ailab.py geometry sample blender output",
    "info": {
      "Input": "preset",
      "Output": "asset.glb",
      "Run time": "17.13 s · including preview",
      "Version": "2.0.0-dev.3.10",
      "Numerrors": "0",
      "Numwarnings": "0",
      "Triangles": "10240",
      "Frames": "24",
      "Drift": "14.62",
      "Helpers": "python3",
      "Download": "GLB · 535,592 bytes",
      "SHA-256": "85626a574a9da701797486055f83ad7c29879cb39a605e3821c1bb2861a5c411"
    },
    "related": [
      [
        "ozz-animation",
        "https://github.com/guillaumeblanc/ozz-animation"
      ],
      [
        "glTF Transform",
        "https://gltf-transform.dev"
      ],
      [
        "gltfpack",
        "https://meshoptimizer.org/gltf"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "ozz",
    "title": "ozz-animation",
    "tool": "ozz-animation",
    "url": "https://github.com/guillaumeblanc/ozz-animation",
    "category": "Motion",
    "prompt": "Compress skeletal tracks and sample poses in the ozz runtime.",
    "caption": "Compress skeletal tracks and sample poses in the ozz runtime. The preview comes from the test run. The download contains the skeleton.ozz output.",
    "image": "media/ozz.webp",
    "file": "media/ozz.ozz",
    "command": "python3 ailab.py geometry sample ozz output",
    "info": {
      "Input": "animated GLB",
      "Output": "skeleton.ozz",
      "Run time": "0.11 s · including preview",
      "Joints": "30",
      "Clips": "1",
      "Archive bytes": "8348",
      "Helpers": "gltf2ozz → ozz-probe",
      "Execution": "Local CPU",
      "Download": "OZZ · 1,876 bytes",
      "SHA-256": "49c1041edb370e5e14f0cc58b446691443b575f1eb4116c2d2c1e0dbafec4a73"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "unirig",
    "title": "UniRig",
    "tool": "UniRig",
    "url": "https://github.com/VAST-AI-Research/UniRig",
    "category": "3D",
    "prompt": "Predict a skeleton and skin weights on an unrigged character.",
    "caption": "UniRig infers bones and skin weights. Blender imports the FBX and counts weighted vertices.",
    "image": "media/unirig.webp",
    "file": "media/unirig.fbx",
    "command": "python3 ailab.py geometry sample unirig output",
    "info": {
      "Input": "static mesh",
      "Output": "rig.fbx",
      "Run time": "180.7 s · including preview",
      "Weighted": "18206",
      "Bones": "52",
      "Helpers": "python → blender",
      "Alias": "rig",
      "Download": "FBX · 1,282,380 bytes",
      "SHA-256": "1c468225aae8f664b0638c94000574c5741de21a0e582cc8ab4be87538a3a527"
    },
    "related": [
      [
        "Blender",
        "https://www.blender.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "magicarticulate",
    "title": "MagicArticulate",
    "tool": "MagicArticulate",
    "url": "https://github.com/Seed3D/MagicArticulate",
    "category": "3D",
    "prompt": "Propose bone hierarchy and joint placement for review.",
    "caption": "This operator proposes a joint hierarchy for a kestrel. Use UniRig when you also need vertex weights.",
    "image": "media/magicarticulate.webp",
    "file": "media/magicarticulate.txt",
    "command": "python3 ailab.py geometry sample magicarticulate output",
    "info": {
      "Input": "static mesh",
      "Output": "skeleton.txt",
      "Run time": "146.31 s · including preview",
      "Bones": "34",
      "Helpers": "python",
      "Alias": "bones",
      "Download": "TXT · 2,421 bytes",
      "SHA-256": "f05fa36076ffc190c4bba26011e62c2d9704458e647b032bf986804e239f0628"
    },
    "related": [
      [
        "UniRig",
        "https://github.com/VAST-AI-Research/UniRig"
      ],
      [
        "Blender",
        "https://www.blender.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "manim",
    "title": "Manim",
    "tool": "Manim",
    "url": "https://www.manim.community",
    "category": "Motion",
    "prompt": "Animate vector diagrams and geometric explanations.",
    "caption": "Animate vector diagrams and geometric explanations. The preview comes from the test run. The download contains the motion.mp4 output.",
    "image": "media/manim.webp",
    "file": "media/manim.mp4",
    "command": "python3 ailab.py geometry sample manim output",
    "info": {
      "Input": "Python scene",
      "Output": "motion.mp4",
      "Run time": "4.21 s · including preview",
      "Frames": "48",
      "Mean delta": "1.77",
      "Helpers": "bash",
      "Download": "MP4 · 80,115 bytes",
      "SHA-256": "edb7a34a83e46442f7ad0bd033dae577ac5413641e5714000654fe3c5197abd6"
    },
    "related": [
      [
        "HyperFrames",
        "https://github.com/heygen-com/hyperframes"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "synfig",
    "title": "Synfig",
    "tool": "Synfig",
    "url": "https://www.synfig.org",
    "category": "Motion",
    "prompt": "Animate editable vector cutouts with keyframes.",
    "caption": "Animate editable vector cutouts with keyframes. The preview comes from the test run. The download contains the motion.mp4 output.",
    "image": "media/synfig.webp",
    "file": "media/synfig.mp4",
    "command": "python3 ailab.py geometry sample synfig output",
    "info": {
      "Input": "SIF",
      "Output": "motion.mp4",
      "Run time": "2.05 s · including preview",
      "Frames": "48",
      "Mean delta": "5.78",
      "Helpers": "synfig → ffmpeg",
      "Download": "MP4 · 89,987 bytes",
      "SHA-256": "b6256dd26207ba12ea115ef6e9cefd545853449c677461cab66f7bc2dcdce3c0"
    },
    "related": [
      [
        "HyperFrames",
        "https://github.com/heygen-com/hyperframes"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "hyperframes",
    "title": "HyperFrames",
    "tool": "HyperFrames",
    "url": "https://github.com/heygen-com/hyperframes",
    "category": "Motion",
    "prompt": "Render local HTML, CSS and JavaScript compositions.",
    "caption": "Render local HTML, CSS and JavaScript compositions. The preview comes from the test run. The download contains the motion.mp4 output.",
    "image": "media/hyperframes.webp",
    "file": "media/hyperframes.mp4",
    "command": "python3 ailab.py geometry sample hyperframes output",
    "info": {
      "Input": "HTML project",
      "Output": "motion.mp4",
      "Run time": "10.3 s · including preview",
      "Frames": "48",
      "Mean delta": "29.11",
      "Helpers": "hyperframes",
      "Download": "MP4 · 596,331 bytes",
      "SHA-256": "01289fe69db2f78e8649082c19dd917c0a92ecd63e175e5904a7ff1c6c36ac18"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "openscad",
    "title": "OpenSCAD",
    "tool": "OpenSCAD",
    "url": "https://openscad.org",
    "category": "3D",
    "prompt": "Build a parametric mechanical part.",
    "caption": "Build a parametric mechanical part. The preview comes from the test run. The download contains the part.stl output.",
    "image": "media/openscad.webp",
    "file": "media/openscad.stl",
    "command": "python3 ailab.py geometry sample openscad output",
    "info": {
      "Input": "SCAD",
      "Output": "part.stl",
      "Run time": "2.59 s · including preview",
      "Triangles": "3632",
      "Volume": "21544.591",
      "Helpers": "openscad",
      "Execution": "Local CPU",
      "Download": "STL · 589,084 bytes",
      "SHA-256": "bfd21f9cdf625e87b54e16f33f8d87f2ac101a44435d51cde3450c5daf784cfb"
    },
    "related": [
      [
        "Assimp",
        "https://www.assimp.org"
      ],
      [
        "fTetWild",
        "https://github.com/wildmeshing/fTetWild"
      ],
      [
        "OpenVDB",
        "https://www.openvdb.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "gmsh",
    "title": "Gmsh",
    "tool": "Gmsh",
    "url": "https://gmsh.info",
    "category": "3D",
    "prompt": "Generate a tetrahedral mesh from dimensioned solids.",
    "caption": "Generate a tetrahedral mesh from dimensioned solids. The preview comes from the test run. The download contains the volume.msh output.",
    "image": "media/gmsh.webp",
    "file": "media/gmsh.msh",
    "command": "python3 ailab.py geometry sample gmsh output",
    "info": {
      "Input": "GEO",
      "Output": "volume.msh",
      "Run time": "0.5 s · including preview",
      "Tetrahedra": "4450",
      "Volume": "4.270606",
      "Helpers": "gmsh",
      "Execution": "Local CPU",
      "Download": "MSH · 272,385 bytes",
      "SHA-256": "93d4ce484f2f0317e6f5aaa74e8fec20fcb79bcca8747748284b76d4a6c6d623"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "instant-meshes",
    "title": "Instant Meshes",
    "tool": "Instant Meshes",
    "url": "https://github.com/wjakob/instant-meshes",
    "category": "3D",
    "prompt": "Remesh a dense surface into field-aligned quad patches.",
    "caption": "Remesh a dense surface into field-aligned quad patches. The preview comes from the test run. The download contains the quads.obj output.",
    "image": "media/instant-meshes.webp",
    "file": "media/instant-meshes.obj",
    "command": "python3 ailab.py geometry sample instant-meshes output",
    "info": {
      "Input": "static mesh",
      "Output": "quads.obj",
      "Run time": "7.13 s · including preview",
      "Quads": "3254",
      "Faces": "3254",
      "Input triangles": "8256",
      "Output triangles": "6508",
      "Helpers": "Instant Meshes",
      "Execution": "Local CPU",
      "Download": "OBJ · 345,776 bytes",
      "SHA-256": "33b53a02a9ff8bf5e4dbea22e598ba6ca91fe92fba555f82f5f56cb784cfa0e5"
    },
    "related": [
      [
        "Assimp",
        "https://www.assimp.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "quadriflow",
    "title": "QuadriFlow",
    "tool": "QuadriFlow",
    "url": "https://github.com/hjwdzh/QuadriFlow",
    "category": "3D",
    "prompt": "Build a uniform quad cage for a closed surface.",
    "caption": "Build a uniform quad cage for a closed surface. The preview comes from the test run. The download contains the quads.obj output.",
    "image": "media/quadriflow.webp",
    "file": "media/quadriflow.obj",
    "command": "python3 ailab.py geometry sample quadriflow output",
    "info": {
      "Input": "static mesh",
      "Output": "quads.obj",
      "Run time": "1.17 s · including preview",
      "Quads": "703",
      "Faces": "703",
      "Input triangles": "5120",
      "Output triangles": "1406",
      "Helpers": "quadriflow",
      "Execution": "Local CPU",
      "Alias": "quads",
      "Download": "OBJ · 33,472 bytes",
      "SHA-256": "b9b0a0fb787dfd934d9617d5b25181bfe36a27b3594bcd1a3c95c0bda9a7f77f"
    },
    "related": [
      [
        "Assimp",
        "https://www.assimp.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "ftetwild",
    "title": "fTetWild",
    "tool": "fTetWild",
    "url": "https://github.com/wildmeshing/fTetWild",
    "category": "3D",
    "prompt": "Tetrahedralize triangle soup with the fTetWild Python binding.",
    "caption": "Tetrahedralize triangle soup with the fTetWild Python binding. The preview comes from the test run. The download contains the volume.msh output.",
    "image": "media/ftetwild.webp",
    "file": "media/ftetwild.msh",
    "command": "python3 ailab.py geometry sample ftetwild output",
    "info": {
      "Input": "static mesh",
      "Output": "volume.msh",
      "Run time": "4.0 s · including preview",
      "Tetrahedra": "1328",
      "Volume": "1.70579",
      "Helpers": "python",
      "Execution": "Local CPU",
      "Download": "MSH · 62,007 bytes",
      "SHA-256": "2223733c372a53fd82019ccea13e79b7383c643dc221b2269bd8bc077e7832d7"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "poisson",
    "title": "PoissonRecon",
    "tool": "PoissonRecon",
    "url": "https://github.com/mkazhdan/PoissonRecon",
    "category": "3D",
    "prompt": "Reconstruct a surface from points with normals.",
    "caption": "Reconstruct a surface from points with normals. The preview comes from the test run. The download contains the surface.ply output.",
    "image": "media/poisson.webp",
    "file": "media/poisson.ply",
    "command": "python3 ailab.py geometry sample poisson output",
    "info": {
      "Input": "oriented PLY",
      "Output": "surface.ply",
      "Run time": "6.52 s · including preview",
      "Input points": "10500",
      "Vertices": "36276",
      "Helpers": "PoissonRecon",
      "Execution": "Local CPU",
      "Download": "PLY · 1,596,255 bytes",
      "SHA-256": "043ce92fa0019b4f1866fe81cb8f4fcbec5f58a4eb5c6d2a7728165cbb564b2e"
    },
    "related": [
      [
        "Instant Meshes",
        "https://github.com/wjakob/instant-meshes"
      ],
      [
        "QuadriFlow",
        "https://github.com/hjwdzh/QuadriFlow"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "colmap",
    "title": "COLMAP",
    "tool": "COLMAP",
    "url": "https://colmap.github.io",
    "category": "3D",
    "prompt": "Recover camera poses and a sparse point cloud with CPU SfM.",
    "caption": "Recover camera poses and a sparse point cloud with CPU SfM. The preview comes from the test run. The download contains the points.ply output.",
    "image": "media/colmap.webp",
    "file": "media/colmap.ply",
    "command": "python3 ailab.py geometry sample colmap output",
    "info": {
      "Input": "photo folder",
      "Output": "points.ply",
      "Run time": "5.66 s · including preview",
      "Inputs": "9",
      "Points": "1876",
      "Helpers": "colmap",
      "Execution": "Local CPU",
      "Download": "PLY · 28,318 bytes",
      "SHA-256": "57f020fe6be17cda93b61e700ea6af271f70eb2e3c5706a4519e9dd7474f0aa9"
    },
    "related": [
      [
        "CloudCompare",
        "https://www.cloudcompare.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "meshroom",
    "title": "Meshroom / AliceVision",
    "tool": "Meshroom / AliceVision",
    "url": "https://github.com/alicevision/Meshroom",
    "category": "3D",
    "prompt": "Build a photogrammetry graph and calibrate the image inputs.",
    "caption": "AliceVision initializes the cameras and records intrinsics from synthetic views. This example stops at CameraInit.",
    "image": "media/meshroom.webp",
    "file": "media/meshroom.sfm",
    "command": "python3 ailab.py geometry sample meshroom output",
    "info": {
      "Input": "photo folder",
      "Output": "cameras.sfm",
      "Run time": "3.01 s · including preview",
      "Inputs": "9",
      "Views": "9",
      "Intrinsics": "1",
      "Helpers": "meshroom_batch",
      "Download": "SFM · 4,662 bytes",
      "SHA-256": "3e9ad991b45ce175a19796464abf35625cce15980fba6a9903d5d6cbdf0cacdd"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "cloudcompare",
    "title": "CloudCompare",
    "tool": "CloudCompare",
    "url": "https://www.cloudcompare.org",
    "category": "3D",
    "prompt": "Subsample a point cloud while preserving its extent.",
    "caption": "Subsample a point cloud while preserving its extent. The preview comes from the test run. The download contains the sampled.ply output.",
    "image": "media/cloudcompare.webp",
    "file": "media/cloudcompare.ply",
    "command": "python3 ailab.py geometry sample cloudcompare output",
    "info": {
      "Input": "PLY",
      "Output": "sampled.ply",
      "Run time": "2.49 s · including preview",
      "Input points": "10500",
      "Vertices": "2625",
      "Helpers": "xvfb-run",
      "Download": "PLY · 63,302 bytes",
      "SHA-256": "01abf5793cb12f5877db0532d91e98deddd9fa40b71c01069c63704364015c90"
    },
    "related": [
      [
        "PoissonRecon",
        "https://github.com/mkazhdan/PoissonRecon"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "openvdb",
    "title": "OpenVDB",
    "tool": "OpenVDB",
    "url": "https://www.openvdb.org",
    "category": "3D",
    "prompt": "Voxelize a mesh and extract an isosurface.",
    "caption": "Voxelize a mesh and extract an isosurface. The preview comes from the test run. The download contains the field.vdb output.",
    "image": "media/openvdb.webp",
    "file": "media/openvdb.vdb",
    "command": "python3 ailab.py geometry sample openvdb output",
    "info": {
      "Input": "static mesh",
      "Output": "field.vdb",
      "Run time": "2.36 s · including preview",
      "Input triangles": "20480",
      "Output triangles": "7308",
      "Helpers": "vdb_tool",
      "Download": "VDB · 350,014 bytes",
      "SHA-256": "b116f9d88612205558ee3d0c4021b7343575e2fae5729eb138cac969f6491567"
    },
    "related": [
      [
        "QuadriFlow",
        "https://github.com/hjwdzh/QuadriFlow"
      ],
      [
        "fTetWild",
        "https://github.com/wildmeshing/fTetWild"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "gltf-transform",
    "title": "glTF Transform",
    "tool": "glTF Transform",
    "url": "https://gltf-transform.dev",
    "category": "3D",
    "prompt": "Deduplicate and prune a glTF scene before delivery.",
    "caption": "Deduplicate and prune a glTF scene before delivery. The preview comes from the test run. The download contains the clean.glb output.",
    "image": "media/gltf-transform.webp",
    "file": "media/gltf-transform.glb",
    "command": "python3 ailab.py geometry sample gltf-transform output",
    "info": {
      "Input": "GLB",
      "Output": "clean.glb",
      "Run time": "2.87 s · including preview",
      "Before bytes": "535592",
      "After bytes": "529968",
      "Clips": "1",
      "Triangles": "10240",
      "Warnings": "0",
      "Helpers": "gltf-transform → node → blender",
      "Download": "GLB · 529,968 bytes",
      "SHA-256": "0b1900905c44f4ca2cb884559f9a5ca738406b9ece3a04b2ce63b2533bd5a6b5"
    },
    "related": [
      [
        "gltfpack",
        "https://meshoptimizer.org/gltf"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "gltfpack",
    "title": "gltfpack",
    "tool": "gltfpack",
    "url": "https://meshoptimizer.org/gltf",
    "category": "3D",
    "prompt": "Quantize geometry and animation for runtime delivery.",
    "caption": "Quantize geometry and animation for runtime delivery. The preview comes from the test run. The download contains the packed.glb output.",
    "image": "media/gltfpack.webp",
    "file": "media/gltfpack.glb",
    "command": "python3 ailab.py geometry sample gltfpack output",
    "info": {
      "Input": "GLB",
      "Output": "packed.glb",
      "Run time": "3.42 s · including preview",
      "Before bytes": "92972",
      "After bytes": "52068",
      "Clips": "0",
      "Triangles": "5120",
      "Warnings": "0",
      "Helpers": "gltfpack → node → blender",
      "Alias": "optimize",
      "Download": "GLB · 52,068 bytes",
      "SHA-256": "cc75b084031a0d874efa75bd77d0da0b0d7236b51c0ded0a6a7c231726521ffe"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "assimp",
    "title": "Assimp",
    "tool": "Assimp",
    "url": "https://www.assimp.org",
    "category": "3D",
    "prompt": "Convert a mesh to glTF and inspect geometry.",
    "caption": "Convert a mesh to glTF and inspect geometry. The preview comes from the test run. The download contains the converted.glb output.",
    "image": "media/assimp.webp",
    "file": "media/assimp.glb",
    "command": "python3 ailab.py geometry sample assimp output",
    "info": {
      "Input": "mesh",
      "Output": "converted.glb",
      "Run time": "0.35 s · including preview",
      "Input triangles": "2192",
      "Output triangles": "2192",
      "Helpers": "assimp",
      "Execution": "Local CPU",
      "Download": "GLB · 40,740 bytes",
      "SHA-256": "024e48ec0f09dbe3879cfb1a720b34419dc3e2b0b59fa8fe1c8726d6b180afa5"
    },
    "related": [
      [
        "glTF Transform",
        "https://gltf-transform.dev"
      ],
      [
        "gltfpack",
        "https://meshoptimizer.org/gltf"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "draco",
    "title": "Draco",
    "tool": "Draco",
    "url": "https://github.com/google/draco",
    "category": "3D",
    "prompt": "Compress and decode standalone geometry.",
    "caption": "Compress and decode standalone geometry. The preview comes from the test run. The download contains the mesh.drc output.",
    "image": "media/draco.webp",
    "file": "media/draco.drc",
    "command": "python3 ailab.py geometry sample draco output",
    "info": {
      "Input": "static mesh",
      "Output": "mesh.drc",
      "Run time": "0.58 s · including preview",
      "Before bytes": "173885",
      "After bytes": "7479",
      "Input triangles": "5120",
      "Output triangles": "5120",
      "Helpers": "draco_encoder → draco_decoder",
      "Execution": "Local CPU",
      "Download": "DRC · 7,479 bytes",
      "SHA-256": "6bb6ae160f01078c4db8ef573485cd8decc1a74eef96a2e2ad710b501aad9ad4"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "openusd",
    "title": "OpenUSD",
    "tool": "OpenUSD",
    "url": "https://openusd.org",
    "category": "3D",
    "prompt": "Flatten scene layers and package a USD stage.",
    "caption": "Flatten scene layers and package a USD stage. The preview comes from the test run. The download contains the scene.usdz output.",
    "image": "media/openusd.webp",
    "file": "media/openusd.usdz",
    "command": "python3 ailab.py geometry sample openusd output",
    "info": {
      "Input": "USD",
      "Output": "scene.usdz",
      "Run time": "4.23 s · including preview",
      "Helpers": "usdcat → usdzip → blender",
      "Download": "USDZ · 1,396 bytes",
      "SHA-256": "bed8605ea9a7615fcc4f197082385ee7eb36d8fb38e99523819be1b612bfa3db"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "alembic",
    "title": "Alembic",
    "tool": "Alembic",
    "url": "https://github.com/alembic/alembic",
    "category": "Motion",
    "prompt": "Stitch consecutive baked geometry caches and inspect samples.",
    "caption": "Stitch consecutive baked geometry caches and inspect samples. The preview comes from the test run. The download contains the motion.abc output.",
    "image": "media/alembic.webp",
    "file": "media/alembic.abc",
    "command": "python3 ailab.py geometry sample alembic output",
    "info": {
      "Input": "ABC pair",
      "Output": "motion.abc",
      "Run time": "4.51 s · including preview",
      "Segments": "2",
      "Helpers": "blender → abcstitcher → abcls",
      "Download": "ABC · 464,457 bytes",
      "SHA-256": "460527ee17051379ee9373b156ae9454b5cca269208060ed6b06906320d766e5"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "material-maker",
    "title": "Material Maker",
    "tool": "Material Maker",
    "url": "https://www.materialmaker.org",
    "category": "Materials",
    "prompt": "Bake a procedural PBR graph in Windows.",
    "caption": "Bake a procedural PBR graph in Windows. The preview comes from the test run. The download contains the material_albedo.png output.",
    "image": "media/material-maker.webp",
    "file": "media/material-maker.png",
    "command": "python3 ailab.py geometry sample material-maker output",
    "info": {
      "Input": "PTEX",
      "Output": "material_albedo.png",
      "Run time": "26.4 s · including preview",
      "Maps": "6",
      "Helpers": "python3 → wslpath → oiiotool",
      "Alias": "material",
      "Download": "PNG · 205,683 bytes",
      "SHA-256": "b1eef281a72a571c8e8ec7dd0635e212c6a8a5a2c4051a982a8174d06bccffc1"
    },
    "related": [
      [
        "OpenImageIO",
        "https://openimageio.readthedocs.io"
      ],
      [
        "KTX-Software",
        "https://github.com/KhronosGroup/KTX-Software"
      ],
      [
        "Basis Universal",
        "https://github.com/BinomialLLC/basis_universal"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "basisu",
    "title": "Basis Universal",
    "tool": "Basis Universal",
    "url": "https://github.com/BinomialLLC/basis_universal",
    "category": "Materials",
    "prompt": "Supercompress a texture to Basis ETC1S in a KTX2 container.",
    "caption": "Supercompress a texture to Basis ETC1S in a KTX2 container. The preview comes from the test run. The download contains the texture.ktx2 output.",
    "image": "media/basisu.webp",
    "file": "media/basisu.ktx2",
    "command": "python3 ailab.py geometry sample basisu output",
    "info": {
      "Input": "PNG",
      "Output": "texture.ktx2",
      "Run time": "3.17 s · including preview",
      "Levels": "10",
      "Bytes": "42846",
      "Helpers": "basisu → ktx",
      "Download": "KTX2 · 42,846 bytes",
      "SHA-256": "78ecbb2ed3ef9da7838af13ad5bf19298b626d8ab5be32b576d95bd425435897"
    },
    "related": [
      [
        "KTX-Software",
        "https://github.com/KhronosGroup/KTX-Software"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "ktx",
    "title": "KTX-Software",
    "tool": "KTX-Software",
    "url": "https://github.com/KhronosGroup/KTX-Software",
    "category": "Materials",
    "prompt": "Generate mip levels and validate a KTX2 texture.",
    "caption": "Generate mip levels and validate a KTX2 texture. The preview comes from the test run. The download contains the texture.ktx2 output.",
    "image": "media/ktx.webp",
    "file": "media/ktx.ktx2",
    "command": "python3 ailab.py geometry sample ktx output",
    "info": {
      "Input": "PNG",
      "Output": "texture.ktx2",
      "Run time": "0.74 s · including preview",
      "Levels": "10",
      "Bytes": "2359752",
      "Helpers": "ktx",
      "Alias": "mips",
      "Download": "KTX2 · 2,359,752 bytes",
      "SHA-256": "4a2897ea1c7bd8aba5bfe489fa805e6237f03dd223656d7f6df169429695bc94"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "oiio",
    "title": "OpenImageIO",
    "tool": "OpenImageIO",
    "url": "https://openimageio.readthedocs.io",
    "category": "Materials",
    "prompt": "Resize, filter and inspect a texture.",
    "caption": "Resize, filter and inspect a texture. The preview comes from the test run. The download contains the processed.png output.",
    "image": "media/oiio.webp",
    "file": "media/oiio.png",
    "command": "python3 ailab.py geometry sample oiio output",
    "info": {
      "Input": "image",
      "Output": "processed.png",
      "Run time": "1.33 s · including preview",
      "Width": "256",
      "Helpers": "oiiotool",
      "Execution": "Local CPU",
      "Download": "PNG · 66,574 bytes",
      "SHA-256": "faaa05d43686381e3714522206e4a81f4bfc0b95649c7dc693d8b124629d1a67"
    },
    "related": [
      [
        "Basis Universal",
        "https://github.com/BinomialLLC/basis_universal"
      ],
      [
        "KTX-Software",
        "https://github.com/KhronosGroup/KTX-Software"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "mitsuba",
    "title": "Mitsuba 3",
    "tool": "Mitsuba 3",
    "url": "https://www.mitsuba-renderer.org",
    "category": "Materials",
    "prompt": "Path trace a material or light study with the scalar renderer.",
    "caption": "Path trace a material or light study with the scalar renderer. The preview comes from the test run. The download contains the render.exr output.",
    "image": "media/mitsuba.webp",
    "file": "media/mitsuba.exr",
    "command": "python3 ailab.py geometry sample mitsuba output",
    "info": {
      "Input": "XML scene",
      "Output": "render.exr",
      "Run time": "4.02 s · including preview",
      "Helpers": "mitsuba → oiiotool",
      "Execution": "Local CPU",
      "Download": "EXR · 992,605 bytes",
      "SHA-256": "ff3b3504fcb9f0a8d3406d92906011bf58f01ffca869a9508505803615493dd2"
    },
    "related": [
      [
        "OpenImageIO",
        "https://openimageio.readthedocs.io"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "curv",
    "title": "Curv",
    "tool": "Curv",
    "url": "https://github.com/curv3d/curv",
    "category": "3D",
    "prompt": "Carve a spherical reef out of a gyroid lattice.",
    "caption": "Carve a spherical reef out of a gyroid lattice. The preview comes from the test run. The download contains the solid.stl output.",
    "image": "media/curv.webp",
    "file": "media/curv.stl",
    "command": "python3 ailab.py geometry sample curv output",
    "info": {
      "Input": "CURV expression",
      "Output": "solid.stl",
      "Run time": "2.17 s · including preview",
      "Triangles": "42924",
      "Watertight": "True",
      "Helpers": "curv",
      "Download": "STL · 7,217,101 bytes",
      "SHA-256": "83dbbac2493e3cdb56a3048b6aa04cd1fe26723d70ed304c0e79d0c90b99550b"
    },
    "related": [
      [
        "Assimp",
        "https://www.assimp.org"
      ],
      [
        "ManifoldPlus",
        "https://github.com/hjwdzh/ManifoldPlus"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "fidget",
    "title": "Fidget",
    "tool": "Fidget",
    "url": "https://github.com/mkeeter/fidget",
    "category": "3D",
    "prompt": "Extract a rippling ring from a signed distance field using the CPU JIT.",
    "caption": "Extract a rippling ring from a signed distance field using the CPU JIT. The preview comes from the test run. The download contains the solid.stl output.",
    "image": "media/fidget.webp",
    "file": "media/fidget.stl",
    "command": "python3 ailab.py geometry sample fidget output",
    "info": {
      "Input": "Rhai field",
      "Output": "solid.stl",
      "Run time": "0.94 s · including preview",
      "Triangles": "29166",
      "Watertight": "True",
      "Helpers": "fidget-cli",
      "Execution": "Local CPU",
      "Download": "STL · 1,458,384 bytes",
      "SHA-256": "f77d72b2f08551ddb895b5938a5ede5e07f532ced3d845467fa0e3aea2a8a1a5"
    },
    "related": [
      [
        "QuadriFlow",
        "https://github.com/hjwdzh/QuadriFlow"
      ],
      [
        "Assimp",
        "https://www.assimp.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "splishsplash",
    "title": "SPlisHSPlasH",
    "tool": "SPlisHSPlasH",
    "url": "https://github.com/InteractiveComputerGraphics/SPlisHSPlasH",
    "category": "Motion",
    "prompt": "Collide two blocks of fluid and export the final particle positions.",
    "caption": "Collide two blocks of fluid and export the final particle positions. The preview comes from the test run. The download contains the particles.ply output.",
    "image": "media/splishsplash.webp",
    "file": "media/splishsplash.ply",
    "command": "python3 ailab.py geometry sample splishsplash output",
    "info": {
      "Input": "simulation JSON",
      "Output": "particles.ply",
      "Run time": "5.37 s · including preview",
      "Frames": "5",
      "Particles": "1024",
      "Helpers": "SPHSimulator",
      "Download": "PLY · 12,448 bytes",
      "SHA-256": "cdce8bb759281a9464a2dcb756987860a3167fd52157348b35c86dc8e70a4005"
    },
    "related": [
      [
        "splashsurf",
        "https://github.com/InteractiveComputerGraphics/splashsurf"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "splashsurf",
    "title": "splashsurf",
    "tool": "splashsurf",
    "url": "https://github.com/InteractiveComputerGraphics/splashsurf",
    "category": "3D",
    "prompt": "Reconstruct the liquid surface from a spray of simulated particles.",
    "caption": "Reconstruct the liquid surface from a spray of simulated particles. The preview comes from the test run. The download contains the fluid.obj output.",
    "image": "media/splashsurf.webp",
    "file": "media/splashsurf.obj",
    "command": "python3 ailab.py geometry sample splashsurf output",
    "info": {
      "Input": "PLY, VTK or BGEO particles",
      "Output": "fluid.obj",
      "Run time": "0.46 s · including preview",
      "Triangles": "13208",
      "Helpers": "splashsurf",
      "Execution": "Local CPU",
      "Download": "OBJ · 437,844 bytes",
      "SHA-256": "64ed985d82172e537b488bd0e7fbaf59a08d9c9f9f130760b1605f501c29fa1c"
    },
    "related": [
      [
        "Assimp",
        "https://www.assimp.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "coacd",
    "title": "CoACD",
    "tool": "CoACD",
    "url": "https://github.com/SarahWeiii/CoACD",
    "category": "3D",
    "prompt": "Split a concave prop into convex collision hulls on the CPU.",
    "caption": "Split a concave prop into convex collision hulls on the CPU. The preview comes from the test run. The download contains the colliders.glb output.",
    "image": "media/coacd.webp",
    "file": "media/coacd.glb",
    "command": "python3 ailab.py geometry sample coacd output",
    "info": {
      "Input": "static mesh",
      "Output": "colliders.glb",
      "Run time": "4.16 s · including preview",
      "Hulls": "7",
      "Helpers": "python",
      "Execution": "Local CPU",
      "Alias": "collision",
      "Download": "GLB · 6,560 bytes",
      "SHA-256": "9c9b093297be93befa8aea59c6e6203198a463c44694630a0b911a6fe2713063"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "cuacd",
    "title": "CuACD",
    "tool": "CuACD",
    "url": "https://github.com/eliphatfs/cuacd",
    "category": "3D",
    "prompt": "Build a batch of convex hulls for five separate parts using CuACD on CUDA.",
    "caption": "CuACD produces a convex hull for each disconnected part on CUDA. Use CoACD to partition a single concave component.",
    "image": "media/cuacd.webp",
    "file": "media/cuacd.glb",
    "command": "python3 ailab.py geometry sample cuacd output",
    "info": {
      "Input": "static mesh",
      "Output": "colliders.glb",
      "Run time": "60.27 s · including preview",
      "Mode": "CuACD batch hull per component",
      "Hulls": "5",
      "Helpers": "python",
      "Download": "GLB · 13,168 bytes",
      "SHA-256": "7fea70f30a355d5f4ce9904ec5454f2295a9a877463fb9381edaa31e37175d9c"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "bff",
    "title": "Boundary First Flattening",
    "tool": "Boundary First Flattening",
    "url": "https://github.com/GeometryCollective/boundary-first-flattening",
    "category": "3D",
    "prompt": "Flatten a curved canopy into UV coordinates for painting.",
    "caption": "Flatten a curved canopy into UV coordinates for painting. The preview comes from the test run. The download contains the unwrap.obj output.",
    "image": "media/bff.webp",
    "file": "media/bff.obj",
    "command": "python3 ailab.py geometry sample bff output",
    "info": {
      "Input": "mesh",
      "Output": "unwrap.obj",
      "Run time": "0.29 s · including preview",
      "Uv count": "1369",
      "Faces": "2592",
      "Helpers": "bff-command-line",
      "Execution": "Local CPU",
      "Alias": "uv",
      "Download": "OBJ · 140,526 bytes",
      "SHA-256": "b94d7f957e97941c121cf725ed49bc395a50b5f72e1c26c75f5ea3dd842740f2"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "texrecon",
    "title": "MVS-Texturing",
    "tool": "MVS-Texturing",
    "url": "https://github.com/nmoehrle/mvs-texturing",
    "category": "Materials",
    "prompt": "Project calibrated photos onto the mesh and inspect the resulting texture atlas.",
    "caption": "Project calibrated photos onto the mesh and inspect the resulting texture atlas. The preview comes from the test run. The download contains the atlas.png output.",
    "image": "media/texrecon.webp",
    "file": "media/texrecon.png",
    "command": "python3 ailab.py geometry sample texrecon output",
    "info": {
      "Input": "folder with mesh.ply, photos and .cam files",
      "Output": "atlas.png",
      "Run time": "1.25 s · including preview",
      "Views": "2",
      "Helpers": "texrecon",
      "Download": "PNG · 274,469 bytes",
      "SHA-256": "2be7dc4bb6335b114f6bc3dc864701576ecb4f4e256c111953aa4cc4df27b61c"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "splat-transform",
    "title": "SplatTransform",
    "tool": "SplatTransform",
    "url": "https://github.com/playcanvas/splat-transform",
    "category": "3D",
    "prompt": "Rotate an orbital cloud of Gaussian splats and inspect the transformed coordinates.",
    "caption": "Rotate an orbital cloud of Gaussian splats and inspect the transformed coordinates. The preview comes from the test run. The download contains the transformed.ply output.",
    "image": "media/splat-transform.webp",
    "file": "media/splat-transform.ply",
    "command": "python3 ailab.py geometry sample splat-transform output",
    "info": {
      "Input": "Gaussian PLY",
      "Output": "transformed.ply",
      "Run time": "1.23 s · including preview",
      "Splats": "4032",
      "Helpers": "splat-transform",
      "Download": "PLY · 274,590 bytes",
      "SHA-256": "b3f1dede75a92bbd19edf53277c4dcd94b9c7590ea087a47d57678bd0a31bcab"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "manifoldplus",
    "title": "ManifoldPlus",
    "tool": "ManifoldPlus",
    "url": "https://github.com/hjwdzh/ManifoldPlus",
    "category": "3D",
    "prompt": "Seal holes in a broken surface and verify the resulting volume.",
    "caption": "Seal holes in a broken surface and verify the resulting volume. The preview comes from the test run. The download contains the repaired.obj output.",
    "image": "media/manifoldplus.webp",
    "file": "media/manifoldplus.obj",
    "command": "python3 ailab.py geometry sample manifoldplus output",
    "info": {
      "Input": "triangle soup",
      "Output": "repaired.obj",
      "Run time": "5.65 s · including preview",
      "Watertight": "True",
      "Triangles": "112912",
      "Helpers": "manifold",
      "Execution": "Local CPU",
      "Download": "OBJ · 3,885,642 bytes",
      "SHA-256": "8ac48c6839881baaf3f2a31d55901ea626e2738a6336a44d8c3c28734ed3e001"
    },
    "related": [
      [
        "QuadriFlow",
        "https://github.com/hjwdzh/QuadriFlow"
      ],
      [
        "CoACD",
        "https://github.com/SarahWeiii/CoACD"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "pinocchio",
    "title": "Pinocchio",
    "tool": "Pinocchio",
    "url": "https://github.com/jingma-git/Pinocchio",
    "category": "3D",
    "prompt": "Attach a joint chain to a flexible robotic tail using heat weights.",
    "caption": "Attach a joint chain to a flexible robotic tail using heat weights. The preview comes from the test run. The download contains the weights.txt output.",
    "image": "media/pinocchio.webp",
    "file": "media/pinocchio.txt",
    "command": "python3 ailab.py geometry sample pinocchio output",
    "info": {
      "Input": "folder with mesh.obj and skeleton.txt",
      "Output": "weights.txt",
      "Run time": "1.4 s · including preview",
      "Bones": "6",
      "Weighted vertices": "386",
      "Helpers": "attachWeights",
      "Execution": "Local CPU",
      "Download": "TXT · 13,714 bytes",
      "SHA-256": "b3ff8d7dada7d2562b40d98ea2fb9c54552f8a96daed6b880fc3dd0fa094790b"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "momask",
    "title": "MoMask",
    "tool": "MoMask",
    "url": "https://github.com/EricGuo5513/momask-codes",
    "category": "Motion",
    "prompt": "Synthesize a human walk from text and inspect the joint trajectories.",
    "caption": "Synthesize a human walk from text and inspect the joint trajectories. The preview comes from the test run. The download contains the motion.npy output.",
    "image": "media/momask.webp",
    "file": "media/momask.npy",
    "command": "python3 ailab.py geometry sample momask output",
    "info": {
      "Input": "text file",
      "Output": "motion.npy",
      "Run time": "40.18 s · including preview",
      "Joints": "22",
      "Frames": "64",
      "Seed": "3407",
      "Helpers": "python",
      "Execution": "Local CPU",
      "Alias": "motion",
      "Download": "NPY · 17,024 bytes",
      "SHA-256": "f59d3e623ab7f296b50455355ad03dfa688130447536569d06a4132a32e67e20"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "p5",
    "title": "p5.js",
    "tool": "p5.js",
    "url": "https://github.com/processing/p5.js",
    "category": "Design",
    "prompt": "Paint a sun setting over ridges with seeded noise.",
    "caption": "Paint a sun setting over ridges with seeded noise. The preview comes from the test run. The download contains the print.png output.",
    "image": "media/p5.webp",
    "file": "media/p5.png",
    "command": "python3 ailab.py geometry sample p5 output",
    "info": {
      "Input": "trusted local JS",
      "Output": "print.png",
      "Run time": "3.36 s · including preview",
      "Width": "900",
      "Height": "900",
      "Helpers": "node",
      "Download": "PNG · 559,472 bytes",
      "SHA-256": "0048af483898c521ae4987fae7c97c688e5721d4d6e30da05fad768d4c6c8275"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "paper",
    "title": "Paper.js",
    "tool": "Paper.js",
    "url": "https://github.com/paperjs/paper.js",
    "category": "Design",
    "prompt": "Cut crescents from offset circles to make a tile pattern.",
    "caption": "Cut crescents from offset circles to make a tile pattern. The preview comes from the test run. The download contains the print.svg output.",
    "image": "media/paper.webp",
    "file": "media/paper.svg",
    "command": "python3 ailab.py geometry sample paper output",
    "info": {
      "Input": "trusted local JS",
      "Output": "print.svg",
      "Run time": "1.9 s · including preview",
      "Width": "900",
      "Height": "900",
      "Helpers": "node → inkscape",
      "Download": "SVG · 28,271 bytes",
      "SHA-256": "2c5c11e486a64ba1d628f3515cba91e17b9fc3743089478eb064d4d22cbb4316"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "canvas-sketch",
    "title": "canvas-sketch",
    "tool": "canvas-sketch",
    "url": "https://github.com/mattdesl/canvas-sketch",
    "category": "Design",
    "prompt": "Fan hundreds of curved silk threads into six petals.",
    "caption": "Fan hundreds of curved silk threads into six petals. The preview comes from the test run. The download contains the print.png output.",
    "image": "media/canvas-sketch.webp",
    "file": "media/canvas-sketch.png",
    "command": "python3 ailab.py geometry sample canvas-sketch output",
    "info": {
      "Input": "trusted local JS",
      "Output": "print.png",
      "Run time": "1.07 s · including preview",
      "Width": "900",
      "Height": "900",
      "Helpers": "node",
      "Download": "PNG · 867,181 bytes",
      "SHA-256": "68ec02101f0b5aad514f01be2f5e86e7553eec7c43e56525c5ca773d1b0c0ec2"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "thi-ng",
    "title": "thi.ng/geom",
    "tool": "thi.ng/geom",
    "url": "https://github.com/thi-ng/umbrella",
    "category": "Design",
    "prompt": "Arrange a thousand geometric seeds in a golden-angle mosaic.",
    "caption": "Arrange a thousand geometric seeds in a golden-angle mosaic. The preview comes from the test run. The download contains the print.svg output.",
    "image": "media/thi-ng.webp",
    "file": "media/thi-ng.svg",
    "command": "python3 ailab.py geometry sample thi-ng output",
    "info": {
      "Input": "trusted local JS",
      "Output": "print.svg",
      "Run time": "1.48 s · including preview",
      "Width": "900",
      "Height": "900",
      "Helpers": "node → inkscape",
      "Download": "SVG · 161,480 bytes",
      "SHA-256": "090f666e3b69ab307d456bd6ea1bdd82a226fa6e1a80f626654b3b375a5085e8"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "three",
    "title": "Three.js",
    "tool": "Three.js",
    "url": "https://github.com/mrdoob/three.js",
    "category": "3D",
    "prompt": "Export a twisted glass staircase from a procedural scene.",
    "caption": "Export a twisted glass staircase from a procedural scene. The preview comes from the test run. The download contains the helix.glb output.",
    "image": "media/three.webp",
    "file": "media/three.glb",
    "command": "python3 ailab.py geometry sample three output",
    "info": {
      "Input": "trusted local JS",
      "Output": "helix.glb",
      "Run time": "2.67 s · including preview",
      "Triangles": "432",
      "Helpers": "node",
      "Download": "GLB · 72,052 bytes",
      "SHA-256": "bfef383fbcbaa3a60001b674561bcb7e251a73a7b376e80a42f959d9016fdc0e"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "motion-canvas",
    "title": "Motion Canvas",
    "tool": "Motion Canvas",
    "url": "https://github.com/motion-canvas/motion-canvas",
    "category": "Motion",
    "prompt": "Animate a wave of rotating rounded bars with a two-second generator.",
    "caption": "Animate a wave of rotating rounded bars with a two-second generator. The preview comes from the test run. The download contains the motion.mp4 output.",
    "image": "media/motion-canvas.webp",
    "file": "media/motion-canvas.mp4",
    "command": "python3 ailab.py geometry sample motion-canvas output",
    "info": {
      "Input": "trusted local JS",
      "Output": "motion.mp4",
      "Run time": "2.48 s · including preview",
      "Frames": "48",
      "Drift": "23.01",
      "Helpers": "node → ffmpeg",
      "Download": "MP4 · 141,748 bytes",
      "SHA-256": "029b6f832381079888a357b8f24b327c2f6640169cf451a49cef6a125ba6be43"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "jscad",
    "title": "JSCAD",
    "tool": "JSCAD",
    "url": "https://github.com/jscad/OpenJSCAD.org",
    "category": "3D",
    "prompt": "Subtract fourteen slots and a spindle bore from an impeller.",
    "caption": "Subtract fourteen slots and a spindle bore from an impeller. The preview comes from the test run. The download contains the impeller.stl output.",
    "image": "media/jscad.webp",
    "file": "media/jscad.stl",
    "command": "python3 ailab.py geometry sample jscad output",
    "info": {
      "Input": "trusted local JS",
      "Output": "impeller.stl",
      "Run time": "1.18 s · including preview",
      "Triangles": "1608",
      "Helpers": "node",
      "Download": "STL · 80,484 bytes",
      "SHA-256": "81d8c10a66b4cbd0f4e343936d45de13e9344d6a400ada09b3c9620bf5776fc2"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "nannou",
    "title": "Nannou",
    "tool": "Nannou",
    "url": "https://github.com/nannou-org/nannou",
    "category": "Design",
    "prompt": "Draw 290 translucent contours as a flowing aurora with wgpu.",
    "caption": "Draw 290 translucent contours as a flowing aurora with wgpu. The preview comes from the test run. The download contains the print.png output.",
    "image": "media/nannou.webp",
    "file": "media/nannou.png",
    "command": "python3 ailab.py geometry sample nannou output",
    "info": {
      "Input": "compiled Rust sketch",
      "Output": "print.png",
      "Run time": "9.62 s · including preview",
      "Width": "850",
      "Height": "850",
      "Helpers": "xvfb-run",
      "Download": "PNG · 309,772 bytes",
      "SHA-256": "b1e6acbd95be7529cc4d1ca73cc9328ff57d3bc1eaad73333106227760b7c247"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "openrndr",
    "title": "OPENRNDR",
    "tool": "OPENRNDR",
    "url": "https://github.com/openrndr/openrndr",
    "category": "Design",
    "prompt": "Weave two curves into a dual-color string sculpture using OPENRNDR contours.",
    "caption": "Weave two curves into a dual-color string sculpture using OPENRNDR contours. The preview comes from the test run. The download contains the weave.svg output.",
    "image": "media/openrndr.webp",
    "file": "media/openrndr.svg",
    "command": "python3 ailab.py geometry sample openrndr output",
    "info": {
      "Input": "Java sketch",
      "Output": "weave.svg",
      "Run time": "2.75 s · including preview",
      "Width": "900",
      "Height": "900",
      "Helpers": "java → inkscape",
      "Download": "SVG · 39,587 bytes",
      "SHA-256": "a4dbf58979624d5292465a60c96c48c08d36d4889cabb6a480a08f7953cfbcac"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "coldtype",
    "title": "Coldtype",
    "tool": "Coldtype",
    "url": "https://github.com/coldtype/coldtype",
    "category": "Design",
    "prompt": "Stack the word ECHO in seven increasingly wide lines of outlined type.",
    "caption": "Stack the word ECHO in seven increasingly wide lines of outlined type. The preview comes from the test run. The download contains the letters.svg output.",
    "image": "media/coldtype.webp",
    "file": "media/coldtype.svg",
    "command": "python3 ailab.py geometry sample coldtype output",
    "info": {
      "Input": "Python typography",
      "Output": "letters.svg",
      "Run time": "2.65 s · including preview",
      "Width": "900",
      "Height": "760",
      "Helpers": "python → inkscape",
      "Download": "SVG · 10,199 bytes",
      "SHA-256": "6008fd6a998ab8fb3d41f4600bba133177f14c34963d3b1f7466bb71f98d8923"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "vsketch",
    "title": "vsketch",
    "tool": "vsketch",
    "url": "https://github.com/abey79/vsketch",
    "category": "Design",
    "prompt": "Plot the contour of a migrating mountain in two pen layers.",
    "caption": "Plot the contour of a migrating mountain in two pen layers. The preview comes from the test run. The download contains the summit.svg output.",
    "image": "media/vsketch.webp",
    "file": "media/vsketch.svg",
    "command": "python3 ailab.py geometry sample vsketch output",
    "info": {
      "Input": "Python plotter sketch",
      "Output": "summit.svg",
      "Run time": "4.71 s · including preview",
      "Width": "900",
      "Height": "900",
      "Helpers": "python → inkscape",
      "Alias": "ink",
      "Download": "SVG · 108,442 bytes",
      "SHA-256": "2721980083abf302c225fb58ccbd3d16c2d5ea9e791d07c0578131090cac2c1c"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "drawbot",
    "title": "DrawBot Skia",
    "tool": "DrawBot Skia",
    "url": "https://github.com/typemytype/drawbot",
    "category": "Design",
    "prompt": "Draw a radial sunburst poster on warm paper with the Skia port.",
    "caption": "Draw a radial sunburst poster on warm paper with the Skia port. The preview comes from the test run. The download contains the poster.png output.",
    "image": "media/drawbot.webp",
    "file": "media/drawbot.png",
    "command": "python3 ailab.py geometry sample drawbot output",
    "info": {
      "Input": "Python drawing",
      "Output": "poster.png",
      "Run time": "0.52 s · including preview",
      "Width": "900",
      "Height": "900",
      "Helpers": "python",
      "Download": "PNG · 95,804 bytes",
      "SHA-256": "2a161743ca29ead20b903a5880c12599dfa48ac890aafae2065748119620100c"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "build123d",
    "title": "build123d",
    "tool": "build123d",
    "url": "https://github.com/gumyr/build123d",
    "category": "3D",
    "prompt": "Machine a hexagonal pavilion with six posts and a central bore.",
    "caption": "Machine a hexagonal pavilion with six posts and a central bore. The preview comes from the test run. The download contains the pavilion.step output.",
    "image": "media/build123d.webp",
    "file": "media/build123d.step",
    "command": "python3 ailab.py geometry sample build123d output",
    "info": {
      "Input": "Python CAD",
      "Output": "pavilion.step",
      "Run time": "5.17 s · including preview",
      "Triangles": "7310",
      "Helpers": "python",
      "Download": "STEP · 239,586 bytes",
      "SHA-256": "f55e1a1b7edc4997160eafdb77c500d6c87efd908af3e07da41cd7cfe5189d71"
    },
    "related": [
      [
        "Assimp",
        "https://www.assimp.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "effectcraft",
    "title": "EffectCraft",
    "tool": "EffectCraft",
    "url": "https://github.com/storytold/effectcraft",
    "category": "Design",
    "prompt": "Composite a solar eclipse using native shape layers and an editable project.",
    "caption": "Composite a solar eclipse using native shape layers and an editable project. The preview comes from the test run. The download contains the eclipse.png output.",
    "image": "media/effectcraft.webp",
    "file": "media/effectcraft.png",
    "command": "python3 ailab.py geometry sample effectcraft output",
    "info": {
      "Input": "JSON command list",
      "Output": "eclipse.png",
      "Run time": "0.27 s · including preview",
      "Width": "800",
      "Height": "800",
      "Helpers": "effectcraft-cli",
      "Download": "PNG · 46,056 bytes",
      "SHA-256": "e8ea18b863107fca5560d3899b83f7e64fb9698b8abf6eadd456cbbe1a270c31"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "glslviewer",
    "title": "glslViewer",
    "tool": "glslViewer",
    "url": "https://github.com/patriciogonzalezvivo/glslViewer",
    "category": "Shaders",
    "prompt": "Draw a copper sun above rippling water.",
    "caption": "glslViewer. The preview was rendered on AILAB.",
    "image": "media/glslviewer.webp",
    "file": "media/glslviewer.png",
    "command": "python3 ailab.py geometry sample glslviewer output",
    "info": {
      "Input": "FRAG source",
      "Output": "result.png",
      "Run time": "3.35 s · including preview",
      "Engine": "glslViewer",
      "Bytes": "358112",
      "Helpers": "xvfb-run",
      "Source": "solar.frag",
      "Download": "PNG · 221,692 bytes",
      "SHA-256": "34afa639ffff6f41f5ad02adb07f4927d312da7edebabda6feede60bb5bea7d0"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "materialx",
    "title": "MaterialX",
    "tool": "MaterialX",
    "url": "https://github.com/AcademySoftwareFoundation/MaterialX",
    "category": "Shaders",
    "prompt": "Generate GLSL from a MaterialX procedural stone graph.",
    "caption": "MaterialX → Cinder. The preview was rendered on AILAB.",
    "image": "media/materialx.webp",
    "file": "media/materialx.frag",
    "command": "python3 ailab.py geometry sample materialx output",
    "info": {
      "Input": "MTLX source",
      "Output": "surface.frag",
      "Run time": "0.54 s · including preview",
      "Engine": "MaterialX",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Bytes": "25771",
      "Helpers": "python → xvfb-run",
      "Source": "agate.mtlx",
      "Download": "FRAG · 25,771 bytes",
      "SHA-256": "cf34f900b6ae21912b40f591d409d4b13e7b15787da553d86c02fd4d753ceee6"
    },
    "related": [
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "shady",
    "title": "Shady",
    "tool": "Shady",
    "url": "https://codeberg.org/polyfloyd/shady",
    "category": "Shaders",
    "prompt": "Paint a turquoise storm using Shadertoy coordinates.",
    "caption": "Shady. The preview was rendered on AILAB.",
    "image": "media/shady.webp",
    "file": "media/shady.png",
    "command": "python3 ailab.py geometry sample shady output",
    "info": {
      "Input": "GLSL source",
      "Output": "result.png",
      "Run time": "1.57 s · including preview",
      "Engine": "Shady",
      "Bytes": "743761",
      "Helpers": "xvfb-run",
      "Source": "storm.glsl",
      "Download": "PNG · 824,129 bytes",
      "SHA-256": "a0d4fc4e9809f47c2c25d62e228545b0dad3cd32e8cea206391dd4c4a788d31e"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "slang",
    "title": "Slang",
    "tool": "Slang",
    "url": "https://github.com/shader-slang/slang",
    "category": "Shaders",
    "prompt": "Compile an iridescent lens fragment to SPIR-V with Slang.",
    "caption": "Slang → SPIRV-Tools → SPIRV-Cross → Cinder. The preview was rendered on AILAB.",
    "image": "media/slang.webp",
    "file": "media/slang.spv",
    "command": "python3 ailab.py geometry sample slang output",
    "info": {
      "Input": "SLANG source",
      "Output": "shader.spv",
      "Run time": "0.7 s · including preview",
      "Engine": "Slang",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Bytes": "1444",
      "Helpers": "slangc → spirv-val → spirv-cross → xvfb-run",
      "Source": "loop.slang",
      "Download": "SPV · 1,444 bytes",
      "SHA-256": "3276f5c237bff48dfa79fbce53cc25959897b6dde8339954f901369b100f1228"
    },
    "related": [
      [
        "SPIRV-Tools",
        "https://github.com/KhronosGroup/SPIRV-Tools"
      ],
      [
        "SPIRV-Cross",
        "https://github.com/KhronosGroup/SPIRV-Cross"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "naga",
    "title": "Naga",
    "tool": "Naga",
    "url": "https://github.com/gfx-rs/wgpu/tree/trunk/naga",
    "category": "Shaders",
    "prompt": "Validate WGSL and translate a dotted eclipse to SPIR-V.",
    "caption": "Naga → SPIRV-Tools → SPIRV-Cross → Cinder. The preview was rendered on AILAB.",
    "image": "media/naga.webp",
    "file": "media/naga.spv",
    "command": "python3 ailab.py geometry sample naga output",
    "info": {
      "Input": "WGSL source",
      "Output": "shader.spv",
      "Run time": "0.32 s · including preview",
      "Engine": "Naga",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Bytes": "1236",
      "Helpers": "naga → spirv-val → spirv-cross → xvfb-run",
      "Source": "eclipse.wgsl",
      "Alias": "wgsl",
      "Download": "SPV · 1,236 bytes",
      "SHA-256": "da9465f8f02a4669e23cfdd9d19d5711d9205f77591505fd6fc7e671ab841dca"
    },
    "related": [
      [
        "SPIRV-Tools",
        "https://github.com/KhronosGroup/SPIRV-Tools"
      ],
      [
        "SPIRV-Cross",
        "https://github.com/KhronosGroup/SPIRV-Cross"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "wesl",
    "title": "WESL",
    "tool": "WESL",
    "url": "https://github.com/wgsl-tooling-wg/wesl-rs",
    "category": "Shaders",
    "prompt": "Compile a conditional WebGPU light ribbon and render its WGSL.",
    "caption": "WESL → Naga → SPIRV-Tools → SPIRV-Cross → Cinder. The preview was rendered on AILAB.",
    "image": "media/wesl.webp",
    "file": "media/wesl.wgsl",
    "command": "python3 ailab.py geometry sample wesl output",
    "info": {
      "Input": "WESL source",
      "Output": "strand.wgsl",
      "Run time": "0.4 s · including preview",
      "Engine": "WESL",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Bytes": "300",
      "Helpers": "wesl → naga → spirv-val → spirv-cross → xvfb-run",
      "Source": "strand.wesl",
      "Download": "WGSL · 300 bytes",
      "SHA-256": "079520906a3c92e5c6ab19ae200d7247dcf988df2c0f9f0c08942a41e49a485d"
    },
    "related": [
      [
        "Naga",
        "https://github.com/gfx-rs/wgpu/tree/trunk/naga"
      ],
      [
        "SPIRV-Tools",
        "https://github.com/KhronosGroup/SPIRV-Tools"
      ],
      [
        "SPIRV-Cross",
        "https://github.com/KhronosGroup/SPIRV-Cross"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "tint",
    "title": "Tint",
    "tool": "Tint",
    "url": "https://dawn.googlesource.com/dawn/+/refs/heads/main/src/tint/",
    "category": "Shaders",
    "prompt": "Translate a spiral of cut paper from WGSL to SPIR-V.",
    "caption": "Tint → SPIRV-Tools → SPIRV-Cross → Cinder. The preview was rendered on AILAB.",
    "image": "media/tint.webp",
    "file": "media/tint.spv",
    "command": "python3 ailab.py geometry sample tint output",
    "info": {
      "Input": "WGSL source",
      "Output": "shader.spv",
      "Run time": "0.83 s · including preview",
      "Engine": "Tint",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Bytes": "1244",
      "Helpers": "tint → spirv-val → spirv-cross → xvfb-run",
      "Source": "swirl.wgsl",
      "Download": "SPV · 1,244 bytes",
      "SHA-256": "8e6616840ee41d051fc8bdba89c954768cb765034b576a8dc605d3f7fc36f49e"
    },
    "related": [
      [
        "SPIRV-Tools",
        "https://github.com/KhronosGroup/SPIRV-Tools"
      ],
      [
        "SPIRV-Cross",
        "https://github.com/KhronosGroup/SPIRV-Cross"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "osl",
    "title": "Open Shading Language",
    "tool": "Open Shading Language",
    "url": "https://github.com/AcademySoftwareFoundation/OpenShadingLanguage",
    "category": "Shaders",
    "prompt": "Compile and bake a veined malachite material using testshade.",
    "caption": "Open Shading Language. The preview was rendered on AILAB.",
    "image": "media/osl.webp",
    "file": "media/osl.oso",
    "command": "python3 ailab.py geometry sample osl output",
    "info": {
      "Input": "OSL source",
      "Output": "malachite.oso",
      "Run time": "0.59 s · including preview",
      "Engine": "Open Shading Language",
      "Bytes": "2864",
      "Helpers": "ld-linux-x86-64.so.2",
      "Source": "malachite.osl",
      "Download": "OSO · 2,669 bytes",
      "SHA-256": "7686c1fc74219792e7dd374c5e4ca39e4f793304306dbc444c7e72714e623eed"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "dxc",
    "title": "DirectX Shader Compiler",
    "tool": "DirectX Shader Compiler",
    "url": "https://github.com/microsoft/DirectXShaderCompiler",
    "category": "Shaders",
    "prompt": "Build a gold fan in HLSL for DirectX and preview the SPIR-V target.",
    "caption": "DirectX Shader Compiler → SPIRV-Tools → SPIRV-Cross → Cinder. The preview was rendered on AILAB. The download is DXIL. The image uses the parallel SPIR-V build of the same HLSL.",
    "image": "media/dxc.webp",
    "file": "media/dxc.dxil",
    "command": "python3 ailab.py geometry sample dxc output",
    "info": {
      "Input": "HLSL source",
      "Output": "shader.dxil",
      "Run time": "0.36 s · including preview",
      "Engine": "DirectX Shader Compiler",
      "Preview target": "SPIR-V sibling of DXIL",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Bytes": "3412",
      "Helpers": "dxc → spirv-val → spirv-cross → xvfb-run",
      "Source": "fan.hlsl",
      "Alias": "hlsl",
      "Download": "DXIL · 3,412 bytes",
      "SHA-256": "4c05f99900e7f7379db9348c325dc071185fb7acc0ce44846bbc7013b82f6cb5"
    },
    "related": [
      [
        "SPIRV-Tools",
        "https://github.com/KhronosGroup/SPIRV-Tools"
      ],
      [
        "SPIRV-Cross",
        "https://github.com/KhronosGroup/SPIRV-Cross"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "spirv-cross",
    "title": "SPIRV-Cross",
    "tool": "SPIRV-Cross",
    "url": "https://github.com/KhronosGroup/SPIRV-Cross",
    "category": "Shaders",
    "prompt": "Decompile a prismatic jewel into GLSL and compare it with its source.",
    "caption": "SPIRV-Cross → SPIRV-Tools → Cinder. The preview was rendered on AILAB. 0 of 589,824 pixels changed. Mean absolute error per channel is 0.0 on a 0–255 scale.",
    "image": "media/spirv-cross.webp",
    "file": "media/spirv-cross.frag",
    "command": "python3 ailab.py geometry sample spirv-cross output",
    "info": {
      "Input": "FRAG source",
      "Output": "converted.frag",
      "Run time": "0.95 s · including preview",
      "Engine": "SPIRV-Cross",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Mean channel error": "0.0",
      "Changed pixels": "0",
      "Bytes": "991",
      "Helpers": "glslc → spirv-val → spirv-cross → xvfb-run",
      "Source": "jewel.frag",
      "Alias": "cross",
      "Download": "FRAG · 991 bytes",
      "SHA-256": "0bd4d850a58c9eafc52ce139c57b5385d085ac3ac623c91b8189a5261370a45f"
    },
    "related": [
      [
        "SPIRV-Tools",
        "https://github.com/KhronosGroup/SPIRV-Tools"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "sokol-shdc",
    "title": "sokol-shdc",
    "tool": "sokol-shdc",
    "url": "https://github.com/floooh/sokol-tools",
    "category": "Shaders",
    "prompt": "Pack a cellular foam shader into an engine header and render the emitted fragment.",
    "caption": "sokol-shdc → Cinder. The preview was rendered on AILAB.",
    "image": "media/sokol-shdc.webp",
    "file": "media/sokol-shdc.h",
    "command": "python3 ailab.py geometry sample sokol-shdc output",
    "info": {
      "Input": "GLSL source",
      "Output": "foam.h",
      "Run time": "0.75 s · including preview",
      "Engine": "sokol-shdc",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Bytes": "7012",
      "Helpers": "sokol-shdc → xvfb-run",
      "Source": "foam.glsl",
      "Download": "H · 6,761 bytes",
      "SHA-256": "4c787066703fdaa02848b793534704832138c5bce90364a7e916e32211c3ae2a"
    },
    "related": [
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "sdl-shadercross",
    "title": "SDL_shadercross",
    "tool": "SDL_shadercross",
    "url": "https://github.com/libsdl-org/SDL_shadercross",
    "category": "Shaders",
    "prompt": "Translate a plaid fabric fragment from SPIR-V to HLSL and render the round trip.",
    "caption": "SDL_shadercross → DirectX Shader Compiler → SPIRV-Tools → SPIRV-Cross → Cinder. The preview was rendered on AILAB. 535 of 589,824 pixels changed. Mean absolute error per channel is 0.00038 on a 0–255 scale.",
    "image": "media/sdl-shadercross.webp",
    "file": "media/sdl-shadercross.hlsl",
    "command": "python3 ailab.py geometry sample sdl-shadercross output",
    "info": {
      "Input": "FRAG source",
      "Output": "translated.hlsl",
      "Run time": "0.92 s · including preview",
      "Engine": "SDL_shadercross",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Mean channel error": "0.00038",
      "Changed pixels": "535",
      "Bytes": "1385",
      "Helpers": "glslc → shadercross → dxc → spirv-val → spirv-cross → xvfb-run",
      "Source": "loom.frag",
      "Download": "HLSL · 1,385 bytes",
      "SHA-256": "886a3c5a4c6129a33b95a8d02cf314d9bf5b5fba7dd0d559294d78188fdc38be"
    },
    "related": [
      [
        "DirectX Shader Compiler",
        "https://github.com/microsoft/DirectXShaderCompiler"
      ],
      [
        "SPIRV-Tools",
        "https://github.com/KhronosGroup/SPIRV-Tools"
      ],
      [
        "SPIRV-Cross",
        "https://github.com/KhronosGroup/SPIRV-Cross"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "bgfx-shaderc",
    "title": "bgfx shaderc",
    "tool": "bgfx shaderc",
    "url": "https://github.com/bkaradzic/bgfx/tree/master/tools/shaderc",
    "category": "Shaders",
    "prompt": "Build an engine shader for a red giant and read back its GLSL payload.",
    "caption": "bgfx shaderc → Cinder. The preview was rendered on AILAB.",
    "image": "media/bgfx-shaderc.webp",
    "file": "media/bgfx-shaderc.bin",
    "command": "python3 ailab.py geometry sample bgfx-shaderc output",
    "info": {
      "Input": "SC source",
      "Output": "flare.bin",
      "Run time": "1.89 s · including preview",
      "Engine": "bgfx shaderc",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Bytes": "531",
      "Helpers": "bgfx-shaderc → xvfb-run",
      "Source": "flare.sc",
      "Download": "BIN · 531 bytes",
      "SHA-256": "9db1bb4b0363dc3a0603d2486816f1504f57751f16f06966a397143d78161dda"
    },
    "related": [
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "shader-minifier",
    "title": "Shader Minifier",
    "tool": "Shader Minifier",
    "url": "https://github.com/laurentlb/shader-minifier",
    "category": "Shaders",
    "prompt": "Compress a sine wave etching into compact GLSL without changing its appearance.",
    "caption": "Shader Minifier → Cinder. The preview was rendered on AILAB. 0 of 589,824 pixels changed. Mean absolute error per channel is 0.0 on a 0–255 scale.",
    "image": "media/shader-minifier.webp",
    "file": "media/shader-minifier.frag",
    "command": "python3 ailab.py geometry sample shader-minifier output",
    "info": {
      "Input": "FRAG source",
      "Output": "small.frag",
      "Run time": "1.27 s · including preview",
      "Engine": "Shader Minifier",
      "Before bytes": "337",
      "After bytes": "270",
      "Renderer": "Cinder · OpenGL llvmpipe",
      "Mean channel error": "0.0",
      "Changed pixels": "0",
      "Bytes": "270",
      "Helpers": "ld-linux-x86-64.so.2 → xvfb-run",
      "Source": "wave.frag",
      "Size reduction": "19.9%",
      "Alias": "minify",
      "Download": "FRAG · 270 bytes",
      "SHA-256": "ea0f10532ff09f4006ff800e3fa309aa7c90eb9c18f54de7390b839675c8866c"
    },
    "related": [
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "pulse-map",
    "title": "Echo spectrum",
    "tool": "Csound + FFmpeg + OpenImageIO",
    "url": "https://csound.com",
    "category": "Workflows",
    "prompt": "Turn a scanner sound into a spectrum texture.",
    "caption": "Csound synthesizes a scanner sweep. FFmpeg plots both channels as a spectrum and OpenImageIO flips the texture for mapping.",
    "image": "media/pulse-map.webp",
    "file": "media/pulse-map.png",
    "command": "python3 ailab.py make scanline output",
    "info": {
      "Input": "CSD source",
      "Output": "spectrum.png",
      "Run time": "2.46 s · including preview",
      "Pipeline": "Csound → FFmpeg → OpenImageIO",
      "Helpers": "csound → ffmpeg → oiiotool",
      "Alias": "scanline",
      "Edit starter": "python3 ailab.py make copy scanline scanner.csd",
      "Download": "PNG · 817,297 bytes",
      "SHA-256": "cebb878b0e8f543392602148fd6547a1b18834192ddf97ec3021002006fcb277"
    },
    "related": [
      [
        "Csound",
        "https://csound.com"
      ],
      [
        "FFmpeg",
        "https://ffmpeg.org"
      ],
      [
        "OpenImageIO",
        "https://openimageio.readthedocs.io"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "coral-cell",
    "title": "Coral cell",
    "tool": "Curv + Blender + gltfpack",
    "url": "https://github.com/curv3d/curv",
    "category": "Workflows",
    "prompt": "Grow a porous coral cube for an alien reef.",
    "caption": "Curv carves an implicit reef into a cube. Blender shades the porous surface and gltfpack prepares a reusable prop.",
    "image": "media/coral-cell.webp",
    "file": "media/coral-cell.glb",
    "command": "python3 ailab.py make coral output",
    "info": {
      "Input": "CURV source",
      "Output": "packed.glb",
      "Run time": "66.69 s · including preview",
      "Pipeline": "Curv → Blender → gltfpack",
      "Before bytes": "5670388",
      "After bytes": "4255964",
      "Clips": "0",
      "Triangles": "236664",
      "Warnings": "0",
      "Helpers": "curv → blender → gltfpack → node",
      "Alias": "coral",
      "Edit starter": "python3 ailab.py make copy coral coral.curv",
      "Download": "GLB · 4,255,964 bytes",
      "SHA-256": "2c2fadd71cb3fe6f65b1254cac61f01e556c0a469375b3fd2f14b538977ab21e"
    },
    "related": [
      [
        "Curv",
        "https://github.com/curv3d/curv"
      ],
      [
        "Blender",
        "https://www.blender.org"
      ],
      [
        "gltfpack",
        "https://meshoptimizer.org/gltf"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "coin-spin",
    "title": "Foundry token",
    "tool": "OpenSCAD + Blender + OpenImageIO",
    "url": "https://openscad.org",
    "category": "Workflows",
    "prompt": "Spin an embossed arcade coin on a transparent sprite sheet.",
    "caption": "A parametric OpenSCAD token gets a Blender turntable and an OpenImageIO sprite atlas with transparency.",
    "image": "media/coin-spin.webp",
    "file": "media/coin-spin.png",
    "command": "python3 ailab.py make coin output",
    "info": {
      "Input": "SCAD source",
      "Output": "atlas.png",
      "Run time": "5.52 s · including preview",
      "Pipeline": "OpenSCAD → Blender → OpenImageIO",
      "Directions": "8",
      "Frame size": "384",
      "Helpers": "openscad → blender → oiiotool",
      "Alias": "coin",
      "Edit starter": "python3 ailab.py make copy coin coin.scad",
      "Download": "PNG · 839,453 bytes",
      "SHA-256": "7f216de923a090c232dfd331cae5122afc3821945a2ab1ff7eb3c4ba29e28cac"
    },
    "related": [
      [
        "OpenSCAD",
        "https://openscad.org"
      ],
      [
        "Blender",
        "https://www.blender.org"
      ],
      [
        "OpenImageIO",
        "https://openimageio.readthedocs.io"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "vinyl-cut",
    "title": "Groove master",
    "tool": "Shaderc + SPIRV-Cross + Cinder + OpenImageIO + Basis Universal",
    "url": "https://github.com/google/shaderc",
    "category": "Workflows",
    "prompt": "Bake an iridescent vinyl record into a compact album icon.",
    "caption": "Cinder renders interference colors in the grooves of a procedural record. Basis Universal compresses it for use in a game UI.",
    "image": "media/vinyl-cut.webp",
    "file": "media/vinyl-cut.ktx2",
    "command": "python3 ailab.py make vinyl output",
    "info": {
      "Input": "FRAG source",
      "Output": "record.ktx2",
      "Run time": "2.5 s · including preview",
      "Pipeline": "Shaderc → SPIRV-Cross → Cinder → OpenImageIO → Basis Universal",
      "Helpers": "glslc → spirv-val → spirv-cross → xvfb-run → oiiotool → basisu → ktx",
      "Alias": "vinyl",
      "Edit starter": "python3 ailab.py make copy vinyl disc.frag",
      "Download": "KTX2 · 45,873 bytes",
      "SHA-256": "9d1d1a766b49fe6eeaa5e98b1dc83dd8d12933f46419768c740d7356df492de2"
    },
    "related": [
      [
        "Shaderc",
        "https://github.com/google/shaderc"
      ],
      [
        "SPIRV-Cross",
        "https://github.com/KhronosGroup/SPIRV-Cross"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ],
      [
        "OpenImageIO",
        "https://openimageio.readthedocs.io"
      ],
      [
        "Basis Universal",
        "https://github.com/BinomialLLC/basis_universal"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "pen-flight",
    "title": "Ink flight",
    "tool": "vsketch + Inkscape + FFmpeg",
    "url": "https://github.com/abey79/vsketch",
    "category": "Workflows",
    "prompt": "Animate an ink drawing of a feather unfolding.",
    "caption": "vsketch draws each barb, Inkscape rasterizes the strokes and a moving FFmpeg mask reveals the feather.",
    "image": "media/pen-flight.webp",
    "file": "media/pen-flight.mp4",
    "command": "python3 ailab.py make quill output",
    "info": {
      "Input": "PY source",
      "Output": "ink.mp4",
      "Run time": "8.35 s · including preview",
      "Pipeline": "vsketch → Inkscape → FFmpeg",
      "Frames": "63",
      "Drift": "16.46",
      "Helpers": "python → inkscape → ffmpeg",
      "Alias": "quill",
      "Edit starter": "python3 ailab.py make copy quill feather.py",
      "Download": "MP4 · 88,898 bytes",
      "SHA-256": "e5ffcc70cffc3f06f42dc6c79c05f14ff34ba69573205857b5cd811960a7396e"
    },
    "related": [
      [
        "vsketch",
        "https://github.com/abey79/vsketch"
      ],
      [
        "Inkscape",
        "https://inkscape.org"
      ],
      [
        "FFmpeg",
        "https://ffmpeg.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "clay-idol",
    "title": "Owl idol",
    "tool": "OpenSCAD + Assimp + CoACD",
    "url": "https://openscad.org",
    "category": "Workflows",
    "prompt": "Mill a round owl statuette with a matching collision shape.",
    "caption": "OpenSCAD models a miniature owl. Assimp prepares the visible mesh and CoACD builds a separate collision model.",
    "image": "media/clay-idol.webp",
    "file": "media/clay-idol.zip",
    "command": "python3 ailab.py make owl output",
    "info": {
      "Input": "SCAD source",
      "Output": "idol.zip",
      "Run time": "9.51 s · including preview",
      "Pipeline": "OpenSCAD → Assimp → CoACD",
      "Contents": "converted.glb, colliders.glb",
      "Helpers": "openscad → assimp → python",
      "Alias": "owl",
      "Edit starter": "python3 ailab.py make copy owl owl.scad",
      "Download": "ZIP · 66,972 bytes",
      "SHA-256": "16baff6f9c93474626ca21a0aecfff889622a13865637d1aea7207b4b7afbd5a"
    },
    "related": [
      [
        "OpenSCAD",
        "https://openscad.org"
      ],
      [
        "Assimp",
        "https://www.assimp.org"
      ],
      [
        "CoACD",
        "https://github.com/SarahWeiii/CoACD"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "courier-runtime",
    "title": "Courier runtime",
    "tool": "Blender + ozz-animation",
    "url": "https://www.blender.org",
    "category": "Workflows",
    "prompt": "Build a courier with runtime skeleton and movement archives.",
    "caption": "Blender builds and animates a courier. ozz converts the bones and motion to runtime archives packaged with the GLB and reference video.",
    "image": "media/courier-runtime.webp",
    "file": "media/courier-runtime.zip",
    "command": "python3 ailab.py make courier-kit output",
    "info": {
      "Input": "JSON source",
      "Output": "courier.zip",
      "Run time": "70.47 s · including preview",
      "Pipeline": "Blender → ozz-animation",
      "Contents": "asset.glb, motion.mp4, courier_roll.ozz, skeleton.ozz",
      "Helpers": "python3 → gltf2ozz → ozz-probe",
      "Alias": "courier-kit",
      "Edit starter": "python3 ailab.py make copy courier-kit courier.json",
      "Download": "ZIP · 332,833 bytes",
      "SHA-256": "5f29849a646195a577b66678f72ca16eb335461caf8f3386fc63e133a0a1f4b8"
    },
    "related": [
      [
        "Blender",
        "https://www.blender.org"
      ],
      [
        "ozz-animation",
        "https://github.com/guillaumeblanc/ozz-animation"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "pond-film",
    "title": "Lotus pond",
    "tool": "FLUX + LTX + FFmpeg",
    "url": "https://blackforestlabs.ai",
    "category": "Workflows",
    "prompt": "Animate a paper koi in a seamless pond loop.",
    "caption": "FLUX makes a paper pond. LTX animates the still. FFmpeg joins the forward and reverse passes into a loop.",
    "image": "media/pond-film.webp",
    "file": "media/pond-film.mp4",
    "command": "python3 ailab.py make koi output",
    "info": {
      "Input": "JSON source",
      "Output": "loop.mp4",
      "Run time": "140.3 s · including preview",
      "Pipeline": "FLUX → LTX → FFmpeg",
      "Frames": "145",
      "Drift": "31.84",
      "Helpers": "python3 → ffmpeg",
      "Alias": "koi",
      "Edit starter": "python3 ailab.py make copy koi pond.json",
      "Download": "MP4 · 4,645,998 bytes",
      "SHA-256": "4d8fc8b1ce9763daf416ebe532cf3f22d12583817d8fa41fb5e7d6eb0108e1c8"
    },
    "related": [
      [
        "FLUX",
        "https://blackforestlabs.ai"
      ],
      [
        "LTX",
        "https://github.com/Lightricks/LTX-2"
      ],
      [
        "FFmpeg",
        "https://ffmpeg.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "orbit-loop",
    "title": "Light engine",
    "tool": "Shaderc + SPIRV-Cross + Cinder + FFmpeg",
    "url": "https://github.com/google/shaderc",
    "category": "Workflows",
    "prompt": "Build a looping nebula shader for a game menu.",
    "caption": "Shaderc compiles the swirling field. SPIRV-Cross supplies GLSL for Cinder to animate and FFmpeg encodes the frames.",
    "image": "media/orbit-loop.webp",
    "file": "media/orbit-loop.mp4",
    "command": "python3 ailab.py make nebula output",
    "info": {
      "Input": "FRAG source",
      "Output": "loop.mp4",
      "Run time": "15.5 s · including preview",
      "Pipeline": "Shaderc → SPIRV-Cross → Cinder → FFmpeg",
      "Frames": "72",
      "Drift": "15.19",
      "Fps": "24",
      "Helpers": "glslc → spirv-val → spirv-cross → xvfb-run → ffmpeg",
      "Alias": "nebula",
      "Edit starter": "python3 ailab.py make copy nebula nebula.frag",
      "Download": "MP4 · 978,299 bytes",
      "SHA-256": "303823f2a46751127a489e93446426e1279e2515bf66a622f00251cef7542454"
    },
    "related": [
      [
        "Shaderc",
        "https://github.com/google/shaderc"
      ],
      [
        "SPIRV-Cross",
        "https://github.com/KhronosGroup/SPIRV-Cross"
      ],
      [
        "Cinder",
        "https://github.com/cinder/Cinder"
      ],
      [
        "FFmpeg",
        "https://ffmpeg.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "lava-tile",
    "title": "Basalt",
    "tool": "Open Shading Language + OpenImageIO + KTX-Software",
    "url": "https://github.com/AcademySoftwareFoundation/OpenShadingLanguage",
    "category": "Workflows",
    "prompt": "Bake a seamless lava texture with game mipmaps.",
    "caption": "An OSL periodic noise field becomes a tileable game material with eleven mip levels.",
    "image": "media/lava-tile.webp",
    "file": "media/lava-tile.ktx2",
    "command": "python3 ailab.py make lava output",
    "info": {
      "Input": "OSL source",
      "Output": "tile.ktx2",
      "Run time": "5.3 s · including preview",
      "Pipeline": "Open Shading Language → OpenImageIO → KTX-Software",
      "Levels": "11",
      "Helpers": "ld-linux-x86-64.so.2 → oiiotool → ktx",
      "Alias": "lava",
      "Edit starter": "python3 ailab.py make copy lava lava.osl",
      "Download": "KTX2 · 4,194,780 bytes",
      "SHA-256": "2df73bbc49710a251a69e9d9b359b1835f8b8c6a0c224aacbc0ee675d5f6c205"
    },
    "related": [
      [
        "Open Shading Language",
        "https://github.com/AcademySoftwareFoundation/OpenShadingLanguage"
      ],
      [
        "OpenImageIO",
        "https://openimageio.readthedocs.io"
      ],
      [
        "KTX-Software",
        "https://github.com/KhronosGroup/KTX-Software"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "ghost-rig",
    "title": "Ghost runner",
    "tool": "MoMask + Blender + FFmpeg",
    "url": "https://github.com/EricGuo5513/momask-codes",
    "category": "Workflows",
    "prompt": "Animate a running skeleton from a motion prompt.",
    "caption": "MoMask predicts 22 joint tracks. Blender draws each pose in 3D and FFmpeg encodes the run.",
    "image": "media/ghost-rig.webp",
    "file": "media/ghost-rig.mp4",
    "command": "python3 ailab.py make runner output",
    "info": {
      "Input": "TXT source",
      "Output": "ghost.mp4",
      "Run time": "45.15 s · including preview",
      "Pipeline": "MoMask → Blender → FFmpeg",
      "Frames": "64",
      "Drift": "7.55",
      "Fps": "20",
      "Helpers": "python → blender → ffmpeg",
      "Alias": "runner",
      "Edit starter": "python3 ailab.py make copy runner run.txt",
      "Download": "MP4 · 763,530 bytes",
      "SHA-256": "45c0b07bbd49649deb36af2e0f76d7aaee4c5cba5d7c6a4167ffa5e8bcd8bc4d"
    },
    "related": [
      [
        "MoMask",
        "https://github.com/EricGuo5513/momask-codes"
      ],
      [
        "Blender",
        "https://www.blender.org"
      ],
      [
        "FFmpeg",
        "https://ffmpeg.org"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "drone-atlas",
    "title": "Survey drone",
    "tool": "OpenSCAD + Blender + OpenImageIO",
    "url": "https://openscad.org",
    "category": "Workflows",
    "prompt": "Render an eight direction drone sprite atlas.",
    "caption": "OpenSCAD builds a scout drone. Blender rotates it through eight camera views and OpenImageIO assembles the transparent atlas.",
    "image": "media/drone-atlas.webp",
    "file": "media/drone-atlas.png",
    "command": "python3 ailab.py make drone output",
    "info": {
      "Input": "SCAD source",
      "Output": "atlas.png",
      "Run time": "47.66 s · including preview",
      "Pipeline": "OpenSCAD → Blender → OpenImageIO",
      "Directions": "8",
      "Frame size": "384",
      "Helpers": "openscad → blender → oiiotool",
      "Alias": "drone",
      "Edit starter": "python3 ailab.py make copy drone drone.scad",
      "Download": "PNG · 797,136 bytes",
      "SHA-256": "2a1695d65bc24969bf781b0a47988b131cf48dcd164ad0e21d786c5a1351381a"
    },
    "related": [
      [
        "OpenSCAD",
        "https://openscad.org"
      ],
      [
        "Blender",
        "https://www.blender.org"
      ],
      [
        "OpenImageIO",
        "https://openimageio.readthedocs.io"
      ]
    ],
    "crop": false,
    "pair": true
  },
  {
    "id": "forge-pixel-art",
    "title": "Dusk cartridge",
    "tool": "AssetForge · pixel-art",
    "url": "https://github.com/SenjuWoo/AssetForge",
    "category": "Design",
    "prompt": "Reduce a sunset to a 64-pixel game icon with 16 colors.",
    "caption": "The local AssetForge project saves the input and separate output files for review.",
    "image": "media/forge-pixel-art.webp",
    "file": "media/forge-pixel-art.png",
    "command": "python3 ailab.py forge run pixel-art --asset dusk --input image=dusk.png --json",
    "info": {
      "Recipe": "pixel-art",
      "Status": "Complete · Windows",
      "Input": "dusk.png",
      "Download": "PNG · 1,847 bytes",
      "SHA-256": "dc26ba6306fce37cc5dc6c821654fdde19990f28174df3967ad71d78a30a8abc"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "forge-texture-tileable",
    "title": "Cloud bank",
    "tool": "AssetForge · texture-tileable",
    "url": "https://github.com/SenjuWoo/AssetForge",
    "category": "Materials",
    "prompt": "Prepare a storm texture for repeating terrain and show the joins.",
    "caption": "The local AssetForge project saves the input and separate output files for review.",
    "image": "media/forge-texture-tileable.webp",
    "file": "media/forge-texture-tileable.png",
    "command": "python3 ailab.py forge run texture-tileable --asset storm --input image=storm.png --json",
    "info": {
      "Recipe": "texture-tileable",
      "Status": "Complete · Windows",
      "Input": "storm.png",
      "Download": "PNG · 884,815 bytes",
      "SHA-256": "233ddb77ad9b583e6245a7c9ab72fa5b4483b0ea77d1651a773758b02c9ddca1"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "forge-texture-pbr",
    "title": "Stone relief",
    "tool": "AssetForge · texture-pbr",
    "url": "https://github.com/SenjuWoo/AssetForge",
    "category": "Materials",
    "prompt": "Translate a MaterialX stone bake into a normal map.",
    "caption": "The local AssetForge project saves the input and separate output files for review.",
    "image": "media/forge-texture-pbr.webp",
    "file": "media/forge-texture-pbr.png",
    "command": "python3 ailab.py forge run texture-pbr --asset mineral --input image=mineral.png --json",
    "info": {
      "Recipe": "texture-pbr",
      "Status": "Complete · Windows",
      "Input": "mineral.png",
      "Download": "PNG · 414,182 bytes",
      "SHA-256": "ff05598d7c203eee8a10da0a9baa383e16e716ff2764d7dde8c461a3f73fd599"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "forge-audio-process",
    "title": "Scanner pickup",
    "tool": "AssetForge · audio-process",
    "url": "https://github.com/SenjuWoo/AssetForge",
    "category": "Audio",
    "prompt": "Normalize a scanner effect and convert it to mono Ogg for a game.",
    "caption": "The local AssetForge project saves the input and separate output files for review.",
    "image": "media/forge-audio-process.webp",
    "file": "media/forge-audio-process.ogg",
    "command": "python3 ailab.py forge run audio-process --asset scan --input source=scan.wav --json",
    "info": {
      "Recipe": "audio-process",
      "Status": "Complete · Windows",
      "Input": "scan.wav",
      "Audio": "44100 Hz · -10.02 LUFS",
      "Download": "OGG · 44,442 bytes",
      "SHA-256": "424e714bfe5f168433aac2c0ea2959f22291cbabc001e004696ba852793f238e"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "forge-mesh-convert",
    "title": "Ring exchange",
    "tool": "AssetForge · mesh-convert",
    "url": "https://github.com/SenjuWoo/AssetForge",
    "category": "3D",
    "prompt": "Turn an implicit STL into a validated GLB.",
    "caption": "The local AssetForge project saves the input and separate output files for review.",
    "image": "media/forge-mesh-convert.webp",
    "file": "media/forge-mesh-convert.glb",
    "command": "python3 ailab.py forge run mesh-convert --asset knot --input source=knot.stl --json",
    "info": {
      "Recipe": "mesh-convert",
      "Status": "Complete · Windows",
      "Input": "knot.stl",
      "Geometry": "STL · 29,166 triangles → GLB · 29,166 triangles",
      "Download": "GLB · 2,448,456 bytes",
      "SHA-256": "ac1649b8819004fafa44a4183a8e14942fc327505ba43e43a5ab6b1cdd9b8dc3"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "forge-mesh-gameready",
    "title": "Sculpt budget",
    "tool": "AssetForge · mesh-gameready",
    "url": "https://github.com/SenjuWoo/AssetForge",
    "category": "3D",
    "prompt": "Reduce the geometry of a dense pendant for gameplay.",
    "caption": "The local AssetForge project saves the input and separate output files for review.",
    "image": "media/forge-mesh-gameready.webp",
    "file": "media/forge-mesh-gameready.glb",
    "command": "python3 ailab.py forge run mesh-gameready --asset pearl --input mesh=pearl.glb --json",
    "info": {
      "Recipe": "mesh-gameready",
      "Status": "Complete · Windows",
      "Input": "pearl.glb",
      "Geometry": "GLB · 204,204 triangles → GLB · 17,000 triangles",
      "Download": "GLB · 307,296 bytes",
      "SHA-256": "87c4731454b5f2724acae554f1a54e24f8f06886d170b16ee14f2827f483c044"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "forge-sprite-render",
    "title": "Turbine bearings",
    "tool": "AssetForge · sprite-render",
    "url": "https://github.com/SenjuWoo/AssetForge",
    "category": "Design",
    "prompt": "Render an eight-direction sprite sheet from a brass turbine.",
    "caption": "The local AssetForge project saves the input and separate output files for review.",
    "image": "media/forge-sprite-render.webp",
    "file": "media/forge-sprite-render.png",
    "command": "python3 ailab.py forge run sprite-render --asset turbine --input mesh=turbine.glb --json",
    "info": {
      "Recipe": "sprite-render",
      "Status": "Complete · Windows",
      "Input": "turbine.glb",
      "Download": "PNG · 66,991 bytes",
      "SHA-256": "3733b689f4a71610fbfe23cda2b5228562596971ad95590381494d53bbbe35fa"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "forge-print-qa",
    "title": "Token inspection",
    "tool": "AssetForge · print-qa",
    "url": "https://github.com/SenjuWoo/AssetForge",
    "category": "3D",
    "prompt": "Check a 40.5 mm token for print defects before manufacturing.",
    "caption": "OpenSCAD millimetres are converted to metres for Blender. The report lists each check separately. Wall holes were not tested.",
    "image": "media/forge-print-qa.webp",
    "file": "media/forge-print-qa.webp",
    "command": "python3 ailab.py forge run print-qa --asset token --input mesh=token.stl --json",
    "info": {
      "Recipe": "print-qa",
      "Status": "Complete · Windows",
      "Input": "token.stl",
      "Dimensions": "40.5 × 40.5 × 5.9 mm",
      "Download": "WEBP · 39,036 bytes",
      "SHA-256": "eb9dee6a6da13cfa91fccdf9ace94ca76b0d80415cfdd33afcfd34f4684b7d73"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "forge-blender-script",
    "title": "Torus bloom",
    "tool": "AssetForge · blender-script",
    "url": "https://github.com/SenjuWoo/AssetForge",
    "category": "3D",
    "prompt": "Interlock eleven tilted loops into a kinetic sculpture.",
    "caption": "The local AssetForge project saves the input and separate output files for review.",
    "image": "media/forge-blender-script.webp",
    "file": "media/forge-blender-script.glb",
    "command": "python3 ailab.py forge run blender-script --asset petal --input script=petal.py --json",
    "info": {
      "Recipe": "blender-script",
      "Status": "Complete · Windows",
      "Input": "petal.py",
      "Download": "GLB · 829,868 bytes",
      "SHA-256": "f61d89cb8bfa291ddbc7cc562be1513225e2e796633558c1f4e946ac2fe2f161"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "forge-sdf-sculpt",
    "title": "Impeller",
    "tool": "AssetForge · sdf-sculpt",
    "url": "https://github.com/SenjuWoo/AssetForge",
    "category": "3D",
    "prompt": "Blend six swept spokes into a solid hub and rim.",
    "caption": "The local AssetForge project saves the input and separate output files for review.",
    "image": "media/forge-sdf-sculpt.webp",
    "file": "media/forge-sdf-sculpt.glb",
    "command": "python3 ailab.py forge run sdf-sculpt --asset rotor --input spec=rotor.json --json",
    "info": {
      "Recipe": "sdf-sculpt",
      "Status": "Complete · Windows",
      "Input": "rotor.json",
      "Download": "GLB · 204,296 bytes",
      "SHA-256": "bc8c3c7609fa3f15faa300e3c4ec4488e80113e45de9365acd9307d4207c9f2c"
    },
    "related": [],
    "crop": false,
    "pair": false
  },
  {
    "id": "forge-comfy-workflow",
    "title": "Offset",
    "tool": "AssetForge · comfy-workflow",
    "url": "https://github.com/SenjuWoo/AssetForge",
    "category": "Design",
    "prompt": "Compose a geometric print using a local ComfyUI graph and flat color layers.",
    "caption": "A private ComfyUI process layers rectangles using EmptyImage and ImageCompositeMasked, then saves a PNG.",
    "image": "media/forge-comfy-workflow.webp",
    "file": "media/forge-comfy-workflow.png",
    "command": "python3 ailab.py forge run comfy-workflow --asset blocks --input graph=blocks.json --json",
    "info": {
      "Recipe": "comfy-workflow",
      "Status": "Complete · Windows",
      "Input": "blocks.json",
      "Download": "PNG · 3,384 bytes",
      "SHA-256": "60ebc0d2a5e16a1738d31bd154e591a9d2e95682f9871dd958c2c1e6c81d972a"
    },
    "related": [],
    "crop": false,
    "pair": false
  }
];
