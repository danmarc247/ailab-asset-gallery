const catalog = [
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
    "id": "ming-image",
    "title": "Open day",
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
    "id": "trellis-model",
    "title": "Salvage crate",
    "tool": "TRELLIS.2",
    "url": "https://github.com/microsoft/TRELLIS.2",
    "category": "3D",
    "prompt": "Reconstruct the cargo crate as a textured GLB from one picture.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/trellis-model.webp",
    "file": "media/trellis-model.glb",
    "command": "python3 ailab.py run trellis-model",
    "info": {
      "Engine": "ComfyUI TRELLIS.2 on cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync",
      "Run time": "127.969 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "17,327 MiB peak in sampled device totals, including other jobs",
      "Source file": "model.glb · SHA-256 0e4178dc0682e13ea178bba05cd79b8c8ef04253cf89e3cd128263960878864d",
      "Download": "GLB · 11,116,524 bytes",
      "SHA-256": "0e4178dc0682e13ea178bba05cd79b8c8ef04253cf89e3cd128263960878864d"
    },
    "related": [],
    "crop": false,
    "pair": true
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
    "id": "minimax-video",
    "title": "Brass in motion",
    "tool": "MiniMax H3",
    "url": "https://huggingface.co/MiniMaxAI",
    "category": "Motion",
    "prompt": "A close-up of a small brass bell hanging in front of a dark green wall. It swings to the left and rings once with a clear bright tone, then slowly comes to rest. Soft side light, still camera.",
    "caption": "Render a second local take on the same camera brief.",
    "image": "media/minimax-video.webp",
    "file": "media/minimax-video.mp4",
    "command": "python3 ailab.py run minimax-video --prompt \"A close-up of a small brass bell hanging in front of a dark green wall. It swings to the left and rings once with a clear bright tone, then slowly comes to rest. Soft side light, still camera.\"",
    "info": {
      "Engine": "ComfyUI MiniMax-H3 turbo on cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync",
      "Run time": "51.047 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "31,696 MiB peak in sampled device totals, including other jobs",
      "Source file": "video.mp4 · SHA-256 f38b4c73235e1549b59975f87eb537c83c7dc48cd7fe71f77bc596c899071367",
      "Download": "MP4 · 391,293 bytes",
      "SHA-256": "291815cc6ec3dae85902a6d034247f965b9f6f80fcc7cc646642d9d1bcf38c35"
    },
    "related": [],
    "crop": true,
    "pair": false
  },
  {
    "id": "ming-edit",
    "title": "Signal red",
    "tool": "Ming Image",
    "url": "https://huggingface.co/inclusionAI",
    "category": "Images",
    "prompt": "Change the grey-blue painted metal of the crate to bright red. Keep the orange parts, the glowing light, the camera angle, the background and all other parts of the image completely unchanged.",
    "caption": "Use a reference image to guide a material change.",
    "image": "media/ming-edit.webp",
    "file": "media/ming-edit.png",
    "command": "python3 ailab.py run ming-edit --prompt \"Change the grey-blue painted metal of the crate to bright red. Keep the orange parts, the glowing light, the camera angle, the background and all other parts of the image completely unchanged.\" --input crate.png",
    "info": {
      "Engine": "ComfyUI Ming Image 0.2 Design edit on cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync",
      "Run time": "29.297 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "29,966 MiB peak in sampled device totals, including other jobs",
      "Source file": "image.png · SHA-256 8bbcd6bc7f3a2fa4903599f0e49ab359b6eb52bde2a4266af3f4b6ce8241dae4",
      "Download": "PNG · 1,149,336 bytes",
      "SHA-256": "671bd9088b97213b32a943b40268b30899a0b57016ee668c4bb64946527650ba"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "ltx-animate",
    "title": "Power cycle",
    "tool": "LTX-2.5",
    "url": "https://github.com/Lightricks/LTX-2",
    "category": "Motion",
    "prompt": "The camera stays still. The light strip on the front of the metal crate flickers and then glows brighter while white steam hisses loudly out of the side vents and drifts upward.",
    "caption": "Animate a still asset into an in-world insert.",
    "image": "media/ltx-animate.webp",
    "file": "media/ltx-animate.mp4",
    "command": "python3 ailab.py run ltx-animate --prompt \"The camera stays still. The light strip on the front of the metal crate flickers and then glows brighter while white steam hisses loudly out of the side vents and drifts upward.\" --input crate.png",
    "info": {
      "Engine": "ComfyUI LTX-2.5 distilled image-to-video on cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync",
      "Run time": "49.797 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "31,681 MiB peak in sampled device totals, including other jobs",
      "Source file": "video.mp4 · SHA-256 7a699d88c375ee3e49c683a7731c5e982c07cefb96d9fbd5be6f70f1a7529b21",
      "Download": "MP4 · 897,013 bytes",
      "SHA-256": "369d80f2b4d95db0b7a90642bae6ef28baa2f75ac592bb01b5304099cd536f37"
    },
    "related": [],
    "crop": false,
    "pair": true
  },
  {
    "id": "minimax-animate",
    "title": "Emergency light",
    "tool": "MiniMax H3",
    "url": "https://huggingface.co/MiniMaxAI",
    "category": "Motion",
    "prompt": "The camera stays still. The light strip on the front of the metal crate flickers and then glows brighter while white steam hisses loudly out of the side vents and drifts upward.",
    "caption": "Drive an image-to-video shot from an existing prop.",
    "image": "media/minimax-animate.webp",
    "file": "media/minimax-animate.mp4",
    "command": "python3 ailab.py run minimax-animate --prompt \"The camera stays still. The light strip on the front of the metal crate flickers and then glows brighter while white steam hisses loudly out of the side vents and drifts upward.\" --input crate.png",
    "info": {
      "Engine": "ComfyUI MiniMax-H3 turbo image-to-video on cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync",
      "Run time": "53.578 s · original test, including setup",
      "Seed": "710",
      "Host GPU": "31,653 MiB peak in sampled device totals, including other jobs",
      "Source file": "video.mp4 · SHA-256 90474be47eef589580f99b98b50c56fc62dd23c5a3692476c7924a0ee8019a3d",
      "Download": "MP4 · 406,220 bytes",
      "SHA-256": "0bfc4eb05b7ba2fe923126c7f84c95063ec03fa4fb673eccfa25e4a0126f0ff0"
    },
    "related": [],
    "crop": false,
    "pair": true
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
    "prompt": "Combine the station graphic and the lock sound into an H.264 preview.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/preview.webp",
    "file": "media/preview.mp4",
    "command": "python3 ailab.py run preview",
    "info": {
      "Engine": "WSL Ubuntu Csound + Windows FFmpeg h264_nvenc",
      "Run time": "1.718 s · original test, including setup",
      "Host GPU": "3,614 MiB peak in sampled device totals, including other jobs",
      "Source file": "preview.mp4 · SHA-256 c7ec133870a6fe12fe181d80e4b44858322b05c3cfe7c811ddaa35353caf385a",
      "Download": "MP4 · 132,481 bytes",
      "SHA-256": "a1247a712313b5355091b6810bde91391446452431471e41a6d95e7bdd1e5a25"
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
    "prompt": "Convert an icon to a linear image and a compressed GPU texture.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/texture.webp",
    "file": "media/texture.ktx2",
    "command": "python3 ailab.py run texture",
    "info": {
      "Engine": "WSL Ubuntu OpenImageIO 2.5.19.1 + KTX UASTC",
      "Run time": "3.125 s · original test, including setup",
      "Host GPU": "3,800 MiB peak in sampled device totals, including other jobs",
      "Source file": "color.ktx2 · SHA-256 c746991049b5616087d334471542f283794a854d759b6dafd3f6c579327a1bd3",
      "Download": "KTX2 · 349,968 bytes",
      "SHA-256": "c746991049b5616087d334471542f283794a854d759b6dafd3f6c579327a1bd3"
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
    "prompt": "Apply the local paint filter to the station icon.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/krita-filter.webp",
    "file": "media/krita-filter.png",
    "command": "python3 ailab.py run krita-filter",
    "info": {
      "Engine": "WSL Ubuntu Krita 6.0.1",
      "Run time": "11.86 s · original test, including setup",
      "Host GPU": "3,800 MiB peak in sampled device totals, including other jobs",
      "Source file": "filtered.png · SHA-256 b214411eb11d08b46bd30259c1f00311acd13bc8189a04db414908cc40ef0811",
      "Download": "PNG · 32,789 bytes",
      "SHA-256": "33166b8f5f37a315bd52c07fcee05c2cd5d4486cef203661e2729b4b85dc5ffd"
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
    "command": "python3 ailab.py run icon-set",
    "info": {
      "Engine": "WSL Ubuntu ImageMagick CPU",
      "Run time": "5.562 s · original test, including setup",
      "Host GPU": "3,604 MiB peak in sampled device totals, including other jobs",
      "Source file": "icon-128.png · SHA-256 b2c43deaa376f473e6760bc0b9405b67f83680794bebf20ecc411140bdb180eb",
      "Download": "PNG · 10,380 bytes",
      "SHA-256": "fa211fb2fd9a37f17b05498308947a3232e3039973676fa749605c8f6297de81"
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
    "prompt": "Derive a tangent-space normal map from a flat emblem.",
    "caption": "Local test output. The recorded engine and run time are shown below.",
    "image": "media/maps.webp",
    "file": "media/maps.png",
    "command": "python3 ailab.py run maps",
    "info": {
      "Engine": "WSL Ubuntu Laigter, no GUI",
      "Run time": "2.891 s · original test, including setup",
      "Host GPU": "3,622 MiB peak in sampled device totals, including other jobs",
      "Source file": "input_n.png · SHA-256 3c5b5c5c42b9200df473ae56c90273620c7611cbd8deb4ce243471531be05aca",
      "Download": "PNG · 112,213 bytes",
      "SHA-256": "c740aa9274fb7b1361c00bc915a7f23e4c8e69bc5f4ff5582b2888c88898529f"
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
      "Run time": "0.52 s · including preview",
      "Quads": "3224",
      "Faces": "3224",
      "Input triangles": "8064",
      "Output triangles": "6448",
      "Helpers": "Instant Meshes",
      "Execution": "Local CPU",
      "Download": "OBJ · 340,634 bytes",
      "SHA-256": "68c0bd951ea41f67501556807fb861b48b039ef5bbd8d5fd74cf4c5fd03ae689"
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
      "Run time": "0.69 s · including preview",
      "Quads": "842",
      "Faces": "842",
      "Input triangles": "8064",
      "Output triangles": "1684",
      "Helpers": "quadriflow",
      "Execution": "Local CPU",
      "Download": "OBJ · 39,904 bytes",
      "SHA-256": "49431d42769dd34fc85f63b9dd1825da37f9ab2d3636946b2abc0e4fcc5a3919"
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
      "Run time": "4.87 s · including preview",
      "Input points": "10500",
      "Vertices": "37475",
      "Helpers": "PoissonRecon",
      "Execution": "Local CPU",
      "Download": "PLY · 1,649,075 bytes",
      "SHA-256": "b4c3d1e70485e02a36ebf1ef94834946db12839ab6239eea8b389755016ca965"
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
    "caption": "Build a photogrammetry graph and calibrate the image inputs. The preview comes from the test run. The download contains the cameras.sfm output.",
    "image": "media/meshroom.webp",
    "file": "media/meshroom.sfm",
    "command": "python3 ailab.py geometry sample meshroom output",
    "info": {
      "Input": "photo folder",
      "Output": "cameras.sfm",
      "Run time": "1.88 s · including preview",
      "Inputs": "9",
      "Views": "9",
      "Intrinsics": "1",
      "Helpers": "meshroom_batch",
      "Download": "SFM · 4,672 bytes",
      "SHA-256": "50152cd7a5d656bec25d173a80916ac9acaa3a7366d7b66b66960969c7aaa2b6"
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
      "Run time": "1.33 s · including preview",
      "Input points": "10500",
      "Vertices": "2625",
      "Helpers": "xvfb-run",
      "Download": "PLY · 63,302 bytes",
      "SHA-256": "1617885a7dc4f01c61cbb0b1761a74d2884d9220cc731eb3174b21fe785bf278"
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
      "Run time": "0.75 s · including preview",
      "Input triangles": "8064",
      "Output triangles": "5852",
      "Helpers": "vdb_tool",
      "Download": "VDB · 368,293 bytes",
      "SHA-256": "16c54b695e3fedeb529cdb0fbcd7cb7610caead232617d02b3b207c26e5fb95a"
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
      "Run time": "1.8 s · including preview",
      "Before bytes": "535592",
      "After bytes": "284656",
      "Clips": "1",
      "Triangles": "10240",
      "Warnings": "4",
      "Helpers": "gltfpack → node → blender",
      "Download": "GLB · 284,656 bytes",
      "SHA-256": "1fc324719b544fe8001bf1f64778175019df255fa93019f252d67548dec5fe86"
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
      "Run time": "0.38 s · including preview",
      "Input triangles": "8064",
      "Output triangles": "8064",
      "Helpers": "assimp",
      "Execution": "Local CPU",
      "Download": "GLB · 146,408 bytes",
      "SHA-256": "d4186dcde66c83218fbefc7937c4a0ef88b5fa5382664087b4a31d70f2e4f471"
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
      "Run time": "0.32 s · including preview",
      "Before bytes": "277613",
      "After bytes": "8401",
      "Input triangles": "8064",
      "Output triangles": "8064",
      "Helpers": "draco_encoder → draco_decoder",
      "Execution": "Local CPU",
      "Download": "DRC · 8,401 bytes",
      "SHA-256": "03583d1099c6ed723dd940154049825b06ec84929ff2cad2a12fe210db84b83f"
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
      "Run time": "0.31 s · including preview",
      "Levels": "10",
      "Bytes": "1049028",
      "Helpers": "ktx",
      "Download": "KTX2 · 1,049,028 bytes",
      "SHA-256": "b2e7842da0c6a4c4b4f1b65075380c4976ea2367e69dcef3970628ec1df24e54"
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
      "Run time": "0.95 s · including preview",
      "Width": "256",
      "Helpers": "oiiotool",
      "Execution": "Local CPU",
      "Download": "PNG · 136,878 bytes",
      "SHA-256": "f9a5991e79e5954f33dbf4a33626a23f3752c1dc90ecf18e98b024580fe47db5"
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
  }
];
