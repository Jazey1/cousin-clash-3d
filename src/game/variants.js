// 10 distinct maps & gameplay sub-modes for EACH of the 6 minigames (60 total!)

export const GAME_VARIANTS = {
  tag: [
    { id: 'tag_plaza', name: 'Emerald Plaza', subMode: 'classic', subLabel: 'Classic Tag', theme: 'classic', sky: 0x38bdf8, accent: 0x4ade80, layout: 'classic' },
    { id: 'tag_virus_lab', name: 'Bio-Lab Outbreak', subMode: 'virus', subLabel: '🦠 Virus Tag (Taggers Grow!)', theme: 'virus', sky: 0x064e3b, accent: 0x22c55e, layout: 'pillars' },
    { id: 'tag_freeze_glacier', name: 'Frostbite Glacier', subMode: 'freeze', subLabel: '🧊 Freeze Tag (Touch to Unfreeze!)', theme: 'glacier', sky: 0x0ea5e9, accent: 0xbae6fd, layout: 'rings' },
    { id: 'tag_potato_volcano', name: 'Volcano Caldera', subMode: 'hotpotato', subLabel: '💣 Hot Potato (Pass the Bomb!)', theme: 'volcano', sky: 0x450a0a, accent: 0xf97316, layout: 'cross' },
    { id: 'tag_cyber_virus', name: 'Neon Cyber-Grid', subMode: 'vampire', subLabel: '🧛 Vampire Tag (Steal 50 Pts & Turbo!)', theme: 'cyber', sky: 0x1e1b4b, accent: 0xa855f7, layout: 'maze' },
    { id: 'tag_candy_classic', name: 'Candy Castle', subMode: 'juggernaut', subLabel: '👹 Giant Juggernaut (2.2x Boss!)', theme: 'candy', sky: 0xf472b6, accent: 0xfef08a, layout: 'classic', juggernaut: true },
    { id: 'tag_desert_freeze', name: 'Desert Pyramids', subMode: 'freeze', subLabel: '🧊 Desert Freeze Tag', theme: 'desert', sky: 0xd97706, accent: 0xfde68a, layout: 'pillars' },
    { id: 'tag_moon_potato', name: 'Moon Base Alpha', subMode: 'hotpotato', subLabel: '💣 Low-G Hot Potato', theme: 'moon', sky: 0x0f172a, accent: 0x94a3b8, layout: 'rings', gravityMult: 0.42 },
    { id: 'tag_bamboo_virus', name: 'Bamboo Maze', subMode: 'virus', subLabel: '🦠 Virus Maze', theme: 'bamboo', sky: 0x14532d, accent: 0x86efac, layout: 'maze' },
    { id: 'tag_sky_fortress', name: 'Sky Fortress', subMode: 'juggernaut', subLabel: '👹 Sky Juggernaut (2.2x Boss!)', theme: 'sky', sky: 0x60a5fa, accent: 0xe0f2fe, layout: 'cross', juggernaut: true }
  ],
  kart: [
    { id: 'kart_hockenheim', name: 'Hockenheimring GP', subMode: 'gp', subLabel: '🏎️ F1 Night GP', theme: 'hockenheim', sky: 0x0b1026, track: 'hockenheim' },
    { id: 'kart_monza', name: 'Monza Speed Temple', subMode: 'turbo_sprint', subLabel: '⚡ Hyper Speed GP', theme: 'monza', sky: 0x172554, track: 'monza', speedMult: 1.25 },
    { id: 'kart_monaco', name: 'Monaco Harbor', subMode: 'chaos_items', subLabel: '🎁 Item Mania (2x Boxes!)', theme: 'monaco', sky: 0x0c4a6e, track: 'monaco' },
    { id: 'kart_rainbow', name: 'Rainbow Skyway', subMode: 'star_frenzy', subLabel: '⭐ Star & Shell Frenzy!', theme: 'rainbow', sky: 0x3b0764, track: 'rainbow' },
    { id: 'kart_volcano', name: 'Volcano Ridge', subMode: 'gp', subLabel: '🌋 Lava Circuit', theme: 'volcano', sky: 0x450a0a, track: 'volcano' },
    { id: 'kart_glacier', name: 'Glacier Driftway', subMode: 'drift_ice', subLabel: '❄️ Slippery Ice Drift!', theme: 'glacier', sky: 0x082f49, track: 'hockenheim', iceFloor: true },
    { id: 'kart_canyon', name: 'Desert Canyon Loop', subMode: 'turbo_sprint', subLabel: '🏜️ Sunset Sprint', theme: 'desert', sky: 0x7c2d12, track: 'monza', speedMult: 1.2 },
    { id: 'kart_tokyo', name: 'Cyber Tokyo Loop', subMode: 'chaos_items', subLabel: '🌃 Neon Item Mania (2x Boxes!)', theme: 'cyber', sky: 0x1e1b4b, track: 'monaco' },
    { id: 'kart_jungle', name: 'Emerald Jungle', subMode: 'star_frenzy', subLabel: '🌟 Jungle Star Frenzy!', theme: 'jungle', sky: 0x064e3b, track: 'volcano' },
    { id: 'kart_oval', name: 'Hyper Oval 500', subMode: 'turbo_sprint', subLabel: '🚀 300MPH Oval', theme: 'oval', sky: 0x0f172a, track: 'oval', speedMult: 1.32 }
  ],
  parkour: [
    { id: 'pk_cloud', name: 'Cloud Nine Classic', subMode: 'classic', subLabel: '🏃 Classic Rush', theme: 'classic', sky: 0x60a5fa },
    { id: 'pk_volcano', name: 'Volcano Ascent', subMode: 'sweeper_chaos', subLabel: '🌋 Fast Sweepers!', theme: 'volcano', sky: 0x7f1d1d, sweeperSpeedMult: 1.75 },
    { id: 'pk_glacier', name: 'Glacier Peaks', subMode: 'classic', subLabel: '❄️ Frost Climb', theme: 'glacier', sky: 0x0284c7 },
    { id: 'pk_cyber', name: 'Cyber Neon Towers', subMode: 'speed_run', subLabel: '⚡ Turbo Parkour', theme: 'cyber', sky: 0x1e1b4b, speedMult: 1.32 },
    { id: 'pk_candy', name: 'Candy Cloud Hop', subMode: 'giant_bounce', subLabel: '🦘 Giant Bounce Hop!', theme: 'candy', sky: 0xf472b6, jumpMult: 1.65 },
    { id: 'pk_moon', name: 'Moon Jump Crater', subMode: 'low_grav', subLabel: '🪐 Lunar Leap', theme: 'moon', sky: 0x0f172a, gravityMult: 0.42 },
    { id: 'pk_temple', name: 'Temple Ruins', subMode: 'sweeper_chaos', subLabel: '🏛️ Trap Gauntlet', theme: 'desert', sky: 0x92400e, sweeperSpeedMult: 1.6 },
    { id: 'pk_rainbow', name: 'Rainbow Roadway', subMode: 'giant_bounce', subLabel: '🌈 Super-Bounce Rainbow!', theme: 'rainbow', sky: 0x7e22ce, jumpMult: 1.65 },
    { id: 'pk_gauntlet', name: 'Sweeper Gauntlet', subMode: 'sweeper_chaos', subLabel: '🔥 2x Sweeper Chaos', theme: 'gauntlet', sky: 0x450a0a, sweeperSpeedMult: 2.0 },
    { id: 'pk_summit', name: 'Hyper Summit Sprint', subMode: 'speed_run', subLabel: '🚀 Hyper Dash', theme: 'summit', sky: 0x0369a1, speedMult: 1.4 }
  ],
  dodgeball: [
    { id: 'db_cyber', name: 'Cyber Octagon', subMode: 'classic', subLabel: '💥 Classic Blaster', theme: 'cyber', sky: 0x161238 },
    { id: 'db_triple', name: 'Laser Grid Arena', subMode: 'triple_mayhem', subLabel: '🌟 Permanent Triple-Shot!', theme: 'laser', sky: 0x312e81 },
    { id: 'db_pinball', name: 'Pinball Dome', subMode: 'ricochet', subLabel: '🎱 5-Bounce Ricochet!', theme: 'pinball', sky: 0x4c1d95 },
    { id: 'db_volcano', name: 'Volcanic Pit', subMode: 'rapid_frenzy', subLabel: '🔥 Rapid-Fire Frenzy!', theme: 'volcano', sky: 0x450a0a },
    { id: 'db_ice', name: 'Ice Rink Stadium', subMode: 'sniper_speed', subLabel: '🎯 Sniper Speed (2x Pts!)', theme: 'glacier', sky: 0x0c4a6e, ballSpeedMult: 1.75 },
    { id: 'db_colosseum', name: 'Neon Colosseum', subMode: 'triple_mayhem', subLabel: '🌟 Triple Mayhem', theme: 'colosseum', sky: 0x581c87 },
    { id: 'db_desert', name: 'Desert Mirage Court', subMode: 'ricochet', subLabel: '🎱 Canyon Ricochet', theme: 'desert', sky: 0x7c2d12 },
    { id: 'db_space', name: 'Space Station Deck', subMode: 'sniper_speed', subLabel: '🚀 Railgun Sniper (2x Pts!)', theme: 'space', sky: 0x0f172a, ballSpeedMult: 1.75 },
    { id: 'db_jungle', name: 'Jungle Temple Court', subMode: 'classic', subLabel: '🌴 Temple Court', theme: 'jungle', sky: 0x064e3b },
    { id: 'db_disco', name: 'Disco Blitz Arena', subMode: 'rapid_frenzy', subLabel: '🪩 Disco Rapid Frenzy!', theme: 'disco', sky: 0x701a75 }
  ],
  hexfall: [
    { id: 'hf_cosmic', name: 'Cosmic Void', subMode: 'classic', subLabel: '⬡ Classic Hex-Fall', theme: 'cosmic', sky: 0x090d1f, fallDelay: 0.65 },
    { id: 'hf_lava', name: 'Lava Pit Crumble', subMode: 'fast_crumble', subLabel: '🌋 Instant Crumble (0.3s)!', theme: 'volcano', sky: 0x450a0a, fallDelay: 0.3 },
    { id: 'hf_lunar', name: 'Lunar Honeycomb', subMode: 'low_grav', subLabel: '🪐 Low-G Float!', theme: 'moon', sky: 0x0f172a, fallDelay: 0.65, gravityMult: 0.45 },
    { id: 'hf_matrix', name: 'Neon Matrix', subMode: 'classic', subLabel: '💚 Cyber Grid', theme: 'matrix', sky: 0x052e16, fallDelay: 0.6 },
    { id: 'hf_glacier', name: 'Glacier Ice-Break', subMode: 'fast_crumble', subLabel: '🧊 Thin Ice (0.35s)!', theme: 'glacier', sky: 0x082f49, fallDelay: 0.35 },
    { id: 'hf_candy', name: 'Candy Hex Tower', subMode: 'bouncy_hex', subLabel: '🦘 Bouncy Hex Survival!', theme: 'candy', sky: 0x831843, fallDelay: 0.65, jumpMult: 1.6 },
    { id: 'hf_sunset', name: 'Sunset Canyon', subMode: 'low_grav', subLabel: '🌅 Low-G Canyon', theme: 'sunset', sky: 0x7c2d12, fallDelay: 0.65, gravityMult: 0.5 },
    { id: 'hf_emerald', name: 'Emerald Canopy', subMode: 'bouncy_hex', subLabel: '🌴 Super-Jump Canopy!', theme: 'jungle', sky: 0x064e3b, fallDelay: 0.6, jumpMult: 1.6 },
    { id: 'hf_hyper', name: 'Hyper-Speed Collapse', subMode: 'fast_crumble', subLabel: '⚡ Hyper Crumble!', theme: 'hyper', sky: 0x3b0764, fallDelay: 0.28, speedMult: 1.3 },
    { id: 'hf_galaxy', name: 'Galaxy Finale', subMode: 'low_grav', subLabel: '🌌 Cosmic Float', theme: 'galaxy', sky: 0x1e1b4b, fallDelay: 0.55, gravityMult: 0.45 }
  ],
  koth: [
    { id: 'koth_citadel', name: 'Sky Citadel', subMode: 'classic', subLabel: '👑 Classic Hill', theme: 'classic', sky: 0x1e1b4b, shiftMs: 12000, pulseMult: 1.0 },
    { id: 'koth_volcano', name: 'Volcano Fortress', subMode: 'mega_knockback', subLabel: '💥 Mega Knockback!', theme: 'volcano', sky: 0x450a0a, shiftMs: 12000, pulseMult: 1.45 },
    { id: 'koth_frost', name: 'Frost Peak', subMode: 'blitz', subLabel: '⚡ 6s Blitz Hills (2x Pts)!', theme: 'glacier', sky: 0x082f49, shiftMs: 6000, pulseMult: 1.05 },
    { id: 'koth_lunar', name: 'Lunar Crater', subMode: 'low_grav', subLabel: '🪐 Low-G Citadel!', theme: 'moon', sky: 0x0f172a, shiftMs: 11000, pulseMult: 1.15, gravityMult: 0.48 },
    { id: 'koth_cyber', name: 'Cyber Spire', subMode: 'giant_king', subLabel: '👑 Giant King (Grow on Hill!)', theme: 'cyber', sky: 0x312e81, shiftMs: 10000, pulseMult: 1.05 },
    { id: 'koth_pyramid', name: 'Golden Pyramid', subMode: 'blitz', subLabel: '🏜️ Rapid Gold Blitz', theme: 'desert', sky: 0x78350f, shiftMs: 6500, pulseMult: 1.05 },
    { id: 'koth_emerald', name: 'Emerald Sanctuary', subMode: 'mega_knockback', subLabel: '💥 Super Yeet Zone!', theme: 'jungle', sky: 0x064e3b, shiftMs: 12000, pulseMult: 1.5 },
    { id: 'koth_sunset', name: 'Sunset Acropolis', subMode: 'giant_king', subLabel: '🏛️ Titan King (Grow on Hill!)', theme: 'sunset', sky: 0x7c2d12, shiftMs: 11000, pulseMult: 1.05 },
    { id: 'koth_neon', name: 'Neon Overlook', subMode: 'blitz', subLabel: '⚡ Turbo Blitz', theme: 'neon', sky: 0x581c87, shiftMs: 6000, pulseMult: 1.1 },
    { id: 'koth_cosmic', name: 'Cosmic Crown', subMode: 'mega_knockback', subLabel: '🌌 Cosmic Launch!', theme: 'cosmic', sky: 0x090d1f, shiftMs: 9000, pulseMult: 1.4, gravityMult: 0.65 }
  ],
  sumo: [
    { id: 'sumo_dojo', name: 'Golden Dojo Ring', subMode: 'classic', subLabel: '🥋 Classic Sumo', theme: 'classic', sky: 0x1e1b4b, pulseMult: 1.0 },
    { id: 'sumo_volcano', name: 'Magma Caldera Ring', subMode: 'mega_knockback', subLabel: '🌋 2x Mega Yeet!', theme: 'volcano', sky: 0x450a0a, pulseMult: 2.0 },
    { id: 'sumo_glacier', name: 'Slippery Ice Ring', subMode: 'ice_ring', subLabel: '🧊 Super Slippery Ice!', theme: 'glacier', sky: 0x082f49, iceFloor: true, pulseMult: 1.2 },
    { id: 'sumo_cyber', name: 'Cyber Synth Ring', subMode: 'fast_shrink', subLabel: '⚡ Rapid Shrink!', theme: 'cyber', sky: 0x1e1b4b, shrinkMult: 1.75, pulseMult: 1.2 },
    { id: 'sumo_candy', name: 'Donut Frosting Ring', subMode: 'bouncy_sumo', subLabel: '🦘 Bouncy Sumo!', theme: 'candy', sky: 0x831843, jumpMult: 1.6, pulseMult: 1.3 },
    { id: 'sumo_desert', name: 'Sandstone Colosseum', subMode: 'classic', subLabel: '🏜️ Heavyweight Clash', theme: 'desert', sky: 0x78350f, pulseMult: 1.4 },
    { id: 'sumo_moon', name: 'Lunar Crater Ring', subMode: 'low_grav', subLabel: '🪐 Low-G Moon Yeet!', theme: 'moon', sky: 0x0f172a, gravityMult: 0.42, pulseMult: 1.5 },
    { id: 'sumo_jungle', name: 'Aztec Temple Ring', subMode: 'fast_shrink', subLabel: '🌴 Shrinking Temple!', theme: 'jungle', sky: 0x064e3b, shrinkMult: 1.6, pulseMult: 1.2 },
    { id: 'sumo_sunset', name: 'Vaporwave Torii', subMode: 'mega_knockback', subLabel: '🌅 Sunset Smash!', theme: 'sunset', sky: 0x7c2d12, pulseMult: 1.9 },
    { id: 'sumo_cosmic', name: 'Galaxy Void Ring', subMode: 'low_grav', subLabel: '🌌 Cosmic Bumper!', theme: 'cosmic', sky: 0x090d1f, gravityMult: 0.5, pulseMult: 1.8 }
  ],
  redlight: [
    { id: 'rl_classic', name: 'Playground Courtyard', subMode: 'classic', subLabel: '🚦 Classic Red Light', theme: 'classic', sky: 0x38bdf8 },
    { id: 'rl_cyber', name: 'Neon Laser Corridor', subMode: 'fast_cycle', subLabel: '⚡ Rapid Light Flips!', theme: 'cyber', sky: 0x1e1b4b, cycleMult: 1.55 },
    { id: 'rl_volcano', name: 'Obsidian Bridge', subMode: 'turbo_sprint', subLabel: '🌋 Turbo Sprint!', theme: 'volcano', sky: 0x450a0a, speedMult: 1.35 },
    { id: 'rl_glacier', name: 'Frozen Runway', subMode: 'ice_brake', subLabel: '🧊 Slippery Ice Stop!', theme: 'glacier', sky: 0x082f49, iceFloor: true },
    { id: 'rl_candy', name: 'Gingerbread Lane', subMode: 'bouncy_run', subLabel: '🦘 Super-Bounce Sprint!', theme: 'candy', sky: 0xf472b6, jumpMult: 1.55 },
    { id: 'rl_desert', name: 'Pharaoh Hall', subMode: 'classic', subLabel: '🏜️ Temple Dash', theme: 'desert', sky: 0xd97706 },
    { id: 'rl_moon', name: 'Lunar Base Runway', subMode: 'low_grav', subLabel: '🪐 Low-G Moon Dash!', theme: 'moon', sky: 0x0f172a, gravityMult: 0.45 },
    { id: 'rl_jungle', name: 'Vine Bridge Run', subMode: 'fast_cycle', subLabel: '🌴 Quick Reflexes!', theme: 'jungle', sky: 0x064e3b, cycleMult: 1.45 },
    { id: 'rl_sunset', name: 'Retro Arcade Strip', subMode: 'turbo_sprint', subLabel: '🌅 Hyper Dash!', theme: 'sunset', sky: 0x7c2d12, speedMult: 1.3 },
    { id: 'rl_cosmic', name: 'Starlight Deck', subMode: 'ice_brake', subLabel: '🌌 Zero-Friction Dash!', theme: 'cosmic', sky: 0x090d1f, iceFloor: true, speedMult: 1.2 }
  ],
  ctf: [
    { id: 'ctf_classic', name: 'Emerald Battleground', subMode: 'classic', subLabel: '🚩 Classic CTF', theme: 'classic', sky: 0x38bdf8 },
    { id: 'ctf_volcano', name: 'Magma Stronghold', subMode: 'turbo_ctf', subLabel: '🌋 Turbo Flag Rush!', theme: 'volcano', sky: 0x450a0a, speedMult: 1.3 },
    { id: 'ctf_glacier', name: 'Frostbite Outpost', subMode: 'ice_ctf', subLabel: '❄️ Slippery Ice CTF!', theme: 'glacier', sky: 0x082f49, iceFloor: true },
    { id: 'ctf_cyber', name: 'Neon Data Fort', subMode: 'turbo_ctf', subLabel: '⚡ Cyber Speed CTF!', theme: 'cyber', sky: 0x1e1b4b, speedMult: 1.25 },
    { id: 'ctf_candy', name: 'Sugar Kingdom', subMode: 'bouncy_ctf', subLabel: '🦘 Super-Jump CTF!', theme: 'candy', sky: 0xf472b6, jumpMult: 1.55 },
    { id: 'ctf_desert', name: 'Dune Fortress', subMode: 'classic', subLabel: '🏜️ Canyon Clash', theme: 'desert', sky: 0xd97706 },
    { id: 'ctf_moon', name: 'Lunar Colony', subMode: 'low_grav', subLabel: '🪐 Low-G Moon CTF!', theme: 'moon', sky: 0x0f172a, gravityMult: 0.45 },
    { id: 'ctf_jungle', name: 'Aztec Citadel', subMode: 'classic', subLabel: '🌴 Jungle Raid', theme: 'jungle', sky: 0x064e3b },
    { id: 'ctf_sunset', name: 'Sunset Canyon', subMode: 'bouncy_ctf', subLabel: '🌅 High-Flying CTF!', theme: 'sunset', sky: 0x7c2d12, jumpMult: 1.5 },
    { id: 'ctf_cosmic', name: 'Starship Deck', subMode: 'low_grav', subLabel: '🌌 Zero-G Space CTF!', theme: 'cosmic', sky: 0x090d1f, gravityMult: 0.42 }
  ],
  soccer: [
    { id: 'soc_classic', name: 'Champions Pitch', subMode: 'classic', subLabel: '⚽ Classic Rocket Soccer', theme: 'classic', sky: 0x38bdf8 },
    { id: 'soc_cyber', name: 'Neon Synth Dome', subMode: 'turbo_ball', subLabel: '⚡ Hyper-Speed Ball!', theme: 'cyber', sky: 0x1e1b4b, speedMult: 1.25 },
    { id: 'soc_volcano', name: 'Magma Stadium', subMode: 'giant_ball', subLabel: '🌋 Power-Shot Pitch!', theme: 'volcano', sky: 0x450a0a },
    { id: 'soc_glacier', name: 'Ice Hockey Rink', subMode: 'ice_pitch', subLabel: '🧊 Slippery Ice Soccer!', theme: 'glacier', sky: 0x082f49, iceFloor: true },
    { id: 'soc_candy', name: 'Bubblegum Arena', subMode: 'bouncy_ball', subLabel: '🍬 Super-Bouncy Ball!', theme: 'candy', sky: 0xf472b6 },
    { id: 'soc_desert', name: 'Desert Bowl', subMode: 'classic', subLabel: '🏜️ Sunset Stadium', theme: 'desert', sky: 0xd97706 },
    { id: 'soc_moon', name: 'Lunar Pitch', subMode: 'low_grav', subLabel: '🪐 Low-G Moon Ball!', theme: 'moon', sky: 0x0f172a, gravityMult: 0.45 },
    { id: 'soc_jungle', name: 'Emerald Field', subMode: 'turbo_ball', subLabel: '🌴 Turbo Jungle Cup', theme: 'jungle', sky: 0x064e3b, speedMult: 1.2 },
    { id: 'soc_sunset', name: 'Vaporwave Arena', subMode: 'classic', subLabel: '🌅 Golden Hour Cup', theme: 'sunset', sky: 0x7c2d12 },
    { id: 'soc_cosmic', name: 'Galaxy Cup', subMode: 'turbo_ball', subLabel: '🌌 Cosmic Super-Cup!', theme: 'cosmic', sky: 0x090d1f, speedMult: 1.3 }
  ],
  lavatower: [
    { id: 'lt_volcano', name: 'Magma Spire', subMode: 'classic', subLabel: '🌋 Classic Lava Climb', theme: 'volcano', sky: 0x450a0a },
    { id: 'lt_glacier', name: 'Frostbite Spire', subMode: 'fast_lava', subLabel: '❄️ Fast Rising Freeze!', theme: 'glacier', sky: 0x082f49, lavaMult: 1.45 },
    { id: 'lt_cyber', name: 'Neon Firewall', subMode: 'turbo_climb', subLabel: '⚡ Turbo Firewall!', theme: 'cyber', sky: 0x1e1b4b, speedMult: 1.25 },
    { id: 'lt_candy', name: 'Syrup Tower', subMode: 'super_bounce', subLabel: '🦘 Super-Jump Spire!', theme: 'candy', sky: 0xf472b6, jumpMult: 1.4 },
    { id: 'lt_desert', name: 'Sandstorm Obelisk', subMode: 'classic', subLabel: '🏜️ Pyramid Ascent', theme: 'desert', sky: 0x92400e },
    { id: 'lt_moon', name: 'Lunar Rocket Tower', subMode: 'low_grav', subLabel: '🪐 Low-G Moon Climb!', theme: 'moon', sky: 0x0f172a, gravityMult: 0.48 },
    { id: 'lt_jungle', name: 'Canopy Treehouse', subMode: 'super_bounce', subLabel: '🌴 Bouncy Vine Climb!', theme: 'jungle', sky: 0x064e3b, jumpMult: 1.35 },
    { id: 'lt_sunset', name: 'Inferno Skyscraper', subMode: 'fast_lava', subLabel: '🔥 1.5x Fast Lava!', theme: 'sunset', sky: 0x7c2d12, lavaMult: 1.5 },
    { id: 'lt_classic', name: 'Cloudcastle Spire', subMode: 'classic', subLabel: '☁️ Sky Spire', theme: 'classic', sky: 0x60a5fa },
    { id: 'lt_cosmic', name: 'Nebula Tower', subMode: 'low_grav', subLabel: '🌌 Cosmic Leap!', theme: 'cosmic', sky: 0x090d1f, gravityMult: 0.45 }
  ],
  bossfight: [
    { id: 'bf_cyber', name: 'Cyber Mech Core', subMode: 'classic', subLabel: '🎯 Co-op Mega-Bot!', theme: 'cyber', sky: 0x1e1b4b },
    { id: 'bf_volcano', name: 'Obsidian Forge', subMode: 'enraged', subLabel: '🌋 Fast Laser Boss!', theme: 'volcano', sky: 0x450a0a, bossSpeedMult: 1.4 },
    { id: 'bf_glacier', name: 'Cryo Reactor', subMode: 'triple_coop', subLabel: '❄️ Permanent Triple-Shot!', theme: 'glacier', sky: 0x082f49 },
    { id: 'bf_candy', name: 'Gumball Golem', subMode: 'bouncy_boss', subLabel: '🦘 Super-Jump Boss!', theme: 'candy', sky: 0x831843, jumpMult: 1.5 },
    { id: 'bf_desert', name: 'Pharaoh Titan', subMode: 'classic', subLabel: '🏜️ Sand Colossus', theme: 'desert', sky: 0x78350f },
    { id: 'bf_moon', name: 'Lunar Dreadnought', subMode: 'low_grav', subLabel: '🪐 Low-G Boss Raid!', theme: 'moon', sky: 0x0f172a, gravityMult: 0.45 },
    { id: 'bf_jungle', name: 'Temple Guardian', subMode: 'triple_coop', subLabel: '🌴 Triple-Blaster Raid!', theme: 'jungle', sky: 0x064e3b },
    { id: 'bf_sunset', name: 'Mecha Colosseum', subMode: 'enraged', subLabel: '🌅 Enraged Titan!', theme: 'sunset', sky: 0x7c2d12, bossSpeedMult: 1.35 },
    { id: 'bf_classic', name: 'Arena Overlord', subMode: 'classic', subLabel: '🤖 Classic Boss Raid', theme: 'classic', sky: 0x312e81 },
    { id: 'bf_cosmic', name: 'Galactic Emperor', subMode: 'enraged', subLabel: '🌌 Ultimate Boss!', theme: 'cosmic', sky: 0x090d1f, bossSpeedMult: 1.5 }
  ]
};

export function getVariant(minigameId, variantId) {
  const list = GAME_VARIANTS[minigameId] || [];
  if (!list.length) return null;
  if (variantId && variantId !== 'random') {
    const found = list.find((v) => v.id === variantId);
    if (found) return found;
  }
  return list[Math.floor(Math.random() * list.length)];
}

// Distinct Kart Circuit Waypoint Presets (Hockenheimring, Monza, Monaco, Rainbow, Volcano, Hyper Oval)
export const KART_CIRCUITS = {
  hockenheim: [
    { x: 0, z: 80 }, { x: 56, z: 80 }, { x: 96, z: 58 }, { x: 94, z: 16 },
    { x: 108, z: -28 }, { x: 92, z: -84 }, { x: 42, z: -124 }, { x: -12, z: -136 },
    { x: -34, z: -102 }, { x: -14, z: -58 }, { x: -46, z: -30 }, { x: -86, z: -48 },
    { x: -104, z: -12 }, { x: -74, z: 22 }, { x: -94, z: 62 }, { x: -52, z: 80 }
  ],
  monza: [
    { x: 0, z: 88 }, { x: 86, z: 88 }, { x: 112, z: 66 }, { x: 88, z: 36 },
    { x: 112, z: -14 }, { x: 102, z: -78 }, { x: 52, z: -108 }, { x: -38, z: -108 },
    { x: -96, z: -86 }, { x: -108, z: -32 }, { x: -82, z: 14 }, { x: -104, z: 62 },
    { x: -64, z: 88 }
  ],
  monaco: [
    { x: 0, z: 76 }, { x: 54, z: 76 }, { x: 84, z: 48 }, { x: 56, z: 18 },
    { x: 92, z: -14 }, { x: 76, z: -64 }, { x: 34, z: -92 }, { x: -6, z: -66 },
    { x: -42, z: -98 }, { x: -88, z: -72 }, { x: -72, z: -26 }, { x: -102, z: 12 },
    { x: -80, z: 58 }, { x: -42, z: 76 }
  ],
  rainbow: [
    { x: 0, z: 90 }, { x: 64, z: 84 }, { x: 110, z: 34 }, { x: 80, z: -22 },
    { x: 108, z: -78 }, { x: 52, z: -116 }, { x: 0, z: -86 }, { x: -52, z: -116 },
    { x: -108, z: -78 }, { x: -80, z: -22 }, { x: -110, z: 34 }, { x: -64, z: 84 }
  ],
  volcano: [
    { x: 0, z: 82 }, { x: 68, z: 76 }, { x: 106, z: 22 }, { x: 88, z: -48 },
    { x: 42, z: -96 }, { x: 0, z: -124 }, { x: -48, z: -96 }, { x: -94, z: -44 },
    { x: -102, z: 26 }, { x: -62, z: 78 }
  ],
  oval: [
    { x: 0, z: 78 }, { x: 76, z: 78 }, { x: 118, z: 46 }, { x: 118, z: -46 },
    { x: 76, z: -78 }, { x: 0, z: -78 }, { x: -76, z: -78 }, { x: -118, z: -46 },
    { x: -118, z: 46 }, { x: -76, z: 78 }
  ]
};
