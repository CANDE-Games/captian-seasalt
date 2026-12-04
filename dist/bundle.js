(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-gwz4Xg/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-gwz4Xg/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser3 = __toESM(require_phaser_global_shim());

  // src/scenes/BootScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/islands.ts
  var ISLANDS = [
    {
      id: 1,
      islandName: "Starlight Cove",
      weatherName: "Starlit Night",
      weatherType: "starlight",
      weatherHint: "Twinkling fireflies & golden starlight",
      skyTintHex: 727626,
      skyTintAlpha: 0.28,
      textureKey: "island_01"
    },
    {
      id: 2,
      islandName: "Gentle Stream Bay",
      weatherName: "Sunny Sparkles",
      weatherType: "sunbeams",
      weatherHint: "Warm sunny breeze & drifting sparkles",
      skyTintHex: 16774056,
      skyTintAlpha: 0.1,
      textureKey: "island_02"
    },
    {
      id: 3,
      islandName: "Rainyspout Reef",
      weatherName: "Tropical Shower",
      weatherType: "rain",
      weatherHint: "Teal rainclouds & gentle island rain",
      skyTintHex: 2375787,
      skyTintAlpha: 0.22,
      textureKey: "island_03"
    },
    {
      id: 4,
      islandName: "Meadow Isle",
      weatherName: "Dandelion Breeze",
      weatherType: "dandelion",
      weatherHint: "Bright sunshine & drifting dandelion puffs",
      skyTintHex: 16775369,
      skyTintAlpha: 0.08,
      textureKey: "island_04"
    },
    {
      id: 5,
      islandName: "Barnyard Atoll",
      weatherName: "Golden Sunbeams",
      weatherType: "golden_sun",
      weatherHint: "Warm golden afternoon sunbeams",
      skyTintHex: 16757575,
      skyTintAlpha: 0.14,
      textureKey: "island_05"
    },
    {
      id: 6,
      islandName: "Archway Harbor",
      weatherName: "Harbor Mist",
      weatherType: "mist_drizzle",
      weatherHint: "Soft harbor fog & gentle drizzle",
      skyTintHex: 6061209,
      skyTintAlpha: 0.22,
      textureKey: "island_06"
    },
    {
      id: 7,
      islandName: "Walltop Key",
      weatherName: "Autumn Gusts",
      weatherType: "autumn_leaves",
      weatherHint: "Swirling autumn leaves & brisk sea breeze",
      skyTintHex: 14253366,
      skyTintAlpha: 0.14,
      textureKey: "island_07"
    },
    {
      id: 8,
      islandName: "Woolly Highland",
      weatherName: "Highland Winds",
      weatherType: "wind_wool",
      weatherHint: "Swirling gusts & floating wool puffs",
      skyTintHex: 9418966,
      skyTintAlpha: 0.14,
      textureKey: "island_08"
    },
    {
      id: 9,
      islandName: "Cobblestone Port",
      weatherName: "Bright Fair Skies",
      weatherType: "puffy_clouds",
      weatherHint: "Crisp sunshine & drifting puffy clouds",
      skyTintHex: 11462399,
      skyTintAlpha: 0.08,
      textureKey: "island_09"
    },
    {
      id: 10,
      islandName: "Crown Hill Island",
      weatherName: "Rainbow Mist",
      weatherType: "rainbow_mist",
      weatherHint: "Shimmering rainbow mist & festive sparkle",
      skyTintHex: 12753407,
      skyTintAlpha: 0.14,
      textureKey: "island_10"
    }
  ];

  // src/scenes/BootScene.ts
  var BootScene = class extends import_phaser.default.Scene {
    fontsReady = false;
    assetsReady = false;
    constructor() {
      super({ key: "BootScene" });
    }
    preload() {
      const { width, height } = this.scale;
      const bg = this.add.rectangle(width / 2, height / 2, width, height, 872316);
      const barBg = this.add.rectangle(width / 2, height / 2 + 24, Math.min(340, width * 0.7), 22, 470343).setStrokeStyle(3, 16765286);
      const barFill = this.add.rectangle(
        width / 2 - barBg.width / 2 + 4,
        height / 2 + 24,
        0,
        14,
        16765286
      ).setOrigin(0, 0.5);
      const label = this.add.text(width / 2, height / 2 - 18, "Hoisting the Sails...", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "26px",
        color: "#fff6d6",
        stroke: "#072d47",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.load.on("progress", (val) => {
        barFill.width = Math.max(4, (barBg.width - 8) * val);
      });
      this.load.on("complete", () => {
        bg.destroy();
        barBg.destroy();
        barFill.destroy();
        label.destroy();
      });
      this.load.image("ocean_tile", "assets/sprites/ocean_tile.png");
      this.load.image("title_backdrop", "assets/backgrounds/title_backdrop.png");
      this.load.image("pirate_ship", "assets/sprites/pirate_ship.png");
      this.load.spritesheet("pirate_ship_sail", "assets/sprites/pirate_ship_sail_8x4.png", {
        frameWidth: 512,
        frameHeight: 512,
        endFrame: 27
      });
      this.load.spritesheet("captain_portraits", "assets/sprites/captain_portraits_4x1.png", {
        frameWidth: 512,
        frameHeight: 512,
        endFrame: 3
      });
      for (const island of ISLANDS) {
        this.load.image(island.textureKey, `assets/sprites/${island.textureKey}.png`);
      }
      this.load.audio("sea_shanty_bgm", "assets/audio/sea_shanty_bgm.wav");
      this.load.audio("ui_click", "assets/audio/ui_click.wav");
      this.load.audio("crew_cheer", "assets/audio/crew_cheer.wav");
      this.load.audio("sail_splash", "assets/audio/sail_splash.wav");
      this.load.audio("oops", "assets/audio/oops.wav");
      this.load.audio("victory_fanfare", "assets/audio/victory_fanfare.wav");
    }
    create() {
      this.assetsReady = true;
      if (!this.anims.exists("ship_sail_loop")) {
        this.anims.create({
          key: "ship_sail_loop",
          frames: this.anims.generateFrameNumbers("pirate_ship_sail", { start: 0, end: 27 }),
          frameRate: 10,
          repeat: -1
        });
      }
      const startNext = () => {
        if (!this.fontsReady && !this.assetsReady) return;
        this.scene.start("VoyageScene", { autoStart: false });
      };
      if (document.fonts && document.fonts.ready) {
        Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 600))
        ]).then(() => {
          this.fontsReady = true;
          startNext();
        });
      } else {
        this.fontsReady = true;
        startNext();
      }
    }
  };

  // src/scenes/VoyageScene.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/data/nurseryRhymes.ts
  function n(note, beats) {
    return { note, beats };
  }
  var NURSERY_RHYMES = [
    {
      id: "twinkle_twinkle",
      title: "Twinkle, Twinkle, Little Star",
      tempoBpm: 112,
      melody: [
        n("C5", 1),
        n("C5", 1),
        n("G5", 1),
        n("G5", 1),
        n("A5", 1),
        n("A5", 1),
        n("G5", 2),
        n("F5", 1),
        n("F5", 1),
        n("E5", 1),
        n("E5", 1),
        n("D5", 1),
        n("D5", 1),
        n("C5", 2)
      ]
    },
    {
      id: "row_row_row",
      title: "Row, Row, Row Your Boat",
      tempoBpm: 132,
      melody: [
        n("C5", 1.5),
        n("C5", 1.5),
        n("C5", 1),
        n("D5", 0.5),
        n("E5", 1.5),
        n("E5", 1),
        n("D5", 0.5),
        n("E5", 1),
        n("F5", 0.5),
        n("G5", 2.5),
        n("C6", 0.5),
        n("C6", 0.5),
        n("C6", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("E5", 0.5),
        n("E5", 0.5),
        n("E5", 0.5),
        n("C5", 0.5),
        n("C5", 0.5),
        n("C5", 0.5),
        n("G5", 1),
        n("F5", 0.5),
        n("E5", 1),
        n("D5", 0.5),
        n("C5", 2)
      ]
    },
    {
      id: "itsy_bitsy_spider",
      title: "Itsy Bitsy Spider",
      tempoBpm: 138,
      melody: [
        n("D5", 0.5),
        n("G5", 1),
        n("G5", 0.5),
        n("G5", 1),
        n("A5", 0.5),
        n("B5", 1.5),
        n("B5", 1),
        n("B5", 0.5),
        n("A5", 1),
        n("G5", 0.5),
        n("A5", 1),
        n("B5", 0.5),
        n("G5", 2),
        n("B5", 1.5),
        n("B5", 1),
        n("C6", 0.5),
        n("D6", 1.5),
        n("D6", 1.5),
        n("C6", 1),
        n("B5", 0.5),
        n("C6", 1),
        n("D6", 0.5),
        n("B5", 2)
      ]
    },
    {
      id: "mary_had_a_little_lamb",
      title: "Mary Had a Little Lamb",
      tempoBpm: 120,
      melody: [
        n("E5", 1),
        n("D5", 1),
        n("C5", 1),
        n("D5", 1),
        n("E5", 1),
        n("E5", 1),
        n("E5", 2),
        n("D5", 1),
        n("D5", 1),
        n("D5", 2),
        n("E5", 1),
        n("G5", 1),
        n("G5", 2),
        n("E5", 1),
        n("D5", 1),
        n("C5", 1),
        n("D5", 1),
        n("E5", 1),
        n("E5", 1),
        n("E5", 1),
        n("E5", 1),
        n("D5", 1),
        n("D5", 1),
        n("E5", 1),
        n("D5", 1),
        n("C5", 2.5)
      ]
    },
    {
      id: "old_macdonald",
      title: "Old MacDonald Had a Farm",
      tempoBpm: 124,
      melody: [
        n("G5", 1),
        n("G5", 1),
        n("G5", 1),
        n("D5", 1),
        n("E5", 1),
        n("E5", 1),
        n("D5", 2),
        n("B5", 1),
        n("B5", 1),
        n("A5", 1),
        n("A5", 1),
        n("G5", 2.5),
        n("D5", 0.5),
        n("G5", 1),
        n("G5", 1),
        n("G5", 1),
        n("D5", 1),
        n("E5", 1),
        n("E5", 1),
        n("D5", 2),
        n("B5", 1),
        n("B5", 1),
        n("A5", 1),
        n("A5", 1),
        n("G5", 2.5)
      ]
    },
    {
      id: "london_bridge",
      title: "London Bridge Is Falling Down",
      tempoBpm: 120,
      melody: [
        n("G5", 1.5),
        n("A5", 0.5),
        n("G5", 1),
        n("F5", 1),
        n("E5", 1),
        n("F5", 1),
        n("G5", 2),
        n("D5", 1),
        n("E5", 1),
        n("F5", 2),
        n("E5", 1),
        n("F5", 1),
        n("G5", 2),
        n("G5", 1.5),
        n("A5", 0.5),
        n("G5", 1),
        n("F5", 1),
        n("E5", 1),
        n("F5", 1),
        n("G5", 2),
        n("D5", 2),
        n("G5", 2),
        n("E5", 1),
        n("C5", 2.5)
      ]
    },
    {
      id: "humpty_dumpty",
      title: "Humpty Dumpty",
      tempoBpm: 132,
      melody: [
        n("E5", 1),
        n("G5", 0.5),
        n("F5", 1),
        n("A5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("B5", 0.5),
        n("C6", 1.5),
        n("E5", 1),
        n("G5", 0.5),
        n("F5", 1),
        n("A5", 0.5),
        n("G5", 1),
        n("E5", 0.5),
        n("D5", 1.5),
        n("E5", 0.5),
        n("E5", 0.5),
        n("G5", 0.5),
        n("F5", 1),
        n("D5", 0.5),
        n("E5", 0.5),
        n("E5", 0.5),
        n("G5", 0.5),
        n("F5", 1),
        n("D5", 0.5),
        n("E5", 0.5),
        n("F5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("B5", 0.5),
        n("C6", 0.5),
        n("A5", 1),
        n("D5", 0.5),
        n("C5", 2)
      ]
    },
    {
      id: "baa_baa_black_sheep",
      title: "Baa, Baa, Black Sheep",
      tempoBpm: 114,
      melody: [
        n("C5", 1),
        n("C5", 1),
        n("G5", 1),
        n("G5", 1),
        n("A5", 0.5),
        n("B5", 0.5),
        n("C6", 0.5),
        n("A5", 0.5),
        n("G5", 2),
        n("F5", 1),
        n("F5", 1),
        n("E5", 1),
        n("E5", 1),
        n("D5", 0.5),
        n("D5", 0.5),
        n("D5", 0.5),
        n("D5", 0.5),
        n("C5", 2)
      ]
    },
    {
      id: "wheels_on_the_bus",
      title: "The Wheels on the Bus",
      tempoBpm: 126,
      melody: [
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("A5", 1),
        n("C6", 1),
        n("A5", 1),
        n("F5", 2),
        n("G5", 1),
        n("E5", 1),
        n("C5", 2),
        n("C6", 1),
        n("A5", 1),
        n("F5", 2)
      ]
    },
    {
      id: "jack_and_jill",
      title: "Jack and Jill",
      tempoBpm: 126,
      melody: [
        n("G5", 0.5),
        n("E5", 1),
        n("E5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("G5", 1),
        n("A5", 0.5),
        n("B5", 1.5),
        n("C6", 1),
        n("G5", 0.5),
        n("A5", 1),
        n("B5", 0.5),
        n("C6", 2),
        n("C6", 1),
        n("B5", 0.5),
        n("A5", 1),
        n("G5", 0.5),
        n("F5", 1),
        n("E5", 0.5),
        n("D5", 1.5),
        n("G5", 1),
        n("E5", 0.5),
        n("D5", 1),
        n("C5", 2)
      ]
    },
    {
      id: "are_you_sleeping",
      title: "Are You Sleeping? (Brother John)",
      tempoBpm: 116,
      melody: [
        n("C5", 1),
        n("D5", 1),
        n("E5", 1),
        n("C5", 1),
        n("C5", 1),
        n("D5", 1),
        n("E5", 1),
        n("C5", 1),
        n("E5", 1),
        n("F5", 1),
        n("G5", 2),
        n("E5", 1),
        n("F5", 1),
        n("G5", 2),
        n("G5", 0.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("F5", 0.5),
        n("E5", 1),
        n("C5", 1),
        n("G5", 0.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("F5", 0.5),
        n("E5", 1),
        n("C5", 1),
        n("C5", 1),
        n("G4", 1),
        n("C5", 2),
        n("C5", 1),
        n("G4", 1),
        n("C5", 2)
      ]
    },
    {
      id: "three_blind_mice",
      title: "Three Blind Mice",
      tempoBpm: 124,
      melody: [
        n("E5", 1.5),
        n("D5", 1.5),
        n("C5", 2.5),
        n("REST", 0.5),
        n("E5", 1.5),
        n("D5", 1.5),
        n("C5", 2.5),
        n("REST", 0.5),
        n("G5", 1.5),
        n("F5", 1),
        n("F5", 0.5),
        n("E5", 2.5),
        n("REST", 0.5),
        n("G5", 1.5),
        n("F5", 1),
        n("F5", 0.5),
        n("E5", 2.5),
        n("REST", 0.5),
        n("G5", 0.5),
        n("C6", 1),
        n("C6", 0.5),
        n("C6", 1),
        n("B5", 0.5),
        n("A5", 0.5),
        n("B5", 0.5),
        n("C6", 1),
        n("G5", 0.5),
        n("G5", 1.5),
        n("E5", 1.5),
        n("D5", 1.5),
        n("C5", 2.5)
      ]
    },
    {
      id: "hickory_dickory_dock",
      title: "Hickory Dickory Dock",
      tempoBpm: 132,
      melody: [
        n("E5", 0.5),
        n("F5", 0.5),
        n("G5", 0.5),
        n("E5", 0.5),
        n("D5", 0.5),
        n("C5", 0.5),
        n("D5", 2.5),
        n("D5", 0.5),
        n("E5", 1),
        n("F5", 0.5),
        n("G5", 1),
        n("A5", 0.5),
        n("G5", 2.5),
        n("G5", 0.5),
        n("C6", 1),
        n("G5", 0.5),
        n("A5", 2),
        n("G5", 0.5),
        n("F5", 1),
        n("E5", 0.5),
        n("D5", 2),
        n("E5", 0.5),
        n("F5", 0.5),
        n("G5", 0.5),
        n("E5", 0.5),
        n("D5", 0.5),
        n("C5", 0.5),
        n("D5", 1.5),
        n("E5", 1.5),
        n("C5", 2.5)
      ]
    },
    {
      id: "ring_around_the_rosie",
      title: "Ring Around the Rosie",
      tempoBpm: 126,
      melody: [
        n("G5", 1),
        n("G5", 0.5),
        n("E5", 1),
        n("A5", 0.5),
        n("G5", 1.5),
        n("E5", 1.5),
        n("G5", 1),
        n("G5", 0.5),
        n("E5", 1),
        n("A5", 0.5),
        n("G5", 1.5),
        n("E5", 1.5),
        n("G5", 1.5),
        n("E5", 1.5),
        n("G5", 1.5),
        n("E5", 1.5),
        n("G5", 1),
        n("G5", 0.5),
        n("E5", 1.5),
        n("C5", 2.5)
      ]
    },
    {
      id: "pop_goes_the_weasel",
      title: "Pop Goes the Weasel",
      tempoBpm: 138,
      melody: [
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("G5", 1),
        n("G5", 0.5),
        n("A5", 0.5),
        n("C6", 0.5),
        n("A5", 0.5),
        n("F5", 1),
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("G5", 1),
        n("G5", 0.5),
        n("A5", 1.5),
        n("F5", 1),
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("G5", 1),
        n("G5", 0.5),
        n("A5", 0.5),
        n("C6", 0.5),
        n("A5", 0.5),
        n("F5", 1.5),
        n("D6", 1),
        n("REST", 0.5),
        n("G5", 1),
        n("Bb5", 0.5),
        n("A5", 1.5),
        n("F5", 2)
      ]
    },
    {
      id: "if_youre_happy",
      title: "If You're Happy and You Know It",
      tempoBpm: 128,
      melody: [
        n("C5", 0.5),
        n("C5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("E5", 0.5),
        n("F5", 0.5),
        n("G5", 1),
        n("REST", 1.5),
        n("C5", 0.5),
        n("C5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("F5", 0.5),
        n("G5", 0.5),
        n("A5", 1),
        n("REST", 1.5),
        n("A5", 0.5),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("Bb5", 0.5),
        n("Bb5", 0.5),
        n("Bb5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("Bb5", 0.5),
        n("Bb5", 0.5),
        n("A5", 0.5),
        n("A5", 0.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("F5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("E5", 0.5),
        n("C5", 0.5),
        n("E5", 0.5),
        n("F5", 2)
      ]
    },
    {
      id: "bingo",
      title: "Bingo",
      tempoBpm: 124,
      melody: [
        n("D5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("D5", 0.5),
        n("E5", 0.5),
        n("E5", 0.5),
        n("D5", 0.5),
        n("D5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("A5", 0.5),
        n("B5", 1),
        n("G5", 0.5),
        n("REST", 0.5),
        n("B5", 1),
        n("B5", 1),
        n("C6", 0.5),
        n("C6", 0.5),
        n("C6", 1),
        n("A5", 1),
        n("A5", 1),
        n("B5", 0.5),
        n("B5", 0.5),
        n("B5", 1),
        n("G5", 1),
        n("G5", 1),
        n("A5", 0.5),
        n("A5", 0.5),
        n("F#5", 1),
        n("D5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("F#5", 0.5),
        n("D5", 0.5),
        n("G5", 2)
      ]
    },
    {
      id: "muffin_man",
      title: "The Muffin Man",
      tempoBpm: 124,
      melody: [
        n("C5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("F5", 0.5),
        n("G5", 1),
        n("E5", 0.5),
        n("F5", 0.5),
        n("G5", 0.5),
        n("C5", 1),
        n("F5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("F5", 1),
        n("C5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("F5", 0.5),
        n("G5", 1),
        n("A5", 0.5),
        n("G5", 0.5),
        n("F5", 0.5),
        n("E5", 0.5),
        n("G5", 0.5),
        n("F5", 2)
      ]
    },
    {
      id: "skip_to_my_lou",
      title: "Skip to My Lou",
      tempoBpm: 128,
      melody: [
        n("A5", 1),
        n("F5", 1),
        n("A5", 0.5),
        n("F5", 0.5),
        n("A5", 0.5),
        n("F5", 0.5),
        n("G5", 1),
        n("E5", 1),
        n("G5", 0.5),
        n("E5", 0.5),
        n("G5", 0.5),
        n("E5", 0.5),
        n("A5", 1),
        n("F5", 1),
        n("A5", 0.5),
        n("F5", 0.5),
        n("A5", 0.5),
        n("F5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("F5", 2)
      ]
    },
    {
      id: "this_old_man",
      title: "This Old Man",
      tempoBpm: 124,
      melody: [
        n("G5", 1),
        n("E5", 1),
        n("G5", 2),
        n("G5", 1),
        n("E5", 1),
        n("G5", 2),
        n("A5", 1),
        n("G5", 1),
        n("F5", 1),
        n("E5", 1),
        n("D5", 1),
        n("E5", 1),
        n("F5", 2),
        n("E5", 0.5),
        n("F5", 0.5),
        n("G5", 1),
        n("C5", 1),
        n("C5", 1),
        n("C5", 0.5),
        n("D5", 0.5),
        n("E5", 0.5),
        n("F5", 0.5),
        n("G5", 2),
        n("G5", 0.5),
        n("D5", 0.5),
        n("D5", 0.5),
        n("F5", 0.5),
        n("E5", 1),
        n("D5", 1),
        n("C5", 2)
      ]
    },
    {
      id: "im_a_little_teapot",
      title: "I'm a Little Teapot",
      tempoBpm: 122,
      melody: [
        n("C5", 0.5),
        n("D5", 0.5),
        n("E5", 0.5),
        n("F5", 0.5),
        n("G5", 1),
        n("C6", 1),
        n("A5", 1),
        n("C6", 1),
        n("G5", 2),
        n("F5", 0.5),
        n("F5", 0.5),
        n("F5", 1),
        n("E5", 1),
        n("E5", 1),
        n("D5", 0.5),
        n("D5", 0.5),
        n("D5", 1),
        n("G5", 2),
        n("C5", 0.5),
        n("D5", 0.5),
        n("E5", 0.5),
        n("F5", 0.5),
        n("G5", 1),
        n("C6", 1),
        n("A5", 1),
        n("C6", 1),
        n("G5", 2),
        n("C6", 1),
        n("A5", 0.5),
        n("C6", 0.5),
        n("G5", 1),
        n("E5", 1),
        n("F5", 1),
        n("D5", 1),
        n("C5", 2)
      ]
    },
    {
      id: "mulberry_bush",
      title: "Here We Go Round the Mulberry Bush",
      tempoBpm: 136,
      melody: [
        n("G5", 1),
        n("G5", 0.5),
        n("G5", 1),
        n("G5", 0.5),
        n("G5", 0.5),
        n("B5", 0.5),
        n("D6", 0.5),
        n("B5", 1),
        n("G5", 0.5),
        n("A5", 1),
        n("F#5", 0.5),
        n("D5", 1.5),
        n("A5", 1),
        n("F#5", 0.5),
        n("D5", 1.5),
        n("G5", 1),
        n("G5", 0.5),
        n("G5", 1),
        n("G5", 0.5),
        n("G5", 0.5),
        n("B5", 0.5),
        n("D6", 0.5),
        n("B5", 1),
        n("G5", 0.5),
        n("A5", 1),
        n("F#5", 0.5),
        n("D5", 0.5),
        n("E5", 0.5),
        n("F#5", 0.5),
        n("G5", 2.5)
      ]
    },
    {
      id: "farmer_in_the_dell",
      title: "The Farmer in the Dell",
      tempoBpm: 128,
      melody: [
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("F5", 2.5),
        n("C5", 0.5),
        n("G5", 1),
        n("G5", 0.5),
        n("G5", 1),
        n("G5", 0.5),
        n("G5", 2.5),
        n("F5", 0.5),
        n("A5", 1.5),
        n("A5", 1.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("F5", 0.5),
        n("G5", 1.5),
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("G5", 1),
        n("E5", 0.5),
        n("F5", 2.5)
      ]
    },
    {
      id: "hot_cross_buns",
      title: "Hot Cross Buns",
      tempoBpm: 108,
      melody: [
        n("E5", 1),
        n("D5", 1),
        n("C5", 2),
        n("E5", 1),
        n("D5", 1),
        n("C5", 2),
        n("C5", 0.5),
        n("C5", 0.5),
        n("C5", 0.5),
        n("C5", 0.5),
        n("D5", 0.5),
        n("D5", 0.5),
        n("D5", 0.5),
        n("D5", 0.5),
        n("E5", 1),
        n("D5", 1),
        n("C5", 2)
      ]
    },
    {
      id: "ten_green_bottles",
      title: "Ten Green Bottles",
      tempoBpm: 126,
      melody: [
        n("C5", 1),
        n("C5", 1),
        n("C5", 0.5),
        n("D5", 0.5),
        n("E5", 1),
        n("E5", 0.5),
        n("E5", 0.5),
        n("D5", 0.5),
        n("D5", 0.5),
        n("C5", 2),
        n("C5", 1),
        n("C5", 1),
        n("C5", 0.5),
        n("D5", 0.5),
        n("E5", 1),
        n("E5", 0.5),
        n("E5", 0.5),
        n("D5", 0.5),
        n("D5", 0.5),
        n("C5", 2),
        n("E5", 0.5),
        n("F5", 0.5),
        n("G5", 1),
        n("G5", 1),
        n("G5", 1),
        n("F5", 0.5),
        n("E5", 0.5),
        n("D5", 1),
        n("D5", 1),
        n("D5", 1),
        n("E5", 0.5),
        n("F5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("F5", 0.5),
        n("E5", 0.5),
        n("D5", 1),
        n("G5", 0.5),
        n("G5", 0.5),
        n("F5", 0.5),
        n("D5", 0.5),
        n("C5", 2)
      ]
    },
    {
      id: "a_tisket_a_tasket",
      title: "A-Tisket, A-Tasket",
      tempoBpm: 124,
      melody: [
        n("E5", 0.5),
        n("G5", 1),
        n("E5", 1),
        n("E5", 0.5),
        n("G5", 1),
        n("E5", 1),
        n("E5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("E5", 1),
        n("E5", 0.5),
        n("E5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("E5", 1),
        n("D5", 1),
        n("D5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("E5", 1),
        n("D5", 1),
        n("C5", 2)
      ]
    },
    {
      id: "rain_rain_go_away",
      title: "Rain, Rain, Go Away",
      tempoBpm: 114,
      melody: [
        n("G5", 1),
        n("E5", 1),
        n("G5", 0.5),
        n("G5", 0.5),
        n("E5", 1),
        n("G5", 0.5),
        n("G5", 0.5),
        n("E5", 0.5),
        n("A5", 0.5),
        n("G5", 1),
        n("E5", 1),
        n("G5", 1),
        n("E5", 1),
        n("G5", 0.5),
        n("G5", 0.5),
        n("E5", 1),
        n("G5", 0.5),
        n("G5", 0.5),
        n("E5", 0.5),
        n("D5", 0.5),
        n("C5", 2)
      ]
    },
    {
      id: "londons_burning",
      title: "London's Burning",
      tempoBpm: 116,
      melody: [
        n("C5", 0.5),
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 1),
        n("C5", 0.5),
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 1),
        n("G5", 0.5),
        n("G5", 0.5),
        n("A5", 1),
        n("A5", 1),
        n("G5", 0.5),
        n("G5", 0.5),
        n("A5", 1),
        n("A5", 1),
        n("C6", 1.5),
        n("C6", 1.5),
        n("C6", 1.5),
        n("C6", 1.5),
        n("C6", 0.5),
        n("Bb5", 0.5),
        n("A5", 1),
        n("G5", 1),
        n("C6", 0.5),
        n("Bb5", 0.5),
        n("A5", 1),
        n("F5", 2)
      ]
    },
    {
      id: "oranges_and_lemons",
      title: "Oranges and Lemons",
      tempoBpm: 132,
      melody: [
        n("G5", 1),
        n("E5", 1),
        n("G5", 1),
        n("E5", 1),
        n("C5", 1),
        n("D5", 1),
        n("E5", 1),
        n("F5", 1),
        n("D5", 1),
        n("G5", 1),
        n("E5", 1),
        n("C5", 2),
        n("G5", 1),
        n("E5", 1),
        n("G5", 1),
        n("E5", 1),
        n("C5", 1),
        n("D5", 1),
        n("E5", 1),
        n("F5", 1),
        n("D5", 1),
        n("G5", 1),
        n("E5", 1),
        n("C5", 2)
      ]
    },
    {
      id: "polly_put_the_kettle_on",
      title: "Polly Put the Kettle On",
      tempoBpm: 128,
      melody: [
        n("C6", 0.5),
        n("C6", 0.5),
        n("A5", 0.5),
        n("F5", 0.5),
        n("Bb5", 0.5),
        n("Bb5", 0.5),
        n("G5", 1),
        n("C6", 0.5),
        n("C6", 0.5),
        n("A5", 0.5),
        n("F5", 0.5),
        n("G5", 0.5),
        n("E5", 0.5),
        n("C5", 1),
        n("C6", 0.5),
        n("C6", 0.5),
        n("A5", 0.5),
        n("F5", 0.5),
        n("Bb5", 0.5),
        n("Bb5", 0.5),
        n("G5", 1),
        n("A5", 0.5),
        n("G5", 0.5),
        n("E5", 0.5),
        n("F5", 2)
      ]
    },
    {
      id: "oats_peas_beans",
      title: "Oats, Peas, Beans and Barley Grow",
      tempoBpm: 128,
      melody: [
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("A5", 1),
        n("G5", 0.5),
        n("F5", 1),
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("A5", 1.5),
        n("G5", 1),
        n("C5", 0.5),
        n("A5", 1),
        n("F5", 0.5),
        n("G5", 1),
        n("E5", 0.5),
        n("F5", 1),
        n("D5", 0.5),
        n("C5", 1),
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("G5", 1),
        n("E5", 0.5),
        n("F5", 2.5)
      ]
    },
    {
      id: "did_you_ever_see_a_lassie",
      title: "Did You Ever See a Lassie?",
      tempoBpm: 126,
      melody: [
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("C6", 1.5),
        n("D6", 0.5),
        n("C6", 0.5),
        n("Bb5", 0.5),
        n("A5", 1),
        n("F5", 1),
        n("F5", 1),
        n("G5", 1),
        n("C5", 1),
        n("C5", 1),
        n("A5", 1),
        n("F5", 1),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("C6", 1.5),
        n("D6", 0.5),
        n("C6", 0.5),
        n("Bb5", 0.5),
        n("A5", 1),
        n("F5", 1),
        n("F5", 1),
        n("G5", 1),
        n("C5", 1),
        n("E5", 1),
        n("F5", 2.5)
      ]
    },
    {
      id: "oh_dear_what_can_the_matter_be",
      title: "Oh, Dear! What Can the Matter Be?",
      tempoBpm: 126,
      melody: [
        n("G5", 2.5),
        n("G5", 1),
        n("E5", 0.5),
        n("C5", 1),
        n("E5", 0.5),
        n("G5", 1.5),
        n("E5", 1.5),
        n("F5", 2.5),
        n("F5", 1),
        n("D5", 0.5),
        n("B4", 1),
        n("D5", 0.5),
        n("F5", 1.5),
        n("D5", 1.5),
        n("G5", 2.5),
        n("G5", 1),
        n("E5", 0.5),
        n("C5", 1),
        n("E5", 0.5),
        n("G5", 1),
        n("E5", 0.5),
        n("C5", 1),
        n("E5", 0.5),
        n("D5", 1),
        n("E5", 0.5),
        n("F5", 1),
        n("D5", 0.5),
        n("C5", 2.5)
      ]
    },
    {
      id: "lavenders_blue",
      title: "Lavender's Blue",
      tempoBpm: 112,
      melody: [
        n("C5", 1),
        n("G5", 1),
        n("G5", 1),
        n("G5", 1),
        n("F5", 0.5),
        n("E5", 0.5),
        n("D5", 0.5),
        n("C5", 0.5),
        n("C5", 1),
        n("G5", 1),
        n("G5", 1),
        n("G5", 3),
        n("C5", 1),
        n("A5", 1),
        n("A5", 1),
        n("A5", 1),
        n("G5", 0.5),
        n("F5", 0.5),
        n("E5", 0.5),
        n("D5", 0.5),
        n("E5", 1),
        n("F5", 1),
        n("D5", 1),
        n("C5", 3)
      ]
    },
    {
      id: "grand_old_duke_of_york",
      title: "The Grand Old Duke of York",
      tempoBpm: 128,
      melody: [
        n("C5", 0.5),
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 1),
        n("F5", 1),
        n("F5", 0.5),
        n("G5", 0.5),
        n("A5", 1),
        n("A5", 1),
        n("A5", 1),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("C6", 1),
        n("C6", 1),
        n("A5", 1),
        n("F5", 1),
        n("G5", 2),
        n("REST", 1),
        n("C5", 0.5),
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 1),
        n("F5", 1),
        n("F5", 0.5),
        n("G5", 0.5),
        n("A5", 1),
        n("A5", 1),
        n("A5", 1),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("C6", 1),
        n("C6", 1),
        n("G5", 1),
        n("G5", 1),
        n("F5", 2.5)
      ]
    },
    {
      id: "a_sailor_went_to_sea",
      title: "A Sailor Went to Sea",
      tempoBpm: 126,
      melody: [
        n("C5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("A5", 0.5),
        n("F5", 0.5),
        n("C5", 1),
        n("C5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("Bb5", 0.5),
        n("G5", 0.5),
        n("C5", 1),
        n("C5", 0.5),
        n("A5", 0.5),
        n("A5", 0.5),
        n("A5", 0.5),
        n("A5", 0.5),
        n("C6", 0.5),
        n("A5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("F5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("E5", 0.5),
        n("G5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("F5", 1.5)
      ]
    },
    {
      id: "down_by_the_station",
      title: "Down by the Station",
      tempoBpm: 118,
      melody: [
        n("F5", 1),
        n("F5", 0.5),
        n("G5", 0.5),
        n("A5", 1),
        n("F5", 1),
        n("G5", 0.5),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("G5", 0.5),
        n("A5", 1),
        n("F5", 1),
        n("F5", 1),
        n("F5", 0.5),
        n("G5", 0.5),
        n("A5", 1),
        n("F5", 1),
        n("G5", 0.5),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("G5", 0.5),
        n("A5", 1),
        n("F5", 1),
        n("C6", 1),
        n("F5", 1),
        n("C6", 1),
        n("F5", 1),
        n("G5", 1),
        n("C5", 1),
        n("F5", 2)
      ]
    },
    {
      id: "ants_go_marching",
      title: "The Ants Go Marching",
      tempoBpm: 132,
      melody: [
        n("B4", 0.5),
        n("E5", 1),
        n("E5", 0.5),
        n("E5", 1),
        n("F#5", 0.5),
        n("G5", 1),
        n("F#5", 0.5),
        n("G5", 1),
        n("E5", 0.5),
        n("D5", 1.5),
        n("B4", 1.5),
        n("D5", 2.5),
        n("B4", 0.5),
        n("E5", 1),
        n("E5", 0.5),
        n("E5", 1),
        n("F#5", 0.5),
        n("G5", 1),
        n("F#5", 0.5),
        n("G5", 1),
        n("E5", 0.5),
        n("D5", 1.5),
        n("G5", 1.5),
        n("B5", 2.5),
        n("G5", 0.5),
        n("A5", 1),
        n("A5", 0.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("B5", 1.5),
        n("G5", 1),
        n("G5", 0.5),
        n("A5", 1),
        n("A5", 0.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("B5", 1.5),
        n("E5", 1),
        n("F#5", 0.5),
        n("G5", 1),
        n("G5", 0.5),
        n("G5", 1),
        n("F#5", 0.5),
        n("E5", 1),
        n("D5", 0.5),
        n("E5", 2)
      ]
    },
    {
      id: "little_dog_gone",
      title: "Oh Where Has My Little Dog Gone?",
      tempoBpm: 124,
      melody: [
        n("C5", 1),
        n("A5", 1),
        n("G5", 1),
        n("F5", 1),
        n("D5", 1),
        n("F5", 1),
        n("C5", 1),
        n("F5", 1),
        n("G5", 1),
        n("A5", 1),
        n("G5", 2),
        n("C5", 1),
        n("A5", 1),
        n("G5", 1),
        n("F5", 1),
        n("D5", 1),
        n("F5", 1),
        n("C5", 1),
        n("F5", 1),
        n("A5", 1),
        n("G5", 1),
        n("F5", 2.5)
      ]
    },
    {
      id: "bear_over_mountain",
      title: "The Bear Went Over the Mountain",
      tempoBpm: 124,
      melody: [
        n("C5", 0.5),
        n("F5", 1),
        n("A5", 0.5),
        n("A5", 1),
        n("A5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("A5", 1),
        n("F5", 0.5),
        n("G5", 1),
        n("G5", 0.5),
        n("G5", 1),
        n("G5", 0.5),
        n("F5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("F5", 1),
        n("C5", 0.5),
        n("F5", 1),
        n("A5", 0.5),
        n("A5", 1),
        n("A5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("A5", 1),
        n("C6", 0.5),
        n("D6", 1.5),
        n("C6", 1.5),
        n("Bb5", 1),
        n("G5", 0.5),
        n("F5", 2.5)
      ]
    },
    {
      id: "do_your_ears_hang_low",
      title: "Do Your Ears Hang Low?",
      tempoBpm: 134,
      melody: [
        n("E5", 0.5),
        n("D5", 0.5),
        n("C5", 1),
        n("C5", 0.5),
        n("C5", 0.5),
        n("C5", 0.5),
        n("D5", 0.5),
        n("E5", 0.5),
        n("F5", 0.5),
        n("G5", 1),
        n("C6", 1),
        n("C6", 1),
        n("A5", 0.5),
        n("G5", 0.5),
        n("E5", 1),
        n("G5", 1),
        n("A5", 0.5),
        n("G5", 0.5),
        n("E5", 0.5),
        n("C5", 0.5),
        n("D5", 2),
        n("E5", 0.5),
        n("D5", 0.5),
        n("C5", 1),
        n("C5", 0.5),
        n("C5", 0.5),
        n("C5", 0.5),
        n("D5", 0.5),
        n("E5", 0.5),
        n("F5", 0.5),
        n("G5", 1),
        n("C6", 1),
        n("C6", 1),
        n("C6", 0.5),
        n("B5", 0.5),
        n("A5", 1),
        n("G5", 1),
        n("E5", 1),
        n("D5", 1),
        n("C5", 2.5)
      ]
    },
    {
      id: "rock_a_bye_baby",
      title: "Rock-a-Bye Baby",
      tempoBpm: 96,
      melody: [
        n("E5", 2),
        n("G5", 1),
        n("C6", 2),
        n("B5", 1),
        n("G5", 3),
        n("E5", 2),
        n("G5", 1),
        n("A5", 2),
        n("F5", 1),
        n("D5", 2),
        n("E5", 1),
        n("F5", 2),
        n("B5", 1),
        n("A5", 1),
        n("G5", 1),
        n("F5", 1),
        n("E5", 3)
      ]
    },
    {
      id: "brahms_lullaby",
      title: "Brahms' Lullaby",
      tempoBpm: 88,
      melody: [
        n("E5", 0.5),
        n("E5", 0.5),
        n("G5", 2),
        n("E5", 0.5),
        n("E5", 0.5),
        n("G5", 2),
        n("E5", 0.5),
        n("G5", 0.5),
        n("C6", 1.5),
        n("B5", 0.5),
        n("A5", 1),
        n("A5", 1),
        n("G5", 1),
        n("D5", 0.5),
        n("E5", 0.5),
        n("F5", 1),
        n("D5", 1),
        n("D5", 0.5),
        n("E5", 0.5),
        n("F5", 2),
        n("D5", 0.5),
        n("F5", 0.5),
        n("B5", 0.5),
        n("A5", 0.5),
        n("G5", 1),
        n("B5", 1),
        n("C6", 2.5)
      ]
    },
    {
      id: "hush_little_baby",
      title: "Hush, Little Baby",
      tempoBpm: 108,
      melody: [
        n("C6", 1),
        n("A5", 1),
        n("A5", 1),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("A5", 1),
        n("G5", 1),
        n("G5", 2),
        n("Bb5", 1),
        n("G5", 1),
        n("G5", 1),
        n("G5", 0.5),
        n("A5", 0.5),
        n("G5", 1),
        n("F5", 1),
        n("F5", 2),
        n("C6", 1),
        n("A5", 1),
        n("A5", 1),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("A5", 1),
        n("G5", 1),
        n("G5", 2),
        n("Bb5", 1),
        n("G5", 1),
        n("G5", 1),
        n("G5", 0.5),
        n("A5", 0.5),
        n("G5", 1),
        n("F5", 1),
        n("F5", 2)
      ]
    },
    {
      id: "all_through_the_night",
      title: "All Through the Night",
      tempoBpm: 96,
      melody: [
        n("F5", 1.5),
        n("E5", 0.5),
        n("D5", 1),
        n("F5", 1),
        n("G5", 1.5),
        n("F5", 0.5),
        n("E5", 1),
        n("C5", 1),
        n("D5", 1),
        n("E5", 1),
        n("F5", 1.5),
        n("D5", 0.5),
        n("G5", 2),
        n("F5", 2),
        n("F5", 1.5),
        n("E5", 0.5),
        n("D5", 1),
        n("F5", 1),
        n("G5", 1.5),
        n("F5", 0.5),
        n("E5", 1),
        n("C5", 1),
        n("D5", 1),
        n("E5", 1),
        n("F5", 1.5),
        n("D5", 0.5),
        n("G5", 2),
        n("F5", 2)
      ]
    },
    {
      id: "golden_slumbers",
      title: "Golden Slumbers",
      tempoBpm: 92,
      melody: [
        n("E5", 1),
        n("G5", 1),
        n("A5", 1),
        n("G5", 1),
        n("C6", 2),
        n("G5", 2),
        n("A5", 1),
        n("G5", 1),
        n("F5", 1),
        n("E5", 1),
        n("D5", 3),
        n("REST", 1),
        n("E5", 1),
        n("G5", 1),
        n("A5", 1),
        n("G5", 1),
        n("C6", 2),
        n("G5", 2),
        n("A5", 1),
        n("F5", 1),
        n("E5", 1),
        n("D5", 1),
        n("C5", 3)
      ]
    },
    {
      id: "yankee_doodle",
      title: "Yankee Doodle",
      tempoBpm: 128,
      melody: [
        n("G5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("B5", 0.5),
        n("G5", 0.5),
        n("B5", 0.5),
        n("A5", 1),
        n("G5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("B5", 0.5),
        n("G5", 1),
        n("F#5", 1),
        n("G5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("B5", 0.5),
        n("C6", 0.5),
        n("B5", 0.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("F#5", 0.5),
        n("D5", 0.5),
        n("E5", 0.5),
        n("F#5", 0.5),
        n("G5", 1),
        n("G5", 1)
      ]
    },
    {
      id: "oh_susanna",
      title: "Oh! Susanna",
      tempoBpm: 128,
      melody: [
        n("C5", 0.5),
        n("D5", 0.5),
        n("E5", 1),
        n("G5", 1),
        n("G5", 1.5),
        n("A5", 0.5),
        n("G5", 1),
        n("E5", 1),
        n("C5", 1.5),
        n("D5", 0.5),
        n("E5", 1),
        n("E5", 1),
        n("D5", 1),
        n("C5", 1),
        n("D5", 3),
        n("C5", 0.5),
        n("D5", 0.5),
        n("E5", 1),
        n("G5", 1),
        n("G5", 1.5),
        n("A5", 0.5),
        n("G5", 1),
        n("E5", 1),
        n("C5", 1.5),
        n("D5", 0.5),
        n("E5", 1),
        n("E5", 1),
        n("D5", 1),
        n("D5", 1),
        n("C5", 3)
      ]
    },
    {
      id: "coming_round_the_mountain",
      title: "She'll Be Coming 'Round the Mountain",
      tempoBpm: 132,
      melody: [
        n("C5", 0.5),
        n("D5", 0.5),
        n("F5", 1),
        n("F5", 1),
        n("F5", 1),
        n("F5", 0.5),
        n("D5", 0.5),
        n("C5", 1),
        n("F5", 1),
        n("A5", 1),
        n("C6", 3),
        n("D6", 0.5),
        n("C6", 0.5),
        n("A5", 1),
        n("A5", 1),
        n("A5", 1),
        n("A5", 0.5),
        n("C6", 0.5),
        n("A5", 1),
        n("F5", 1),
        n("A5", 1),
        n("G5", 3),
        n("C5", 0.5),
        n("D5", 0.5),
        n("F5", 1),
        n("F5", 1),
        n("F5", 1),
        n("F5", 0.5),
        n("D5", 0.5),
        n("C5", 1),
        n("F5", 1),
        n("A5", 1),
        n("C6", 1),
        n("D6", 1),
        n("C6", 1),
        n("A5", 1),
        n("F5", 2),
        n("A5", 0.5),
        n("G5", 0.5),
        n("F5", 1),
        n("F5", 1),
        n("F5", 1),
        n("D5", 0.5),
        n("C5", 0.5),
        n("C5", 1),
        n("D5", 1),
        n("E5", 1),
        n("F5", 3)
      ]
    },
    {
      id: "camptown_races",
      title: "Camptown Races",
      tempoBpm: 128,
      melody: [
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("E5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("E5", 1.5),
        n("E5", 0.5),
        n("D5", 1.5),
        n("E5", 0.5),
        n("D5", 1.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("E5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("E5", 1.5),
        n("D5", 1),
        n("E5", 0.5),
        n("D5", 0.5),
        n("C5", 2)
      ]
    },
    {
      id: "clementine",
      title: "Oh My Darling, Clementine",
      tempoBpm: 114,
      melody: [
        n("D5", 0.75),
        n("D5", 0.25),
        n("D5", 1),
        n("B4", 1),
        n("G5", 0.75),
        n("G5", 0.25),
        n("G5", 1),
        n("D5", 1),
        n("D5", 0.75),
        n("G5", 0.25),
        n("B5", 1),
        n("B5", 0.75),
        n("A5", 0.25),
        n("G5", 0.5),
        n("F#5", 0.5),
        n("A5", 2),
        n("A5", 0.75),
        n("B5", 0.25),
        n("C6", 1),
        n("C6", 1),
        n("B5", 0.75),
        n("A5", 0.25),
        n("B5", 1),
        n("G5", 1),
        n("D5", 0.75),
        n("G5", 0.25),
        n("F#5", 1),
        n("A5", 0.75),
        n("E5", 0.25),
        n("F#5", 0.5),
        n("A5", 0.5),
        n("G5", 2.5)
      ]
    },
    {
      id: "go_tell_aunt_rhody",
      title: "Go Tell Aunt Rhody",
      tempoBpm: 112,
      melody: [
        n("E5", 2),
        n("E5", 1),
        n("D5", 1),
        n("C5", 2),
        n("C5", 2),
        n("D5", 2),
        n("D5", 1),
        n("F5", 1),
        n("E5", 1),
        n("D5", 1),
        n("C5", 2),
        n("G5", 2),
        n("G5", 1),
        n("F5", 1),
        n("E5", 2),
        n("E5", 1),
        n("E5", 1),
        n("D5", 1),
        n("E5", 1),
        n("F5", 1),
        n("D5", 1),
        n("C5", 3)
      ]
    },
    {
      id: "lightly_row",
      title: "Lightly Row",
      tempoBpm: 120,
      melody: [
        n("G5", 1),
        n("E5", 1),
        n("E5", 2),
        n("F5", 1),
        n("D5", 1),
        n("D5", 2),
        n("C5", 1),
        n("D5", 1),
        n("E5", 1),
        n("F5", 1),
        n("G5", 1),
        n("G5", 1),
        n("G5", 2),
        n("G5", 1),
        n("E5", 1),
        n("E5", 2),
        n("F5", 1),
        n("D5", 1),
        n("D5", 2),
        n("C5", 1),
        n("E5", 1),
        n("G5", 1),
        n("G5", 1),
        n("E5", 3)
      ]
    },
    {
      id: "on_top_of_old_smoky",
      title: "On Top of Old Smoky",
      tempoBpm: 120,
      melody: [
        n("C5", 0.5),
        n("C5", 0.5),
        n("E5", 1),
        n("G5", 1),
        n("C6", 3),
        n("A5", 1),
        n("A5", 1),
        n("F5", 1),
        n("G5", 1),
        n("A5", 1),
        n("G5", 3),
        n("C5", 0.5),
        n("C5", 0.5),
        n("E5", 1),
        n("G5", 1),
        n("G5", 3),
        n("D5", 2),
        n("E5", 1),
        n("F5", 1),
        n("E5", 1),
        n("D5", 1),
        n("C5", 3)
      ]
    },
    {
      id: "home_on_the_range",
      title: "Home on the Range",
      tempoBpm: 112,
      melody: [
        n("C5", 1),
        n("C5", 1),
        n("F5", 1),
        n("G5", 1),
        n("A5", 2),
        n("F5", 0.5),
        n("E5", 0.5),
        n("D5", 1),
        n("Bb5", 1),
        n("Bb5", 1),
        n("Bb5", 2),
        n("A5", 0.5),
        n("G5", 0.5),
        n("F5", 1),
        n("E5", 1),
        n("F5", 1),
        n("G5", 2),
        n("G5", 0.5),
        n("G5", 0.5),
        n("F5", 3)
      ]
    },
    {
      id: "my_bonnie",
      title: "My Bonnie Lies Over the Ocean",
      tempoBpm: 116,
      melody: [
        n("D5", 1),
        n("B5", 1.5),
        n("A5", 0.5),
        n("G5", 1),
        n("A5", 1),
        n("G5", 1),
        n("E5", 1),
        n("D5", 1),
        n("B4", 3),
        n("D5", 1),
        n("B5", 1.5),
        n("A5", 0.5),
        n("G5", 1),
        n("G5", 1),
        n("F#5", 1),
        n("G5", 1),
        n("A5", 3),
        n("D5", 1),
        n("B5", 1.5),
        n("A5", 0.5),
        n("G5", 1),
        n("A5", 1),
        n("G5", 1),
        n("E5", 1),
        n("D5", 1),
        n("B4", 3),
        n("D5", 1),
        n("E5", 1),
        n("C6", 1),
        n("B5", 1),
        n("A5", 1),
        n("G5", 1),
        n("F#5", 1),
        n("G5", 3)
      ]
    },
    {
      id: "working_on_the_railroad",
      title: "I've Been Working on the Railroad",
      tempoBpm: 124,
      melody: [
        n("G5", 1.5),
        n("D5", 0.5),
        n("G5", 1),
        n("D5", 1),
        n("E5", 0.5),
        n("F#5", 0.5),
        n("G5", 1),
        n("C5", 2),
        n("C5", 1.5),
        n("D5", 0.5),
        n("E5", 1),
        n("C5", 1),
        n("D5", 3.5),
        n("G5", 1.5),
        n("D5", 0.5),
        n("G5", 1),
        n("D5", 1),
        n("E5", 0.5),
        n("F#5", 0.5),
        n("G5", 1),
        n("C5", 2),
        n("D5", 0.5),
        n("D5", 0.5),
        n("G5", 1),
        n("A5", 1),
        n("B5", 0.5),
        n("A5", 0.5),
        n("G5", 3)
      ]
    },
    {
      id: "over_the_river",
      title: "Over the River and Through the Woods",
      tempoBpm: 128,
      melody: [
        n("C5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("F5", 0.5),
        n("E5", 0.5),
        n("F5", 0.5),
        n("G5", 2.5),
        n("G5", 0.5),
        n("A5", 1),
        n("A5", 0.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("Bb5", 2.5),
        n("Bb5", 0.5),
        n("C6", 1),
        n("C6", 0.5),
        n("A5", 1),
        n("F5", 0.5),
        n("F5", 0.5),
        n("G5", 0.5),
        n("G5", 0.5),
        n("G5", 1),
        n("D5", 0.5),
        n("C5", 0.5),
        n("C5", 0.5),
        n("C5", 0.5),
        n("G5", 1),
        n("G5", 0.5),
        n("A5", 1),
        n("G5", 0.5),
        n("F5", 2.5)
      ]
    },
    {
      id: "michael_row_the_boat",
      title: "Michael, Row the Boat Ashore",
      tempoBpm: 112,
      melody: [
        n("C5", 0.5),
        n("E5", 0.5),
        n("G5", 1.5),
        n("E5", 0.5),
        n("G5", 1),
        n("A5", 1),
        n("G5", 2),
        n("E5", 1),
        n("G5", 1),
        n("A5", 2),
        n("G5", 2),
        n("E5", 0.5),
        n("G5", 0.5),
        n("G5", 1.5),
        n("E5", 0.5),
        n("G5", 1),
        n("E5", 1),
        n("D5", 2),
        n("E5", 0.5),
        n("D5", 0.5),
        n("C5", 1),
        n("C5", 2.5)
      ]
    },
    {
      id: "waltzing_matilda",
      title: "Waltzing Matilda",
      tempoBpm: 118,
      melody: [
        n("A5", 1),
        n("A5", 1),
        n("A5", 1),
        n("G5", 1),
        n("F5", 1.5),
        n("F5", 0.5),
        n("D5", 1),
        n("C5", 1),
        n("F5", 1),
        n("F5", 1),
        n("G5", 1),
        n("A5", 1),
        n("C6", 3),
        n("REST", 1),
        n("A5", 1),
        n("C6", 1),
        n("D6", 1),
        n("C6", 1),
        n("A5", 1.5),
        n("A5", 0.5),
        n("G5", 1),
        n("F5", 1),
        n("G5", 1),
        n("A5", 1),
        n("G5", 1),
        n("F5", 1),
        n("D5", 2),
        n("C5", 2)
      ]
    },
    {
      id: "jingle_bells",
      title: "Jingle Bells",
      tempoBpm: 134,
      melody: [
        n("E5", 1),
        n("E5", 1),
        n("E5", 2),
        n("E5", 1),
        n("E5", 1),
        n("E5", 2),
        n("E5", 1),
        n("G5", 1),
        n("C5", 1.5),
        n("D5", 0.5),
        n("E5", 4),
        n("F5", 1),
        n("F5", 1),
        n("F5", 1.5),
        n("F5", 0.5),
        n("F5", 1),
        n("E5", 1),
        n("E5", 1),
        n("E5", 0.5),
        n("E5", 0.5),
        n("G5", 1),
        n("G5", 1),
        n("F5", 1),
        n("D5", 1),
        n("C5", 3)
      ]
    },
    {
      id: "deck_the_halls",
      title: "Deck the Halls",
      tempoBpm: 128,
      melody: [
        n("C6", 1.5),
        n("Bb5", 0.5),
        n("A5", 1),
        n("G5", 1),
        n("F5", 1),
        n("G5", 1),
        n("A5", 1),
        n("F5", 1),
        n("G5", 0.5),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("G5", 0.5),
        n("A5", 1.5),
        n("G5", 0.5),
        n("F5", 1),
        n("E5", 1),
        n("F5", 2),
        n("C6", 1.5),
        n("Bb5", 0.5),
        n("A5", 1),
        n("G5", 1),
        n("F5", 1),
        n("G5", 1),
        n("A5", 1),
        n("F5", 1),
        n("G5", 0.5),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("G5", 0.5),
        n("A5", 1.5),
        n("G5", 0.5),
        n("F5", 1),
        n("E5", 1),
        n("F5", 2)
      ]
    },
    {
      id: "we_wish_you_a_merry_christmas",
      title: "We Wish You a Merry Christmas",
      tempoBpm: 136,
      melody: [
        n("C5", 1),
        n("F5", 1),
        n("F5", 0.5),
        n("G5", 0.5),
        n("F5", 0.5),
        n("E5", 0.5),
        n("D5", 1),
        n("D5", 1),
        n("D5", 1),
        n("G5", 1),
        n("G5", 0.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("F5", 0.5),
        n("E5", 1),
        n("C5", 1),
        n("C5", 1),
        n("A5", 1),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("A5", 0.5),
        n("G5", 0.5),
        n("F5", 1),
        n("D5", 1),
        n("C5", 0.5),
        n("C5", 0.5),
        n("D5", 1),
        n("G5", 1),
        n("E5", 1),
        n("F5", 2.5)
      ]
    },
    {
      id: "greensleeves",
      title: "Greensleeves",
      tempoBpm: 112,
      melody: [
        n("D5", 0.5),
        n("F5", 1),
        n("G5", 0.5),
        n("A5", 1),
        n("B5", 0.5),
        n("A5", 1.5),
        n("G5", 1),
        n("E5", 0.5),
        n("C5", 1),
        n("D5", 0.5),
        n("E5", 1),
        n("F5", 0.5),
        n("D5", 1),
        n("D5", 0.5),
        n("C#5", 1),
        n("D5", 0.5),
        n("E5", 1.5),
        n("C#5", 1),
        n("A4", 0.5),
        n("D5", 2.5)
      ]
    },
    {
      id: "scarborough_fair",
      title: "Scarborough Fair",
      tempoBpm: 108,
      melody: [
        n("D5", 2),
        n("D5", 1),
        n("A5", 2),
        n("A5", 1),
        n("E5", 1),
        n("F5", 1),
        n("E5", 1),
        n("D5", 3),
        n("REST", 1),
        n("A5", 1),
        n("C6", 1),
        n("D6", 2),
        n("C6", 1),
        n("A5", 1),
        n("B5", 1),
        n("G5", 1),
        n("A5", 3)
      ]
    },
    {
      id: "auld_lang_syne",
      title: "Auld Lang Syne",
      tempoBpm: 108,
      melody: [
        n("C5", 1),
        n("F5", 1.5),
        n("F5", 0.5),
        n("F5", 1),
        n("A5", 1),
        n("G5", 1.5),
        n("F5", 0.5),
        n("G5", 1),
        n("A5", 1),
        n("F5", 1.5),
        n("F5", 0.5),
        n("A5", 1),
        n("C6", 1),
        n("D6", 3),
        n("D6", 1),
        n("C6", 1.5),
        n("A5", 0.5),
        n("A5", 1),
        n("F5", 1),
        n("G5", 1.5),
        n("F5", 0.5),
        n("G5", 1),
        n("A5", 1),
        n("F5", 1.5),
        n("D5", 0.5),
        n("D5", 1),
        n("C5", 1),
        n("F5", 3)
      ]
    },
    {
      id: "simple_gifts",
      title: "Simple Gifts",
      tempoBpm: 108,
      melody: [
        n("C5", 0.5),
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("G5", 0.5),
        n("A5", 0.5),
        n("F5", 0.5),
        n("A5", 0.5),
        n("Bb5", 0.5),
        n("C6", 1),
        n("C6", 0.5),
        n("Bb5", 0.5),
        n("A5", 1),
        n("G5", 0.5),
        n("F5", 0.5),
        n("G5", 1),
        n("G5", 1),
        n("G5", 1),
        n("A5", 0.5),
        n("G5", 0.5),
        n("F5", 1),
        n("G5", 0.5),
        n("E5", 0.5),
        n("C5", 1),
        n("REST", 0.5),
        n("C5", 0.5),
        n("F5", 1),
        n("F5", 0.5),
        n("G5", 0.5),
        n("A5", 1),
        n("G5", 0.5),
        n("A5", 0.5),
        n("Bb5", 1),
        n("A5", 0.5),
        n("G5", 0.5),
        n("F5", 2)
      ]
    },
    {
      id: "amazing_grace",
      title: "Amazing Grace",
      tempoBpm: 96,
      melody: [
        n("C5", 1),
        n("F5", 2),
        n("A5", 0.5),
        n("F5", 0.5),
        n("A5", 2),
        n("G5", 1),
        n("F5", 2),
        n("D5", 1),
        n("C5", 2),
        n("C5", 1),
        n("F5", 2),
        n("A5", 0.5),
        n("F5", 0.5),
        n("A5", 2),
        n("G5", 1),
        n("C6", 3)
      ]
    },
    {
      id: "kumbaya",
      title: "Kumbaya",
      tempoBpm: 96,
      melody: [
        n("C5", 0.5),
        n("E5", 0.5),
        n("G5", 2),
        n("G5", 1.5),
        n("G5", 0.5),
        n("A5", 2),
        n("A5", 1),
        n("G5", 1),
        n("REST", 1),
        n("C5", 0.5),
        n("E5", 0.5),
        n("G5", 1.5),
        n("G5", 0.5),
        n("F5", 2),
        n("E5", 1),
        n("D5", 1),
        n("C5", 2.5)
      ]
    },
    {
      id: "swing_low_sweet_chariot",
      title: "Swing Low, Sweet Chariot",
      tempoBpm: 100,
      melody: [
        n("A5", 1),
        n("F5", 3),
        n("A5", 1),
        n("F5", 1.5),
        n("F5", 0.5),
        n("D5", 1),
        n("C5", 1),
        n("F5", 1),
        n("F5", 1),
        n("F5", 0.5),
        n("F5", 0.5),
        n("A5", 1),
        n("A5", 1),
        n("C6", 3)
      ]
    },
    {
      id: "red_river_valley",
      title: "Red River Valley",
      tempoBpm: 108,
      melody: [
        n("C5", 1),
        n("F5", 1),
        n("A5", 2),
        n("A5", 1),
        n("A5", 1),
        n("G5", 1),
        n("A5", 1),
        n("G5", 1),
        n("F5", 1),
        n("A5", 3),
        n("REST", 1),
        n("C5", 1),
        n("F5", 1),
        n("A5", 2),
        n("F5", 1),
        n("A5", 1),
        n("C6", 1),
        n("Bb5", 1),
        n("A5", 1),
        n("G5", 1),
        n("G5", 3)
      ]
    }
  ];
  function shuffledCopy(items) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  function selectVoyageRhymes(count) {
    return shuffledCopy(NURSERY_RHYMES).slice(0, count);
  }
  function buildChoicesForRhyme(correct, pool = NURSERY_RHYMES, optionCount = 4) {
    const seen = /* @__PURE__ */ new Set([correct.title]);
    const distractors = [];
    for (const candidate of shuffledCopy(pool)) {
      if (seen.has(candidate.title)) continue;
      seen.add(candidate.title);
      distractors.push(candidate.title);
      if (distractors.length >= optionCount - 1) break;
    }
    return shuffledCopy([correct.title, ...distractors]);
  }

  // src/audio/WhistleAudio.ts
  var NOTE_FREQS = {
    G3: 196,
    "G#3": 207.65,
    Ab3: 207.65,
    A3: 220,
    "A#3": 233.08,
    Bb3: 233.08,
    B3: 246.94,
    C4: 261.63,
    "C#4": 277.18,
    Db4: 277.18,
    D4: 293.66,
    "D#4": 311.13,
    Eb4: 311.13,
    E4: 329.63,
    F4: 349.23,
    "F#4": 369.99,
    Gb4: 369.99,
    G4: 392,
    "G#4": 415.3,
    Ab4: 415.3,
    A4: 440,
    "A#4": 466.16,
    Bb4: 466.16,
    B4: 493.88,
    C5: 523.25,
    "C#5": 554.37,
    Db5: 554.37,
    D5: 587.33,
    "D#5": 622.25,
    Eb5: 622.25,
    E5: 659.25,
    F5: 698.46,
    "F#5": 739.99,
    Gb5: 739.99,
    G5: 783.99,
    "G#5": 830.61,
    Ab5: 830.61,
    A5: 880,
    "A#5": 932.33,
    Bb5: 932.33,
    B5: 987.77,
    C6: 1046.5,
    "C#6": 1108.73,
    Db6: 1108.73,
    D6: 1174.66,
    "D#6": 1244.51,
    Eb6: 1244.51,
    E6: 1318.51,
    F6: 1396.91,
    "F#6": 1479.98,
    Gb6: 1479.98,
    G6: 1567.98
  };
  var WhistleAudio = class {
    scene;
    ctx = null;
    noiseBuffer = null;
    activeNodes = [];
    activeOscillators = [];
    bgm = null;
    muted = false;
    unlocked = false;
    // Deterministic timeline for whistle state & note events
    playing = false;
    elapsedSec = 0;
    totalDurationSec = 0;
    timeline = [];
    nextNoteEventIdx = 0;
    onNoteEmit;
    onComplete;
    constructor(scene, initialMuted = false) {
      this.scene = scene;
      this.muted = initialMuted;
    }
    isMuted() {
      return this.muted;
    }
    isWhistling() {
      return this.playing;
    }
    unlock() {
      this.unlocked = true;
      const soundMgr = this.scene.sound;
      if (soundMgr && soundMgr.context) {
        this.ctx = soundMgr.context;
      } else if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {
        });
      }
      this.ensureNoiseBuffer();
      this.ensureBgmStarted();
    }
    ensureNoiseBuffer() {
      if (!this.ctx || this.noiseBuffer) return;
      const length = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.963 * b1 + white * 0.2965164;
        b2 = 0.57 * b2 + white * 1.0526913;
        data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.08;
      }
      this.noiseBuffer = buffer;
    }
    ensureBgmStarted() {
      if (!this.unlocked) return;
      if (!this.bgm && this.scene.cache.audio.exists("sea_shanty_bgm")) {
        this.bgm = this.scene.sound.add("sea_shanty_bgm", {
          loop: true,
          volume: this.muted ? 0 : 0.36
        });
        this.bgm.play();
      } else if (this.bgm) {
        if (!this.bgm.isPlaying) {
          this.bgm.play();
        }
        this.updateBgmVolume();
      }
    }
    updateBgmVolume() {
      if (!this.bgm) return;
      const target = this.muted ? 0 : this.playing ? 0.12 : 0.36;
      const soundObj = this.bgm;
      if (typeof soundObj.setVolume === "function") {
        soundObj.setVolume(target);
      }
    }
    setMuted(muted) {
      this.muted = muted;
      this.scene.sound.mute = muted;
      if (muted) {
        this.stopAudioNodes();
      }
      this.updateBgmVolume();
    }
    toggleMute() {
      this.setMuted(!this.muted);
      return this.muted;
    }
    playSfx(key, volume = 0.65) {
      if (this.muted || !this.unlocked) return;
      if (this.scene.cache.audio.exists(key)) {
        this.scene.sound.play(key, { volume });
      }
    }
    stopWhistle() {
      this.playing = false;
      this.elapsedSec = 0;
      this.totalDurationSec = 0;
      this.timeline = [];
      this.nextNoteEventIdx = 0;
      this.onNoteEmit = void 0;
      this.onComplete = void 0;
      this.stopAudioNodes();
      this.updateBgmVolume();
    }
    stopAudioNodes() {
      for (const src of this.activeOscillators) {
        try {
          src.stop();
        } catch {
        }
        try {
          src.disconnect();
        } catch {
        }
      }
      for (const node of this.activeNodes) {
        try {
          node.disconnect();
        } catch {
        }
      }
      this.activeOscillators = [];
      this.activeNodes = [];
    }
    playMelody(melody, tempoBpm, onNoteEmit, onComplete) {
      this.stopWhistle();
      const secPerBeat = 60 / tempoBpm;
      let cursor = 0.08;
      const scheduled = [];
      for (const item of melody) {
        const noteDur = Math.max(0.08, item.beats * secPerBeat);
        if (item.note !== "REST") {
          const freq = NOTE_FREQS[item.note] ?? 523.25;
          scheduled.push({
            freq,
            startSec: cursor,
            durationSec: noteDur * 0.88
          });
        }
        cursor += noteDur;
      }
      this.timeline = scheduled;
      this.totalDurationSec = cursor + 0.12;
      this.elapsedSec = 0;
      this.nextNoteEventIdx = 0;
      this.playing = true;
      this.onNoteEmit = onNoteEmit;
      this.onComplete = onComplete;
      this.updateBgmVolume();
      if (!this.muted && this.unlocked) {
        this.scheduleWebAudioWhistle(scheduled);
      }
    }
    scheduleWebAudioWhistle(notes) {
      if (!this.ctx) {
        this.unlock();
      }
      if (!this.ctx) return;
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {
        });
      }
      this.ensureNoiseBuffer();
      const ctx = this.ctx;
      const baseTime = ctx.currentTime + 0.02;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.32, baseTime);
      master.connect(ctx.destination);
      this.activeNodes.push(master);
      const lfo = ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(5.6, baseTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(7.5, baseTime);
      lfo.connect(lfoGain);
      lfo.start(baseTime);
      lfo.stop(baseTime + this.totalDurationSec + 0.1);
      this.activeOscillators.push(lfo);
      this.activeNodes.push(lfoGain);
      for (let i = 0; i < notes.length; i++) {
        const n2 = notes[i];
        const t0 = baseTime + n2.startSec;
        const t1 = t0 + n2.durationSec;
        const attack = Math.min(0.028, n2.durationSec * 0.2);
        const release = Math.min(0.055, n2.durationSec * 0.28);
        const osc = ctx.createOscillator();
        osc.type = "sine";
        const startFreq = i === 0 ? n2.freq * 0.94 : n2.freq * 0.975;
        osc.frequency.setValueAtTime(startFreq, t0);
        osc.frequency.exponentialRampToValueAtTime(n2.freq, t0 + 0.032);
        lfoGain.connect(osc.frequency);
        const overtone = ctx.createOscillator();
        overtone.type = "triangle";
        overtone.frequency.setValueAtTime(startFreq * 2, t0);
        overtone.frequency.exponentialRampToValueAtTime(n2.freq * 2, t0 + 0.032);
        const overtoneGain = ctx.createGain();
        overtoneGain.gain.setValueAtTime(0.045, t0);
        const noteGain = ctx.createGain();
        noteGain.gain.setValueAtTime(1e-4, t0);
        noteGain.gain.linearRampToValueAtTime(0.85, t0 + attack);
        noteGain.gain.setValueAtTime(0.76, Math.max(t0 + attack, t1 - release));
        noteGain.gain.exponentialRampToValueAtTime(1e-4, t1);
        osc.connect(noteGain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(noteGain);
        if (this.noiseBuffer) {
          const breath = ctx.createBufferSource();
          breath.buffer = this.noiseBuffer;
          breath.loop = true;
          const bp = ctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.setValueAtTime(n2.freq * 1.15, t0);
          bp.Q.setValueAtTime(7.5, t0);
          const breathGain = ctx.createGain();
          breathGain.gain.setValueAtTime(1e-4, t0);
          breathGain.gain.linearRampToValueAtTime(0.14, t0 + attack);
          breathGain.gain.exponentialRampToValueAtTime(1e-4, t1);
          breath.connect(bp);
          bp.connect(breathGain);
          breathGain.connect(master);
          breath.start(t0);
          breath.stop(t1 + 0.02);
          this.activeOscillators.push(breath);
          this.activeNodes.push(bp, breathGain);
        }
        noteGain.connect(master);
        osc.start(t0);
        osc.stop(t1 + 0.02);
        overtone.start(t0);
        overtone.stop(t1 + 0.02);
        this.activeOscillators.push(osc, overtone);
        this.activeNodes.push(noteGain, overtoneGain);
      }
    }
    update(deltaSec) {
      if (!this.playing) return;
      this.elapsedSec += deltaSec;
      while (this.nextNoteEventIdx < this.timeline.length && this.elapsedSec >= this.timeline[this.nextNoteEventIdx].startSec) {
        const note = this.timeline[this.nextNoteEventIdx];
        this.onNoteEmit?.(this.nextNoteEventIdx, note.freq);
        this.nextNoteEventIdx++;
      }
      if (this.elapsedSec >= this.totalDurationSec) {
        const cb = this.onComplete;
        this.playing = false;
        this.updateBgmVolume();
        cb?.();
      }
    }
    destroy() {
      this.stopWhistle();
      if (this.bgm) {
        this.bgm.stop();
        this.bgm.destroy();
        this.bgm = null;
      }
    }
  };

  // src/systems/WeatherOverlay.ts
  var WeatherOverlay = class {
    scene;
    tintRect;
    rainbowArc;
    sunbeams;
    particles = [];
    activeWeather = "starlight";
    width = 1280;
    height = 720;
    timeAccum = 0;
    constructor(scene, width, height) {
      this.scene = scene;
      this.width = width;
      this.height = height;
      this.ensureTextures();
      this.tintRect = scene.add.rectangle(width / 2, height / 2, width, height, 727626, 0).setScrollFactor(0).setDepth(40);
      this.sunbeams = scene.add.graphics().setScrollFactor(0).setDepth(41);
      this.rainbowArc = scene.add.graphics().setScrollFactor(0).setDepth(41);
      this.createParticlePool(42);
    }
    ensureTextures() {
      const tex = this.scene.textures;
      if (!tex.exists("wx_star")) {
        const g = this.scene.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16771453, 1);
        g.fillCircle(12, 12, 5);
        g.fillStyle(16777215, 0.9);
        g.fillRect(11, 2, 2, 20);
        g.fillRect(2, 11, 20, 2);
        g.generateTexture("wx_star", 24, 24);
        g.destroy();
      }
      if (!tex.exists("wx_rain")) {
        const g = this.scene.make.graphics({ x: 0, y: 0 });
        g.fillStyle(12907007, 0.9);
        g.fillRoundedRect(2, 0, 3, 20, 1.5);
        g.generateTexture("wx_rain", 7, 20);
        g.destroy();
      }
      if (!tex.exists("wx_puff")) {
        const g = this.scene.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16777215, 0.95);
        g.fillCircle(12, 14, 8);
        g.fillCircle(20, 12, 9);
        g.fillCircle(16, 8, 7);
        g.generateTexture("wx_puff", 32, 24);
        g.destroy();
      }
      if (!tex.exists("wx_leaf")) {
        const g = this.scene.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16747563, 1);
        g.fillEllipse(10, 8, 16, 9);
        g.fillStyle(14239759, 1);
        g.fillRect(2, 7, 16, 2);
        g.generateTexture("wx_leaf", 20, 16);
        g.destroy();
      }
      if (!tex.exists("wx_sparkle")) {
        const g = this.scene.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16777215, 0.95);
        g.fillCircle(8, 8, 5);
        g.generateTexture("wx_sparkle", 16, 16);
        g.destroy();
      }
      if (!tex.exists("wx_wind")) {
        const g = this.scene.make.graphics({ x: 0, y: 0 });
        g.lineStyle(3, 16777215, 0.55);
        g.beginPath();
        g.moveTo(2, 10);
        g.lineTo(44, 10);
        g.strokePath();
        g.generateTexture("wx_wind", 48, 20);
        g.destroy();
      }
    }
    createParticlePool(count) {
      for (let i = 0; i < count; i++) {
        const sprite = this.scene.add.image(0, 0, "wx_sparkle").setScrollFactor(0).setDepth(42).setVisible(false);
        this.particles.push({
          sprite,
          vx: 0,
          vy: 0,
          rotSpeed: 0,
          phase: Math.random() * Math.PI * 2,
          baseAlpha: 0.7,
          baseScale: 1,
          kind: "starlight"
        });
      }
    }
    applyIslandWeather(island) {
      this.activeWeather = island.weatherType;
      this.scene.tweens.add({
        targets: this.tintRect,
        fillAlpha: island.skyTintAlpha,
        duration: 600,
        ease: "Sine.easeInOut"
      });
      this.tintRect.setFillStyle(island.skyTintHex, this.tintRect.fillAlpha);
      this.redrawBackdropAccents();
      for (let i = 0; i < this.particles.length; i++) {
        this.configureParticle(this.particles[i], i, true);
      }
    }
    redrawBackdropAccents() {
      this.sunbeams.clear();
      this.rainbowArc.clear();
      if (this.activeWeather === "sunbeams" || this.activeWeather === "golden_sun" || this.activeWeather === "dandelion") {
        const beamColor = this.activeWeather === "golden_sun" ? 16769139 : 16774584;
        const beamAlpha = this.activeWeather === "golden_sun" ? 0.14 : 0.09;
        this.sunbeams.fillStyle(beamColor, beamAlpha);
        for (let i = 0; i < 4; i++) {
          const topX = this.width * (0.18 + i * 0.22);
          this.sunbeams.fillTriangle(
            topX,
            -20,
            topX + 95,
            -20,
            topX + 240,
            this.height * 0.85
          );
        }
      }
      if (this.activeWeather === "rainbow_mist") {
        const colors = [16734558, 16763450, 9095462, 1671876, 6966419];
        const cx = this.width * 0.5;
        const cy = this.height * 0.56;
        const baseR = Math.min(this.width, this.height) * 0.44;
        colors.forEach((col, idx) => {
          this.rainbowArc.lineStyle(10, col, 0.24);
          this.rainbowArc.beginPath();
          this.rainbowArc.arc(cx, cy, baseR - idx * 10, Math.PI * 1.05, Math.PI * 1.95, false);
          this.rainbowArc.strokePath();
        });
      }
    }
    configureParticle(p, index, randomizePos) {
      const w = this.width;
      const h = this.height;
      const s = p.sprite;
      p.kind = this.activeWeather;
      s.setTint(16777215);
      s.setRotation(0);
      if (randomizePos) {
        s.setPosition(Math.random() * w, Math.random() * h * 0.82);
      }
      switch (this.activeWeather) {
        case "starlight": {
          s.setTexture(index % 2 === 0 ? "wx_star" : "wx_sparkle");
          s.setTint(index % 3 === 0 ? 16770406 : 10745855);
          p.vx = (Math.random() - 0.5) * 18;
          p.vy = -12 - Math.random() * 14;
          p.rotSpeed = 0.6;
          p.baseAlpha = 0.85;
          p.baseScale = 0.45 + Math.random() * 0.55;
          s.setVisible(index < 30);
          break;
        }
        case "sunbeams": {
          s.setTexture("wx_sparkle");
          s.setTint(16774307);
          p.vx = 18 + Math.random() * 20;
          p.vy = -8 + Math.random() * 16;
          p.rotSpeed = 0;
          p.baseAlpha = 0.65;
          p.baseScale = 0.4 + Math.random() * 0.5;
          s.setVisible(index < 24);
          break;
        }
        case "rain": {
          s.setTexture("wx_rain");
          s.setRotation(-0.22);
          p.vx = -95;
          p.vy = 470 + Math.random() * 150;
          p.rotSpeed = 0;
          p.baseAlpha = 0.72;
          p.baseScale = 0.8 + Math.random() * 0.5;
          s.setVisible(true);
          break;
        }
        case "dandelion": {
          s.setTexture("wx_sparkle");
          s.setTint(16776688);
          p.vx = 28 + Math.random() * 28;
          p.vy = -6 + Math.random() * 18;
          p.rotSpeed = 0.4;
          p.baseAlpha = 0.75;
          p.baseScale = 0.55 + Math.random() * 0.5;
          s.setVisible(index < 28);
          break;
        }
        case "golden_sun": {
          s.setTexture("wx_sparkle");
          s.setTint(16765527);
          p.vx = 12 + Math.random() * 16;
          p.vy = -10 - Math.random() * 14;
          p.rotSpeed = 0;
          p.baseAlpha = 0.65;
          p.baseScale = 0.45 + Math.random() * 0.55;
          s.setVisible(index < 26);
          break;
        }
        case "mist_drizzle": {
          if (index < 10) {
            s.setTexture("wx_puff");
            s.setTint(14478327);
            p.vx = 24 + Math.random() * 18;
            p.vy = 0;
            p.baseAlpha = 0.34;
            p.baseScale = 2.6 + Math.random() * 1.8;
          } else {
            s.setTexture("wx_rain");
            s.setRotation(-0.14);
            p.vx = -40;
            p.vy = 320 + Math.random() * 100;
            p.baseAlpha = 0.45;
            p.baseScale = 0.65 + Math.random() * 0.35;
          }
          p.rotSpeed = 0;
          s.setVisible(true);
          break;
        }
        case "autumn_leaves": {
          s.setTexture("wx_leaf");
          const leafColors = [16743209, 15222821, 16234497, 14248743];
          s.setTint(leafColors[index % leafColors.length]);
          p.vx = 55 + Math.random() * 45;
          p.vy = 60 + Math.random() * 45;
          p.rotSpeed = (Math.random() - 0.5) * 3.5;
          p.baseAlpha = 0.88;
          p.baseScale = 0.7 + Math.random() * 0.55;
          s.setVisible(index < 28);
          break;
        }
        case "wind_wool": {
          if (index % 3 === 0) {
            s.setTexture("wx_wind");
            p.vx = 170 + Math.random() * 90;
            p.vy = (Math.random() - 0.5) * 20;
            p.baseAlpha = 0.38;
            p.baseScale = 1 + Math.random() * 0.8;
            p.rotSpeed = 0;
          } else {
            s.setTexture("wx_puff");
            p.vx = 75 + Math.random() * 45;
            p.vy = Math.sin(index) * 14;
            p.baseAlpha = 0.8;
            p.baseScale = 0.6 + Math.random() * 0.55;
            p.rotSpeed = (Math.random() - 0.5) * 1.2;
          }
          s.setVisible(index < 30);
          break;
        }
        case "puffy_clouds": {
          s.setTexture("wx_puff");
          p.vx = 28 + Math.random() * 20;
          p.vy = 0;
          p.rotSpeed = 0;
          p.baseAlpha = 0.5;
          p.baseScale = 1.8 + Math.random() * 1.8;
          if (randomizePos) {
            s.setY(28 + Math.random() * h * 0.32);
          }
          s.setVisible(index < 12);
          break;
        }
        case "rainbow_mist": {
          const prism = [16744121, 16765286, 8054146, 5032432, 13073919];
          s.setTexture(index % 2 === 0 ? "wx_star" : "wx_sparkle");
          s.setTint(prism[index % prism.length]);
          p.vx = (Math.random() - 0.5) * 28;
          p.vy = -18 - Math.random() * 20;
          p.rotSpeed = 1.1;
          p.baseAlpha = 0.85;
          p.baseScale = 0.55 + Math.random() * 0.55;
          s.setVisible(index < 34);
          break;
        }
      }
      s.setScale(p.baseScale);
      s.setAlpha(p.baseAlpha);
    }
    resize(width, height) {
      this.width = width;
      this.height = height;
      this.tintRect.setPosition(width / 2, height / 2);
      this.tintRect.setSize(width, height);
      this.redrawBackdropAccents();
    }
    update(deltaSec) {
      this.timeAccum += deltaSec;
      const w = this.width;
      const h = this.height;
      if (this.sunbeams.visible) {
        this.sunbeams.setAlpha(0.75 + 0.25 * Math.sin(this.timeAccum * 1.1));
      }
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        const s = p.sprite;
        if (!s.visible) continue;
        const wobble = p.kind === "dandelion" || p.kind === "autumn_leaves" || p.kind === "wind_wool" ? Math.sin(this.timeAccum * 2.4 + p.phase) * 22 : 0;
        s.x += p.vx * deltaSec;
        s.y += (p.vy + wobble) * deltaSec;
        s.rotation += p.rotSpeed * deltaSec;
        if (p.kind === "starlight" || p.kind === "rainbow_mist" || p.kind === "sunbeams") {
          const pulse = 0.55 + 0.45 * Math.sin(this.timeAccum * 3.2 + p.phase);
          s.setAlpha(p.baseAlpha * pulse);
        }
        if (s.x > w + 90) s.x = -80;
        if (s.x < -90) s.x = w + 80;
        if (s.y > h + 50) {
          s.y = -30;
          s.x = Math.random() * w;
        }
        if (s.y < -50) {
          s.y = h * 0.78;
          s.x = Math.random() * w;
        }
      }
    }
  };

  // src/platform.ts
  var memoryStore = /* @__PURE__ */ new Map();
  var DEFAULT_STATS = {
    bestScore: 0,
    victories: 0,
    muted: false
  };
  async function loadSavedStats() {
    try {
      const pfStorage = window.pillowfort?.storage;
      if (pfStorage) {
        const result = await Promise.race([
          pfStorage.get("melody_voyage_stats", DEFAULT_STATS),
          new Promise((resolve) => setTimeout(() => resolve(null), 400))
        ]);
        if (result && typeof result === "object") {
          return {
            bestScore: Number(result.bestScore) || 0,
            victories: Number(result.victories) || 0,
            muted: Boolean(result.muted)
          };
        }
      }
    } catch {
    }
    try {
      const raw = window.localStorage.getItem("captain_seasalt_stats");
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          bestScore: Number(parsed.bestScore) || 0,
          victories: Number(parsed.victories) || 0,
          muted: Boolean(parsed.muted)
        };
      }
    } catch {
      const mem = memoryStore.get("captain_seasalt_stats");
      if (mem) {
        try {
          const parsed = JSON.parse(mem);
          return {
            bestScore: Number(parsed.bestScore) || 0,
            victories: Number(parsed.victories) || 0,
            muted: Boolean(parsed.muted)
          };
        } catch {
        }
      }
    }
    return { ...DEFAULT_STATS };
  }
  async function saveStats(stats) {
    try {
      const pfStorage = window.pillowfort?.storage;
      if (pfStorage) {
        await pfStorage.set("melody_voyage_stats", stats);
        return;
      }
    } catch {
    }
    const serialized = JSON.stringify(stats);
    memoryStore.set("captain_seasalt_stats", serialized);
    try {
      window.localStorage.setItem("captain_seasalt_stats", serialized);
    } catch {
    }
  }
  function hideTouchGamepad() {
    try {
      window.pillowfort?.gamepad?.setControls(null);
    } catch {
    }
  }

  // src/scenes/VoyageScene.ts
  var VoyageScene = class extends import_phaser2.default.Scene {
    screenState = "title";
    islandIndex = 0;
    score = 0;
    streak = 0;
    bestStreak = 0;
    wrongAttemptsOnCurrent = 0;
    isSailing = false;
    isInputLocked = false;
    won = false;
    pausedState = false;
    savedStats = { bestScore: 0, victories: 0, muted: false };
    voyageRhymes = [];
    // Audio & Weather
    whistleAudio;
    weatherOverlay;
    // World objects
    oceanTile;
    routeGraphics;
    islandNodes = [];
    ship;
    shipBaseScale = 0.34;
    camTarget = { x: 0, y: 0 };
    timeAccum = 0;
    shipBobOffset = 0;
    wakeTimer = 0;
    victoryFireworkTimer = 0;
    // Pools
    floatingNotes = [];
    confettiPieces = [];
    // Title UI
    titleGroup;
    titleBackdrop;
    titleShip;
    titlePortraitFrame;
    titlePortrait;
    titleSubPanel;
    titleHeadingTop;
    titleHeadingMain;
    titleSubtitle;
    startBtn;
    startBtnBg;
    startBtnText;
    // Gameplay HUD
    hudGroup;
    topLeftBg;
    topLeftTitle;
    topLeftWeather;
    topRightBg;
    scoreText;
    muteBtn;
    muteBtnBg;
    muteBtnText;
    // Bottom Choice Dock
    dockBg;
    dockBorder;
    captainFrameBg;
    captainPortrait;
    promptText;
    whistleBtn;
    whistleBtnBg;
    whistleBtnText;
    choiceButtons = [];
    feedbackBg;
    feedbackText;
    feedbackTimer = 0;
    // Victory UI
    victoryGroup;
    victoryDim;
    victoryCardBg;
    victoryHalo;
    victoryPortrait;
    victoryHeadline;
    victoryStatsText;
    playAgainBtn;
    playAgainBg;
    playAgainText;
    // Gamepad edge tracking
    prevGamepadButtons = [];
    constructor() {
      super({ key: "VoyageScene" });
    }
    init(data) {
      this.screenState = data?.autoStart ? "playing" : "title";
      this.islandIndex = 0;
      this.score = 0;
      this.streak = 0;
      this.bestStreak = 0;
      this.wrongAttemptsOnCurrent = 0;
      this.isSailing = false;
      this.isInputLocked = false;
      this.won = false;
      this.pausedState = false;
      this.timeAccum = 0;
      this.feedbackTimer = 0;
      this.victoryFireworkTimer = 0;
      this.islandNodes = [];
      this.choiceButtons = [];
      this.floatingNotes = [];
      this.confettiPieces = [];
      this.prevGamepadButtons = [];
      this.voyageRhymes = selectVoyageRhymes(ISLANDS.length);
    }
    create() {
      hideTouchGamepad();
      this.ensureCustomTextures();
      this.whistleAudio = new WhistleAudio(this, this.savedStats.muted);
      loadSavedStats().then((stats) => {
        this.savedStats = stats;
        if (this.whistleAudio) {
          this.whistleAudio.setMuted(stats.muted);
          this.refreshMuteLabel();
        }
      });
      const W = this.scale.width;
      const H = this.scale.height;
      this.oceanTile = this.add.tileSprite(W / 2, H / 2, W, H, "ocean_tile").setScrollFactor(0).setDepth(0);
      this.buildWorldMap();
      this.weatherOverlay = new WeatherOverlay(this, W, H);
      this.weatherOverlay.applyIslandWeather(ISLANDS[0]);
      this.buildGameplayHud();
      this.buildTitleOverlay();
      this.buildVictoryOverlay();
      this.setupKeyboardInput();
      this.scale.on("resize", this.handleResize, this);
      this.events.once(import_phaser2.default.Scenes.Events.SHUTDOWN, this.onShutdown, this);
      this.layoutAll();
      this.snapCameraToIsland(0);
      this.applyScreenVisibility();
      this.registerGameHandle();
      if (this.screenState === "playing") {
        this.whistleAudio.unlock();
        this.startIslandRound(0);
      }
    }
    ensureCustomTextures() {
      const tex = this.textures;
      if (!tex.exists("fx_note")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16769126, 1);
        g.lineStyle(3, 1059395, 1);
        g.fillEllipse(10, 24, 12, 9);
        g.strokeEllipse(10, 24, 12, 9);
        g.fillRect(14, 5, 4, 19);
        g.fillTriangle(16, 4, 28, 9, 16, 14);
        g.generateTexture("fx_note", 32, 32);
        g.destroy();
      }
      if (!tex.exists("fx_confetti")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16777215, 1);
        g.fillRoundedRect(2, 2, 12, 8, 2);
        g.generateTexture("fx_confetti", 16, 12);
        g.destroy();
      }
      if (!tex.exists("fx_wake")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16777215, 0.8);
        g.fillCircle(10, 10, 8);
        g.generateTexture("fx_wake", 20, 20);
        g.destroy();
      }
      if (!tex.exists("fx_check")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(3065014, 1);
        g.lineStyle(3, 16777215, 1);
        g.fillCircle(16, 16, 14);
        g.strokeCircle(16, 16, 14);
        g.lineStyle(4, 16777215, 1);
        g.beginPath();
        g.moveTo(9, 16);
        g.lineTo(14, 21);
        g.lineTo(23, 11);
        g.strokePath();
        g.generateTexture("fx_check", 32, 32);
        g.destroy();
      }
      if (!tex.exists("fx_halo")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16765286, 0.35);
        for (let i = 0; i < 12; i++) {
          const a = i / 12 * Math.PI * 2;
          const a2 = a + 0.14;
          g.fillTriangle(
            128,
            128,
            128 + Math.cos(a) * 124,
            128 + Math.sin(a) * 124,
            128 + Math.cos(a2) * 124,
            128 + Math.sin(a2) * 124
          );
        }
        g.generateTexture("fx_halo", 256, 256);
        g.destroy();
      }
    }
    buildWorldMap() {
      this.routeGraphics = this.add.graphics().setDepth(5);
      const spacingX = 520;
      const baseY = 260;
      for (let i = 0; i < ISLANDS.length; i++) {
        const cfg = ISLANDS[i];
        const ix = 420 + i * spacingX;
        const iy = baseY + Math.sin(i * 1.15) * 85;
        const foam = this.add.ellipse(ix, iy + 26, 250, 118, 12121087, 0.35).setDepth(6);
        const sprite = this.add.image(ix, iy, cfg.textureKey).setDepth(10);
        const scale = 276 / Math.max(sprite.width, 256);
        sprite.setScale(scale);
        const tagBg = this.add.rectangle(ix, iy + 132, 206, 32, 1059395, 0.9).setStrokeStyle(2, 16765286).setDepth(14);
        const tagText = this.add.text(ix, iy + 132, `${cfg.id}. ${cfg.islandName}`, {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "14px",
          color: "#fff8e1"
        }).setOrigin(0.5).setDepth(15);
        const checkBadge = this.add.image(ix + 102, iy + 132, "fx_check").setScale(0.85).setDepth(16).setVisible(false);
        this.islandNodes.push({
          config: cfg,
          x: ix,
          y: iy,
          sprite,
          foam,
          tagBg,
          tagText,
          checkBadge
        });
      }
      this.routeGraphics.lineStyle(5, 16774084, 0.72);
      for (let i = 0; i < this.islandNodes.length - 1; i++) {
        const a = this.islandNodes[i];
        const b = this.islandNodes[i + 1];
        const steps = 16;
        for (let s = 0; s < steps; s += 2) {
          const t0 = s / steps;
          const t1 = Math.min(1, (s + 1) / steps);
          const p0x = import_phaser2.default.Math.Linear(a.x, b.x, t0);
          const p0y = import_phaser2.default.Math.Linear(a.y, b.y, t0) + Math.sin(t0 * Math.PI) * 32;
          const p1x = import_phaser2.default.Math.Linear(a.x, b.x, t1);
          const p1y = import_phaser2.default.Math.Linear(a.y, b.y, t1) + Math.sin(t1 * Math.PI) * 32;
          this.routeGraphics.beginPath();
          this.routeGraphics.moveTo(p0x, p0y);
          this.routeGraphics.lineTo(p1x, p1y);
          this.routeGraphics.strokePath();
        }
      }
      const first = this.islandNodes[0];
      this.ship = this.add.sprite(first.x - 175, first.y + 24, "pirate_ship_sail", 0).setScale(this.shipBaseScale).setDepth(20);
      this.ship.play("ship_sail_loop");
    }
    buildGameplayHud() {
      this.hudGroup = this.add.container(0, 0).setDepth(60).setScrollFactor(0);
      this.topLeftBg = this.add.rectangle(0, 0, 360, 56, 1059395, 0.9).setStrokeStyle(3, 16765286).setOrigin(0.5, 0.5);
      this.topLeftTitle = this.add.text(0, 0, "Island 1 of 10 \u2022 Starlight Cove", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "19px",
        color: "#ffd166"
      });
      this.topLeftWeather = this.add.text(0, 0, "Weather: Starlit Night", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "13px",
        color: "#d9f2ff"
      });
      this.topRightBg = this.add.rectangle(0, 0, 210, 48, 1059395, 0.9).setStrokeStyle(3, 16765286).setOrigin(0.5, 0.5);
      this.scoreText = this.add.text(0, 0, "Score: 0  \u2022  Streak: 0", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "15px",
        color: "#fff8e1"
      }).setOrigin(0.5);
      this.muteBtn = this.add.container(0, 0);
      this.muteBtnBg = this.add.rectangle(0, 0, 102, 48, 1788261, 0.95).setStrokeStyle(3, 16765286).setInteractive({ useHandCursor: true });
      this.muteBtnText = this.add.text(0, 0, "Sound: ON", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "14px",
        color: "#fff8e1"
      }).setOrigin(0.5);
      this.muteBtn.add([this.muteBtnBg, this.muteBtnText]);
      this.muteBtnBg.on("pointerdown", () => {
        this.whistleAudio.unlock();
        const muted = this.whistleAudio.toggleMute();
        this.savedStats.muted = muted;
        saveStats(this.savedStats);
        this.refreshMuteLabel();
        this.whistleAudio.playSfx("ui_click", 0.5);
      });
      this.muteBtnBg.on("pointerover", () => this.muteBtnBg.setFillStyle(2581125, 1));
      this.muteBtnBg.on("pointerout", () => this.muteBtnBg.setFillStyle(1788261, 0.95));
      this.dockBg = this.add.rectangle(0, 0, 860, 224, 1324626, 0.94).setStrokeStyle(4, 16765286);
      this.dockBorder = this.add.rectangle(0, 0, 848, 212, 927549, 0.65).setStrokeStyle(2, 5155038);
      this.captainFrameBg = this.add.rectangle(0, 0, 114, 114, 2390944, 1).setStrokeStyle(4, 16765286);
      this.captainPortrait = this.add.image(0, 0, "captain_portraits", 0).setOrigin(0.5, 0.72).setScale(0.32);
      this.promptText = this.add.text(0, 0, "Which nursery rhyme is Captain SeaSalt whistling?", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "20px",
        color: "#fff6d6"
      });
      this.whistleBtn = this.add.container(0, 0);
      this.whistleBtnBg = this.add.rectangle(0, 0, 176, 44, 16219904, 1).setStrokeStyle(3, 16774084).setInteractive({ useHandCursor: true });
      this.whistleBtnText = this.add.text(0, 0, "Whistle Again", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "17px",
        color: "#ffffff",
        stroke: "#5a2600",
        strokeThickness: 3
      }).setOrigin(0.5);
      this.whistleBtn.add([this.whistleBtnBg, this.whistleBtnText]);
      this.whistleBtnBg.on("pointerdown", () => {
        if (this.screenState !== "playing" || this.isSailing) return;
        this.whistleAudio.unlock();
        this.whistleAudio.playSfx("ui_click", 0.45);
        this.playCurrentWhistle();
      });
      this.whistleBtnBg.on("pointerover", () => {
        this.whistleBtnBg.setFillStyle(16752412, 1);
        this.whistleBtn.setScale(1.03);
      });
      this.whistleBtnBg.on("pointerout", () => {
        this.whistleBtnBg.setFillStyle(16219904, 1);
        this.whistleBtn.setScale(1);
      });
      this.feedbackBg = this.add.rectangle(0, 0, 360, 40, 16775393, 0.96).setStrokeStyle(3, 1059395).setVisible(false);
      this.feedbackText = this.add.text(0, 0, "", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "18px",
        color: "#102a43"
      }).setOrigin(0.5).setVisible(false);
      this.hudGroup.add([
        this.topLeftBg,
        this.topLeftTitle,
        this.topLeftWeather,
        this.topRightBg,
        this.scoreText,
        this.muteBtn,
        this.dockBg,
        this.dockBorder,
        this.captainFrameBg,
        this.captainPortrait,
        this.promptText,
        this.whistleBtn,
        this.feedbackBg,
        this.feedbackText
      ]);
      for (let i = 0; i < 4; i++) {
        const container = this.add.container(0, 0);
        const bg = this.add.rectangle(0, 0, 300, 56, 16774354, 1).setStrokeStyle(3, 13139240).setInteractive({ useHandCursor: true });
        const numBadge = this.add.rectangle(-124, 0, 30, 30, 1920649, 1).setStrokeStyle(2, 16765286);
        const numText = this.add.text(-124, 0, `${i + 1}`, {
          fontFamily: "LilitaOne, sans-serif",
          fontSize: "16px",
          color: "#ffd166"
        }).setOrigin(0.5);
        const label = this.add.text(12, 0, "Nursery Rhyme", {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "16px",
          color: "#102a43",
          align: "left",
          wordWrap: { width: 220 }
        }).setOrigin(0, 0.5);
        container.add([bg, numBadge, numText, label]);
        this.hudGroup.add(container);
        const idx = i;
        bg.on("pointerdown", () => this.handleChoiceSelected(idx));
        bg.on("pointerover", () => {
          if (!this.isInputLocked && !this.isSailing) {
            bg.setFillStyle(16770713, 1);
            container.setScale(1.02);
          }
        });
        bg.on("pointerout", () => {
          bg.setFillStyle(16774354, 1);
          container.setScale(1);
        });
        this.choiceButtons.push({
          container,
          bg,
          numBadge,
          numText,
          label,
          rhymeTitle: "",
          baseY: 0
        });
      }
      this.applyScrollFactorZeroDeep(this.hudGroup);
    }
    applyScrollFactorZeroDeep(container) {
      container.setScrollFactor(0);
      for (const child of container.list) {
        if (child instanceof import_phaser2.default.GameObjects.Container) {
          this.applyScrollFactorZeroDeep(child);
        } else if ("setScrollFactor" in child && typeof child.setScrollFactor === "function") {
          child.setScrollFactor(0);
        }
      }
    }
    buildTitleOverlay() {
      this.titleGroup = this.add.container(0, 0).setDepth(80).setScrollFactor(0);
      this.titleBackdrop = this.add.image(0, 0, "title_backdrop").setOrigin(0.5);
      this.titleShip = this.add.sprite(0, 0, "pirate_ship_sail", 0).setScale(0.45);
      this.titleShip.play("ship_sail_loop");
      this.titlePortraitFrame = this.add.rectangle(0, 0, 154, 154, 1324626, 0.92).setStrokeStyle(5, 16765286);
      this.titlePortrait = this.add.image(0, 0, "captain_portraits", 0).setOrigin(0.5, 1).setScale(0.54);
      this.titleSubPanel = this.add.rectangle(0, 0, 560, 88, 864845, 0.84).setStrokeStyle(3, 16765286);
      this.titleHeadingTop = this.add.text(0, 0, "Captain SeaSalt's", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "38px",
        color: "#fff8e1",
        stroke: "#0a2540",
        strokeThickness: 8
      }).setOrigin(0.5);
      this.titleHeadingMain = this.add.text(0, 0, "MELODY VOYAGE", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "60px",
        color: "#ffd166",
        stroke: "#0a2540",
        strokeThickness: 10
      }).setOrigin(0.5);
      this.titleSubtitle = this.add.text(
        0,
        0,
        "Listen to Captain SeaSalt whistle classic nursery rhymes\nand guess each tune to sail across 10 magical islands!",
        {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "18px",
          color: "#eef9ff",
          align: "center"
        }
      ).setOrigin(0.5);
      this.startBtn = this.add.container(0, 0);
      this.startBtnBg = this.add.rectangle(0, 0, 244, 66, 16743168, 1).setStrokeStyle(4, 16774084).setInteractive({ useHandCursor: true });
      this.startBtnText = this.add.text(0, 0, "Set Sail!", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "30px",
        color: "#ffffff",
        stroke: "#592300",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.startBtn.add([this.startBtnBg, this.startBtnText]);
      this.startBtnBg.on("pointerdown", () => this.beginVoyage());
      this.startBtnBg.on("pointerover", () => {
        this.startBtnBg.setFillStyle(16750868, 1);
        this.startBtn.setScale(1.05);
      });
      this.startBtnBg.on("pointerout", () => {
        this.startBtnBg.setFillStyle(16743168, 1);
        this.startBtn.setScale(1);
      });
      this.titleGroup.add([
        this.titleBackdrop,
        this.titleShip,
        this.titlePortraitFrame,
        this.titlePortrait,
        this.titleSubPanel,
        this.titleHeadingTop,
        this.titleHeadingMain,
        this.titleSubtitle,
        this.startBtn
      ]);
      this.applyScrollFactorZeroDeep(this.titleGroup);
    }
    buildVictoryOverlay() {
      this.victoryGroup = this.add.container(0, 0).setDepth(90).setScrollFactor(0);
      this.victoryDim = this.add.rectangle(0, 0, 1280, 720, 532534, 0.72).setOrigin(0.5);
      this.victoryCardBg = this.add.rectangle(0, 0, 680, 470, 1195100, 0.96).setStrokeStyle(6, 16765286);
      this.victoryHalo = this.add.image(0, 0, "fx_halo").setScale(0.95);
      this.victoryPortrait = this.add.image(0, 0, "captain_portraits", 3).setOrigin(0.5, 0.72).setScale(0.54);
      this.victoryHeadline = this.add.text(0, 0, "You Won!!! You are the Whistling Pirate King!", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "34px",
        color: "#ffd166",
        stroke: "#0a2540",
        strokeThickness: 7,
        align: "center",
        wordWrap: { width: 610 }
      }).setOrigin(0.5);
      this.victoryStatsText = this.add.text(0, 0, "Final Score: 0  \u2022  Best Streak: 0  \u2022  10 / 10 Islands Cleared", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "18px",
        color: "#e8f7ff",
        align: "center"
      }).setOrigin(0.5);
      this.playAgainBtn = this.add.container(0, 0);
      this.playAgainBg = this.add.rectangle(0, 0, 236, 62, 3065014, 1).setStrokeStyle(4, 16775393).setInteractive({ useHandCursor: true });
      this.playAgainText = this.add.text(0, 0, "Play Again", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "28px",
        color: "#ffffff",
        stroke: "#0a3a36",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.playAgainBtn.add([this.playAgainBg, this.playAgainText]);
      this.playAgainBg.on("pointerdown", () => this.restartVoyage());
      this.playAgainBg.on("pointerover", () => {
        this.playAgainBg.setFillStyle(3922377, 1);
        this.playAgainBtn.setScale(1.05);
      });
      this.playAgainBg.on("pointerout", () => {
        this.playAgainBg.setFillStyle(3065014, 1);
        this.playAgainBtn.setScale(1);
      });
      this.victoryGroup.add([
        this.victoryDim,
        this.victoryCardBg,
        this.victoryHalo,
        this.victoryPortrait,
        this.victoryHeadline,
        this.victoryStatsText,
        this.playAgainBtn
      ]);
      this.applyScrollFactorZeroDeep(this.victoryGroup);
    }
    setupKeyboardInput() {
      this.input.keyboard?.on("keydown", (event) => {
        if (this.screenState === "title") {
          if (event.code === "Enter" || event.code === "Space") {
            this.beginVoyage();
          }
          return;
        }
        if (this.screenState === "gameover") {
          if (event.code === "Enter" || event.code === "Space") {
            this.restartVoyage();
          }
          return;
        }
        if (this.screenState === "playing") {
          if (event.code === "Digit1" || event.code === "Numpad1") this.handleChoiceSelected(0);
          if (event.code === "Digit2" || event.code === "Numpad2") this.handleChoiceSelected(1);
          if (event.code === "Digit3" || event.code === "Numpad3") this.handleChoiceSelected(2);
          if (event.code === "Digit4" || event.code === "Numpad4") this.handleChoiceSelected(3);
          if (event.code === "KeyR" || event.code === "Space") {
            if (!this.isSailing) {
              this.whistleAudio.unlock();
              this.playCurrentWhistle();
            }
          }
          if (event.code === "KeyM") {
            this.whistleAudio.unlock();
            const muted = this.whistleAudio.toggleMute();
            this.savedStats.muted = muted;
            saveStats(this.savedStats);
            this.refreshMuteLabel();
          }
        }
      });
    }
    beginVoyage() {
      if (this.screenState !== "title") return;
      this.whistleAudio.unlock();
      this.whistleAudio.playSfx("ui_click", 0.6);
      this.whistleAudio.playSfx("sail_splash", 0.55);
      this.screenState = "playing";
      this.applyScreenVisibility();
      this.snapCameraToIsland(0);
      this.startIslandRound(0);
    }
    restartVoyage() {
      this.whistleAudio.unlock();
      this.whistleAudio.playSfx("ui_click", 0.6);
      this.whistleAudio.stopWhistle();
      this.scene.restart({ autoStart: true });
    }
    applyScreenVisibility() {
      this.titleGroup.setVisible(this.screenState === "title");
      this.hudGroup.setVisible(this.screenState === "playing");
      this.victoryGroup.setVisible(this.screenState === "gameover" && this.won);
    }
    refreshMuteLabel() {
      if (!this.muteBtnText) return;
      this.muteBtnText.setText(this.whistleAudio.isMuted() ? "Muted" : "Sound: ON");
    }
    startIslandRound(idx) {
      this.islandIndex = idx;
      this.wrongAttemptsOnCurrent = 0;
      this.isInputLocked = false;
      this.isSailing = false;
      const island = ISLANDS[idx];
      const rhyme = this.voyageRhymes[idx];
      this.weatherOverlay.applyIslandWeather(island);
      this.islandNodes.forEach((node, i) => {
        if (i < idx) {
          node.checkBadge.setVisible(true);
          node.tagBg.setStrokeStyle(2, 3065014);
          node.sprite.setAlpha(0.92);
        } else if (i === idx) {
          node.checkBadge.setVisible(false);
          node.tagBg.setStrokeStyle(3, 16765286);
          node.sprite.setAlpha(1);
        } else {
          node.checkBadge.setVisible(false);
          node.tagBg.setStrokeStyle(2, 6064821);
          node.sprite.setAlpha(0.86);
        }
      });
      this.topLeftTitle.setText(`Island ${island.id} of ${ISLANDS.length} \u2022 ${island.islandName}`);
      this.topLeftWeather.setText(`Weather: ${island.weatherName}`);
      this.refreshScoreHud();
      const options = buildChoicesForRhyme(rhyme, NURSERY_RHYMES, 4);
      for (let i = 0; i < 4; i++) {
        const btn = this.choiceButtons[i];
        btn.rhymeTitle = options[i];
        btn.label.setText(options[i]);
        btn.bg.setFillStyle(16774354, 1);
        btn.bg.setStrokeStyle(3, 13139240);
        btn.container.setAlpha(1);
        btn.container.setScale(1);
      }
      this.layoutAll();
      this.playCurrentWhistle();
    }
    playCurrentWhistle() {
      const island = ISLANDS[this.islandIndex];
      const rhyme = this.voyageRhymes[this.islandIndex];
      if (!island || !rhyme) return;
      this.captainPortrait.setFrame(1);
      this.showFeedback(`Whistling Island ${island.id} tune... Listen closely!`, 2.6, 16775393, 1059395);
      this.whistleAudio.playMelody(
        rhyme.melody,
        rhyme.tempoBpm,
        (_noteIdx, freq) => {
          this.spawnMusicalNote(freq);
        },
        () => {
          if (this.screenState === "playing" && !this.isSailing) {
            this.captainPortrait.setFrame(0);
          }
        }
      );
    }
    spawnMusicalNote(freq) {
      const W = this.scale.width;
      const isNarrow = W < 720;
      const portraitX = this.captainFrameBg.x + (isNarrow ? 18 : 26);
      const portraitY = this.captainFrameBg.y - 24;
      this.createFloatingNote(portraitX, portraitY, freq, true);
      this.createFloatingNote(this.ship.x + 12, this.ship.y - 42, freq, false);
    }
    createFloatingNote(x, y, freq, isHud) {
      const sprite = this.add.image(x, y, "fx_note").setDepth(isHud ? 75 : 35).setScale(isHud ? 0.68 : 0.88);
      if (isHud) sprite.setScrollFactor(0);
      const tints = [16765286, 8054146, 6610911, 16752412];
      const tint = tints[Math.floor(freq / 80 % tints.length)];
      sprite.setTint(tint);
      this.floatingNotes.push({
        sprite,
        vx: (Math.random() - 0.35) * 32,
        vy: -52 - Math.random() * 24,
        life: 0,
        maxLife: 1.15,
        wobblePhase: Math.random() * Math.PI * 2
      });
    }
    handleChoiceSelected(index) {
      if (this.screenState !== "playing" || this.isInputLocked || this.isSailing) return;
      const btn = this.choiceButtons[index];
      if (!btn || btn.container.alpha < 0.6) return;
      this.whistleAudio.unlock();
      const rhyme = this.voyageRhymes[this.islandIndex];
      if (!rhyme) return;
      if (btn.rhymeTitle === rhyme.title) {
        this.isInputLocked = true;
        this.whistleAudio.stopWhistle();
        this.whistleAudio.playSfx("crew_cheer", 0.75);
        this.whistleAudio.playSfx("sail_splash", 0.55);
        btn.bg.setFillStyle(8449433, 1);
        btn.bg.setStrokeStyle(4, 1800771);
        this.captainPortrait.setFrame(0);
        const bonus = this.wrongAttemptsOnCurrent === 0 ? 100 : 50;
        this.streak = this.wrongAttemptsOnCurrent === 0 ? this.streak + 1 : 1;
        if (this.streak > this.bestStreak) this.bestStreak = this.streak;
        this.score += bonus + this.streak * 15;
        this.refreshScoreHud();
        this.showFeedback("Hooray! Full sail ahead, crew!", 1.7, 14218204, 1786674);
        this.spawnConfettiBurst(this.ship.x, this.ship.y - 20, 32, false);
        this.islandNodes[this.islandIndex].checkBadge.setVisible(true);
        this.sailToNextIsland();
      } else {
        this.wrongAttemptsOnCurrent++;
        this.streak = 0;
        this.refreshScoreHud();
        this.whistleAudio.playSfx("oops", 0.7);
        this.isInputLocked = true;
        this.captainPortrait.setFrame(2);
        btn.bg.setFillStyle(16764117, 1);
        btn.bg.setStrokeStyle(3, 13178954);
        this.showFeedback("Oops! Listen closely, matey!", 1.2, 16770540, 8392495);
        this.tweens.add({
          targets: btn.container,
          x: btn.container.x + 8,
          duration: 55,
          yoyo: true,
          repeat: 4,
          onComplete: () => {
            btn.container.setAlpha(0.58);
          }
        });
        this.tweens.add({
          targets: this.ship,
          angle: -8,
          duration: 90,
          yoyo: true,
          repeat: 3,
          onComplete: () => {
            this.ship.setAngle(0);
          }
        });
        this.time.delayedCall(620, () => {
          if (this.screenState === "playing" && !this.isSailing) {
            this.isInputLocked = false;
            if (!this.whistleAudio.isWhistling()) {
              this.captainPortrait.setFrame(0);
            }
          }
        });
      }
    }
    sailToNextIsland() {
      this.isSailing = true;
      const isFinalIsland = this.islandIndex >= ISLANDS.length - 1;
      this.tweens.add({
        targets: this.ship,
        scaleX: this.shipBaseScale * 1.18,
        scaleY: this.shipBaseScale * 1.18,
        duration: 280,
        yoyo: true,
        ease: "Back.easeOut"
      });
      if (isFinalIsland) {
        const last = this.islandNodes[this.islandIndex];
        this.tweens.add({
          targets: this.ship,
          x: last.x + 40,
          y: last.y + 38,
          duration: 1350,
          ease: "Sine.easeInOut",
          onComplete: () => {
            this.isSailing = false;
            this.triggerVictory();
          }
        });
        return;
      }
      const nextIdx = this.islandIndex + 1;
      const nextNode = this.islandNodes[nextIdx];
      const destX = nextNode.x - 175;
      const destY = nextNode.y + 24;
      this.tweens.add({
        targets: this.ship,
        x: destX,
        y: destY,
        duration: 1450,
        ease: "Cubic.easeInOut",
        onComplete: () => {
          this.isSailing = false;
          this.startIslandRound(nextIdx);
        }
      });
    }
    triggerVictory() {
      this.screenState = "gameover";
      this.won = true;
      this.isInputLocked = false;
      this.whistleAudio.stopWhistle();
      this.whistleAudio.playSfx("victory_fanfare", 0.8);
      this.savedStats.bestScore = Math.max(this.savedStats.bestScore, this.score);
      this.savedStats.victories += 1;
      saveStats(this.savedStats);
      this.victoryStatsText.setText(
        `Final Score: ${this.score}  \u2022  Best Streak: ${this.bestStreak}  \u2022  10 / 10 Islands Cleared`
      );
      this.applyScreenVisibility();
      this.layoutAll();
      const W = this.scale.width;
      const H = this.scale.height;
      this.spawnConfettiBurst(W * 0.25, H * 0.35, 36, true);
      this.spawnConfettiBurst(W * 0.75, H * 0.35, 36, true);
    }
    spawnConfettiBurst(x, y, count, isHud) {
      const colors = [16734558, 16763450, 9095462, 1671876, 13073919, 16777215];
      for (let i = 0; i < count; i++) {
        const piece = this.add.image(x, y, "fx_confetti").setTint(colors[i % colors.length]).setDepth(isHud ? 95 : 36).setScale(0.75 + Math.random() * 0.7);
        if (isHud) piece.setScrollFactor(0);
        const angle = Math.random() * Math.PI * 2;
        const speed = 110 + Math.random() * 240;
        this.confettiPieces.push({
          sprite: piece,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 120,
          gravity: 340,
          rotSpeed: (Math.random() - 0.5) * 10,
          life: 0,
          maxLife: 1.4 + Math.random() * 0.6
        });
      }
    }
    showFeedback(msg, durationSec, bgHex, textHex) {
      this.feedbackText.setText(msg);
      this.feedbackText.setColor("#" + textHex.toString(16).padStart(6, "0"));
      this.feedbackBg.setFillStyle(bgHex, 0.96);
      this.feedbackBg.setSize(Math.max(260, Math.min(this.scale.width - 36, this.feedbackText.width + 44)), 38);
      this.feedbackBg.setVisible(true);
      this.feedbackText.setVisible(true);
      this.feedbackTimer = durationSec;
    }
    refreshScoreHud() {
      this.scoreText.setText(`Score: ${this.score}  \u2022  Streak: ${this.streak}`);
    }
    snapCameraToIsland(idx) {
      const node = this.islandNodes[idx];
      if (!node) return;
      const W = this.scale.width;
      const H = this.scale.height;
      const dockH = this.getDockHeight(W, H);
      const seaCenterY = (74 + (H - 12 - dockH)) * 0.5;
      const focusX = node.x - 55;
      const focusY = node.y + 18;
      this.camTarget.x = focusX - W / 2;
      this.camTarget.y = focusY - seaCenterY;
      this.cameras.main.setScroll(this.camTarget.x, this.camTarget.y);
    }
    getDockHeight(W, H) {
      if (W < 720) return Math.min(252, Math.max(190, H * 0.42));
      if (H < 500) return 148;
      return Math.min(220, H * 0.35);
    }
    handleResize() {
      this.layoutAll();
    }
    layoutAll() {
      const W = this.scale.width;
      const H = this.scale.height;
      const isNarrow = W < 720;
      const isShort = H < 500;
      const isCompact = W < 540 || H < 540;
      this.oceanTile.setPosition(W / 2, H / 2).setSize(W, H);
      this.weatherOverlay.resize(W, H);
      const bgScale = Math.max(W / this.titleBackdrop.width, H / this.titleBackdrop.height);
      this.titleBackdrop.setPosition(W / 2, H / 2).setScale(bgScale);
      const titleShipScale = isShort ? 0.3 : Math.min(0.48, Math.max(0.28, W / 2200));
      this.titleShip.setPosition(W * 0.2, isShort ? H * 0.76 : H * 0.72).setScale(titleShipScale);
      const titlePortScale = isShort ? 0.28 : isCompact ? 0.32 : 0.44;
      const frameSize = isShort ? 92 : isCompact ? 104 : 144;
      const portX = W * 0.82;
      const portCenterY = isShort ? H * 0.74 : H * 0.74;
      this.titlePortraitFrame.setPosition(portX, portCenterY).setSize(frameSize, frameSize);
      this.titlePortrait.setOrigin(0.5, 1).setPosition(portX, portCenterY + frameSize / 2 - 3).setScale(titlePortScale);
      const topY = isShort ? 38 : Math.max(54, H * 0.16);
      this.titleHeadingTop.setFontSize(isShort ? "22px" : isCompact ? "26px" : "38px").setPosition(W / 2, topY);
      this.titleHeadingMain.setFontSize(isShort ? "36px" : isCompact ? "40px" : "60px").setPosition(W / 2, topY + (isShort ? 34 : isCompact ? 40 : 54));
      const subW = Math.min(W - 36, 620);
      const subH = isShort ? 58 : isCompact ? 76 : 84;
      const subY = topY + (isShort ? 88 : isCompact ? 114 : 140);
      this.titleSubPanel.setPosition(W / 2, subY).setSize(subW, subH);
      this.titleSubtitle.setFontSize(isShort ? "13px" : isCompact ? "14px" : "18px").setWordWrapWidth(subW - 28).setPosition(W / 2, subY);
      const btnY = isShort ? Math.min(H - 44, subY + subH / 2 + 44) : Math.min(H - 64, subY + subH / 2 + 58);
      this.startBtn.setPosition(W / 2, btnY);
      this.startBtnBg.setSize(isShort ? 190 : isCompact ? 204 : 244, isShort ? 48 : isCompact ? 56 : 66);
      this.startBtnText.setFontSize(isShort ? "23px" : isCompact ? "25px" : "30px");
      const topPad = isShort ? 8 : 14;
      const muteW = isCompact ? 90 : 108;
      const muteH = isShort ? 38 : 44;
      this.muteBtn.setPosition(W - topPad - muteW / 2, topPad + muteH / 2);
      this.muteBtnBg.setSize(muteW, muteH);
      this.muteBtnText.setFontSize(isCompact ? "13px" : "14px");
      const scoreW = isCompact ? 156 : 210;
      const scoreRight = W - topPad - muteW - 10;
      this.topRightBg.setPosition(scoreRight - scoreW / 2, topPad + muteH / 2).setSize(scoreW, muteH);
      this.scoreText.setFontSize(isCompact ? "13px" : "15px").setPosition(scoreRight - scoreW / 2, topPad + muteH / 2);
      const maxLeftW = Math.max(150, scoreRight - scoreW - topPad - 12);
      const leftW = Math.min(isNarrow ? maxLeftW : 370, maxLeftW);
      const leftH = isShort ? 46 : isCompact ? 52 : 56;
      this.topLeftBg.setPosition(topPad + leftW / 2, topPad + leftH / 2).setSize(leftW, leftH);
      this.topLeftTitle.setFontSize(isCompact ? "14px" : "18px").setWordWrapWidth(leftW - 20).setPosition(topPad + 12, topPad + (isShort ? 6 : 8));
      this.topLeftWeather.setFontSize(isCompact ? "11px" : "13px").setPosition(topPad + 12, topPad + (isShort ? 26 : isCompact ? 31 : 33));
      const dockH = this.getDockHeight(W, H);
      const dockW = Math.min(W - 24, 920);
      const dockMarginBottom = isShort ? 8 : 12;
      const dockCenterY = H - dockMarginBottom - dockH / 2;
      const dockLeft = W / 2 - dockW / 2;
      const dockTop = dockCenterY - dockH / 2;
      this.dockBg.setPosition(W / 2, dockCenterY).setSize(dockW, dockH);
      this.dockBorder.setPosition(W / 2, dockCenterY).setSize(dockW - 12, dockH - 12);
      this.feedbackBg.setPosition(W / 2, dockTop - (isShort ? 22 : 26));
      this.feedbackText.setPosition(W / 2, dockTop - (isShort ? 22 : 26));
      if (!isNarrow) {
        const capColX = dockLeft + (isShort ? 92 : 114);
        const frameSz = isShort ? 74 : 108;
        const frameCenterY = isShort ? dockTop + 46 : dockCenterY - 26;
        this.captainFrameBg.setPosition(capColX, frameCenterY).setSize(frameSz, frameSz);
        this.captainPortrait.setOrigin(0.5, 1).setPosition(capColX, frameCenterY + frameSz / 2 - 2).setScale(frameSz / 326);
        this.whistleBtn.setPosition(capColX, isShort ? dockTop + 114 : dockCenterY + 62);
        this.whistleBtnBg.setSize(isShort ? 148 : 172, isShort ? 34 : 42);
        this.whistleBtnText.setFontSize(isShort ? "14px" : "16px");
        const gridLeft = dockLeft + (isShort ? 186 : 224);
        const gridRight = dockLeft + dockW - 18;
        const gridW = gridRight - gridLeft;
        const colGap = 12;
        const rowGap = isShort ? 8 : 12;
        const btnW = (gridW - colGap) / 2;
        const btnH = isShort ? 42 : 58;
        this.promptText.setOrigin(0, 0.5).setFontSize(isShort ? "15px" : "20px").setWordWrapWidth(gridW).setPosition(gridLeft, dockTop + (isShort ? 19 : 28));
        const gridTopY = dockTop + (isShort ? 58 : 80);
        for (let i = 0; i < 4; i++) {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const bx = gridLeft + btnW / 2 + col * (btnW + colGap);
          const by = gridTopY + row * (btnH + rowGap);
          const cb = this.choiceButtons[i];
          cb.baseY = by;
          cb.container.setPosition(bx, by);
          cb.bg.setSize(btnW, btnH);
          const badgeSz = isShort ? 24 : 30;
          cb.numBadge.setPosition(-btnW / 2 + 22, 0).setSize(badgeSz, badgeSz);
          cb.numText.setPosition(-btnW / 2 + 22, 0).setFontSize(isShort ? "14px" : "16px");
          cb.label.setFontSize(isShort ? "13px" : "15px").setWordWrapWidth(btnW - 54).setPosition(-btnW / 2 + 44, 0);
          if (cb.label.height > btnH - 6) {
            cb.label.setFontSize(isShort ? "11px" : "13px");
          }
        }
      } else {
        const headerY = dockTop + 40;
        this.captainFrameBg.setPosition(dockLeft + 46, headerY).setSize(62, 62);
        this.captainPortrait.setOrigin(0.5, 1).setPosition(dockLeft + 46, headerY + 29).setScale(0.19);
        const whistleW = 128;
        this.whistleBtn.setPosition(dockLeft + dockW - whistleW / 2 - 14, headerY);
        this.whistleBtnBg.setSize(whistleW, 38);
        this.whistleBtnText.setFontSize("14px");
        const promptMaxW = Math.max(120, dockW - 86 - whistleW - 24);
        this.promptText.setOrigin(0, 0.5).setFontSize("14px").setWordWrapWidth(promptMaxW).setPosition(dockLeft + 88, headerY);
        const gridLeft = dockLeft + 14;
        const gridW = dockW - 28;
        const colGap = 10;
        const rowGap = 10;
        const btnW = (gridW - colGap) / 2;
        const btnH = Math.max(52, (dockH - 94 - rowGap) / 2);
        const gridTopY = dockTop + 82 + btnH / 2;
        for (let i = 0; i < 4; i++) {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const bx = gridLeft + btnW / 2 + col * (btnW + colGap);
          const by = gridTopY + row * (btnH + rowGap);
          const cb = this.choiceButtons[i];
          cb.baseY = by;
          cb.container.setPosition(bx, by);
          cb.bg.setSize(btnW, btnH);
          cb.numBadge.setPosition(-btnW / 2 + 18, 0).setSize(22, 22);
          cb.numText.setPosition(-btnW / 2 + 18, 0).setFontSize("13px");
          cb.label.setFontSize("13px").setWordWrapWidth(btnW - 42).setPosition(-btnW / 2 + 36, 0);
          if (cb.label.height > btnH - 6) {
            cb.label.setFontSize("11px");
          }
        }
      }
      this.victoryDim.setPosition(W / 2, H / 2).setSize(W, H);
      const cardW = Math.min(W - 28, 680);
      const cardH = isShort ? Math.min(H - 20, 354) : Math.min(H - 28, 470);
      this.victoryCardBg.setPosition(W / 2, H / 2).setSize(cardW, cardH);
      const vicTop = H / 2 - cardH / 2;
      this.victoryHalo.setPosition(W / 2, vicTop + (isShort ? 78 : 114)).setScale(isShort ? 0.54 : isCompact ? 0.72 : 0.92);
      this.victoryPortrait.setOrigin(0.5, 1).setPosition(W / 2, vicTop + (isShort ? 132 : isCompact ? 186 : 206)).setScale(isShort ? 0.32 : isCompact ? 0.42 : 0.54);
      this.victoryHeadline.setFontSize(isShort ? "22px" : isCompact ? "24px" : "33px").setWordWrapWidth(cardW - 44).setPosition(W / 2, vicTop + (isShort ? 174 : isCompact ? 228 : 258));
      this.victoryStatsText.setFontSize(isShort ? "13px" : isCompact ? "14px" : "18px").setWordWrapWidth(cardW - 44).setPosition(W / 2, vicTop + (isShort ? 236 : isCompact ? 302 : 336));
      this.playAgainBtn.setPosition(W / 2, vicTop + cardH - (isShort ? 44 : 56));
      this.playAgainBg.setSize(isShort ? 190 : isCompact ? 200 : 236, isShort ? 46 : isCompact ? 52 : 62);
      this.playAgainText.setFontSize(isShort ? "21px" : isCompact ? "23px" : "28px");
    }
    update(_time, deltaMs) {
      if (this.pausedState) return;
      this.stepSimulation(Math.min(deltaMs, 100) / 1e3);
    }
    stepSimulation(dt) {
      this.timeAccum += dt;
      if (this.screenState === "playing") {
        const H = this.scale.height;
        const topHudBottom = H < 500 ? 54 : 74;
        const dockMargin = H < 500 ? 8 : 12;
        const seaCenterY = (topHudBottom + (H - dockMargin - this.getDockHeight(this.scale.width, H))) * 0.5;
        const focusX = this.ship.x + 48;
        const focusY = this.ship.y - 12;
        const desiredCamX = focusX - this.scale.width / 2;
        const desiredCamY = focusY - seaCenterY;
        const lerpFactor = 1 - Math.exp(-4.5 * dt);
        this.camTarget.x = import_phaser2.default.Math.Linear(this.camTarget.x, desiredCamX, lerpFactor);
        this.camTarget.y = import_phaser2.default.Math.Linear(this.camTarget.y, desiredCamY, lerpFactor);
        this.cameras.main.setScroll(this.camTarget.x, this.camTarget.y);
        this.oceanTile.tilePositionX = this.cameras.main.scrollX * 0.9 + this.timeAccum * 18;
        this.oceanTile.tilePositionY = this.cameras.main.scrollY * 0.9 + Math.sin(this.timeAccum * 0.6) * 8;
      } else {
        this.oceanTile.tilePositionX += 20 * dt;
      }
      const prevBob = this.shipBobOffset;
      this.shipBobOffset = Math.sin(this.timeAccum * 2.6) * 4.5;
      this.ship.y += this.shipBobOffset - prevBob;
      if (this.titleShip && this.titleGroup.visible) {
        this.titleShip.y = this.scale.height * 0.72 + Math.sin(this.timeAccum * 2.2) * 7;
      }
      if (this.victoryHalo && this.victoryGroup.visible) {
        this.victoryHalo.rotation += 0.45 * dt;
        this.victoryFireworkTimer -= dt;
        if (this.victoryFireworkTimer <= 0) {
          this.victoryFireworkTimer = 0.85;
          const fx = this.scale.width * (0.15 + Math.random() * 0.7);
          const fy = this.scale.height * (0.15 + Math.random() * 0.35);
          this.spawnConfettiBurst(fx, fy, 18, true);
        }
      }
      for (let i = 0; i < this.islandNodes.length; i++) {
        const node = this.islandNodes[i];
        const pulse = 1 + Math.sin(this.timeAccum * 2.1 + i) * 0.04;
        node.foam.setScale(pulse, pulse * 0.96);
      }
      if (this.isSailing) {
        this.wakeTimer -= dt;
        if (this.wakeTimer <= 0) {
          this.wakeTimer = 0.09;
          const wake = this.add.image(this.ship.x - 42, this.ship.y + 34, "fx_wake").setDepth(18).setScale(0.7).setAlpha(0.75);
          this.tweens.add({
            targets: wake,
            scale: 1.5,
            alpha: 0,
            x: wake.x - 30,
            duration: 550,
            onComplete: () => wake.destroy()
          });
        }
      }
      this.whistleAudio.update(dt);
      this.weatherOverlay.update(dt);
      for (let i = this.floatingNotes.length - 1; i >= 0; i--) {
        const n2 = this.floatingNotes[i];
        n2.life += dt;
        if (n2.life >= n2.maxLife) {
          n2.sprite.destroy();
          this.floatingNotes.splice(i, 1);
          continue;
        }
        n2.sprite.x += (n2.vx + Math.sin(n2.life * 6 + n2.wobblePhase) * 20) * dt;
        n2.sprite.y += n2.vy * dt;
        const t = n2.life / n2.maxLife;
        n2.sprite.setAlpha(1 - t * t);
      }
      for (let i = this.confettiPieces.length - 1; i >= 0; i--) {
        const c = this.confettiPieces[i];
        c.life += dt;
        if (c.life >= c.maxLife) {
          c.sprite.destroy();
          this.confettiPieces.splice(i, 1);
          continue;
        }
        c.vy += c.gravity * dt;
        c.sprite.x += c.vx * dt;
        c.sprite.y += c.vy * dt;
        c.sprite.rotation += c.rotSpeed * dt;
        c.sprite.setAlpha(1 - (c.life / c.maxLife) ** 2);
      }
      if (this.feedbackTimer > 0) {
        this.feedbackTimer -= dt;
        if (this.feedbackTimer <= 0) {
          this.feedbackBg.setVisible(false);
          this.feedbackText.setVisible(false);
        }
      }
      this.pollGamepad();
    }
    pollGamepad() {
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads && pads[0];
      if (!pad) return;
      const pressedNow = pad.buttons.map((b) => Boolean(b && b.pressed));
      const justPressed = (idx) => Boolean(pressedNow[idx]) && !Boolean(this.prevGamepadButtons[idx]);
      if (this.screenState === "title" && justPressed(0)) {
        this.beginVoyage();
      } else if (this.screenState === "gameover" && justPressed(0)) {
        this.restartVoyage();
      } else if (this.screenState === "playing") {
        if (justPressed(0)) this.handleChoiceSelected(0);
        if (justPressed(1)) this.handleChoiceSelected(1);
        if (justPressed(2)) this.handleChoiceSelected(2);
        if (justPressed(3)) this.handleChoiceSelected(3);
        if (justPressed(9) || justPressed(5)) {
          if (!this.isSailing) {
            this.whistleAudio.unlock();
            this.playCurrentWhistle();
          }
        }
      }
      this.prevGamepadButtons = pressedNow;
    }
    registerGameHandle() {
      const self = this;
      window.game = {
        get state() {
          const island = ISLANDS[self.islandIndex] ?? ISLANDS[0];
          const rhyme = self.voyageRhymes[self.islandIndex];
          return {
            screen: self.screenState,
            score: self.score,
            lives: 1,
            islandIndex: self.islandIndex + 1,
            totalIslands: ISLANDS.length,
            streak: self.streak,
            bestStreak: self.bestStreak,
            muted: self.whistleAudio ? self.whistleAudio.isMuted() : false,
            sailing: self.isSailing,
            whistling: self.whistleAudio ? self.whistleAudio.isWhistling() : false,
            won: self.won,
            currentIslandName: island.islandName,
            currentWeather: island.weatherName,
            currentRhymeTitle: rhyme?.title ?? "",
            rhymeLibrarySize: NURSERY_RHYMES.length,
            voyageRhymes: self.voyageRhymes.map((r) => r.title),
            choices: self.choiceButtons.map((b) => b.rhymeTitle),
            correctChoiceIndex: rhyme ? self.choiceButtons.findIndex((b) => b.rhymeTitle === rhyme.title) : -1,
            player: {
              x: Math.round(self.ship.x),
              y: Math.round(self.ship.y),
              island: self.islandIndex + 1
            }
          };
        },
        sim(seconds) {
          const steps = Math.max(1, Math.round(seconds / (1 / 60)));
          for (let i = 0; i < steps; i++) {
            self.stepSimulation(1 / 60);
          }
        },
        pause() {
          self.pausedState = true;
        },
        resume() {
          self.pausedState = false;
        }
      };
    }
    onShutdown() {
      this.scale.off("resize", this.handleResize, this);
      if (this.whistleAudio) {
        this.whistleAudio.destroy();
      }
    }
  };

  // src/main.ts
  function enableTileSpriteHardwareRepeat(game2) {
    const renderer = game2.renderer;
    const nodes = renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched || !texturer.run) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser3.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser3.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
      if (submitter._renderOptions) {
        submitter._renderOptions.wrapFrame = !hwRepeat;
      }
      if (hwRepeat && this.uvMatrix) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  var config = {
    type: import_phaser3.default.AUTO,
    parent: "game-container",
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: "#0d4f7c",
    scale: {
      mode: import_phaser3.default.Scale.RESIZE,
      autoCenter: import_phaser3.default.Scale.CENTER_BOTH
    },
    render: {
      antialias: true,
      mipmapFilter: "LINEAR_MIPMAP_LINEAR"
    },
    callbacks: {
      postBoot: (game2) => {
        enableTileSpriteHardwareRepeat(game2);
      }
    },
    scene: [BootScene, VoyageScene]
  };
  var game = new import_phaser3.default.Game(config);
  game.canvas?.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
  });
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWd3ejRYZy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9zY2VuZXMvQm9vdFNjZW5lLnRzIiwgIi4uL3NyYy9kYXRhL2lzbGFuZHMudHMiLCAiLi4vc3JjL3NjZW5lcy9Wb3lhZ2VTY2VuZS50cyIsICIuLi9zcmMvZGF0YS9udXJzZXJ5Umh5bWVzLnRzIiwgIi4uL3NyYy9hdWRpby9XaGlzdGxlQXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvV2VhdGhlck92ZXJsYXkudHMiLCAiLi4vc3JjL3BsYXRmb3JtLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEJvb3RTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0Jvb3RTY2VuZSc7XG5pbXBvcnQgeyBWb3lhZ2VTY2VuZSB9IGZyb20gJy4vc2NlbmVzL1ZveWFnZVNjZW5lJztcblxuZnVuY3Rpb24gZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWU6IFBoYXNlci5HYW1lKTogdm9pZCB7XG4gIGNvbnN0IHJlbmRlcmVyID0gZ2FtZS5yZW5kZXJlciBhcyB1bmtub3duIGFzIHtcbiAgICByZW5kZXJOb2Rlcz86IHtcbiAgICAgIGdldE5vZGU/OiAobmFtZTogc3RyaW5nKSA9PiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVuZGVmaW5lZDtcbiAgICB9O1xuICB9O1xuICBjb25zdCBub2RlcyA9IHJlbmRlcmVyPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpIGFzXG4gICAgfCB7IF9yZW5kZXJPcHRpb25zPzogeyB3cmFwRnJhbWU/OiBib29sZWFuIH0gfVxuICAgIHwgdW5kZWZpbmVkO1xuICBjb25zdCB0ZXh0dXJlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1RleHR1cmVyVGlsZVNwcml0ZScpIGFzXG4gICAgfCB7XG4gICAgICAgIF9od1JlcGVhdFBhdGNoZWQ/OiBib29sZWFuO1xuICAgICAgICBydW4/OiAoY3R4OiB1bmtub3duLCBnbzogeyBpc0Nyb3BwZWQ/OiBib29sZWFuIH0sIGVsOiB1bmtub3duKSA9PiB2b2lkO1xuICAgICAgICBmcmFtZT86IHtcbiAgICAgICAgICB1MDogbnVtYmVyO1xuICAgICAgICAgIHYwOiBudW1iZXI7XG4gICAgICAgICAgdTE6IG51bWJlcjtcbiAgICAgICAgICB2MTogbnVtYmVyO1xuICAgICAgICAgIHNvdXJjZT86IHsgZ2xUZXh0dXJlPzogeyB3cmFwUz86IG51bWJlcjsgd3JhcFQ/OiBudW1iZXIgfSB9O1xuICAgICAgICB9O1xuICAgICAgICB1dk1hdHJpeD86IHsgcXVhZDogbnVtYmVyW10gfTtcbiAgICAgIH1cbiAgICB8IHVuZGVmaW5lZDtcblxuICBpZiAoIXN1Ym1pdHRlciB8fCAhdGV4dHVyZXIgfHwgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCB8fCAhdGV4dHVyZXIucnVuKSByZXR1cm47XG4gIHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQgPSB0cnVlO1xuICBjb25zdCBvcmlnUnVuID0gdGV4dHVyZXIucnVuO1xuICB0ZXh0dXJlci5ydW4gPSBmdW5jdGlvbiAoY3R4OiB1bmtub3duLCBnbzogeyBpc0Nyb3BwZWQ/OiBib29sZWFuIH0sIGVsOiB1bmtub3duKSB7XG4gICAgb3JpZ1J1bi5jYWxsKHRoaXMsIGN0eCwgZ28sIGVsKTtcbiAgICBjb25zdCBmID0gdGhpcy5mcmFtZTtcbiAgICBjb25zdCBnbFRleCA9IGY/LnNvdXJjZT8uZ2xUZXh0dXJlO1xuICAgIGNvbnN0IGh3UmVwZWF0ID1cbiAgICAgICFnby5pc0Nyb3BwZWQgJiZcbiAgICAgIGdsVGV4Py53cmFwUyA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZ2xUZXg/LndyYXBUID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBmLnUwID09PSAwICYmXG4gICAgICBmLnYwID09PSAxICYmXG4gICAgICBmLnUxID09PSAxICYmXG4gICAgICBmLnYxID09PSAwO1xuICAgIGlmIChzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMpIHtcbiAgICAgIHN1Ym1pdHRlci5fcmVuZGVyT3B0aW9ucy53cmFwRnJhbWUgPSAhaHdSZXBlYXQ7XG4gICAgfVxuICAgIGlmIChod1JlcGVhdCAmJiB0aGlzLnV2TWF0cml4KSB7XG4gICAgICBjb25zdCBxID0gdGhpcy51dk1hdHJpeC5xdWFkO1xuICAgICAgcVsxXSA9IDEgLSBxWzFdO1xuICAgICAgcVszXSA9IDEgLSBxWzNdO1xuICAgICAgcVs1XSA9IDEgLSBxWzVdO1xuICAgICAgcVs3XSA9IDEgLSBxWzddO1xuICAgIH1cbiAgfTtcbn1cblxuY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICBiYWNrZ3JvdW5kQ29sb3I6ICcjMGQ0ZjdjJyxcbiAgc2NhbGU6IHtcbiAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5DRU5URVJfQk9USCxcbiAgfSxcbiAgcmVuZGVyOiB7XG4gICAgYW50aWFsaWFzOiB0cnVlLFxuICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgfSxcbiAgY2FsbGJhY2tzOiB7XG4gICAgcG9zdEJvb3Q6IChnYW1lKSA9PiB7XG4gICAgICBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQoZ2FtZSk7XG4gICAgfSxcbiAgfSxcbiAgc2NlbmU6IFtCb290U2NlbmUsIFZveWFnZVNjZW5lXSxcbn07XG5cbmNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoY29uZmlnKTtcblxuLy8gRW5zdXJlIFdlYkdMIGNvbnRleHQgbG9zcyBkb2Vzbid0IGxlYXZlIGEgYnJva2VuIGxvb3BcbmdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgZS5wcmV2ZW50RGVmYXVsdCgpO1xufSk7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgSVNMQU5EUyB9IGZyb20gJy4uL2RhdGEvaXNsYW5kcyc7XG5cbmV4cG9ydCBjbGFzcyBCb290U2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGZvbnRzUmVhZHkgPSBmYWxzZTtcbiAgcHJpdmF0ZSBhc3NldHNSZWFkeSA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnQm9vdFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcblxuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKHdpZHRoIC8gMiwgaGVpZ2h0IC8gMiwgd2lkdGgsIGhlaWdodCwgMHgwZDRmN2MpO1xuICAgIGNvbnN0IGJhckJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUod2lkdGggLyAyLCBoZWlnaHQgLyAyICsgMjQsIE1hdGgubWluKDM0MCwgd2lkdGggKiAwLjcpLCAyMiwgMHgwNzJkNDcpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMywgMHhmZmQxNjYpO1xuICAgIGNvbnN0IGJhckZpbGwgPSB0aGlzLmFkZC5yZWN0YW5nbGUoXG4gICAgICB3aWR0aCAvIDIgLSBiYXJCZy53aWR0aCAvIDIgKyA0LFxuICAgICAgaGVpZ2h0IC8gMiArIDI0LFxuICAgICAgMCxcbiAgICAgIDE0LFxuICAgICAgMHhmZmQxNjYsXG4gICAgKS5zZXRPcmlnaW4oMCwgMC41KTtcblxuICAgIGNvbnN0IGxhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHdpZHRoIC8gMiwgaGVpZ2h0IC8gMiAtIDE4LCAnSG9pc3RpbmcgdGhlIFNhaWxzLi4uJywge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyNnB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmNmQ2JyxcbiAgICAgICAgc3Ryb2tlOiAnIzA3MmQ0NycsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICB0aGlzLmxvYWQub24oJ3Byb2dyZXNzJywgKHZhbDogbnVtYmVyKSA9PiB7XG4gICAgICBiYXJGaWxsLndpZHRoID0gTWF0aC5tYXgoNCwgKGJhckJnLndpZHRoIC0gOCkgKiB2YWwpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5sb2FkLm9uKCdjb21wbGV0ZScsICgpID0+IHtcbiAgICAgIGJnLmRlc3Ryb3koKTtcbiAgICAgIGJhckJnLmRlc3Ryb3koKTtcbiAgICAgIGJhckZpbGwuZGVzdHJveSgpO1xuICAgICAgbGFiZWwuZGVzdHJveSgpO1xuICAgIH0pO1xuXG4gICAgLy8gSW1hZ2VzICYgU3ByaXRlc2hlZXRzXG4gICAgdGhpcy5sb2FkLmltYWdlKCdvY2Vhbl90aWxlJywgJ2Fzc2V0cy9zcHJpdGVzL29jZWFuX3RpbGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0aXRsZV9iYWNrZHJvcCcsICdhc3NldHMvYmFja2dyb3VuZHMvdGl0bGVfYmFja2Ryb3AucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwaXJhdGVfc2hpcCcsICdhc3NldHMvc3ByaXRlcy9waXJhdGVfc2hpcC5wbmcnKTtcblxuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgncGlyYXRlX3NoaXBfc2FpbCcsICdhc3NldHMvc3ByaXRlcy9waXJhdGVfc2hpcF9zYWlsXzh4NC5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiA1MTIsXG4gICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgICAgZW5kRnJhbWU6IDI3LFxuICAgIH0pO1xuXG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdjYXB0YWluX3BvcnRyYWl0cycsICdhc3NldHMvc3ByaXRlcy9jYXB0YWluX3BvcnRyYWl0c180eDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICAgIGVuZEZyYW1lOiAzLFxuICAgIH0pO1xuXG4gICAgZm9yIChjb25zdCBpc2xhbmQgb2YgSVNMQU5EUykge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKGlzbGFuZC50ZXh0dXJlS2V5LCBgYXNzZXRzL3Nwcml0ZXMvJHtpc2xhbmQudGV4dHVyZUtleX0ucG5nYCk7XG4gICAgfVxuXG4gICAgLy8gQXVkaW9cbiAgICB0aGlzLmxvYWQuYXVkaW8oJ3NlYV9zaGFudHlfYmdtJywgJ2Fzc2V0cy9hdWRpby9zZWFfc2hhbnR5X2JnbS53YXYnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ3VpX2NsaWNrJywgJ2Fzc2V0cy9hdWRpby91aV9jbGljay53YXYnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ2NyZXdfY2hlZXInLCAnYXNzZXRzL2F1ZGlvL2NyZXdfY2hlZXIud2F2Jyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdzYWlsX3NwbGFzaCcsICdhc3NldHMvYXVkaW8vc2FpbF9zcGxhc2gud2F2Jyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdvb3BzJywgJ2Fzc2V0cy9hdWRpby9vb3BzLndhdicpO1xuICAgIHRoaXMubG9hZC5hdWRpbygndmljdG9yeV9mYW5mYXJlJywgJ2Fzc2V0cy9hdWRpby92aWN0b3J5X2ZhbmZhcmUud2F2Jyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuYXNzZXRzUmVhZHkgPSB0cnVlO1xuXG4gICAgaWYgKCF0aGlzLmFuaW1zLmV4aXN0cygnc2hpcF9zYWlsX2xvb3AnKSkge1xuICAgICAgdGhpcy5hbmltcy5jcmVhdGUoe1xuICAgICAgICBrZXk6ICdzaGlwX3NhaWxfbG9vcCcsXG4gICAgICAgIGZyYW1lczogdGhpcy5hbmltcy5nZW5lcmF0ZUZyYW1lTnVtYmVycygncGlyYXRlX3NoaXBfc2FpbCcsIHsgc3RhcnQ6IDAsIGVuZDogMjcgfSksXG4gICAgICAgIGZyYW1lUmF0ZTogMTAsXG4gICAgICAgIHJlcGVhdDogLTEsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBjb25zdCBzdGFydE5leHQgPSAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuZm9udHNSZWFkeSAmJiAhdGhpcy5hc3NldHNSZWFkeSkgcmV0dXJuO1xuICAgICAgdGhpcy5zY2VuZS5zdGFydCgnVm95YWdlU2NlbmUnLCB7IGF1dG9TdGFydDogZmFsc2UgfSk7XG4gICAgfTtcblxuICAgIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgICAgUHJvbWlzZS5yYWNlKFtcbiAgICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICAgIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KHJlc29sdmUsIDYwMCkpLFxuICAgICAgXSkudGhlbigoKSA9PiB7XG4gICAgICAgIHRoaXMuZm9udHNSZWFkeSA9IHRydWU7XG4gICAgICAgIHN0YXJ0TmV4dCgpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZm9udHNSZWFkeSA9IHRydWU7XG4gICAgICBzdGFydE5leHQoKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IElzbGFuZENvbmZpZyB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IElTTEFORFM6IElzbGFuZENvbmZpZ1tdID0gW1xuICB7XG4gICAgaWQ6IDEsXG4gICAgaXNsYW5kTmFtZTogJ1N0YXJsaWdodCBDb3ZlJyxcbiAgICB3ZWF0aGVyTmFtZTogJ1N0YXJsaXQgTmlnaHQnLFxuICAgIHdlYXRoZXJUeXBlOiAnc3RhcmxpZ2h0JyxcbiAgICB3ZWF0aGVySGludDogJ1R3aW5rbGluZyBmaXJlZmxpZXMgJiBnb2xkZW4gc3RhcmxpZ2h0JyxcbiAgICBza3lUaW50SGV4OiAweDBiMWE0YSxcbiAgICBza3lUaW50QWxwaGE6IDAuMjgsXG4gICAgdGV4dHVyZUtleTogJ2lzbGFuZF8wMScsXG4gIH0sXG4gIHtcbiAgICBpZDogMixcbiAgICBpc2xhbmROYW1lOiAnR2VudGxlIFN0cmVhbSBCYXknLFxuICAgIHdlYXRoZXJOYW1lOiAnU3VubnkgU3BhcmtsZXMnLFxuICAgIHdlYXRoZXJUeXBlOiAnc3VuYmVhbXMnLFxuICAgIHdlYXRoZXJIaW50OiAnV2FybSBzdW5ueSBicmVlemUgJiBkcmlmdGluZyBzcGFya2xlcycsXG4gICAgc2t5VGludEhleDogMHhmZmYzYTgsXG4gICAgc2t5VGludEFscGhhOiAwLjEsXG4gICAgdGV4dHVyZUtleTogJ2lzbGFuZF8wMicsXG4gIH0sXG4gIHtcbiAgICBpZDogMyxcbiAgICBpc2xhbmROYW1lOiAnUmFpbnlzcG91dCBSZWVmJyxcbiAgICB3ZWF0aGVyTmFtZTogJ1Ryb3BpY2FsIFNob3dlcicsXG4gICAgd2VhdGhlclR5cGU6ICdyYWluJyxcbiAgICB3ZWF0aGVySGludDogJ1RlYWwgcmFpbmNsb3VkcyAmIGdlbnRsZSBpc2xhbmQgcmFpbicsXG4gICAgc2t5VGludEhleDogMHgyNDQwNmIsXG4gICAgc2t5VGludEFscGhhOiAwLjIyLFxuICAgIHRleHR1cmVLZXk6ICdpc2xhbmRfMDMnLFxuICB9LFxuICB7XG4gICAgaWQ6IDQsXG4gICAgaXNsYW5kTmFtZTogJ01lYWRvdyBJc2xlJyxcbiAgICB3ZWF0aGVyTmFtZTogJ0RhbmRlbGlvbiBCcmVlemUnLFxuICAgIHdlYXRoZXJUeXBlOiAnZGFuZGVsaW9uJyxcbiAgICB3ZWF0aGVySGludDogJ0JyaWdodCBzdW5zaGluZSAmIGRyaWZ0aW5nIGRhbmRlbGlvbiBwdWZmcycsXG4gICAgc2t5VGludEhleDogMHhmZmY4YzksXG4gICAgc2t5VGludEFscGhhOiAwLjA4LFxuICAgIHRleHR1cmVLZXk6ICdpc2xhbmRfMDQnLFxuICB9LFxuICB7XG4gICAgaWQ6IDUsXG4gICAgaXNsYW5kTmFtZTogJ0Jhcm55YXJkIEF0b2xsJyxcbiAgICB3ZWF0aGVyTmFtZTogJ0dvbGRlbiBTdW5iZWFtcycsXG4gICAgd2VhdGhlclR5cGU6ICdnb2xkZW5fc3VuJyxcbiAgICB3ZWF0aGVySGludDogJ1dhcm0gZ29sZGVuIGFmdGVybm9vbiBzdW5iZWFtcycsXG4gICAgc2t5VGludEhleDogMHhmZmIzNDcsXG4gICAgc2t5VGludEFscGhhOiAwLjE0LFxuICAgIHRleHR1cmVLZXk6ICdpc2xhbmRfMDUnLFxuICB9LFxuICB7XG4gICAgaWQ6IDYsXG4gICAgaXNsYW5kTmFtZTogJ0FyY2h3YXkgSGFyYm9yJyxcbiAgICB3ZWF0aGVyTmFtZTogJ0hhcmJvciBNaXN0JyxcbiAgICB3ZWF0aGVyVHlwZTogJ21pc3RfZHJpenpsZScsXG4gICAgd2VhdGhlckhpbnQ6ICdTb2Z0IGhhcmJvciBmb2cgJiBnZW50bGUgZHJpenpsZScsXG4gICAgc2t5VGludEhleDogMHg1YzdjOTksXG4gICAgc2t5VGludEFscGhhOiAwLjIyLFxuICAgIHRleHR1cmVLZXk6ICdpc2xhbmRfMDYnLFxuICB9LFxuICB7XG4gICAgaWQ6IDcsXG4gICAgaXNsYW5kTmFtZTogJ1dhbGx0b3AgS2V5JyxcbiAgICB3ZWF0aGVyTmFtZTogJ0F1dHVtbiBHdXN0cycsXG4gICAgd2VhdGhlclR5cGU6ICdhdXR1bW5fbGVhdmVzJyxcbiAgICB3ZWF0aGVySGludDogJ1N3aXJsaW5nIGF1dHVtbiBsZWF2ZXMgJiBicmlzayBzZWEgYnJlZXplJyxcbiAgICBza3lUaW50SGV4OiAweGQ5N2QzNixcbiAgICBza3lUaW50QWxwaGE6IDAuMTQsXG4gICAgdGV4dHVyZUtleTogJ2lzbGFuZF8wNycsXG4gIH0sXG4gIHtcbiAgICBpZDogOCxcbiAgICBpc2xhbmROYW1lOiAnV29vbGx5IEhpZ2hsYW5kJyxcbiAgICB3ZWF0aGVyTmFtZTogJ0hpZ2hsYW5kIFdpbmRzJyxcbiAgICB3ZWF0aGVyVHlwZTogJ3dpbmRfd29vbCcsXG4gICAgd2VhdGhlckhpbnQ6ICdTd2lybGluZyBndXN0cyAmIGZsb2F0aW5nIHdvb2wgcHVmZnMnLFxuICAgIHNreVRpbnRIZXg6IDB4OGZiOGQ2LFxuICAgIHNreVRpbnRBbHBoYTogMC4xNCxcbiAgICB0ZXh0dXJlS2V5OiAnaXNsYW5kXzA4JyxcbiAgfSxcbiAge1xuICAgIGlkOiA5LFxuICAgIGlzbGFuZE5hbWU6ICdDb2JibGVzdG9uZSBQb3J0JyxcbiAgICB3ZWF0aGVyTmFtZTogJ0JyaWdodCBGYWlyIFNraWVzJyxcbiAgICB3ZWF0aGVyVHlwZTogJ3B1ZmZ5X2Nsb3VkcycsXG4gICAgd2VhdGhlckhpbnQ6ICdDcmlzcCBzdW5zaGluZSAmIGRyaWZ0aW5nIHB1ZmZ5IGNsb3VkcycsXG4gICAgc2t5VGludEhleDogMHhhZWU2ZmYsXG4gICAgc2t5VGludEFscGhhOiAwLjA4LFxuICAgIHRleHR1cmVLZXk6ICdpc2xhbmRfMDknLFxuICB9LFxuICB7XG4gICAgaWQ6IDEwLFxuICAgIGlzbGFuZE5hbWU6ICdDcm93biBIaWxsIElzbGFuZCcsXG4gICAgd2VhdGhlck5hbWU6ICdSYWluYm93IE1pc3QnLFxuICAgIHdlYXRoZXJUeXBlOiAncmFpbmJvd19taXN0JyxcbiAgICB3ZWF0aGVySGludDogJ1NoaW1tZXJpbmcgcmFpbmJvdyBtaXN0ICYgZmVzdGl2ZSBzcGFya2xlJyxcbiAgICBza3lUaW50SGV4OiAweGMyOTlmZixcbiAgICBza3lUaW50QWxwaGE6IDAuMTQsXG4gICAgdGV4dHVyZUtleTogJ2lzbGFuZF8xMCcsXG4gIH0sXG5dO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IElTTEFORFMgfSBmcm9tICcuLi9kYXRhL2lzbGFuZHMnO1xuaW1wb3J0IHtcbiAgTlVSU0VSWV9SSFlNRVMsXG4gIGJ1aWxkQ2hvaWNlc0ZvclJoeW1lLFxuICBzZWxlY3RWb3lhZ2VSaHltZXMsXG59IGZyb20gJy4uL2RhdGEvbnVyc2VyeVJoeW1lcyc7XG5pbXBvcnQgeyBXaGlzdGxlQXVkaW8gfSBmcm9tICcuLi9hdWRpby9XaGlzdGxlQXVkaW8nO1xuaW1wb3J0IHsgV2VhdGhlck92ZXJsYXkgfSBmcm9tICcuLi9zeXN0ZW1zL1dlYXRoZXJPdmVybGF5JztcbmltcG9ydCB7IGhpZGVUb3VjaEdhbWVwYWQsIGxvYWRTYXZlZFN0YXRzLCBzYXZlU3RhdHMsIHR5cGUgU2F2ZWRTdGF0cyB9IGZyb20gJy4uL3BsYXRmb3JtJztcbmltcG9ydCB0eXBlIHsgR2FtZVNjcmVlbiwgR2FtZVN0YXRlU25hcHNob3QsIElzbGFuZENvbmZpZywgTnVyc2VyeVJoeW1lIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgSXNsYW5kTm9kZSB7XG4gIGNvbmZpZzogSXNsYW5kQ29uZmlnO1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGZvYW06IFBoYXNlci5HYW1lT2JqZWN0cy5FbGxpcHNlO1xuICB0YWdCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgdGFnVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGNoZWNrQmFkZ2U6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbn1cblxuaW50ZXJmYWNlIENob2ljZUJ1dHRvbiB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgYmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIG51bUJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBudW1UZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICByaHltZVRpdGxlOiBzdHJpbmc7XG4gIGJhc2VZOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBGbG9hdGluZ05vdGUge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG4gIHdvYmJsZVBoYXNlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBDb25mZXR0aVBpZWNlIHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIGdyYXZpdHk6IG51bWJlcjtcbiAgcm90U3BlZWQ6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBWb3lhZ2VTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2NyZWVuU3RhdGU6IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwcml2YXRlIGlzbGFuZEluZGV4ID0gMDtcbiAgcHJpdmF0ZSBzY29yZSA9IDA7XG4gIHByaXZhdGUgc3RyZWFrID0gMDtcbiAgcHJpdmF0ZSBiZXN0U3RyZWFrID0gMDtcbiAgcHJpdmF0ZSB3cm9uZ0F0dGVtcHRzT25DdXJyZW50ID0gMDtcbiAgcHJpdmF0ZSBpc1NhaWxpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBpc0lucHV0TG9ja2VkID0gZmFsc2U7XG4gIHByaXZhdGUgd29uID0gZmFsc2U7XG4gIHByaXZhdGUgcGF1c2VkU3RhdGUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzYXZlZFN0YXRzOiBTYXZlZFN0YXRzID0geyBiZXN0U2NvcmU6IDAsIHZpY3RvcmllczogMCwgbXV0ZWQ6IGZhbHNlIH07XG4gIHByaXZhdGUgdm95YWdlUmh5bWVzOiBOdXJzZXJ5Umh5bWVbXSA9IFtdO1xuXG4gIC8vIEF1ZGlvICYgV2VhdGhlclxuICBwcml2YXRlIHdoaXN0bGVBdWRpbyE6IFdoaXN0bGVBdWRpbztcbiAgcHJpdmF0ZSB3ZWF0aGVyT3ZlcmxheSE6IFdlYXRoZXJPdmVybGF5O1xuXG4gIC8vIFdvcmxkIG9iamVjdHNcbiAgcHJpdmF0ZSBvY2VhblRpbGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSByb3V0ZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGlzbGFuZE5vZGVzOiBJc2xhbmROb2RlW10gPSBbXTtcbiAgcHJpdmF0ZSBzaGlwITogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgcHJpdmF0ZSBzaGlwQmFzZVNjYWxlID0gMC4zNDtcbiAgcHJpdmF0ZSBjYW1UYXJnZXQgPSB7IHg6IDAsIHk6IDAgfTtcbiAgcHJpdmF0ZSB0aW1lQWNjdW0gPSAwO1xuICBwcml2YXRlIHNoaXBCb2JPZmZzZXQgPSAwO1xuICBwcml2YXRlIHdha2VUaW1lciA9IDA7XG4gIHByaXZhdGUgdmljdG9yeUZpcmV3b3JrVGltZXIgPSAwO1xuXG4gIC8vIFBvb2xzXG4gIHByaXZhdGUgZmxvYXRpbmdOb3RlczogRmxvYXRpbmdOb3RlW10gPSBbXTtcbiAgcHJpdmF0ZSBjb25mZXR0aVBpZWNlczogQ29uZmV0dGlQaWVjZVtdID0gW107XG5cbiAgLy8gVGl0bGUgVUlcbiAgcHJpdmF0ZSB0aXRsZUdyb3VwITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSB0aXRsZUJhY2tkcm9wITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHRpdGxlU2hpcCE6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHByaXZhdGUgdGl0bGVQb3J0cmFpdEZyYW1lITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSB0aXRsZVBvcnRyYWl0ITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHRpdGxlU3ViUGFuZWwhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIHRpdGxlSGVhZGluZ1RvcCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHRpdGxlSGVhZGluZ01haW4hOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSB0aXRsZVN1YnRpdGxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgc3RhcnRCdG4hOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHN0YXJ0QnRuQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIHN0YXJ0QnRuVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIC8vIEdhbWVwbGF5IEhVRFxuICBwcml2YXRlIGh1ZEdyb3VwITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSB0b3BMZWZ0QmchOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIHRvcExlZnRUaXRsZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHRvcExlZnRXZWF0aGVyITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgdG9wUmlnaHRCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgc2NvcmVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgbXV0ZUJ0biE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgbXV0ZUJ0bkJnITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBtdXRlQnRuVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIC8vIEJvdHRvbSBDaG9pY2UgRG9ja1xuICBwcml2YXRlIGRvY2tCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgZG9ja0JvcmRlciE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgY2FwdGFpbkZyYW1lQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIGNhcHRhaW5Qb3J0cmFpdCE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBwcm9tcHRUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgd2hpc3RsZUJ0biE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgd2hpc3RsZUJ0bkJnITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSB3aGlzdGxlQnRuVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGNob2ljZUJ1dHRvbnM6IENob2ljZUJ1dHRvbltdID0gW107XG4gIHByaXZhdGUgZmVlZGJhY2tCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgZmVlZGJhY2tUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgZmVlZGJhY2tUaW1lciA9IDA7XG5cbiAgLy8gVmljdG9yeSBVSVxuICBwcml2YXRlIHZpY3RvcnlHcm91cCE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgdmljdG9yeURpbSE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgdmljdG9yeUNhcmRCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgdmljdG9yeUhhbG8hOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgdmljdG9yeVBvcnRyYWl0ITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHZpY3RvcnlIZWFkbGluZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHZpY3RvcnlTdGF0c1RleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBwbGF5QWdhaW5CdG4hOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHBsYXlBZ2FpbkJnITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBwbGF5QWdhaW5UZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgLy8gR2FtZXBhZCBlZGdlIHRyYWNraW5nXG4gIHByaXZhdGUgcHJldkdhbWVwYWRCdXR0b25zOiBib29sZWFuW10gPSBbXTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ1ZveWFnZVNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBpbml0KGRhdGE/OiB7IGF1dG9TdGFydD86IGJvb2xlYW4gfSk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuU3RhdGUgPSBkYXRhPy5hdXRvU3RhcnQgPyAncGxheWluZycgOiAndGl0bGUnO1xuICAgIHRoaXMuaXNsYW5kSW5kZXggPSAwO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuc3RyZWFrID0gMDtcbiAgICB0aGlzLmJlc3RTdHJlYWsgPSAwO1xuICAgIHRoaXMud3JvbmdBdHRlbXB0c09uQ3VycmVudCA9IDA7XG4gICAgdGhpcy5pc1NhaWxpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmlzSW5wdXRMb2NrZWQgPSBmYWxzZTtcbiAgICB0aGlzLndvbiA9IGZhbHNlO1xuICAgIHRoaXMucGF1c2VkU3RhdGUgPSBmYWxzZTtcbiAgICB0aGlzLnRpbWVBY2N1bSA9IDA7XG4gICAgdGhpcy5mZWVkYmFja1RpbWVyID0gMDtcbiAgICB0aGlzLnZpY3RvcnlGaXJld29ya1RpbWVyID0gMDtcbiAgICB0aGlzLmlzbGFuZE5vZGVzID0gW107XG4gICAgdGhpcy5jaG9pY2VCdXR0b25zID0gW107XG4gICAgdGhpcy5mbG9hdGluZ05vdGVzID0gW107XG4gICAgdGhpcy5jb25mZXR0aVBpZWNlcyA9IFtdO1xuICAgIHRoaXMucHJldkdhbWVwYWRCdXR0b25zID0gW107XG4gICAgdGhpcy52b3lhZ2VSaHltZXMgPSBzZWxlY3RWb3lhZ2VSaHltZXMoSVNMQU5EUy5sZW5ndGgpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICBoaWRlVG91Y2hHYW1lcGFkKCk7XG4gICAgdGhpcy5lbnN1cmVDdXN0b21UZXh0dXJlcygpO1xuXG4gICAgdGhpcy53aGlzdGxlQXVkaW8gPSBuZXcgV2hpc3RsZUF1ZGlvKHRoaXMsIHRoaXMuc2F2ZWRTdGF0cy5tdXRlZCk7XG4gICAgbG9hZFNhdmVkU3RhdHMoKS50aGVuKChzdGF0cykgPT4ge1xuICAgICAgdGhpcy5zYXZlZFN0YXRzID0gc3RhdHM7XG4gICAgICBpZiAodGhpcy53aGlzdGxlQXVkaW8pIHtcbiAgICAgICAgdGhpcy53aGlzdGxlQXVkaW8uc2V0TXV0ZWQoc3RhdHMubXV0ZWQpO1xuICAgICAgICB0aGlzLnJlZnJlc2hNdXRlTGFiZWwoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGNvbnN0IFcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IEggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIC8vIFJlcGVhdGluZyBPY2VhbiBiYWNrZ3JvdW5kXG4gICAgdGhpcy5vY2VhblRpbGUgPSB0aGlzLmFkZFxuICAgICAgLnRpbGVTcHJpdGUoVyAvIDIsIEggLyAyLCBXLCBILCAnb2NlYW5fdGlsZScpXG4gICAgICAuc2V0U2Nyb2xsRmFjdG9yKDApXG4gICAgICAuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBCdWlsZCBXb3JsZCBNYXAgKDEwIElzbGFuZHMgKyBOYXV0aWNhbCBSb3V0ZSArIFNoaXApXG4gICAgdGhpcy5idWlsZFdvcmxkTWFwKCk7XG5cbiAgICAvLyBXZWF0aGVyIE92ZXJsYXlcbiAgICB0aGlzLndlYXRoZXJPdmVybGF5ID0gbmV3IFdlYXRoZXJPdmVybGF5KHRoaXMsIFcsIEgpO1xuICAgIHRoaXMud2VhdGhlck92ZXJsYXkuYXBwbHlJc2xhbmRXZWF0aGVyKElTTEFORFNbMF0pO1xuXG4gICAgLy8gQnVpbGQgVUkgTGF5ZXJzXG4gICAgdGhpcy5idWlsZEdhbWVwbGF5SHVkKCk7XG4gICAgdGhpcy5idWlsZFRpdGxlT3ZlcmxheSgpO1xuICAgIHRoaXMuYnVpbGRWaWN0b3J5T3ZlcmxheSgpO1xuXG4gICAgLy8gSW5wdXQgJiBSZXNpemVcbiAgICB0aGlzLnNldHVwS2V5Ym9hcmRJbnB1dCgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMuaGFuZGxlUmVzaXplLCB0aGlzKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKFBoYXNlci5TY2VuZXMuRXZlbnRzLlNIVVRET1dOLCB0aGlzLm9uU2h1dGRvd24sIHRoaXMpO1xuXG4gICAgdGhpcy5sYXlvdXRBbGwoKTtcbiAgICB0aGlzLnNuYXBDYW1lcmFUb0lzbGFuZCgwKTtcbiAgICB0aGlzLmFwcGx5U2NyZWVuVmlzaWJpbGl0eSgpO1xuXG4gICAgLy8gUmVnaXN0ZXIgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGVcbiAgICB0aGlzLnJlZ2lzdGVyR2FtZUhhbmRsZSgpO1xuXG4gICAgLy8gSWYgcmVzdGFydGluZyBzdHJhaWdodCBpbnRvIGdhbWVwbGF5IChcIlBsYXkgQWdhaW5cIilcbiAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLndoaXN0bGVBdWRpby51bmxvY2soKTtcbiAgICAgIHRoaXMuc3RhcnRJc2xhbmRSb3VuZCgwKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGVuc3VyZUN1c3RvbVRleHR1cmVzKCk6IHZvaWQge1xuICAgIGNvbnN0IHRleCA9IHRoaXMudGV4dHVyZXM7XG5cbiAgICBpZiAoIXRleC5leGlzdHMoJ2Z4X25vdGUnKSkge1xuICAgICAgY29uc3QgZyA9IHRoaXMubWFrZS5ncmFwaGljcyh7IHg6IDAsIHk6IDAgfSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZTA2NiwgMSk7XG4gICAgICBnLmxpbmVTdHlsZSgzLCAweDEwMmE0MywgMSk7XG4gICAgICBnLmZpbGxFbGxpcHNlKDEwLCAyNCwgMTIsIDkpO1xuICAgICAgZy5zdHJva2VFbGxpcHNlKDEwLCAyNCwgMTIsIDkpO1xuICAgICAgZy5maWxsUmVjdCgxNCwgNSwgNCwgMTkpO1xuICAgICAgZy5maWxsVHJpYW5nbGUoMTYsIDQsIDI4LCA5LCAxNiwgMTQpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ2Z4X25vdGUnLCAzMiwgMzIpO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuXG4gICAgaWYgKCF0ZXguZXhpc3RzKCdmeF9jb25mZXR0aScpKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5tYWtlLmdyYXBoaWNzKHsgeDogMCwgeTogMCB9KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZmZmZmLCAxKTtcbiAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KDIsIDIsIDEyLCA4LCAyKTtcbiAgICAgIGcuZ2VuZXJhdGVUZXh0dXJlKCdmeF9jb25mZXR0aScsIDE2LCAxMik7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICBpZiAoIXRleC5leGlzdHMoJ2Z4X3dha2UnKSkge1xuICAgICAgY29uc3QgZyA9IHRoaXMubWFrZS5ncmFwaGljcyh7IHg6IDAsIHk6IDAgfSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZmZmZiwgMC44KTtcbiAgICAgIGcuZmlsbENpcmNsZSgxMCwgMTAsIDgpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ2Z4X3dha2UnLCAyMCwgMjApO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuXG4gICAgaWYgKCF0ZXguZXhpc3RzKCdmeF9jaGVjaycpKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5tYWtlLmdyYXBoaWNzKHsgeDogMCwgeTogMCB9KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4MmVjNGI2LCAxKTtcbiAgICAgIGcubGluZVN0eWxlKDMsIDB4ZmZmZmZmLCAxKTtcbiAgICAgIGcuZmlsbENpcmNsZSgxNiwgMTYsIDE0KTtcbiAgICAgIGcuc3Ryb2tlQ2lyY2xlKDE2LCAxNiwgMTQpO1xuICAgICAgZy5saW5lU3R5bGUoNCwgMHhmZmZmZmYsIDEpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKDksIDE2KTtcbiAgICAgIGcubGluZVRvKDE0LCAyMSk7XG4gICAgICBnLmxpbmVUbygyMywgMTEpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgnZnhfY2hlY2snLCAzMiwgMzIpO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuXG4gICAgaWYgKCF0ZXguZXhpc3RzKCdmeF9oYWxvJykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLm1ha2UuZ3JhcGhpY3MoeyB4OiAwLCB5OiAwIH0pO1xuICAgICAgZy5maWxsU3R5bGUoMHhmZmQxNjYsIDAuMzUpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxMjsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGEgPSAoaSAvIDEyKSAqIE1hdGguUEkgKiAyO1xuICAgICAgICBjb25zdCBhMiA9IGEgKyAwLjE0O1xuICAgICAgICBnLmZpbGxUcmlhbmdsZShcbiAgICAgICAgICAxMjgsXG4gICAgICAgICAgMTI4LFxuICAgICAgICAgIDEyOCArIE1hdGguY29zKGEpICogMTI0LFxuICAgICAgICAgIDEyOCArIE1hdGguc2luKGEpICogMTI0LFxuICAgICAgICAgIDEyOCArIE1hdGguY29zKGEyKSAqIDEyNCxcbiAgICAgICAgICAxMjggKyBNYXRoLnNpbihhMikgKiAxMjQsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgnZnhfaGFsbycsIDI1NiwgMjU2KTtcbiAgICAgIGcuZGVzdHJveSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRXb3JsZE1hcCgpOiB2b2lkIHtcbiAgICB0aGlzLnJvdXRlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDUpO1xuXG4gICAgY29uc3Qgc3BhY2luZ1ggPSA1MjA7XG4gICAgY29uc3QgYmFzZVkgPSAyNjA7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IElTTEFORFMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IGNmZyA9IElTTEFORFNbaV07XG4gICAgICBjb25zdCBpeCA9IDQyMCArIGkgKiBzcGFjaW5nWDtcbiAgICAgIGNvbnN0IGl5ID0gYmFzZVkgKyBNYXRoLnNpbihpICogMS4xNSkgKiA4NTtcblxuICAgICAgY29uc3QgZm9hbSA9IHRoaXMuYWRkXG4gICAgICAgIC5lbGxpcHNlKGl4LCBpeSArIDI2LCAyNTAsIDExOCwgMHhiOGYzZmYsIDAuMzUpXG4gICAgICAgIC5zZXREZXB0aCg2KTtcblxuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoaXgsIGl5LCBjZmcudGV4dHVyZUtleSkuc2V0RGVwdGgoMTApO1xuICAgICAgLy8gTm9ybWFsaXplIHZpc3VhbCB3aWR0aCB0byB+Mjc2cHggd2hpbGUgcHJlc2VydmluZyBhc3BlY3QgcmF0aW9cbiAgICAgIGNvbnN0IHNjYWxlID0gMjc2IC8gTWF0aC5tYXgoc3ByaXRlLndpZHRoLCAyNTYpO1xuICAgICAgc3ByaXRlLnNldFNjYWxlKHNjYWxlKTtcblxuICAgICAgY29uc3QgdGFnQmcgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKGl4LCBpeSArIDEzMiwgMjA2LCAzMiwgMHgxMDJhNDMsIDAuOSlcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDIsIDB4ZmZkMTY2KVxuICAgICAgICAuc2V0RGVwdGgoMTQpO1xuICAgICAgY29uc3QgdGFnVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KGl4LCBpeSArIDEzMiwgYCR7Y2ZnLmlkfS4gJHtjZmcuaXNsYW5kTmFtZX1gLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZjhlMScsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAuc2V0RGVwdGgoMTUpO1xuXG4gICAgICBjb25zdCBjaGVja0JhZGdlID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGl4ICsgMTAyLCBpeSArIDEzMiwgJ2Z4X2NoZWNrJylcbiAgICAgICAgLnNldFNjYWxlKDAuODUpXG4gICAgICAgIC5zZXREZXB0aCgxNilcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICB0aGlzLmlzbGFuZE5vZGVzLnB1c2goe1xuICAgICAgICBjb25maWc6IGNmZyxcbiAgICAgICAgeDogaXgsXG4gICAgICAgIHk6IGl5LFxuICAgICAgICBzcHJpdGUsXG4gICAgICAgIGZvYW0sXG4gICAgICAgIHRhZ0JnLFxuICAgICAgICB0YWdUZXh0LFxuICAgICAgICBjaGVja0JhZGdlLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gRHJhdyBkb3R0ZWQgbmF1dGljYWwgY2hhcnQgcm91dGUgYmV0d2VlbiBpc2xhbmRzXG4gICAgdGhpcy5yb3V0ZUdyYXBoaWNzLmxpbmVTdHlsZSg1LCAweGZmZjNjNCwgMC43Mik7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmlzbGFuZE5vZGVzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgY29uc3QgYSA9IHRoaXMuaXNsYW5kTm9kZXNbaV07XG4gICAgICBjb25zdCBiID0gdGhpcy5pc2xhbmROb2Rlc1tpICsgMV07XG4gICAgICBjb25zdCBzdGVwcyA9IDE2O1xuICAgICAgZm9yIChsZXQgcyA9IDA7IHMgPCBzdGVwczsgcyArPSAyKSB7XG4gICAgICAgIGNvbnN0IHQwID0gcyAvIHN0ZXBzO1xuICAgICAgICBjb25zdCB0MSA9IE1hdGgubWluKDEsIChzICsgMSkgLyBzdGVwcyk7XG4gICAgICAgIGNvbnN0IHAweCA9IFBoYXNlci5NYXRoLkxpbmVhcihhLngsIGIueCwgdDApO1xuICAgICAgICBjb25zdCBwMHkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoYS55LCBiLnksIHQwKSArIE1hdGguc2luKHQwICogTWF0aC5QSSkgKiAzMjtcbiAgICAgICAgY29uc3QgcDF4ID0gUGhhc2VyLk1hdGguTGluZWFyKGEueCwgYi54LCB0MSk7XG4gICAgICAgIGNvbnN0IHAxeSA9IFBoYXNlci5NYXRoLkxpbmVhcihhLnksIGIueSwgdDEpICsgTWF0aC5zaW4odDEgKiBNYXRoLlBJKSAqIDMyO1xuICAgICAgICB0aGlzLnJvdXRlR3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMucm91dGVHcmFwaGljcy5tb3ZlVG8ocDB4LCBwMHkpO1xuICAgICAgICB0aGlzLnJvdXRlR3JhcGhpY3MubGluZVRvKHAxeCwgcDF5KTtcbiAgICAgICAgdGhpcy5yb3V0ZUdyYXBoaWNzLnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDYXB0YWluIFNlYVNhbHQncyBBbmltYXRlZCBQaXJhdGUgU2hpcFxuICAgIGNvbnN0IGZpcnN0ID0gdGhpcy5pc2xhbmROb2Rlc1swXTtcbiAgICB0aGlzLnNoaXAgPSB0aGlzLmFkZFxuICAgICAgLnNwcml0ZShmaXJzdC54IC0gMTc1LCBmaXJzdC55ICsgMjQsICdwaXJhdGVfc2hpcF9zYWlsJywgMClcbiAgICAgIC5zZXRTY2FsZSh0aGlzLnNoaXBCYXNlU2NhbGUpXG4gICAgICAuc2V0RGVwdGgoMjApO1xuICAgIHRoaXMuc2hpcC5wbGF5KCdzaGlwX3NhaWxfbG9vcCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEdhbWVwbGF5SHVkKCk6IHZvaWQge1xuICAgIHRoaXMuaHVkR3JvdXAgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoNjApLnNldFNjcm9sbEZhY3RvcigwKTtcblxuICAgIC8vIFRvcC1MZWZ0IElzbGFuZCAmIFdlYXRoZXIgQmFkZ2VcbiAgICB0aGlzLnRvcExlZnRCZyA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDM2MCwgNTYsIDB4MTAyYTQzLCAwLjkpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMywgMHhmZmQxNjYpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICB0aGlzLnRvcExlZnRUaXRsZSA9IHRoaXMuYWRkLnRleHQoMCwgMCwgJ0lzbGFuZCAxIG9mIDEwIFx1MjAyMiBTdGFybGlnaHQgQ292ZScsIHtcbiAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIHNhbnMtc2VyaWYnLFxuICAgICAgZm9udFNpemU6ICcxOXB4JyxcbiAgICAgIGNvbG9yOiAnI2ZmZDE2NicsXG4gICAgfSk7XG4gICAgdGhpcy50b3BMZWZ0V2VhdGhlciA9IHRoaXMuYWRkLnRleHQoMCwgMCwgJ1dlYXRoZXI6IFN0YXJsaXQgTmlnaHQnLCB7XG4gICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgIGNvbG9yOiAnI2Q5ZjJmZicsXG4gICAgfSk7XG5cbiAgICAvLyBUb3AtUmlnaHQgU2NvcmUgJiBTdHJlYWsgQmFkZ2VcbiAgICB0aGlzLnRvcFJpZ2h0QmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCAyMTAsIDQ4LCAweDEwMmE0MywgMC45KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4ZmZkMTY2KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgdGhpcy5zY29yZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1Njb3JlOiAwICBcdTIwMjIgIFN0cmVhazogMCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmOGUxJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAvLyBNdXRlIEJ1dHRvblxuICAgIHRoaXMubXV0ZUJ0biA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKTtcbiAgICB0aGlzLm11dGVCdG5CZyA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDEwMiwgNDgsIDB4MWI0OTY1LCAwLjk1KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4ZmZkMTY2KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB0aGlzLm11dGVCdG5UZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdTb3VuZDogT04nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjhlMScsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMubXV0ZUJ0bi5hZGQoW3RoaXMubXV0ZUJ0bkJnLCB0aGlzLm11dGVCdG5UZXh0XSk7XG4gICAgdGhpcy5tdXRlQnRuQmcub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy53aGlzdGxlQXVkaW8udW5sb2NrKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMud2hpc3RsZUF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuc2F2ZWRTdGF0cy5tdXRlZCA9IG11dGVkO1xuICAgICAgc2F2ZVN0YXRzKHRoaXMuc2F2ZWRTdGF0cyk7XG4gICAgICB0aGlzLnJlZnJlc2hNdXRlTGFiZWwoKTtcbiAgICAgIHRoaXMud2hpc3RsZUF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJywgMC41KTtcbiAgICB9KTtcbiAgICB0aGlzLm11dGVCdG5CZy5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB0aGlzLm11dGVCdG5CZy5zZXRGaWxsU3R5bGUoMHgyNzYyODUsIDEpKTtcbiAgICB0aGlzLm11dGVCdG5CZy5vbigncG9pbnRlcm91dCcsICgpID0+IHRoaXMubXV0ZUJ0bkJnLnNldEZpbGxTdHlsZSgweDFiNDk2NSwgMC45NSkpO1xuXG4gICAgLy8gQm90dG9tIEludGVyYWN0aXZlIERvY2tcbiAgICB0aGlzLmRvY2tCZyA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDg2MCwgMjI0LCAweDE0MzY1MiwgMC45NClcbiAgICAgIC5zZXRTdHJva2VTdHlsZSg0LCAweGZmZDE2Nik7XG4gICAgdGhpcy5kb2NrQm9yZGVyID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMCwgODQ4LCAyMTIsIDB4MGUyNzNkLCAwLjY1KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDIsIDB4NGVhOGRlKTtcblxuICAgIHRoaXMuY2FwdGFpbkZyYW1lQmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCAxMTQsIDExNCwgMHgyNDdiYTAsIDEpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoNCwgMHhmZmQxNjYpO1xuICAgIHRoaXMuY2FwdGFpblBvcnRyYWl0ID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAnY2FwdGFpbl9wb3J0cmFpdHMnLCAwKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNzIpXG4gICAgICAuc2V0U2NhbGUoMC4zMik7XG5cbiAgICB0aGlzLnByb21wdFRleHQgPSB0aGlzLmFkZC50ZXh0KDAsIDAsICdXaGljaCBudXJzZXJ5IHJoeW1lIGlzIENhcHRhaW4gU2VhU2FsdCB3aGlzdGxpbmc/Jywge1xuICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICBmb250U2l6ZTogJzIwcHgnLFxuICAgICAgY29sb3I6ICcjZmZmNmQ2JyxcbiAgICB9KTtcblxuICAgIC8vIFdoaXN0bGUgQWdhaW4gQnV0dG9uXG4gICAgdGhpcy53aGlzdGxlQnRuID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApO1xuICAgIHRoaXMud2hpc3RsZUJ0bkJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMCwgMTc2LCA0NCwgMHhmNzdmMDAsIDEpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMywgMHhmZmYzYzQpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMud2hpc3RsZUJ0blRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1doaXN0bGUgQWdhaW4nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE3cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICBzdHJva2U6ICcjNWEyNjAwJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLndoaXN0bGVCdG4uYWRkKFt0aGlzLndoaXN0bGVCdG5CZywgdGhpcy53aGlzdGxlQnRuVGV4dF0pO1xuICAgIHRoaXMud2hpc3RsZUJ0bkJnLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlblN0YXRlICE9PSAncGxheWluZycgfHwgdGhpcy5pc1NhaWxpbmcpIHJldHVybjtcbiAgICAgIHRoaXMud2hpc3RsZUF1ZGlvLnVubG9jaygpO1xuICAgICAgdGhpcy53aGlzdGxlQXVkaW8ucGxheVNmeCgndWlfY2xpY2snLCAwLjQ1KTtcbiAgICAgIHRoaXMucGxheUN1cnJlbnRXaGlzdGxlKCk7XG4gICAgfSk7XG4gICAgdGhpcy53aGlzdGxlQnRuQmcub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgdGhpcy53aGlzdGxlQnRuQmcuc2V0RmlsbFN0eWxlKDB4ZmY5ZjFjLCAxKTtcbiAgICAgIHRoaXMud2hpc3RsZUJ0bi5zZXRTY2FsZSgxLjAzKTtcbiAgICB9KTtcbiAgICB0aGlzLndoaXN0bGVCdG5CZy5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgIHRoaXMud2hpc3RsZUJ0bkJnLnNldEZpbGxTdHlsZSgweGY3N2YwMCwgMSk7XG4gICAgICB0aGlzLndoaXN0bGVCdG4uc2V0U2NhbGUoMSk7XG4gICAgfSk7XG5cbiAgICAvLyBGZWVkYmFjayBzcGVlY2ggYmFubmVyIGFib3ZlIGRvY2tcbiAgICB0aGlzLmZlZWRiYWNrQmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCAzNjAsIDQwLCAweGZmZjhlMSwgMC45NilcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgzLCAweDEwMmE0MylcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB0aGlzLmZlZWRiYWNrVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgY29sb3I6ICcjMTAyYTQzJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIHRoaXMuaHVkR3JvdXAuYWRkKFtcbiAgICAgIHRoaXMudG9wTGVmdEJnLFxuICAgICAgdGhpcy50b3BMZWZ0VGl0bGUsXG4gICAgICB0aGlzLnRvcExlZnRXZWF0aGVyLFxuICAgICAgdGhpcy50b3BSaWdodEJnLFxuICAgICAgdGhpcy5zY29yZVRleHQsXG4gICAgICB0aGlzLm11dGVCdG4sXG4gICAgICB0aGlzLmRvY2tCZyxcbiAgICAgIHRoaXMuZG9ja0JvcmRlcixcbiAgICAgIHRoaXMuY2FwdGFpbkZyYW1lQmcsXG4gICAgICB0aGlzLmNhcHRhaW5Qb3J0cmFpdCxcbiAgICAgIHRoaXMucHJvbXB0VGV4dCxcbiAgICAgIHRoaXMud2hpc3RsZUJ0bixcbiAgICAgIHRoaXMuZmVlZGJhY2tCZyxcbiAgICAgIHRoaXMuZmVlZGJhY2tUZXh0LFxuICAgIF0pO1xuXG4gICAgLy8gNCBNdWx0aXBsZSBDaG9pY2UgQnV0dG9uc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCk7XG4gICAgICBjb25zdCBiZyA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoMCwgMCwgMzAwLCA1NiwgMHhmZmY0ZDIsIDEpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgzLCAweGM4N2QyOClcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGNvbnN0IG51bUJhZGdlID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZSgtMTI0LCAwLCAzMCwgMzAsIDB4MWQ0ZTg5LCAxKVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHhmZmQxNjYpO1xuICAgICAgY29uc3QgbnVtVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KC0xMjQsIDAsIGAke2kgKyAxfWAsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZDE2NicsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICAgIGNvbnN0IGxhYmVsID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMTIsIDAsICdOdXJzZXJ5IFJoeW1lJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgICBjb2xvcjogJyMxMDJhNDMnLFxuICAgICAgICAgIGFsaWduOiAnbGVmdCcsXG4gICAgICAgICAgd29yZFdyYXA6IHsgd2lkdGg6IDIyMCB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAsIDAuNSk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW2JnLCBudW1CYWRnZSwgbnVtVGV4dCwgbGFiZWxdKTtcbiAgICAgIHRoaXMuaHVkR3JvdXAuYWRkKGNvbnRhaW5lcik7XG5cbiAgICAgIGNvbnN0IGlkeCA9IGk7XG4gICAgICBiZy5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB0aGlzLmhhbmRsZUNob2ljZVNlbGVjdGVkKGlkeCkpO1xuICAgICAgYmcub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgICBpZiAoIXRoaXMuaXNJbnB1dExvY2tlZCAmJiAhdGhpcy5pc1NhaWxpbmcpIHtcbiAgICAgICAgICBiZy5zZXRGaWxsU3R5bGUoMHhmZmU2OTksIDEpO1xuICAgICAgICAgIGNvbnRhaW5lci5zZXRTY2FsZSgxLjAyKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBiZy5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgICAgYmcuc2V0RmlsbFN0eWxlKDB4ZmZmNGQyLCAxKTtcbiAgICAgICAgY29udGFpbmVyLnNldFNjYWxlKDEpO1xuICAgICAgfSk7XG5cbiAgICAgIHRoaXMuY2hvaWNlQnV0dG9ucy5wdXNoKHtcbiAgICAgICAgY29udGFpbmVyLFxuICAgICAgICBiZyxcbiAgICAgICAgbnVtQmFkZ2UsXG4gICAgICAgIG51bVRleHQsXG4gICAgICAgIGxhYmVsLFxuICAgICAgICByaHltZVRpdGxlOiAnJyxcbiAgICAgICAgYmFzZVk6IDAsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmFwcGx5U2Nyb2xsRmFjdG9yWmVyb0RlZXAodGhpcy5odWRHcm91cCk7XG4gIH1cblxuICBwcml2YXRlIGFwcGx5U2Nyb2xsRmFjdG9yWmVyb0RlZXAoY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyKTogdm9pZCB7XG4gICAgY29udGFpbmVyLnNldFNjcm9sbEZhY3RvcigwKTtcbiAgICBmb3IgKGNvbnN0IGNoaWxkIG9mIGNvbnRhaW5lci5saXN0KSB7XG4gICAgICBpZiAoY2hpbGQgaW5zdGFuY2VvZiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyKSB7XG4gICAgICAgIHRoaXMuYXBwbHlTY3JvbGxGYWN0b3JaZXJvRGVlcChjaGlsZCk7XG4gICAgICB9IGVsc2UgaWYgKCdzZXRTY3JvbGxGYWN0b3InIGluIGNoaWxkICYmIHR5cGVvZiAoY2hpbGQgYXMgeyBzZXRTY3JvbGxGYWN0b3I/OiB1bmtub3duIH0pLnNldFNjcm9sbEZhY3RvciA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAoY2hpbGQgYXMgUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlKS5zZXRTY3JvbGxGYWN0b3IoMCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFRpdGxlT3ZlcmxheSgpOiB2b2lkIHtcbiAgICB0aGlzLnRpdGxlR3JvdXAgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoODApLnNldFNjcm9sbEZhY3RvcigwKTtcblxuICAgIHRoaXMudGl0bGVCYWNrZHJvcCA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICd0aXRsZV9iYWNrZHJvcCcpLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMudGl0bGVTaGlwID0gdGhpcy5hZGRcbiAgICAgIC5zcHJpdGUoMCwgMCwgJ3BpcmF0ZV9zaGlwX3NhaWwnLCAwKVxuICAgICAgLnNldFNjYWxlKDAuNDUpO1xuICAgIHRoaXMudGl0bGVTaGlwLnBsYXkoJ3NoaXBfc2FpbF9sb29wJyk7XG5cbiAgICB0aGlzLnRpdGxlUG9ydHJhaXRGcmFtZSA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDE1NCwgMTU0LCAweDE0MzY1MiwgMC45MilcbiAgICAgIC5zZXRTdHJva2VTdHlsZSg1LCAweGZmZDE2Nik7XG4gICAgdGhpcy50aXRsZVBvcnRyYWl0ID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAnY2FwdGFpbl9wb3J0cmFpdHMnLCAwKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0U2NhbGUoMC41NCk7XG5cbiAgICB0aGlzLnRpdGxlU3ViUGFuZWwgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCA1NjAsIDg4LCAweDBkMzI0ZCwgMC44NClcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgzLCAweGZmZDE2Nik7XG5cbiAgICB0aGlzLnRpdGxlSGVhZGluZ1RvcCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCBcIkNhcHRhaW4gU2VhU2FsdCdzXCIsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMzhweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjhlMScsXG4gICAgICAgIHN0cm9rZTogJyMwYTI1NDAnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDgsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy50aXRsZUhlYWRpbmdNYWluID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdNRUxPRFkgVk9ZQUdFJywge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICc2MHB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZkMTY2JyxcbiAgICAgICAgc3Ryb2tlOiAnIzBhMjU0MCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogMTAsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy50aXRsZVN1YnRpdGxlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KFxuICAgICAgICAwLFxuICAgICAgICAwLFxuICAgICAgICAnTGlzdGVuIHRvIENhcHRhaW4gU2VhU2FsdCB3aGlzdGxlIGNsYXNzaWMgbnVyc2VyeSByaHltZXNcXG5hbmQgZ3Vlc3MgZWFjaCB0dW5lIHRvIHNhaWwgYWNyb3NzIDEwIG1hZ2ljYWwgaXNsYW5kcyEnLFxuICAgICAgICB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICAgIGNvbG9yOiAnI2VlZjlmZicsXG4gICAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICB9LFxuICAgICAgKVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy5zdGFydEJ0biA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKTtcbiAgICB0aGlzLnN0YXJ0QnRuQmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCAyNDQsIDY2LCAweGZmN2IwMCwgMSlcbiAgICAgIC5zZXRTdHJva2VTdHlsZSg0LCAweGZmZjNjNClcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgdGhpcy5zdGFydEJ0blRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1NldCBTYWlsIScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMzBweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgIHN0cm9rZTogJyM1OTIzMDAnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDUsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMuc3RhcnRCdG4uYWRkKFt0aGlzLnN0YXJ0QnRuQmcsIHRoaXMuc3RhcnRCdG5UZXh0XSk7XG5cbiAgICB0aGlzLnN0YXJ0QnRuQmcub24oJ3BvaW50ZXJkb3duJywgKCkgPT4gdGhpcy5iZWdpblZveWFnZSgpKTtcbiAgICB0aGlzLnN0YXJ0QnRuQmcub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgdGhpcy5zdGFydEJ0bkJnLnNldEZpbGxTdHlsZSgweGZmOTkxNCwgMSk7XG4gICAgICB0aGlzLnN0YXJ0QnRuLnNldFNjYWxlKDEuMDUpO1xuICAgIH0pO1xuICAgIHRoaXMuc3RhcnRCdG5CZy5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgIHRoaXMuc3RhcnRCdG5CZy5zZXRGaWxsU3R5bGUoMHhmZjdiMDAsIDEpO1xuICAgICAgdGhpcy5zdGFydEJ0bi5zZXRTY2FsZSgxKTtcbiAgICB9KTtcblxuICAgIHRoaXMudGl0bGVHcm91cC5hZGQoW1xuICAgICAgdGhpcy50aXRsZUJhY2tkcm9wLFxuICAgICAgdGhpcy50aXRsZVNoaXAsXG4gICAgICB0aGlzLnRpdGxlUG9ydHJhaXRGcmFtZSxcbiAgICAgIHRoaXMudGl0bGVQb3J0cmFpdCxcbiAgICAgIHRoaXMudGl0bGVTdWJQYW5lbCxcbiAgICAgIHRoaXMudGl0bGVIZWFkaW5nVG9wLFxuICAgICAgdGhpcy50aXRsZUhlYWRpbmdNYWluLFxuICAgICAgdGhpcy50aXRsZVN1YnRpdGxlLFxuICAgICAgdGhpcy5zdGFydEJ0bixcbiAgICBdKTtcbiAgICB0aGlzLmFwcGx5U2Nyb2xsRmFjdG9yWmVyb0RlZXAodGhpcy50aXRsZUdyb3VwKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRWaWN0b3J5T3ZlcmxheSgpOiB2b2lkIHtcbiAgICB0aGlzLnZpY3RvcnlHcm91cCA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg5MCkuc2V0U2Nyb2xsRmFjdG9yKDApO1xuXG4gICAgdGhpcy52aWN0b3J5RGltID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMCwgMTI4MCwgNzIwLCAweDA4MjAzNiwgMC43MilcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMudmljdG9yeUNhcmRCZyA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDY4MCwgNDcwLCAweDEyM2M1YywgMC45NilcbiAgICAgIC5zZXRTdHJva2VTdHlsZSg2LCAweGZmZDE2Nik7XG5cbiAgICB0aGlzLnZpY3RvcnlIYWxvID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAnZnhfaGFsbycpXG4gICAgICAuc2V0U2NhbGUoMC45NSk7XG5cbiAgICB0aGlzLnZpY3RvcnlQb3J0cmFpdCA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgMCwgJ2NhcHRhaW5fcG9ydHJhaXRzJywgMylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjcyKVxuICAgICAgLnNldFNjYWxlKDAuNTQpO1xuXG4gICAgdGhpcy52aWN0b3J5SGVhZGxpbmUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1lvdSBXb24hISEgWW91IGFyZSB0aGUgV2hpc3RsaW5nIFBpcmF0ZSBLaW5nIScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMzRweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZDE2NicsXG4gICAgICAgIHN0cm9rZTogJyMwYTI1NDAnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDcsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgd29yZFdyYXA6IHsgd2lkdGg6IDYxMCB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMudmljdG9yeVN0YXRzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnRmluYWwgU2NvcmU6IDAgIFx1MjAyMiAgQmVzdCBTdHJlYWs6IDAgIFx1MjAyMiAgMTAgLyAxMCBJc2xhbmRzIENsZWFyZWQnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgIGNvbG9yOiAnI2U4ZjdmZicsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICB0aGlzLnBsYXlBZ2FpbkJ0biA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKTtcbiAgICB0aGlzLnBsYXlBZ2FpbkJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMCwgMjM2LCA2MiwgMHgyZWM0YjYsIDEpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoNCwgMHhmZmY4ZTEpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMucGxheUFnYWluVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnUGxheSBBZ2FpbicsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjhweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgIHN0cm9rZTogJyMwYTNhMzYnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDUsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMucGxheUFnYWluQnRuLmFkZChbdGhpcy5wbGF5QWdhaW5CZywgdGhpcy5wbGF5QWdhaW5UZXh0XSk7XG5cbiAgICB0aGlzLnBsYXlBZ2FpbkJnLm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMucmVzdGFydFZveWFnZSgpKTtcbiAgICB0aGlzLnBsYXlBZ2FpbkJnLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgIHRoaXMucGxheUFnYWluQmcuc2V0RmlsbFN0eWxlKDB4M2JkOWM5LCAxKTtcbiAgICAgIHRoaXMucGxheUFnYWluQnRuLnNldFNjYWxlKDEuMDUpO1xuICAgIH0pO1xuICAgIHRoaXMucGxheUFnYWluQmcub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICB0aGlzLnBsYXlBZ2FpbkJnLnNldEZpbGxTdHlsZSgweDJlYzRiNiwgMSk7XG4gICAgICB0aGlzLnBsYXlBZ2FpbkJ0bi5zZXRTY2FsZSgxKTtcbiAgICB9KTtcblxuICAgIHRoaXMudmljdG9yeUdyb3VwLmFkZChbXG4gICAgICB0aGlzLnZpY3RvcnlEaW0sXG4gICAgICB0aGlzLnZpY3RvcnlDYXJkQmcsXG4gICAgICB0aGlzLnZpY3RvcnlIYWxvLFxuICAgICAgdGhpcy52aWN0b3J5UG9ydHJhaXQsXG4gICAgICB0aGlzLnZpY3RvcnlIZWFkbGluZSxcbiAgICAgIHRoaXMudmljdG9yeVN0YXRzVGV4dCxcbiAgICAgIHRoaXMucGxheUFnYWluQnRuLFxuICAgIF0pO1xuICAgIHRoaXMuYXBwbHlTY3JvbGxGYWN0b3JaZXJvRGVlcCh0aGlzLnZpY3RvcnlHcm91cCk7XG4gIH1cblxuICBwcml2YXRlIHNldHVwS2V5Ym9hcmRJbnB1dCgpOiB2b2lkIHtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bicsIChldmVudDogS2V5Ym9hcmRFdmVudCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuU3RhdGUgPT09ICd0aXRsZScpIHtcbiAgICAgICAgaWYgKGV2ZW50LmNvZGUgPT09ICdFbnRlcicgfHwgZXZlbnQuY29kZSA9PT0gJ1NwYWNlJykge1xuICAgICAgICAgIHRoaXMuYmVnaW5Wb3lhZ2UoKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnNjcmVlblN0YXRlID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICAgIGlmIChldmVudC5jb2RlID09PSAnRW50ZXInIHx8IGV2ZW50LmNvZGUgPT09ICdTcGFjZScpIHtcbiAgICAgICAgICB0aGlzLnJlc3RhcnRWb3lhZ2UoKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnNjcmVlblN0YXRlID09PSAncGxheWluZycpIHtcbiAgICAgICAgaWYgKGV2ZW50LmNvZGUgPT09ICdEaWdpdDEnIHx8IGV2ZW50LmNvZGUgPT09ICdOdW1wYWQxJykgdGhpcy5oYW5kbGVDaG9pY2VTZWxlY3RlZCgwKTtcbiAgICAgICAgaWYgKGV2ZW50LmNvZGUgPT09ICdEaWdpdDInIHx8IGV2ZW50LmNvZGUgPT09ICdOdW1wYWQyJykgdGhpcy5oYW5kbGVDaG9pY2VTZWxlY3RlZCgxKTtcbiAgICAgICAgaWYgKGV2ZW50LmNvZGUgPT09ICdEaWdpdDMnIHx8IGV2ZW50LmNvZGUgPT09ICdOdW1wYWQzJykgdGhpcy5oYW5kbGVDaG9pY2VTZWxlY3RlZCgyKTtcbiAgICAgICAgaWYgKGV2ZW50LmNvZGUgPT09ICdEaWdpdDQnIHx8IGV2ZW50LmNvZGUgPT09ICdOdW1wYWQ0JykgdGhpcy5oYW5kbGVDaG9pY2VTZWxlY3RlZCgzKTtcbiAgICAgICAgaWYgKGV2ZW50LmNvZGUgPT09ICdLZXlSJyB8fCBldmVudC5jb2RlID09PSAnU3BhY2UnKSB7XG4gICAgICAgICAgaWYgKCF0aGlzLmlzU2FpbGluZykge1xuICAgICAgICAgICAgdGhpcy53aGlzdGxlQXVkaW8udW5sb2NrKCk7XG4gICAgICAgICAgICB0aGlzLnBsYXlDdXJyZW50V2hpc3RsZSgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAoZXZlbnQuY29kZSA9PT0gJ0tleU0nKSB7XG4gICAgICAgICAgdGhpcy53aGlzdGxlQXVkaW8udW5sb2NrKCk7XG4gICAgICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLndoaXN0bGVBdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICAgICAgdGhpcy5zYXZlZFN0YXRzLm11dGVkID0gbXV0ZWQ7XG4gICAgICAgICAgc2F2ZVN0YXRzKHRoaXMuc2F2ZWRTdGF0cyk7XG4gICAgICAgICAgdGhpcy5yZWZyZXNoTXV0ZUxhYmVsKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmVnaW5Wb3lhZ2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuU3RhdGUgIT09ICd0aXRsZScpIHJldHVybjtcbiAgICB0aGlzLndoaXN0bGVBdWRpby51bmxvY2soKTtcbiAgICB0aGlzLndoaXN0bGVBdWRpby5wbGF5U2Z4KCd1aV9jbGljaycsIDAuNik7XG4gICAgdGhpcy53aGlzdGxlQXVkaW8ucGxheVNmeCgnc2FpbF9zcGxhc2gnLCAwLjU1KTtcblxuICAgIHRoaXMuc2NyZWVuU3RhdGUgPSAncGxheWluZyc7XG4gICAgdGhpcy5hcHBseVNjcmVlblZpc2liaWxpdHkoKTtcbiAgICB0aGlzLnNuYXBDYW1lcmFUb0lzbGFuZCgwKTtcbiAgICB0aGlzLnN0YXJ0SXNsYW5kUm91bmQoMCk7XG4gIH1cblxuICBwcml2YXRlIHJlc3RhcnRWb3lhZ2UoKTogdm9pZCB7XG4gICAgdGhpcy53aGlzdGxlQXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy53aGlzdGxlQXVkaW8ucGxheVNmeCgndWlfY2xpY2snLCAwLjYpO1xuICAgIHRoaXMud2hpc3RsZUF1ZGlvLnN0b3BXaGlzdGxlKCk7XG4gICAgdGhpcy5zY2VuZS5yZXN0YXJ0KHsgYXV0b1N0YXJ0OiB0cnVlIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseVNjcmVlblZpc2liaWxpdHkoKTogdm9pZCB7XG4gICAgdGhpcy50aXRsZUdyb3VwLnNldFZpc2libGUodGhpcy5zY3JlZW5TdGF0ZSA9PT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5odWRHcm91cC5zZXRWaXNpYmxlKHRoaXMuc2NyZWVuU3RhdGUgPT09ICdwbGF5aW5nJyk7XG4gICAgdGhpcy52aWN0b3J5R3JvdXAuc2V0VmlzaWJsZSh0aGlzLnNjcmVlblN0YXRlID09PSAnZ2FtZW92ZXInICYmIHRoaXMud29uKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaE11dGVMYWJlbCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubXV0ZUJ0blRleHQpIHJldHVybjtcbiAgICB0aGlzLm11dGVCdG5UZXh0LnNldFRleHQodGhpcy53aGlzdGxlQXVkaW8uaXNNdXRlZCgpID8gJ011dGVkJyA6ICdTb3VuZDogT04nKTtcbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRJc2xhbmRSb3VuZChpZHg6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuaXNsYW5kSW5kZXggPSBpZHg7XG4gICAgdGhpcy53cm9uZ0F0dGVtcHRzT25DdXJyZW50ID0gMDtcbiAgICB0aGlzLmlzSW5wdXRMb2NrZWQgPSBmYWxzZTtcbiAgICB0aGlzLmlzU2FpbGluZyA9IGZhbHNlO1xuXG4gICAgY29uc3QgaXNsYW5kID0gSVNMQU5EU1tpZHhdO1xuICAgIGNvbnN0IHJoeW1lID0gdGhpcy52b3lhZ2VSaHltZXNbaWR4XTtcbiAgICB0aGlzLndlYXRoZXJPdmVybGF5LmFwcGx5SXNsYW5kV2VhdGhlcihpc2xhbmQpO1xuXG4gICAgLy8gSGlnaGxpZ2h0IGFjdGl2ZSBpc2xhbmQgdGFnXG4gICAgdGhpcy5pc2xhbmROb2Rlcy5mb3JFYWNoKChub2RlLCBpKSA9PiB7XG4gICAgICBpZiAoaSA8IGlkeCkge1xuICAgICAgICBub2RlLmNoZWNrQmFkZ2Uuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgbm9kZS50YWdCZy5zZXRTdHJva2VTdHlsZSgyLCAweDJlYzRiNik7XG4gICAgICAgIG5vZGUuc3ByaXRlLnNldEFscGhhKDAuOTIpO1xuICAgICAgfSBlbHNlIGlmIChpID09PSBpZHgpIHtcbiAgICAgICAgbm9kZS5jaGVja0JhZGdlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICBub2RlLnRhZ0JnLnNldFN0cm9rZVN0eWxlKDMsIDB4ZmZkMTY2KTtcbiAgICAgICAgbm9kZS5zcHJpdGUuc2V0QWxwaGEoMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBub2RlLmNoZWNrQmFkZ2Uuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIG5vZGUudGFnQmcuc2V0U3Ryb2tlU3R5bGUoMiwgMHg1YzhhYjUpO1xuICAgICAgICBub2RlLnNwcml0ZS5zZXRBbHBoYSgwLjg2KTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIFVwZGF0ZSB0b3AgSFVEXG4gICAgdGhpcy50b3BMZWZ0VGl0bGUuc2V0VGV4dChgSXNsYW5kICR7aXNsYW5kLmlkfSBvZiAke0lTTEFORFMubGVuZ3RofSBcdTIwMjIgJHtpc2xhbmQuaXNsYW5kTmFtZX1gKTtcbiAgICB0aGlzLnRvcExlZnRXZWF0aGVyLnNldFRleHQoYFdlYXRoZXI6ICR7aXNsYW5kLndlYXRoZXJOYW1lfWApO1xuICAgIHRoaXMucmVmcmVzaFNjb3JlSHVkKCk7XG5cbiAgICAvLyBQb3B1bGF0ZSBzaHVmZmxlZCA0IG11bHRpcGxlLWNob2ljZSBvcHRpb25zIGRyYXduIGZyb20gdGhlIG51cnNlcnkgcmh5bWUgbGlicmFyeVxuICAgIGNvbnN0IG9wdGlvbnMgPSBidWlsZENob2ljZXNGb3JSaHltZShyaHltZSwgTlVSU0VSWV9SSFlNRVMsIDQpO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICAgIGNvbnN0IGJ0biA9IHRoaXMuY2hvaWNlQnV0dG9uc1tpXTtcbiAgICAgIGJ0bi5yaHltZVRpdGxlID0gb3B0aW9uc1tpXTtcbiAgICAgIGJ0bi5sYWJlbC5zZXRUZXh0KG9wdGlvbnNbaV0pO1xuICAgICAgYnRuLmJnLnNldEZpbGxTdHlsZSgweGZmZjRkMiwgMSk7XG4gICAgICBidG4uYmcuc2V0U3Ryb2tlU3R5bGUoMywgMHhjODdkMjgpO1xuICAgICAgYnRuLmNvbnRhaW5lci5zZXRBbHBoYSgxKTtcbiAgICAgIGJ0bi5jb250YWluZXIuc2V0U2NhbGUoMSk7XG4gICAgfVxuXG4gICAgdGhpcy5sYXlvdXRBbGwoKTtcbiAgICB0aGlzLnBsYXlDdXJyZW50V2hpc3RsZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGF5Q3VycmVudFdoaXN0bGUoKTogdm9pZCB7XG4gICAgY29uc3QgaXNsYW5kID0gSVNMQU5EU1t0aGlzLmlzbGFuZEluZGV4XTtcbiAgICBjb25zdCByaHltZSA9IHRoaXMudm95YWdlUmh5bWVzW3RoaXMuaXNsYW5kSW5kZXhdO1xuICAgIGlmICghaXNsYW5kIHx8ICFyaHltZSkgcmV0dXJuO1xuICAgIHRoaXMuY2FwdGFpblBvcnRyYWl0LnNldEZyYW1lKDEpOyAvLyBXaGlzdGxpbmcgZmFjZVxuICAgIHRoaXMuc2hvd0ZlZWRiYWNrKGBXaGlzdGxpbmcgSXNsYW5kICR7aXNsYW5kLmlkfSB0dW5lLi4uIExpc3RlbiBjbG9zZWx5IWAsIDIuNiwgMHhmZmY4ZTEsIDB4MTAyYTQzKTtcblxuICAgIHRoaXMud2hpc3RsZUF1ZGlvLnBsYXlNZWxvZHkoXG4gICAgICByaHltZS5tZWxvZHksXG4gICAgICByaHltZS50ZW1wb0JwbSxcbiAgICAgIChfbm90ZUlkeCwgZnJlcSkgPT4ge1xuICAgICAgICB0aGlzLnNwYXduTXVzaWNhbE5vdGUoZnJlcSk7XG4gICAgICB9LFxuICAgICAgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLmlzU2FpbGluZykge1xuICAgICAgICAgIHRoaXMuY2FwdGFpblBvcnRyYWl0LnNldEZyYW1lKDApOyAvLyBIYXBweSBzbWlsZVxuICAgICAgICB9XG4gICAgICB9LFxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduTXVzaWNhbE5vdGUoZnJlcTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgVyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaXNOYXJyb3cgPSBXIDwgNzIwO1xuXG4gICAgLy8gMSkgU3Bhd24gZnJvbSBDYXB0YWluIFBvcnRyYWl0IGluIEhVRFxuICAgIGNvbnN0IHBvcnRyYWl0WCA9IHRoaXMuY2FwdGFpbkZyYW1lQmcueCArIChpc05hcnJvdyA/IDE4IDogMjYpO1xuICAgIGNvbnN0IHBvcnRyYWl0WSA9IHRoaXMuY2FwdGFpbkZyYW1lQmcueSAtIDI0O1xuICAgIHRoaXMuY3JlYXRlRmxvYXRpbmdOb3RlKHBvcnRyYWl0WCwgcG9ydHJhaXRZLCBmcmVxLCB0cnVlKTtcblxuICAgIC8vIDIpIEFsc28gc3Bhd24gZnJvbSBDYXB0YWluIFNlYVNhbHQncyBTaGlwIGluIHRoZSB3b3JsZCFcbiAgICB0aGlzLmNyZWF0ZUZsb2F0aW5nTm90ZSh0aGlzLnNoaXAueCArIDEyLCB0aGlzLnNoaXAueSAtIDQyLCBmcmVxLCBmYWxzZSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUZsb2F0aW5nTm90ZSh4OiBudW1iZXIsIHk6IG51bWJlciwgZnJlcTogbnVtYmVyLCBpc0h1ZDogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoeCwgeSwgJ2Z4X25vdGUnKVxuICAgICAgLnNldERlcHRoKGlzSHVkID8gNzUgOiAzNSlcbiAgICAgIC5zZXRTY2FsZShpc0h1ZCA/IDAuNjggOiAwLjg4KTtcbiAgICBpZiAoaXNIdWQpIHNwcml0ZS5zZXRTY3JvbGxGYWN0b3IoMCk7XG5cbiAgICBjb25zdCB0aW50cyA9IFsweGZmZDE2NiwgMHg3YWU1ODIsIDB4NjRkZmRmLCAweGZmOWYxY107XG4gICAgY29uc3QgdGludCA9IHRpbnRzW01hdGguZmxvb3IoKGZyZXEgLyA4MCkgJSB0aW50cy5sZW5ndGgpXTtcbiAgICBzcHJpdGUuc2V0VGludCh0aW50KTtcblxuICAgIHRoaXMuZmxvYXRpbmdOb3Rlcy5wdXNoKHtcbiAgICAgIHNwcml0ZSxcbiAgICAgIHZ4OiAoTWF0aC5yYW5kb20oKSAtIDAuMzUpICogMzIsXG4gICAgICB2eTogLTUyIC0gTWF0aC5yYW5kb20oKSAqIDI0LFxuICAgICAgbGlmZTogMCxcbiAgICAgIG1heExpZmU6IDEuMTUsXG4gICAgICB3b2JibGVQaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVDaG9pY2VTZWxlY3RlZChpbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuU3RhdGUgIT09ICdwbGF5aW5nJyB8fCB0aGlzLmlzSW5wdXRMb2NrZWQgfHwgdGhpcy5pc1NhaWxpbmcpIHJldHVybjtcbiAgICBjb25zdCBidG4gPSB0aGlzLmNob2ljZUJ1dHRvbnNbaW5kZXhdO1xuICAgIGlmICghYnRuIHx8IGJ0bi5jb250YWluZXIuYWxwaGEgPCAwLjYpIHJldHVybjtcblxuICAgIHRoaXMud2hpc3RsZUF1ZGlvLnVubG9jaygpO1xuICAgIGNvbnN0IHJoeW1lID0gdGhpcy52b3lhZ2VSaHltZXNbdGhpcy5pc2xhbmRJbmRleF07XG4gICAgaWYgKCFyaHltZSkgcmV0dXJuO1xuXG4gICAgaWYgKGJ0bi5yaHltZVRpdGxlID09PSByaHltZS50aXRsZSkge1xuICAgICAgLy8gQ29ycmVjdCBhbnN3ZXIhXG4gICAgICB0aGlzLmlzSW5wdXRMb2NrZWQgPSB0cnVlO1xuICAgICAgdGhpcy53aGlzdGxlQXVkaW8uc3RvcFdoaXN0bGUoKTtcbiAgICAgIHRoaXMud2hpc3RsZUF1ZGlvLnBsYXlTZngoJ2NyZXdfY2hlZXInLCAwLjc1KTtcbiAgICAgIHRoaXMud2hpc3RsZUF1ZGlvLnBsYXlTZngoJ3NhaWxfc3BsYXNoJywgMC41NSk7XG5cbiAgICAgIGJ0bi5iZy5zZXRGaWxsU3R5bGUoMHg4MGVkOTksIDEpO1xuICAgICAgYnRuLmJnLnNldFN0cm9rZVN0eWxlKDQsIDB4MWI3YTQzKTtcbiAgICAgIHRoaXMuY2FwdGFpblBvcnRyYWl0LnNldEZyYW1lKDApO1xuXG4gICAgICBjb25zdCBib251cyA9IHRoaXMud3JvbmdBdHRlbXB0c09uQ3VycmVudCA9PT0gMCA/IDEwMCA6IDUwO1xuICAgICAgdGhpcy5zdHJlYWsgPSB0aGlzLndyb25nQXR0ZW1wdHNPbkN1cnJlbnQgPT09IDAgPyB0aGlzLnN0cmVhayArIDEgOiAxO1xuICAgICAgaWYgKHRoaXMuc3RyZWFrID4gdGhpcy5iZXN0U3RyZWFrKSB0aGlzLmJlc3RTdHJlYWsgPSB0aGlzLnN0cmVhaztcbiAgICAgIHRoaXMuc2NvcmUgKz0gYm9udXMgKyB0aGlzLnN0cmVhayAqIDE1O1xuICAgICAgdGhpcy5yZWZyZXNoU2NvcmVIdWQoKTtcblxuICAgICAgdGhpcy5zaG93RmVlZGJhY2soJ0hvb3JheSEgRnVsbCBzYWlsIGFoZWFkLCBjcmV3IScsIDEuNywgMHhkOGYzZGMsIDB4MWI0MzMyKTtcbiAgICAgIHRoaXMuc3Bhd25Db25mZXR0aUJ1cnN0KHRoaXMuc2hpcC54LCB0aGlzLnNoaXAueSAtIDIwLCAzMiwgZmFsc2UpO1xuXG4gICAgICAvLyBNYXJrIGN1cnJlbnQgaXNsYW5kIGNvbnF1ZXJlZFxuICAgICAgdGhpcy5pc2xhbmROb2Rlc1t0aGlzLmlzbGFuZEluZGV4XS5jaGVja0JhZGdlLnNldFZpc2libGUodHJ1ZSk7XG5cbiAgICAgIC8vIFB1ZmYgc2hpcCBzYWlscyBicmllZmx5ICYgc2FpbCBmb3J3YXJkIVxuICAgICAgdGhpcy5zYWlsVG9OZXh0SXNsYW5kKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFdyb25nIGFuc3dlciEgQnJpZWYgZnJpZW5kbHkgcGF1c2UgJiBzaGFrZS1vZmZcbiAgICAgIHRoaXMud3JvbmdBdHRlbXB0c09uQ3VycmVudCsrO1xuICAgICAgdGhpcy5zdHJlYWsgPSAwO1xuICAgICAgdGhpcy5yZWZyZXNoU2NvcmVIdWQoKTtcbiAgICAgIHRoaXMud2hpc3RsZUF1ZGlvLnBsYXlTZngoJ29vcHMnLCAwLjcpO1xuXG4gICAgICB0aGlzLmlzSW5wdXRMb2NrZWQgPSB0cnVlO1xuICAgICAgdGhpcy5jYXB0YWluUG9ydHJhaXQuc2V0RnJhbWUoMik7IC8vIENvbWljYWwgb29wcyBleHByZXNzaW9uXG4gICAgICBidG4uYmcuc2V0RmlsbFN0eWxlKDB4ZmZjY2Q1LCAxKTtcbiAgICAgIGJ0bi5iZy5zZXRTdHJva2VTdHlsZSgzLCAweGM5MTg0YSk7XG4gICAgICB0aGlzLnNob3dGZWVkYmFjaygnT29wcyEgTGlzdGVuIGNsb3NlbHksIG1hdGV5IScsIDEuMiwgMHhmZmU1ZWMsIDB4ODAwZjJmKTtcblxuICAgICAgLy8gU2hha2UgYnV0dG9uICYgZ2VudGx5IHJvY2sgc2hpcFxuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogYnRuLmNvbnRhaW5lcixcbiAgICAgICAgeDogYnRuLmNvbnRhaW5lci54ICsgOCxcbiAgICAgICAgZHVyYXRpb246IDU1LFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICByZXBlYXQ6IDQsXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgICBidG4uY29udGFpbmVyLnNldEFscGhhKDAuNTgpO1xuICAgICAgICB9LFxuICAgICAgfSk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiB0aGlzLnNoaXAsXG4gICAgICAgIGFuZ2xlOiAtOCxcbiAgICAgICAgZHVyYXRpb246IDkwLFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICByZXBlYXQ6IDMsXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLnNoaXAuc2V0QW5nbGUoMCk7XG4gICAgICAgIH0sXG4gICAgICB9KTtcblxuICAgICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDYyMCwgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLmlzU2FpbGluZykge1xuICAgICAgICAgIHRoaXMuaXNJbnB1dExvY2tlZCA9IGZhbHNlO1xuICAgICAgICAgIGlmICghdGhpcy53aGlzdGxlQXVkaW8uaXNXaGlzdGxpbmcoKSkge1xuICAgICAgICAgICAgdGhpcy5jYXB0YWluUG9ydHJhaXQuc2V0RnJhbWUoMCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNhaWxUb05leHRJc2xhbmQoKTogdm9pZCB7XG4gICAgdGhpcy5pc1NhaWxpbmcgPSB0cnVlO1xuICAgIGNvbnN0IGlzRmluYWxJc2xhbmQgPSB0aGlzLmlzbGFuZEluZGV4ID49IElTTEFORFMubGVuZ3RoIC0gMTtcblxuICAgIC8vIFB1ZmYgdXAgc2FpbHMgYW5pbWF0aW9uXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMuc2hpcCxcbiAgICAgIHNjYWxlWDogdGhpcy5zaGlwQmFzZVNjYWxlICogMS4xOCxcbiAgICAgIHNjYWxlWTogdGhpcy5zaGlwQmFzZVNjYWxlICogMS4xOCxcbiAgICAgIGR1cmF0aW9uOiAyODAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgfSk7XG5cbiAgICBpZiAoaXNGaW5hbElzbGFuZCkge1xuICAgICAgLy8gU2FpbCB2aWN0b3Jpb3VzbHkgcmlnaHQgYXJvdW5kIENyb3duIEhpbGwgSXNsYW5kIHN1bW1pdCFcbiAgICAgIGNvbnN0IGxhc3QgPSB0aGlzLmlzbGFuZE5vZGVzW3RoaXMuaXNsYW5kSW5kZXhdO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogdGhpcy5zaGlwLFxuICAgICAgICB4OiBsYXN0LnggKyA0MCxcbiAgICAgICAgeTogbGFzdC55ICsgMzgsXG4gICAgICAgIGR1cmF0aW9uOiAxMzUwLFxuICAgICAgICBlYXNlOiAnU2luZS5lYXNlSW5PdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5pc1NhaWxpbmcgPSBmYWxzZTtcbiAgICAgICAgICB0aGlzLnRyaWdnZXJWaWN0b3J5KCk7XG4gICAgICAgIH0sXG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBuZXh0SWR4ID0gdGhpcy5pc2xhbmRJbmRleCArIDE7XG4gICAgY29uc3QgbmV4dE5vZGUgPSB0aGlzLmlzbGFuZE5vZGVzW25leHRJZHhdO1xuICAgIGNvbnN0IGRlc3RYID0gbmV4dE5vZGUueCAtIDE3NTtcbiAgICBjb25zdCBkZXN0WSA9IG5leHROb2RlLnkgKyAyNDtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnNoaXAsXG4gICAgICB4OiBkZXN0WCxcbiAgICAgIHk6IGRlc3RZLFxuICAgICAgZHVyYXRpb246IDE0NTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZUluT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5pc1NhaWxpbmcgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5zdGFydElzbGFuZFJvdW5kKG5leHRJZHgpO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlclZpY3RvcnkoKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW5TdGF0ZSA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy53b24gPSB0cnVlO1xuICAgIHRoaXMuaXNJbnB1dExvY2tlZCA9IGZhbHNlO1xuICAgIHRoaXMud2hpc3RsZUF1ZGlvLnN0b3BXaGlzdGxlKCk7XG4gICAgdGhpcy53aGlzdGxlQXVkaW8ucGxheVNmeCgndmljdG9yeV9mYW5mYXJlJywgMC44KTtcblxuICAgIC8vIFVwZGF0ZSBwZXJzaXN0ZW50IHN0YXRzXG4gICAgdGhpcy5zYXZlZFN0YXRzLmJlc3RTY29yZSA9IE1hdGgubWF4KHRoaXMuc2F2ZWRTdGF0cy5iZXN0U2NvcmUsIHRoaXMuc2NvcmUpO1xuICAgIHRoaXMuc2F2ZWRTdGF0cy52aWN0b3JpZXMgKz0gMTtcbiAgICBzYXZlU3RhdHModGhpcy5zYXZlZFN0YXRzKTtcblxuICAgIHRoaXMudmljdG9yeVN0YXRzVGV4dC5zZXRUZXh0KFxuICAgICAgYEZpbmFsIFNjb3JlOiAke3RoaXMuc2NvcmV9ICBcdTIwMjIgIEJlc3QgU3RyZWFrOiAke3RoaXMuYmVzdFN0cmVha30gIFx1MjAyMiAgMTAgLyAxMCBJc2xhbmRzIENsZWFyZWRgLFxuICAgICk7XG5cbiAgICB0aGlzLmFwcGx5U2NyZWVuVmlzaWJpbGl0eSgpO1xuICAgIHRoaXMubGF5b3V0QWxsKCk7XG5cbiAgICBjb25zdCBXID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBIID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgdGhpcy5zcGF3bkNvbmZldHRpQnVyc3QoVyAqIDAuMjUsIEggKiAwLjM1LCAzNiwgdHJ1ZSk7XG4gICAgdGhpcy5zcGF3bkNvbmZldHRpQnVyc3QoVyAqIDAuNzUsIEggKiAwLjM1LCAzNiwgdHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduQ29uZmV0dGlCdXJzdCh4OiBudW1iZXIsIHk6IG51bWJlciwgY291bnQ6IG51bWJlciwgaXNIdWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBjb2xvcnMgPSBbMHhmZjU5NWUsIDB4ZmZjYTNhLCAweDhhYzkyNiwgMHgxOTgyYzQsIDB4Yzc3ZGZmLCAweGZmZmZmZl07XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBwaWVjZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSh4LCB5LCAnZnhfY29uZmV0dGknKVxuICAgICAgICAuc2V0VGludChjb2xvcnNbaSAlIGNvbG9ycy5sZW5ndGhdKVxuICAgICAgICAuc2V0RGVwdGgoaXNIdWQgPyA5NSA6IDM2KVxuICAgICAgICAuc2V0U2NhbGUoMC43NSArIE1hdGgucmFuZG9tKCkgKiAwLjcpO1xuICAgICAgaWYgKGlzSHVkKSBwaWVjZS5zZXRTY3JvbGxGYWN0b3IoMCk7XG5cbiAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgY29uc3Qgc3BlZWQgPSAxMTAgKyBNYXRoLnJhbmRvbSgpICogMjQwO1xuICAgICAgdGhpcy5jb25mZXR0aVBpZWNlcy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBwaWVjZSxcbiAgICAgICAgdng6IE1hdGguY29zKGFuZ2xlKSAqIHNwZWVkLFxuICAgICAgICB2eTogTWF0aC5zaW4oYW5nbGUpICogc3BlZWQgLSAxMjAsXG4gICAgICAgIGdyYXZpdHk6IDM0MCxcbiAgICAgICAgcm90U3BlZWQ6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDEwLFxuICAgICAgICBsaWZlOiAwLFxuICAgICAgICBtYXhMaWZlOiAxLjQgKyBNYXRoLnJhbmRvbSgpICogMC42LFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzaG93RmVlZGJhY2sobXNnOiBzdHJpbmcsIGR1cmF0aW9uU2VjOiBudW1iZXIsIGJnSGV4OiBudW1iZXIsIHRleHRIZXg6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZmVlZGJhY2tUZXh0LnNldFRleHQobXNnKTtcbiAgICB0aGlzLmZlZWRiYWNrVGV4dC5zZXRDb2xvcignIycgKyB0ZXh0SGV4LnRvU3RyaW5nKDE2KS5wYWRTdGFydCg2LCAnMCcpKTtcbiAgICB0aGlzLmZlZWRiYWNrQmcuc2V0RmlsbFN0eWxlKGJnSGV4LCAwLjk2KTtcbiAgICB0aGlzLmZlZWRiYWNrQmcuc2V0U2l6ZShNYXRoLm1heCgyNjAsIE1hdGgubWluKHRoaXMuc2NhbGUud2lkdGggLSAzNiwgdGhpcy5mZWVkYmFja1RleHQud2lkdGggKyA0NCkpLCAzOCk7XG4gICAgdGhpcy5mZWVkYmFja0JnLnNldFZpc2libGUodHJ1ZSk7XG4gICAgdGhpcy5mZWVkYmFja1RleHQuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB0aGlzLmZlZWRiYWNrVGltZXIgPSBkdXJhdGlvblNlYztcbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaFNjb3JlSHVkKCk6IHZvaWQge1xuICAgIHRoaXMuc2NvcmVUZXh0LnNldFRleHQoYFNjb3JlOiAke3RoaXMuc2NvcmV9ICBcdTIwMjIgIFN0cmVhazogJHt0aGlzLnN0cmVha31gKTtcbiAgfVxuXG4gIHByaXZhdGUgc25hcENhbWVyYVRvSXNsYW5kKGlkeDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgbm9kZSA9IHRoaXMuaXNsYW5kTm9kZXNbaWR4XTtcbiAgICBpZiAoIW5vZGUpIHJldHVybjtcbiAgICBjb25zdCBXID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBIID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgY29uc3QgZG9ja0ggPSB0aGlzLmdldERvY2tIZWlnaHQoVywgSCk7XG4gICAgY29uc3Qgc2VhQ2VudGVyWSA9ICg3NCArIChIIC0gMTIgLSBkb2NrSCkpICogMC41O1xuICAgIGNvbnN0IGZvY3VzWCA9IG5vZGUueCAtIDU1O1xuICAgIGNvbnN0IGZvY3VzWSA9IG5vZGUueSArIDE4O1xuICAgIHRoaXMuY2FtVGFyZ2V0LnggPSBmb2N1c1ggLSBXIC8gMjtcbiAgICB0aGlzLmNhbVRhcmdldC55ID0gZm9jdXNZIC0gc2VhQ2VudGVyWTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRTY3JvbGwodGhpcy5jYW1UYXJnZXQueCwgdGhpcy5jYW1UYXJnZXQueSk7XG4gIH1cblxuICBwcml2YXRlIGdldERvY2tIZWlnaHQoVzogbnVtYmVyLCBIOiBudW1iZXIpOiBudW1iZXIge1xuICAgIGlmIChXIDwgNzIwKSByZXR1cm4gTWF0aC5taW4oMjUyLCBNYXRoLm1heCgxOTAsIEggKiAwLjQyKSk7XG4gICAgaWYgKEggPCA1MDApIHJldHVybiAxNDg7XG4gICAgcmV0dXJuIE1hdGgubWluKDIyMCwgSCAqIDAuMzUpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVSZXNpemUoKTogdm9pZCB7XG4gICAgdGhpcy5sYXlvdXRBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0QWxsKCk6IHZvaWQge1xuICAgIGNvbnN0IFcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IEggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBjb25zdCBpc05hcnJvdyA9IFcgPCA3MjA7XG4gICAgY29uc3QgaXNTaG9ydCA9IEggPCA1MDA7XG4gICAgY29uc3QgaXNDb21wYWN0ID0gVyA8IDU0MCB8fCBIIDwgNTQwO1xuXG4gICAgLy8gT2NlYW4gVGlsZVNwcml0ZSBmaWxscyB2aWV3cG9ydFxuICAgIHRoaXMub2NlYW5UaWxlLnNldFBvc2l0aW9uKFcgLyAyLCBIIC8gMikuc2V0U2l6ZShXLCBIKTtcbiAgICB0aGlzLndlYXRoZXJPdmVybGF5LnJlc2l6ZShXLCBIKTtcblxuICAgIC8vIC0tLS0gVGl0bGUgTGF5b3V0IC0tLS1cbiAgICBjb25zdCBiZ1NjYWxlID0gTWF0aC5tYXgoVyAvIHRoaXMudGl0bGVCYWNrZHJvcC53aWR0aCwgSCAvIHRoaXMudGl0bGVCYWNrZHJvcC5oZWlnaHQpO1xuICAgIHRoaXMudGl0bGVCYWNrZHJvcC5zZXRQb3NpdGlvbihXIC8gMiwgSCAvIDIpLnNldFNjYWxlKGJnU2NhbGUpO1xuXG4gICAgY29uc3QgdGl0bGVTaGlwU2NhbGUgPSBpc1Nob3J0ID8gMC4zIDogTWF0aC5taW4oMC40OCwgTWF0aC5tYXgoMC4yOCwgVyAvIDIyMDApKTtcbiAgICB0aGlzLnRpdGxlU2hpcC5zZXRQb3NpdGlvbihXICogMC4yLCBpc1Nob3J0ID8gSCAqIDAuNzYgOiBIICogMC43Mikuc2V0U2NhbGUodGl0bGVTaGlwU2NhbGUpO1xuXG4gICAgY29uc3QgdGl0bGVQb3J0U2NhbGUgPSBpc1Nob3J0ID8gMC4yOCA6IGlzQ29tcGFjdCA/IDAuMzIgOiAwLjQ0O1xuICAgIGNvbnN0IGZyYW1lU2l6ZSA9IGlzU2hvcnQgPyA5MiA6IGlzQ29tcGFjdCA/IDEwNCA6IDE0NDtcbiAgICBjb25zdCBwb3J0WCA9IFcgKiAwLjgyO1xuICAgIGNvbnN0IHBvcnRDZW50ZXJZID0gaXNTaG9ydCA/IEggKiAwLjc0IDogSCAqIDAuNzQ7XG4gICAgdGhpcy50aXRsZVBvcnRyYWl0RnJhbWUuc2V0UG9zaXRpb24ocG9ydFgsIHBvcnRDZW50ZXJZKS5zZXRTaXplKGZyYW1lU2l6ZSwgZnJhbWVTaXplKTtcbiAgICB0aGlzLnRpdGxlUG9ydHJhaXRcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgLnNldFBvc2l0aW9uKHBvcnRYLCBwb3J0Q2VudGVyWSArIGZyYW1lU2l6ZSAvIDIgLSAzKVxuICAgICAgLnNldFNjYWxlKHRpdGxlUG9ydFNjYWxlKTtcblxuICAgIGNvbnN0IHRvcFkgPSBpc1Nob3J0ID8gMzggOiBNYXRoLm1heCg1NCwgSCAqIDAuMTYpO1xuICAgIHRoaXMudGl0bGVIZWFkaW5nVG9wXG4gICAgICAuc2V0Rm9udFNpemUoaXNTaG9ydCA/ICcyMnB4JyA6IGlzQ29tcGFjdCA/ICcyNnB4JyA6ICczOHB4JylcbiAgICAgIC5zZXRQb3NpdGlvbihXIC8gMiwgdG9wWSk7XG4gICAgdGhpcy50aXRsZUhlYWRpbmdNYWluXG4gICAgICAuc2V0Rm9udFNpemUoaXNTaG9ydCA/ICczNnB4JyA6IGlzQ29tcGFjdCA/ICc0MHB4JyA6ICc2MHB4JylcbiAgICAgIC5zZXRQb3NpdGlvbihXIC8gMiwgdG9wWSArIChpc1Nob3J0ID8gMzQgOiBpc0NvbXBhY3QgPyA0MCA6IDU0KSk7XG5cbiAgICBjb25zdCBzdWJXID0gTWF0aC5taW4oVyAtIDM2LCA2MjApO1xuICAgIGNvbnN0IHN1YkggPSBpc1Nob3J0ID8gNTggOiBpc0NvbXBhY3QgPyA3NiA6IDg0O1xuICAgIGNvbnN0IHN1YlkgPSB0b3BZICsgKGlzU2hvcnQgPyA4OCA6IGlzQ29tcGFjdCA/IDExNCA6IDE0MCk7XG4gICAgdGhpcy50aXRsZVN1YlBhbmVsLnNldFBvc2l0aW9uKFcgLyAyLCBzdWJZKS5zZXRTaXplKHN1YlcsIHN1YkgpO1xuICAgIHRoaXMudGl0bGVTdWJ0aXRsZVxuICAgICAgLnNldEZvbnRTaXplKGlzU2hvcnQgPyAnMTNweCcgOiBpc0NvbXBhY3QgPyAnMTRweCcgOiAnMThweCcpXG4gICAgICAuc2V0V29yZFdyYXBXaWR0aChzdWJXIC0gMjgpXG4gICAgICAuc2V0UG9zaXRpb24oVyAvIDIsIHN1YlkpO1xuXG4gICAgY29uc3QgYnRuWSA9IGlzU2hvcnQgPyBNYXRoLm1pbihIIC0gNDQsIHN1YlkgKyBzdWJIIC8gMiArIDQ0KSA6IE1hdGgubWluKEggLSA2NCwgc3ViWSArIHN1YkggLyAyICsgNTgpO1xuICAgIHRoaXMuc3RhcnRCdG4uc2V0UG9zaXRpb24oVyAvIDIsIGJ0blkpO1xuICAgIHRoaXMuc3RhcnRCdG5CZy5zZXRTaXplKGlzU2hvcnQgPyAxOTAgOiBpc0NvbXBhY3QgPyAyMDQgOiAyNDQsIGlzU2hvcnQgPyA0OCA6IGlzQ29tcGFjdCA/IDU2IDogNjYpO1xuICAgIHRoaXMuc3RhcnRCdG5UZXh0LnNldEZvbnRTaXplKGlzU2hvcnQgPyAnMjNweCcgOiBpc0NvbXBhY3QgPyAnMjVweCcgOiAnMzBweCcpO1xuXG4gICAgLy8gLS0tLSBUb3AgSFVEIExheW91dCAtLS0tXG4gICAgY29uc3QgdG9wUGFkID0gaXNTaG9ydCA/IDggOiAxNDtcbiAgICBjb25zdCBtdXRlVyA9IGlzQ29tcGFjdCA/IDkwIDogMTA4O1xuICAgIGNvbnN0IG11dGVIID0gaXNTaG9ydCA/IDM4IDogNDQ7XG4gICAgdGhpcy5tdXRlQnRuLnNldFBvc2l0aW9uKFcgLSB0b3BQYWQgLSBtdXRlVyAvIDIsIHRvcFBhZCArIG11dGVIIC8gMik7XG4gICAgdGhpcy5tdXRlQnRuQmcuc2V0U2l6ZShtdXRlVywgbXV0ZUgpO1xuICAgIHRoaXMubXV0ZUJ0blRleHQuc2V0Rm9udFNpemUoaXNDb21wYWN0ID8gJzEzcHgnIDogJzE0cHgnKTtcblxuICAgIGNvbnN0IHNjb3JlVyA9IGlzQ29tcGFjdCA/IDE1NiA6IDIxMDtcbiAgICBjb25zdCBzY29yZVJpZ2h0ID0gVyAtIHRvcFBhZCAtIG11dGVXIC0gMTA7XG4gICAgdGhpcy50b3BSaWdodEJnXG4gICAgICAuc2V0UG9zaXRpb24oc2NvcmVSaWdodCAtIHNjb3JlVyAvIDIsIHRvcFBhZCArIG11dGVIIC8gMilcbiAgICAgIC5zZXRTaXplKHNjb3JlVywgbXV0ZUgpO1xuICAgIHRoaXMuc2NvcmVUZXh0XG4gICAgICAuc2V0Rm9udFNpemUoaXNDb21wYWN0ID8gJzEzcHgnIDogJzE1cHgnKVxuICAgICAgLnNldFBvc2l0aW9uKHNjb3JlUmlnaHQgLSBzY29yZVcgLyAyLCB0b3BQYWQgKyBtdXRlSCAvIDIpO1xuXG4gICAgY29uc3QgbWF4TGVmdFcgPSBNYXRoLm1heCgxNTAsIHNjb3JlUmlnaHQgLSBzY29yZVcgLSB0b3BQYWQgLSAxMik7XG4gICAgY29uc3QgbGVmdFcgPSBNYXRoLm1pbihpc05hcnJvdyA/IG1heExlZnRXIDogMzcwLCBtYXhMZWZ0Vyk7XG4gICAgY29uc3QgbGVmdEggPSBpc1Nob3J0ID8gNDYgOiBpc0NvbXBhY3QgPyA1MiA6IDU2O1xuICAgIHRoaXMudG9wTGVmdEJnXG4gICAgICAuc2V0UG9zaXRpb24odG9wUGFkICsgbGVmdFcgLyAyLCB0b3BQYWQgKyBsZWZ0SCAvIDIpXG4gICAgICAuc2V0U2l6ZShsZWZ0VywgbGVmdEgpO1xuICAgIHRoaXMudG9wTGVmdFRpdGxlXG4gICAgICAuc2V0Rm9udFNpemUoaXNDb21wYWN0ID8gJzE0cHgnIDogJzE4cHgnKVxuICAgICAgLnNldFdvcmRXcmFwV2lkdGgobGVmdFcgLSAyMClcbiAgICAgIC5zZXRQb3NpdGlvbih0b3BQYWQgKyAxMiwgdG9wUGFkICsgKGlzU2hvcnQgPyA2IDogOCkpO1xuICAgIHRoaXMudG9wTGVmdFdlYXRoZXJcbiAgICAgIC5zZXRGb250U2l6ZShpc0NvbXBhY3QgPyAnMTFweCcgOiAnMTNweCcpXG4gICAgICAuc2V0UG9zaXRpb24odG9wUGFkICsgMTIsIHRvcFBhZCArIChpc1Nob3J0ID8gMjYgOiBpc0NvbXBhY3QgPyAzMSA6IDMzKSk7XG5cbiAgICAvLyAtLS0tIEJvdHRvbSBDaG9pY2UgRG9jayBMYXlvdXQgLS0tLVxuICAgIGNvbnN0IGRvY2tIID0gdGhpcy5nZXREb2NrSGVpZ2h0KFcsIEgpO1xuICAgIGNvbnN0IGRvY2tXID0gTWF0aC5taW4oVyAtIDI0LCA5MjApO1xuICAgIGNvbnN0IGRvY2tNYXJnaW5Cb3R0b20gPSBpc1Nob3J0ID8gOCA6IDEyO1xuICAgIGNvbnN0IGRvY2tDZW50ZXJZID0gSCAtIGRvY2tNYXJnaW5Cb3R0b20gLSBkb2NrSCAvIDI7XG4gICAgY29uc3QgZG9ja0xlZnQgPSBXIC8gMiAtIGRvY2tXIC8gMjtcbiAgICBjb25zdCBkb2NrVG9wID0gZG9ja0NlbnRlclkgLSBkb2NrSCAvIDI7XG5cbiAgICB0aGlzLmRvY2tCZy5zZXRQb3NpdGlvbihXIC8gMiwgZG9ja0NlbnRlclkpLnNldFNpemUoZG9ja1csIGRvY2tIKTtcbiAgICB0aGlzLmRvY2tCb3JkZXIuc2V0UG9zaXRpb24oVyAvIDIsIGRvY2tDZW50ZXJZKS5zZXRTaXplKGRvY2tXIC0gMTIsIGRvY2tIIC0gMTIpO1xuXG4gICAgdGhpcy5mZWVkYmFja0JnLnNldFBvc2l0aW9uKFcgLyAyLCBkb2NrVG9wIC0gKGlzU2hvcnQgPyAyMiA6IDI2KSk7XG4gICAgdGhpcy5mZWVkYmFja1RleHQuc2V0UG9zaXRpb24oVyAvIDIsIGRvY2tUb3AgLSAoaXNTaG9ydCA/IDIyIDogMjYpKTtcblxuICAgIGlmICghaXNOYXJyb3cpIHtcbiAgICAgIC8vIERlc2t0b3AgLyBXaWRlIChhbmQgU2hvcnQgTW9iaWxlIExhbmRzY2FwZSk6IENhcHRhaW4gY29sdW1uIGxlZnQsIDJ4MiBncmlkIHJpZ2h0XG4gICAgICBjb25zdCBjYXBDb2xYID0gZG9ja0xlZnQgKyAoaXNTaG9ydCA/IDkyIDogMTE0KTtcbiAgICAgIGNvbnN0IGZyYW1lU3ogPSBpc1Nob3J0ID8gNzQgOiAxMDg7XG4gICAgICBjb25zdCBmcmFtZUNlbnRlclkgPSBpc1Nob3J0ID8gZG9ja1RvcCArIDQ2IDogZG9ja0NlbnRlclkgLSAyNjtcbiAgICAgIHRoaXMuY2FwdGFpbkZyYW1lQmcuc2V0UG9zaXRpb24oY2FwQ29sWCwgZnJhbWVDZW50ZXJZKS5zZXRTaXplKGZyYW1lU3osIGZyYW1lU3opO1xuICAgICAgdGhpcy5jYXB0YWluUG9ydHJhaXRcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAgIC5zZXRQb3NpdGlvbihjYXBDb2xYLCBmcmFtZUNlbnRlclkgKyBmcmFtZVN6IC8gMiAtIDIpXG4gICAgICAgIC5zZXRTY2FsZShmcmFtZVN6IC8gMzI2KTtcblxuICAgICAgdGhpcy53aGlzdGxlQnRuLnNldFBvc2l0aW9uKGNhcENvbFgsIGlzU2hvcnQgPyBkb2NrVG9wICsgMTE0IDogZG9ja0NlbnRlclkgKyA2Mik7XG4gICAgICB0aGlzLndoaXN0bGVCdG5CZy5zZXRTaXplKGlzU2hvcnQgPyAxNDggOiAxNzIsIGlzU2hvcnQgPyAzNCA6IDQyKTtcbiAgICAgIHRoaXMud2hpc3RsZUJ0blRleHQuc2V0Rm9udFNpemUoaXNTaG9ydCA/ICcxNHB4JyA6ICcxNnB4Jyk7XG5cbiAgICAgIGNvbnN0IGdyaWRMZWZ0ID0gZG9ja0xlZnQgKyAoaXNTaG9ydCA/IDE4NiA6IDIyNCk7XG4gICAgICBjb25zdCBncmlkUmlnaHQgPSBkb2NrTGVmdCArIGRvY2tXIC0gMTg7XG4gICAgICBjb25zdCBncmlkVyA9IGdyaWRSaWdodCAtIGdyaWRMZWZ0O1xuICAgICAgY29uc3QgY29sR2FwID0gMTI7XG4gICAgICBjb25zdCByb3dHYXAgPSBpc1Nob3J0ID8gOCA6IDEyO1xuICAgICAgY29uc3QgYnRuVyA9IChncmlkVyAtIGNvbEdhcCkgLyAyO1xuICAgICAgY29uc3QgYnRuSCA9IGlzU2hvcnQgPyA0MiA6IDU4O1xuXG4gICAgICB0aGlzLnByb21wdFRleHRcbiAgICAgICAgLnNldE9yaWdpbigwLCAwLjUpXG4gICAgICAgIC5zZXRGb250U2l6ZShpc1Nob3J0ID8gJzE1cHgnIDogJzIwcHgnKVxuICAgICAgICAuc2V0V29yZFdyYXBXaWR0aChncmlkVylcbiAgICAgICAgLnNldFBvc2l0aW9uKGdyaWRMZWZ0LCBkb2NrVG9wICsgKGlzU2hvcnQgPyAxOSA6IDI4KSk7XG5cbiAgICAgIGNvbnN0IGdyaWRUb3BZID0gZG9ja1RvcCArIChpc1Nob3J0ID8gNTggOiA4MCk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgICBjb25zdCBjb2wgPSBpICUgMjtcbiAgICAgICAgY29uc3Qgcm93ID0gTWF0aC5mbG9vcihpIC8gMik7XG4gICAgICAgIGNvbnN0IGJ4ID0gZ3JpZExlZnQgKyBidG5XIC8gMiArIGNvbCAqIChidG5XICsgY29sR2FwKTtcbiAgICAgICAgY29uc3QgYnkgPSBncmlkVG9wWSArIHJvdyAqIChidG5IICsgcm93R2FwKTtcbiAgICAgICAgY29uc3QgY2IgPSB0aGlzLmNob2ljZUJ1dHRvbnNbaV07XG4gICAgICAgIGNiLmJhc2VZID0gYnk7XG4gICAgICAgIGNiLmNvbnRhaW5lci5zZXRQb3NpdGlvbihieCwgYnkpO1xuICAgICAgICBjYi5iZy5zZXRTaXplKGJ0blcsIGJ0bkgpO1xuICAgICAgICBjb25zdCBiYWRnZVN6ID0gaXNTaG9ydCA/IDI0IDogMzA7XG4gICAgICAgIGNiLm51bUJhZGdlLnNldFBvc2l0aW9uKC1idG5XIC8gMiArIDIyLCAwKS5zZXRTaXplKGJhZGdlU3osIGJhZGdlU3opO1xuICAgICAgICBjYi5udW1UZXh0LnNldFBvc2l0aW9uKC1idG5XIC8gMiArIDIyLCAwKS5zZXRGb250U2l6ZShpc1Nob3J0ID8gJzE0cHgnIDogJzE2cHgnKTtcbiAgICAgICAgY2IubGFiZWxcbiAgICAgICAgICAuc2V0Rm9udFNpemUoaXNTaG9ydCA/ICcxM3B4JyA6ICcxNXB4JylcbiAgICAgICAgICAuc2V0V29yZFdyYXBXaWR0aChidG5XIC0gNTQpXG4gICAgICAgICAgLnNldFBvc2l0aW9uKC1idG5XIC8gMiArIDQ0LCAwKTtcbiAgICAgICAgaWYgKGNiLmxhYmVsLmhlaWdodCA+IGJ0bkggLSA2KSB7XG4gICAgICAgICAgY2IubGFiZWwuc2V0Rm9udFNpemUoaXNTaG9ydCA/ICcxMXB4JyA6ICcxM3B4Jyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgLy8gTmFycm93IC8gUG9ydHJhaXQ6IENhcHRhaW4gaGVhZGVyIGJhciBvbiB0b3Agb2YgZG9jaywgMngyIGdyaWQgYmVsb3dcbiAgICAgIGNvbnN0IGhlYWRlclkgPSBkb2NrVG9wICsgNDA7XG4gICAgICB0aGlzLmNhcHRhaW5GcmFtZUJnLnNldFBvc2l0aW9uKGRvY2tMZWZ0ICsgNDYsIGhlYWRlclkpLnNldFNpemUoNjIsIDYyKTtcbiAgICAgIHRoaXMuY2FwdGFpblBvcnRyYWl0XG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgICAuc2V0UG9zaXRpb24oZG9ja0xlZnQgKyA0NiwgaGVhZGVyWSArIDI5KVxuICAgICAgICAuc2V0U2NhbGUoMC4xOSk7XG5cbiAgICAgIGNvbnN0IHdoaXN0bGVXID0gMTI4O1xuICAgICAgdGhpcy53aGlzdGxlQnRuLnNldFBvc2l0aW9uKGRvY2tMZWZ0ICsgZG9ja1cgLSB3aGlzdGxlVyAvIDIgLSAxNCwgaGVhZGVyWSk7XG4gICAgICB0aGlzLndoaXN0bGVCdG5CZy5zZXRTaXplKHdoaXN0bGVXLCAzOCk7XG4gICAgICB0aGlzLndoaXN0bGVCdG5UZXh0LnNldEZvbnRTaXplKCcxNHB4Jyk7XG5cbiAgICAgIGNvbnN0IHByb21wdE1heFcgPSBNYXRoLm1heCgxMjAsIGRvY2tXIC0gODYgLSB3aGlzdGxlVyAtIDI0KTtcbiAgICAgIHRoaXMucHJvbXB0VGV4dFxuICAgICAgICAuc2V0T3JpZ2luKDAsIDAuNSlcbiAgICAgICAgLnNldEZvbnRTaXplKCcxNHB4JylcbiAgICAgICAgLnNldFdvcmRXcmFwV2lkdGgocHJvbXB0TWF4VylcbiAgICAgICAgLnNldFBvc2l0aW9uKGRvY2tMZWZ0ICsgODgsIGhlYWRlclkpO1xuXG4gICAgICBjb25zdCBncmlkTGVmdCA9IGRvY2tMZWZ0ICsgMTQ7XG4gICAgICBjb25zdCBncmlkVyA9IGRvY2tXIC0gMjg7XG4gICAgICBjb25zdCBjb2xHYXAgPSAxMDtcbiAgICAgIGNvbnN0IHJvd0dhcCA9IDEwO1xuICAgICAgY29uc3QgYnRuVyA9IChncmlkVyAtIGNvbEdhcCkgLyAyO1xuICAgICAgY29uc3QgYnRuSCA9IE1hdGgubWF4KDUyLCAoZG9ja0ggLSA5NCAtIHJvd0dhcCkgLyAyKTtcbiAgICAgIGNvbnN0IGdyaWRUb3BZID0gZG9ja1RvcCArIDgyICsgYnRuSCAvIDI7XG5cbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGNvbCA9IGkgJSAyO1xuICAgICAgICBjb25zdCByb3cgPSBNYXRoLmZsb29yKGkgLyAyKTtcbiAgICAgICAgY29uc3QgYnggPSBncmlkTGVmdCArIGJ0blcgLyAyICsgY29sICogKGJ0blcgKyBjb2xHYXApO1xuICAgICAgICBjb25zdCBieSA9IGdyaWRUb3BZICsgcm93ICogKGJ0bkggKyByb3dHYXApO1xuICAgICAgICBjb25zdCBjYiA9IHRoaXMuY2hvaWNlQnV0dG9uc1tpXTtcbiAgICAgICAgY2IuYmFzZVkgPSBieTtcbiAgICAgICAgY2IuY29udGFpbmVyLnNldFBvc2l0aW9uKGJ4LCBieSk7XG4gICAgICAgIGNiLmJnLnNldFNpemUoYnRuVywgYnRuSCk7XG4gICAgICAgIGNiLm51bUJhZGdlLnNldFBvc2l0aW9uKC1idG5XIC8gMiArIDE4LCAwKS5zZXRTaXplKDIyLCAyMik7XG4gICAgICAgIGNiLm51bVRleHQuc2V0UG9zaXRpb24oLWJ0blcgLyAyICsgMTgsIDApLnNldEZvbnRTaXplKCcxM3B4Jyk7XG4gICAgICAgIGNiLmxhYmVsXG4gICAgICAgICAgLnNldEZvbnRTaXplKCcxM3B4JylcbiAgICAgICAgICAuc2V0V29yZFdyYXBXaWR0aChidG5XIC0gNDIpXG4gICAgICAgICAgLnNldFBvc2l0aW9uKC1idG5XIC8gMiArIDM2LCAwKTtcbiAgICAgICAgaWYgKGNiLmxhYmVsLmhlaWdodCA+IGJ0bkggLSA2KSB7XG4gICAgICAgICAgY2IubGFiZWwuc2V0Rm9udFNpemUoJzExcHgnKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIC0tLS0gVmljdG9yeSBPdmVybGF5IExheW91dCAtLS0tXG4gICAgdGhpcy52aWN0b3J5RGltLnNldFBvc2l0aW9uKFcgLyAyLCBIIC8gMikuc2V0U2l6ZShXLCBIKTtcbiAgICBjb25zdCBjYXJkVyA9IE1hdGgubWluKFcgLSAyOCwgNjgwKTtcbiAgICBjb25zdCBjYXJkSCA9IGlzU2hvcnQgPyBNYXRoLm1pbihIIC0gMjAsIDM1NCkgOiBNYXRoLm1pbihIIC0gMjgsIDQ3MCk7XG4gICAgdGhpcy52aWN0b3J5Q2FyZEJnLnNldFBvc2l0aW9uKFcgLyAyLCBIIC8gMikuc2V0U2l6ZShjYXJkVywgY2FyZEgpO1xuXG4gICAgY29uc3QgdmljVG9wID0gSCAvIDIgLSBjYXJkSCAvIDI7XG4gICAgdGhpcy52aWN0b3J5SGFsb1xuICAgICAgLnNldFBvc2l0aW9uKFcgLyAyLCB2aWNUb3AgKyAoaXNTaG9ydCA/IDc4IDogMTE0KSlcbiAgICAgIC5zZXRTY2FsZShpc1Nob3J0ID8gMC41NCA6IGlzQ29tcGFjdCA/IDAuNzIgOiAwLjkyKTtcbiAgICB0aGlzLnZpY3RvcnlQb3J0cmFpdFxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0UG9zaXRpb24oVyAvIDIsIHZpY1RvcCArIChpc1Nob3J0ID8gMTMyIDogaXNDb21wYWN0ID8gMTg2IDogMjA2KSlcbiAgICAgIC5zZXRTY2FsZShpc1Nob3J0ID8gMC4zMiA6IGlzQ29tcGFjdCA/IDAuNDIgOiAwLjU0KTtcblxuICAgIHRoaXMudmljdG9yeUhlYWRsaW5lXG4gICAgICAuc2V0Rm9udFNpemUoaXNTaG9ydCA/ICcyMnB4JyA6IGlzQ29tcGFjdCA/ICcyNHB4JyA6ICczM3B4JylcbiAgICAgIC5zZXRXb3JkV3JhcFdpZHRoKGNhcmRXIC0gNDQpXG4gICAgICAuc2V0UG9zaXRpb24oVyAvIDIsIHZpY1RvcCArIChpc1Nob3J0ID8gMTc0IDogaXNDb21wYWN0ID8gMjI4IDogMjU4KSk7XG5cbiAgICB0aGlzLnZpY3RvcnlTdGF0c1RleHRcbiAgICAgIC5zZXRGb250U2l6ZShpc1Nob3J0ID8gJzEzcHgnIDogaXNDb21wYWN0ID8gJzE0cHgnIDogJzE4cHgnKVxuICAgICAgLnNldFdvcmRXcmFwV2lkdGgoY2FyZFcgLSA0NClcbiAgICAgIC5zZXRQb3NpdGlvbihXIC8gMiwgdmljVG9wICsgKGlzU2hvcnQgPyAyMzYgOiBpc0NvbXBhY3QgPyAzMDIgOiAzMzYpKTtcblxuICAgIHRoaXMucGxheUFnYWluQnRuLnNldFBvc2l0aW9uKFcgLyAyLCB2aWNUb3AgKyBjYXJkSCAtIChpc1Nob3J0ID8gNDQgOiA1NikpO1xuICAgIHRoaXMucGxheUFnYWluQmcuc2V0U2l6ZShpc1Nob3J0ID8gMTkwIDogaXNDb21wYWN0ID8gMjAwIDogMjM2LCBpc1Nob3J0ID8gNDYgOiBpc0NvbXBhY3QgPyA1MiA6IDYyKTtcbiAgICB0aGlzLnBsYXlBZ2FpblRleHQuc2V0Rm9udFNpemUoaXNTaG9ydCA/ICcyMXB4JyA6IGlzQ29tcGFjdCA/ICcyM3B4JyA6ICcyOHB4Jyk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhTXM6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnBhdXNlZFN0YXRlKSByZXR1cm47XG4gICAgdGhpcy5zdGVwU2ltdWxhdGlvbihNYXRoLm1pbihkZWx0YU1zLCAxMDApIC8gMTAwMCk7XG4gIH1cblxuICBwcml2YXRlIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnRpbWVBY2N1bSArPSBkdDtcblxuICAgIC8vIEdlbnRsZSBzY3JvbGxpbmcgb2NlYW4gdGV4dHVyZVxuICAgIGlmICh0aGlzLnNjcmVlblN0YXRlID09PSAncGxheWluZycpIHtcbiAgICAgIGNvbnN0IEggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICAgIGNvbnN0IHRvcEh1ZEJvdHRvbSA9IEggPCA1MDAgPyA1NCA6IDc0O1xuICAgICAgY29uc3QgZG9ja01hcmdpbiA9IEggPCA1MDAgPyA4IDogMTI7XG4gICAgICBjb25zdCBzZWFDZW50ZXJZID0gKHRvcEh1ZEJvdHRvbSArIChIIC0gZG9ja01hcmdpbiAtIHRoaXMuZ2V0RG9ja0hlaWdodCh0aGlzLnNjYWxlLndpZHRoLCBIKSkpICogMC41O1xuICAgICAgY29uc3QgZm9jdXNYID0gdGhpcy5zaGlwLnggKyA0ODtcbiAgICAgIGNvbnN0IGZvY3VzWSA9IHRoaXMuc2hpcC55IC0gMTI7XG4gICAgICBjb25zdCBkZXNpcmVkQ2FtWCA9IGZvY3VzWCAtIHRoaXMuc2NhbGUud2lkdGggLyAyO1xuICAgICAgY29uc3QgZGVzaXJlZENhbVkgPSBmb2N1c1kgLSBzZWFDZW50ZXJZO1xuXG4gICAgICBjb25zdCBsZXJwRmFjdG9yID0gMSAtIE1hdGguZXhwKC00LjUgKiBkdCk7XG4gICAgICB0aGlzLmNhbVRhcmdldC54ID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMuY2FtVGFyZ2V0LngsIGRlc2lyZWRDYW1YLCBsZXJwRmFjdG9yKTtcbiAgICAgIHRoaXMuY2FtVGFyZ2V0LnkgPSBQaGFzZXIuTWF0aC5MaW5lYXIodGhpcy5jYW1UYXJnZXQueSwgZGVzaXJlZENhbVksIGxlcnBGYWN0b3IpO1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0U2Nyb2xsKHRoaXMuY2FtVGFyZ2V0LngsIHRoaXMuY2FtVGFyZ2V0LnkpO1xuXG4gICAgICB0aGlzLm9jZWFuVGlsZS50aWxlUG9zaXRpb25YID0gdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWCAqIDAuOSArIHRoaXMudGltZUFjY3VtICogMTg7XG4gICAgICB0aGlzLm9jZWFuVGlsZS50aWxlUG9zaXRpb25ZID0gdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWSAqIDAuOSArIE1hdGguc2luKHRoaXMudGltZUFjY3VtICogMC42KSAqIDg7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMub2NlYW5UaWxlLnRpbGVQb3NpdGlvblggKz0gMjAgKiBkdDtcbiAgICB9XG5cbiAgICAvLyBCb2JiaW5nIHNoaXAgJiBpc2xhbmQgZm9hbSByaW5nc1xuICAgIGNvbnN0IHByZXZCb2IgPSB0aGlzLnNoaXBCb2JPZmZzZXQ7XG4gICAgdGhpcy5zaGlwQm9iT2Zmc2V0ID0gTWF0aC5zaW4odGhpcy50aW1lQWNjdW0gKiAyLjYpICogNC41O1xuICAgIHRoaXMuc2hpcC55ICs9IHRoaXMuc2hpcEJvYk9mZnNldCAtIHByZXZCb2I7XG5cbiAgICBpZiAodGhpcy50aXRsZVNoaXAgJiYgdGhpcy50aXRsZUdyb3VwLnZpc2libGUpIHtcbiAgICAgIHRoaXMudGl0bGVTaGlwLnkgPSB0aGlzLnNjYWxlLmhlaWdodCAqIDAuNzIgKyBNYXRoLnNpbih0aGlzLnRpbWVBY2N1bSAqIDIuMikgKiA3O1xuICAgIH1cblxuICAgIGlmICh0aGlzLnZpY3RvcnlIYWxvICYmIHRoaXMudmljdG9yeUdyb3VwLnZpc2libGUpIHtcbiAgICAgIHRoaXMudmljdG9yeUhhbG8ucm90YXRpb24gKz0gMC40NSAqIGR0O1xuICAgICAgdGhpcy52aWN0b3J5RmlyZXdvcmtUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLnZpY3RvcnlGaXJld29ya1RpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy52aWN0b3J5RmlyZXdvcmtUaW1lciA9IDAuODU7XG4gICAgICAgIGNvbnN0IGZ4ID0gdGhpcy5zY2FsZS53aWR0aCAqICgwLjE1ICsgTWF0aC5yYW5kb20oKSAqIDAuNyk7XG4gICAgICAgIGNvbnN0IGZ5ID0gdGhpcy5zY2FsZS5oZWlnaHQgKiAoMC4xNSArIE1hdGgucmFuZG9tKCkgKiAwLjM1KTtcbiAgICAgICAgdGhpcy5zcGF3bkNvbmZldHRpQnVyc3QoZngsIGZ5LCAxOCwgdHJ1ZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmlzbGFuZE5vZGVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5pc2xhbmROb2Rlc1tpXTtcbiAgICAgIGNvbnN0IHB1bHNlID0gMSArIE1hdGguc2luKHRoaXMudGltZUFjY3VtICogMi4xICsgaSkgKiAwLjA0O1xuICAgICAgbm9kZS5mb2FtLnNldFNjYWxlKHB1bHNlLCBwdWxzZSAqIDAuOTYpO1xuICAgIH1cblxuICAgIC8vIFNoaXAgd2FrZSBzcGFya2xlcyB3aGVuIHNhaWxpbmdcbiAgICBpZiAodGhpcy5pc1NhaWxpbmcpIHtcbiAgICAgIHRoaXMud2FrZVRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMud2FrZVRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy53YWtlVGltZXIgPSAwLjA5O1xuICAgICAgICBjb25zdCB3YWtlID0gdGhpcy5hZGRcbiAgICAgICAgICAuaW1hZ2UodGhpcy5zaGlwLnggLSA0MiwgdGhpcy5zaGlwLnkgKyAzNCwgJ2Z4X3dha2UnKVxuICAgICAgICAgIC5zZXREZXB0aCgxOClcbiAgICAgICAgICAuc2V0U2NhbGUoMC43KVxuICAgICAgICAgIC5zZXRBbHBoYSgwLjc1KTtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiB3YWtlLFxuICAgICAgICAgIHNjYWxlOiAxLjUsXG4gICAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgICAgeDogd2FrZS54IC0gMzAsXG4gICAgICAgICAgZHVyYXRpb246IDU1MCxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB3YWtlLmRlc3Ryb3koKSxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHdoaXN0bGUgdGltZWxpbmVcbiAgICB0aGlzLndoaXN0bGVBdWRpby51cGRhdGUoZHQpO1xuXG4gICAgLy8gVXBkYXRlIHdlYXRoZXJcbiAgICB0aGlzLndlYXRoZXJPdmVybGF5LnVwZGF0ZShkdCk7XG5cbiAgICAvLyBVcGRhdGUgZmxvYXRpbmcgbXVzaWMgbm90ZXNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5mbG9hdGluZ05vdGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBuID0gdGhpcy5mbG9hdGluZ05vdGVzW2ldO1xuICAgICAgbi5saWZlICs9IGR0O1xuICAgICAgaWYgKG4ubGlmZSA+PSBuLm1heExpZmUpIHtcbiAgICAgICAgbi5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmZsb2F0aW5nTm90ZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIG4uc3ByaXRlLnggKz0gKG4udnggKyBNYXRoLnNpbihuLmxpZmUgKiA2ICsgbi53b2JibGVQaGFzZSkgKiAyMCkgKiBkdDtcbiAgICAgIG4uc3ByaXRlLnkgKz0gbi52eSAqIGR0O1xuICAgICAgY29uc3QgdCA9IG4ubGlmZSAvIG4ubWF4TGlmZTtcbiAgICAgIG4uc3ByaXRlLnNldEFscGhhKDEgLSB0ICogdCk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIGNvbmZldHRpXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuY29uZmV0dGlQaWVjZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLmNvbmZldHRpUGllY2VzW2ldO1xuICAgICAgYy5saWZlICs9IGR0O1xuICAgICAgaWYgKGMubGlmZSA+PSBjLm1heExpZmUpIHtcbiAgICAgICAgYy5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmNvbmZldHRpUGllY2VzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBjLnZ5ICs9IGMuZ3Jhdml0eSAqIGR0O1xuICAgICAgYy5zcHJpdGUueCArPSBjLnZ4ICogZHQ7XG4gICAgICBjLnNwcml0ZS55ICs9IGMudnkgKiBkdDtcbiAgICAgIGMuc3ByaXRlLnJvdGF0aW9uICs9IGMucm90U3BlZWQgKiBkdDtcbiAgICAgIGMuc3ByaXRlLnNldEFscGhhKDEgLSAoYy5saWZlIC8gYy5tYXhMaWZlKSAqKiAyKTtcbiAgICB9XG5cbiAgICAvLyBGZWVkYmFjayB0aW1lclxuICAgIGlmICh0aGlzLmZlZWRiYWNrVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmZlZWRiYWNrVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5mZWVkYmFja1RpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5mZWVkYmFja0JnLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICB0aGlzLmZlZWRiYWNrVGV4dC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnBvbGxHYW1lcGFkKCk7XG4gIH1cblxuICBwcml2YXRlIHBvbGxHYW1lcGFkKCk6IHZvaWQge1xuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMgPyBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMoKSA6IFtdO1xuICAgIGNvbnN0IHBhZCA9IHBhZHMgJiYgcGFkc1swXTtcbiAgICBpZiAoIXBhZCkgcmV0dXJuO1xuXG4gICAgY29uc3QgcHJlc3NlZE5vdyA9IHBhZC5idXR0b25zLm1hcCgoYikgPT4gQm9vbGVhbihiICYmIGIucHJlc3NlZCkpO1xuICAgIGNvbnN0IGp1c3RQcmVzc2VkID0gKGlkeDogbnVtYmVyKTogYm9vbGVhbiA9PlxuICAgICAgQm9vbGVhbihwcmVzc2VkTm93W2lkeF0pICYmICFCb29sZWFuKHRoaXMucHJldkdhbWVwYWRCdXR0b25zW2lkeF0pO1xuXG4gICAgaWYgKHRoaXMuc2NyZWVuU3RhdGUgPT09ICd0aXRsZScgJiYganVzdFByZXNzZWQoMCkpIHtcbiAgICAgIHRoaXMuYmVnaW5Wb3lhZ2UoKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc2NyZWVuU3RhdGUgPT09ICdnYW1lb3ZlcicgJiYganVzdFByZXNzZWQoMCkpIHtcbiAgICAgIHRoaXMucmVzdGFydFZveWFnZSgpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zY3JlZW5TdGF0ZSA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBpZiAoanVzdFByZXNzZWQoMCkpIHRoaXMuaGFuZGxlQ2hvaWNlU2VsZWN0ZWQoMCk7XG4gICAgICBpZiAoanVzdFByZXNzZWQoMSkpIHRoaXMuaGFuZGxlQ2hvaWNlU2VsZWN0ZWQoMSk7XG4gICAgICBpZiAoanVzdFByZXNzZWQoMikpIHRoaXMuaGFuZGxlQ2hvaWNlU2VsZWN0ZWQoMik7XG4gICAgICBpZiAoanVzdFByZXNzZWQoMykpIHRoaXMuaGFuZGxlQ2hvaWNlU2VsZWN0ZWQoMyk7XG4gICAgICBpZiAoanVzdFByZXNzZWQoOSkgfHwganVzdFByZXNzZWQoNSkpIHtcbiAgICAgICAgaWYgKCF0aGlzLmlzU2FpbGluZykge1xuICAgICAgICAgIHRoaXMud2hpc3RsZUF1ZGlvLnVubG9jaygpO1xuICAgICAgICAgIHRoaXMucGxheUN1cnJlbnRXaGlzdGxlKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnByZXZHYW1lcGFkQnV0dG9ucyA9IHByZXNzZWROb3c7XG4gIH1cblxuICBwcml2YXRlIHJlZ2lzdGVyR2FtZUhhbmRsZSgpOiB2b2lkIHtcbiAgICBjb25zdCBzZWxmID0gdGhpcztcbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIGdldCBzdGF0ZSgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgICAgIGNvbnN0IGlzbGFuZCA9IElTTEFORFNbc2VsZi5pc2xhbmRJbmRleF0gPz8gSVNMQU5EU1swXTtcbiAgICAgICAgY29uc3Qgcmh5bWUgPSBzZWxmLnZveWFnZVJoeW1lc1tzZWxmLmlzbGFuZEluZGV4XTtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBzY3JlZW46IHNlbGYuc2NyZWVuU3RhdGUsXG4gICAgICAgICAgc2NvcmU6IHNlbGYuc2NvcmUsXG4gICAgICAgICAgbGl2ZXM6IDEsXG4gICAgICAgICAgaXNsYW5kSW5kZXg6IHNlbGYuaXNsYW5kSW5kZXggKyAxLFxuICAgICAgICAgIHRvdGFsSXNsYW5kczogSVNMQU5EUy5sZW5ndGgsXG4gICAgICAgICAgc3RyZWFrOiBzZWxmLnN0cmVhayxcbiAgICAgICAgICBiZXN0U3RyZWFrOiBzZWxmLmJlc3RTdHJlYWssXG4gICAgICAgICAgbXV0ZWQ6IHNlbGYud2hpc3RsZUF1ZGlvID8gc2VsZi53aGlzdGxlQXVkaW8uaXNNdXRlZCgpIDogZmFsc2UsXG4gICAgICAgICAgc2FpbGluZzogc2VsZi5pc1NhaWxpbmcsXG4gICAgICAgICAgd2hpc3RsaW5nOiBzZWxmLndoaXN0bGVBdWRpbyA/IHNlbGYud2hpc3RsZUF1ZGlvLmlzV2hpc3RsaW5nKCkgOiBmYWxzZSxcbiAgICAgICAgICB3b246IHNlbGYud29uLFxuICAgICAgICAgIGN1cnJlbnRJc2xhbmROYW1lOiBpc2xhbmQuaXNsYW5kTmFtZSxcbiAgICAgICAgICBjdXJyZW50V2VhdGhlcjogaXNsYW5kLndlYXRoZXJOYW1lLFxuICAgICAgICAgIGN1cnJlbnRSaHltZVRpdGxlOiByaHltZT8udGl0bGUgPz8gJycsXG4gICAgICAgICAgcmh5bWVMaWJyYXJ5U2l6ZTogTlVSU0VSWV9SSFlNRVMubGVuZ3RoLFxuICAgICAgICAgIHZveWFnZVJoeW1lczogc2VsZi52b3lhZ2VSaHltZXMubWFwKChyKSA9PiByLnRpdGxlKSxcbiAgICAgICAgICBjaG9pY2VzOiBzZWxmLmNob2ljZUJ1dHRvbnMubWFwKChiKSA9PiBiLnJoeW1lVGl0bGUpLFxuICAgICAgICAgIGNvcnJlY3RDaG9pY2VJbmRleDogcmh5bWVcbiAgICAgICAgICAgID8gc2VsZi5jaG9pY2VCdXR0b25zLmZpbmRJbmRleCgoYikgPT4gYi5yaHltZVRpdGxlID09PSByaHltZS50aXRsZSlcbiAgICAgICAgICAgIDogLTEsXG4gICAgICAgICAgcGxheWVyOiB7XG4gICAgICAgICAgICB4OiBNYXRoLnJvdW5kKHNlbGYuc2hpcC54KSxcbiAgICAgICAgICAgIHk6IE1hdGgucm91bmQoc2VsZi5zaGlwLnkpLFxuICAgICAgICAgICAgaXNsYW5kOiBzZWxmLmlzbGFuZEluZGV4ICsgMSxcbiAgICAgICAgICB9LFxuICAgICAgICB9O1xuICAgICAgfSxcbiAgICAgIHNpbShzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgLyAoMSAvIDYwKSkpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgICBzZWxmLnN0ZXBTaW11bGF0aW9uKDEgLyA2MCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBwYXVzZSgpOiB2b2lkIHtcbiAgICAgICAgc2VsZi5wYXVzZWRTdGF0ZSA9IHRydWU7XG4gICAgICB9LFxuICAgICAgcmVzdW1lKCk6IHZvaWQge1xuICAgICAgICBzZWxmLnBhdXNlZFN0YXRlID0gZmFsc2U7XG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIG9uU2h1dGRvd24oKTogdm9pZCB7XG4gICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMuaGFuZGxlUmVzaXplLCB0aGlzKTtcbiAgICBpZiAodGhpcy53aGlzdGxlQXVkaW8pIHtcbiAgICAgIHRoaXMud2hpc3RsZUF1ZGlvLmRlc3Ryb3koKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IE1lbG9keU5vdGUsIE51cnNlcnlSaHltZSB9IGZyb20gJy4uL3R5cGVzJztcblxuZnVuY3Rpb24gbihub3RlOiBzdHJpbmcsIGJlYXRzOiBudW1iZXIpOiBNZWxvZHlOb3RlIHtcbiAgcmV0dXJuIHsgbm90ZSwgYmVhdHMgfTtcbn1cblxuZXhwb3J0IGNvbnN0IE5VUlNFUllfUkhZTUVTOiBOdXJzZXJ5Umh5bWVbXSA9IFtcbiAge1xuICAgIGlkOiAndHdpbmtsZV90d2lua2xlJyxcbiAgICB0aXRsZTogJ1R3aW5rbGUsIFR3aW5rbGUsIExpdHRsZSBTdGFyJyxcbiAgICB0ZW1wb0JwbTogMTEyLFxuICAgIG1lbG9keTogW1xuICAgICAgbignQzUnLCAxKSwgbignQzUnLCAxKSwgbignRzUnLCAxKSwgbignRzUnLCAxKSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0E1JywgMSksIG4oJ0c1JywgMiksXG4gICAgICBuKCdGNScsIDEpLCBuKCdGNScsIDEpLCBuKCdFNScsIDEpLCBuKCdFNScsIDEpLFxuICAgICAgbignRDUnLCAxKSwgbignRDUnLCAxKSwgbignQzUnLCAyKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdyb3dfcm93X3JvdycsXG4gICAgdGl0bGU6ICdSb3csIFJvdywgUm93IFlvdXIgQm9hdCcsXG4gICAgdGVtcG9CcG06IDEzMixcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M1JywgMS41KSwgbignQzUnLCAxLjUpLCBuKCdDNScsIDEpLCBuKCdENScsIDAuNSksIG4oJ0U1JywgMS41KSxcbiAgICAgIG4oJ0U1JywgMSksIG4oJ0Q1JywgMC41KSwgbignRTUnLCAxKSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDIuNSksXG4gICAgICBuKCdDNicsIDAuNSksIG4oJ0M2JywgMC41KSwgbignQzYnLCAwLjUpLFxuICAgICAgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSxcbiAgICAgIG4oJ0U1JywgMC41KSwgbignRTUnLCAwLjUpLCBuKCdFNScsIDAuNSksXG4gICAgICBuKCdDNScsIDAuNSksIG4oJ0M1JywgMC41KSwgbignQzUnLCAwLjUpLFxuICAgICAgbignRzUnLCAxKSwgbignRjUnLCAwLjUpLCBuKCdFNScsIDEpLCBuKCdENScsIDAuNSksIG4oJ0M1JywgMiksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnaXRzeV9iaXRzeV9zcGlkZXInLFxuICAgIHRpdGxlOiAnSXRzeSBCaXRzeSBTcGlkZXInLFxuICAgIHRlbXBvQnBtOiAxMzgsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdENScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMC41KSwgbignRzUnLCAxKSwgbignQTUnLCAwLjUpLFxuICAgICAgbignQjUnLCAxLjUpLCBuKCdCNScsIDEpLCBuKCdCNScsIDAuNSksXG4gICAgICBuKCdBNScsIDEpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMSksIG4oJ0I1JywgMC41KSwgbignRzUnLCAyKSxcbiAgICAgIG4oJ0I1JywgMS41KSwgbignQjUnLCAxKSwgbignQzYnLCAwLjUpLCBuKCdENicsIDEuNSksIG4oJ0Q2JywgMS41KSxcbiAgICAgIG4oJ0M2JywgMSksIG4oJ0I1JywgMC41KSwgbignQzYnLCAxKSwgbignRDYnLCAwLjUpLCBuKCdCNScsIDIpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ21hcnlfaGFkX2FfbGl0dGxlX2xhbWInLFxuICAgIHRpdGxlOiAnTWFyeSBIYWQgYSBMaXR0bGUgTGFtYicsXG4gICAgdGVtcG9CcG06IDEyMCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0U1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0M1JywgMSksIG4oJ0Q1JywgMSksXG4gICAgICBuKCdFNScsIDEpLCBuKCdFNScsIDEpLCBuKCdFNScsIDIpLFxuICAgICAgbignRDUnLCAxKSwgbignRDUnLCAxKSwgbignRDUnLCAyKSxcbiAgICAgIG4oJ0U1JywgMSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMiksXG4gICAgICBuKCdFNScsIDEpLCBuKCdENScsIDEpLCBuKCdDNScsIDEpLCBuKCdENScsIDEpLFxuICAgICAgbignRTUnLCAxKSwgbignRTUnLCAxKSwgbignRTUnLCAxKSwgbignRTUnLCAxKSxcbiAgICAgIG4oJ0Q1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0U1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0M1JywgMi41KSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdvbGRfbWFjZG9uYWxkJyxcbiAgICB0aXRsZTogJ09sZCBNYWNEb25hbGQgSGFkIGEgRmFybScsXG4gICAgdGVtcG9CcG06IDEyNCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0c1JywgMSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMSksIG4oJ0Q1JywgMSksXG4gICAgICBuKCdFNScsIDEpLCBuKCdFNScsIDEpLCBuKCdENScsIDIpLFxuICAgICAgbignQjUnLCAxKSwgbignQjUnLCAxKSwgbignQTUnLCAxKSwgbignQTUnLCAxKSwgbignRzUnLCAyLjUpLCBuKCdENScsIDAuNSksXG4gICAgICBuKCdHNScsIDEpLCBuKCdHNScsIDEpLCBuKCdHNScsIDEpLCBuKCdENScsIDEpLFxuICAgICAgbignRTUnLCAxKSwgbignRTUnLCAxKSwgbignRDUnLCAyKSxcbiAgICAgIG4oJ0I1JywgMSksIG4oJ0I1JywgMSksIG4oJ0E1JywgMSksIG4oJ0E1JywgMSksIG4oJ0c1JywgMi41KSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdsb25kb25fYnJpZGdlJyxcbiAgICB0aXRsZTogJ0xvbmRvbiBCcmlkZ2UgSXMgRmFsbGluZyBEb3duJyxcbiAgICB0ZW1wb0JwbTogMTIwLFxuICAgIG1lbG9keTogW1xuICAgICAgbignRzUnLCAxLjUpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0Y1JywgMSksXG4gICAgICBuKCdFNScsIDEpLCBuKCdGNScsIDEpLCBuKCdHNScsIDIpLFxuICAgICAgbignRDUnLCAxKSwgbignRTUnLCAxKSwgbignRjUnLCAyKSxcbiAgICAgIG4oJ0U1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0c1JywgMiksXG4gICAgICBuKCdHNScsIDEuNSksIG4oJ0E1JywgMC41KSwgbignRzUnLCAxKSwgbignRjUnLCAxKSxcbiAgICAgIG4oJ0U1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0c1JywgMiksXG4gICAgICBuKCdENScsIDIpLCBuKCdHNScsIDIpLCBuKCdFNScsIDEpLCBuKCdDNScsIDIuNSksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnaHVtcHR5X2R1bXB0eScsXG4gICAgdGl0bGU6ICdIdW1wdHkgRHVtcHR5JyxcbiAgICB0ZW1wb0JwbTogMTMyLFxuICAgIG1lbG9keTogW1xuICAgICAgbignRTUnLCAxKSwgbignRzUnLCAwLjUpLCBuKCdGNScsIDEpLCBuKCdBNScsIDAuNSksXG4gICAgICBuKCdHNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignQjUnLCAwLjUpLCBuKCdDNicsIDEuNSksXG4gICAgICBuKCdFNScsIDEpLCBuKCdHNScsIDAuNSksIG4oJ0Y1JywgMSksIG4oJ0E1JywgMC41KSxcbiAgICAgIG4oJ0c1JywgMSksIG4oJ0U1JywgMC41KSwgbignRDUnLCAxLjUpLFxuICAgICAgbignRTUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRjUnLCAxKSwgbignRDUnLCAwLjUpLFxuICAgICAgbignRTUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRjUnLCAxKSwgbignRDUnLCAwLjUpLFxuICAgICAgbignRTUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdCNScsIDAuNSksXG4gICAgICBuKCdDNicsIDAuNSksIG4oJ0E1JywgMSksIG4oJ0Q1JywgMC41KSwgbignQzUnLCAyKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdiYWFfYmFhX2JsYWNrX3NoZWVwJyxcbiAgICB0aXRsZTogJ0JhYSwgQmFhLCBCbGFjayBTaGVlcCcsXG4gICAgdGVtcG9CcG06IDExNCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M1JywgMSksIG4oJ0M1JywgMSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMSksXG4gICAgICBuKCdBNScsIDAuNSksIG4oJ0I1JywgMC41KSwgbignQzYnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMiksXG4gICAgICBuKCdGNScsIDEpLCBuKCdGNScsIDEpLCBuKCdFNScsIDEpLCBuKCdFNScsIDEpLFxuICAgICAgbignRDUnLCAwLjUpLCBuKCdENScsIDAuNSksIG4oJ0Q1JywgMC41KSwgbignRDUnLCAwLjUpLCBuKCdDNScsIDIpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3doZWVsc19vbl90aGVfYnVzJyxcbiAgICB0aXRsZTogJ1RoZSBXaGVlbHMgb24gdGhlIEJ1cycsXG4gICAgdGVtcG9CcG06IDEyNixcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M1JywgMC41KSwgbignRjUnLCAxKSwgbignRjUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0Y1JywgMC41KSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0M2JywgMSksIG4oJ0E1JywgMSksIG4oJ0Y1JywgMiksXG4gICAgICBuKCdHNScsIDEpLCBuKCdFNScsIDEpLCBuKCdDNScsIDIpLFxuICAgICAgbignQzYnLCAxKSwgbignQTUnLCAxKSwgbignRjUnLCAyKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdqYWNrX2FuZF9qaWxsJyxcbiAgICB0aXRsZTogJ0phY2sgYW5kIEppbGwnLFxuICAgIHRlbXBvQnBtOiAxMjYsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdHNScsIDAuNSksIG4oJ0U1JywgMSksIG4oJ0U1JywgMC41KSwgbignRjUnLCAxKSwgbignRjUnLCAwLjUpLFxuICAgICAgbignRzUnLCAxKSwgbignQTUnLCAwLjUpLCBuKCdCNScsIDEuNSksXG4gICAgICBuKCdDNicsIDEpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMSksIG4oJ0I1JywgMC41KSwgbignQzYnLCAyKSxcbiAgICAgIG4oJ0M2JywgMSksIG4oJ0I1JywgMC41KSwgbignQTUnLCAxKSwgbignRzUnLCAwLjUpLFxuICAgICAgbignRjUnLCAxKSwgbignRTUnLCAwLjUpLCBuKCdENScsIDEuNSksXG4gICAgICBuKCdHNScsIDEpLCBuKCdFNScsIDAuNSksIG4oJ0Q1JywgMSksIG4oJ0M1JywgMiksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYXJlX3lvdV9zbGVlcGluZycsXG4gICAgdGl0bGU6ICdBcmUgWW91IFNsZWVwaW5nPyAoQnJvdGhlciBKb2huKScsXG4gICAgdGVtcG9CcG06IDExNixcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0U1JywgMSksIG4oJ0M1JywgMSksXG4gICAgICBuKCdDNScsIDEpLCBuKCdENScsIDEpLCBuKCdFNScsIDEpLCBuKCdDNScsIDEpLFxuICAgICAgbignRTUnLCAxKSwgbignRjUnLCAxKSwgbignRzUnLCAyKSxcbiAgICAgIG4oJ0U1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0c1JywgMiksXG4gICAgICBuKCdHNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0U1JywgMSksIG4oJ0M1JywgMSksXG4gICAgICBuKCdHNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0U1JywgMSksIG4oJ0M1JywgMSksXG4gICAgICBuKCdDNScsIDEpLCBuKCdHNCcsIDEpLCBuKCdDNScsIDIpLFxuICAgICAgbignQzUnLCAxKSwgbignRzQnLCAxKSwgbignQzUnLCAyKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICd0aHJlZV9ibGluZF9taWNlJyxcbiAgICB0aXRsZTogJ1RocmVlIEJsaW5kIE1pY2UnLFxuICAgIHRlbXBvQnBtOiAxMjQsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdFNScsIDEuNSksIG4oJ0Q1JywgMS41KSwgbignQzUnLCAyLjUpLCBuKCdSRVNUJywgMC41KSxcbiAgICAgIG4oJ0U1JywgMS41KSwgbignRDUnLCAxLjUpLCBuKCdDNScsIDIuNSksIG4oJ1JFU1QnLCAwLjUpLFxuICAgICAgbignRzUnLCAxLjUpLCBuKCdGNScsIDEpLCBuKCdGNScsIDAuNSksIG4oJ0U1JywgMi41KSwgbignUkVTVCcsIDAuNSksXG4gICAgICBuKCdHNScsIDEuNSksIG4oJ0Y1JywgMSksIG4oJ0Y1JywgMC41KSwgbignRTUnLCAyLjUpLCBuKCdSRVNUJywgMC41KSxcbiAgICAgIG4oJ0c1JywgMC41KSwgbignQzYnLCAxKSwgbignQzYnLCAwLjUpLCBuKCdDNicsIDEpLCBuKCdCNScsIDAuNSksXG4gICAgICBuKCdBNScsIDAuNSksIG4oJ0I1JywgMC41KSwgbignQzYnLCAxKSwgbignRzUnLCAwLjUpLCBuKCdHNScsIDEuNSksXG4gICAgICBuKCdFNScsIDEuNSksIG4oJ0Q1JywgMS41KSwgbignQzUnLCAyLjUpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2hpY2tvcnlfZGlja29yeV9kb2NrJyxcbiAgICB0aXRsZTogJ0hpY2tvcnkgRGlja29yeSBEb2NrJyxcbiAgICB0ZW1wb0JwbTogMTMyLFxuICAgIG1lbG9keTogW1xuICAgICAgbignRTUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRTUnLCAwLjUpLCBuKCdENScsIDAuNSksIG4oJ0M1JywgMC41KSxcbiAgICAgIG4oJ0Q1JywgMi41KSwgbignRDUnLCAwLjUpLFxuICAgICAgbignRTUnLCAxKSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMi41KSwgbignRzUnLCAwLjUpLFxuICAgICAgbignQzYnLCAxKSwgbignRzUnLCAwLjUpLCBuKCdBNScsIDIpLCBuKCdHNScsIDAuNSksXG4gICAgICBuKCdGNScsIDEpLCBuKCdFNScsIDAuNSksIG4oJ0Q1JywgMiksXG4gICAgICBuKCdFNScsIDAuNSksIG4oJ0Y1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0Q1JywgMC41KSwgbignQzUnLCAwLjUpLFxuICAgICAgbignRDUnLCAxLjUpLCBuKCdFNScsIDEuNSksIG4oJ0M1JywgMi41KSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdyaW5nX2Fyb3VuZF90aGVfcm9zaWUnLFxuICAgIHRpdGxlOiAnUmluZyBBcm91bmQgdGhlIFJvc2llJyxcbiAgICB0ZW1wb0JwbTogMTI2LFxuICAgIG1lbG9keTogW1xuICAgICAgbignRzUnLCAxKSwgbignRzUnLCAwLjUpLCBuKCdFNScsIDEpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMS41KSwgbignRTUnLCAxLjUpLFxuICAgICAgbignRzUnLCAxKSwgbignRzUnLCAwLjUpLCBuKCdFNScsIDEpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMS41KSwgbignRTUnLCAxLjUpLFxuICAgICAgbignRzUnLCAxLjUpLCBuKCdFNScsIDEuNSksIG4oJ0c1JywgMS41KSwgbignRTUnLCAxLjUpLFxuICAgICAgbignRzUnLCAxKSwgbignRzUnLCAwLjUpLCBuKCdFNScsIDEuNSksIG4oJ0M1JywgMi41KSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwb3BfZ29lc190aGVfd2Vhc2VsJyxcbiAgICB0aXRsZTogJ1BvcCBHb2VzIHRoZSBXZWFzZWwnLFxuICAgIHRlbXBvQnBtOiAxMzgsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdDNScsIDAuNSksIG4oJ0Y1JywgMSksIG4oJ0Y1JywgMC41KSwgbignRzUnLCAxKSwgbignRzUnLCAwLjUpLFxuICAgICAgbignQTUnLCAwLjUpLCBuKCdDNicsIDAuNSksIG4oJ0E1JywgMC41KSwgbignRjUnLCAxKSwgbignQzUnLCAwLjUpLFxuICAgICAgbignRjUnLCAxKSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMS41KSwgbignRjUnLCAxKSwgbignQzUnLCAwLjUpLFxuICAgICAgbignRjUnLCAxKSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdHNScsIDAuNSksXG4gICAgICBuKCdBNScsIDAuNSksIG4oJ0M2JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdGNScsIDEuNSksXG4gICAgICBuKCdENicsIDEpLCBuKCdSRVNUJywgMC41KSwgbignRzUnLCAxKSwgbignQmI1JywgMC41KSwgbignQTUnLCAxLjUpLCBuKCdGNScsIDIpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2lmX3lvdXJlX2hhcHB5JyxcbiAgICB0aXRsZTogXCJJZiBZb3UncmUgSGFwcHkgYW5kIFlvdSBLbm93IEl0XCIsXG4gICAgdGVtcG9CcG06IDEyOCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M1JywgMC41KSwgbignQzUnLCAwLjUpLFxuICAgICAgbignRjUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0Y1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0Y1JywgMC41KSxcbiAgICAgIG4oJ0U1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdSRVNUJywgMS41KSxcbiAgICAgIG4oJ0M1JywgMC41KSwgbignQzUnLCAwLjUpLFxuICAgICAgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSxcbiAgICAgIG4oJ0Y1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdBNScsIDEpLCBuKCdSRVNUJywgMS41KSxcbiAgICAgIG4oJ0E1JywgMC41KSwgbignQTUnLCAwLjUpLFxuICAgICAgbignQmI1JywgMC41KSwgbignQmI1JywgMC41KSwgbignQmI1JywgMC41KSwgbignQmI1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksXG4gICAgICBuKCdCYjUnLCAwLjUpLCBuKCdCYjUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0Y1JywgMC41KSxcbiAgICAgIG4oJ0c1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0M1JywgMC41KSwgbignRTUnLCAwLjUpLFxuICAgICAgbignRjUnLCAyKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdiaW5nbycsXG4gICAgdGl0bGU6ICdCaW5nbycsXG4gICAgdGVtcG9CcG06IDEyNCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0Q1JywgMC41KSxcbiAgICAgIG4oJ0c1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0Q1JywgMC41KSxcbiAgICAgIG4oJ0U1JywgMC41KSwgbignRTUnLCAwLjUpLCBuKCdENScsIDAuNSksIG4oJ0Q1JywgMC41KSxcbiAgICAgIG4oJ0c1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0E1JywgMC41KSxcbiAgICAgIG4oJ0I1JywgMSksIG4oJ0c1JywgMC41KSwgbignUkVTVCcsIDAuNSksXG4gICAgICBuKCdCNScsIDEpLCBuKCdCNScsIDEpLCBuKCdDNicsIDAuNSksIG4oJ0M2JywgMC41KSwgbignQzYnLCAxKSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0E1JywgMSksIG4oJ0I1JywgMC41KSwgbignQjUnLCAwLjUpLCBuKCdCNScsIDEpLFxuICAgICAgbignRzUnLCAxKSwgbignRzUnLCAxKSwgbignQTUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0YjNScsIDEpLFxuICAgICAgbignRDUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdGIzUnLCAwLjUpLCBuKCdENScsIDAuNSksIG4oJ0c1JywgMiksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbXVmZmluX21hbicsXG4gICAgdGl0bGU6ICdUaGUgTXVmZmluIE1hbicsXG4gICAgdGVtcG9CcG06IDEyNCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M1JywgMC41KSxcbiAgICAgIG4oJ0Y1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDEpLFxuICAgICAgbignRTUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignQzUnLCAxKSxcbiAgICAgIG4oJ0Y1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0Y1JywgMSksXG4gICAgICBuKCdDNScsIDAuNSksIG4oJ0Y1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDEpLFxuICAgICAgbignQTUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0Y1JywgMC41KSwgbignRTUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0Y1JywgMiksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2tpcF90b19teV9sb3UnLFxuICAgIHRpdGxlOiAnU2tpcCB0byBNeSBMb3UnLFxuICAgIHRlbXBvQnBtOiAxMjgsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdBNScsIDEpLCBuKCdGNScsIDEpLCBuKCdBNScsIDAuNSksIG4oJ0Y1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdGNScsIDAuNSksXG4gICAgICBuKCdHNScsIDEpLCBuKCdFNScsIDEpLCBuKCdHNScsIDAuNSksIG4oJ0U1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdFNScsIDAuNSksXG4gICAgICBuKCdBNScsIDEpLCBuKCdGNScsIDEpLCBuKCdBNScsIDAuNSksIG4oJ0Y1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdGNScsIDAuNSksXG4gICAgICBuKCdHNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignQmI1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRjUnLCAyKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICd0aGlzX29sZF9tYW4nLFxuICAgIHRpdGxlOiAnVGhpcyBPbGQgTWFuJyxcbiAgICB0ZW1wb0JwbTogMTI0LFxuICAgIG1lbG9keTogW1xuICAgICAgbignRzUnLCAxKSwgbignRTUnLCAxKSwgbignRzUnLCAyKSxcbiAgICAgIG4oJ0c1JywgMSksIG4oJ0U1JywgMSksIG4oJ0c1JywgMiksXG4gICAgICBuKCdBNScsIDEpLCBuKCdHNScsIDEpLCBuKCdGNScsIDEpLCBuKCdFNScsIDEpLCBuKCdENScsIDEpLCBuKCdFNScsIDEpLCBuKCdGNScsIDIpLFxuICAgICAgbignRTUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0M1JywgMSksIG4oJ0M1JywgMSksXG4gICAgICBuKCdDNScsIDAuNSksIG4oJ0Q1JywgMC41KSwgbignRTUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0c1JywgMiksXG4gICAgICBuKCdHNScsIDAuNSksIG4oJ0Q1JywgMC41KSwgbignRDUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0U1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0M1JywgMiksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnaW1fYV9saXR0bGVfdGVhcG90JyxcbiAgICB0aXRsZTogXCJJJ20gYSBMaXR0bGUgVGVhcG90XCIsXG4gICAgdGVtcG9CcG06IDEyMixcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M1JywgMC41KSwgbignRDUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0Y1JywgMC41KSwgbignRzUnLCAxKSwgbignQzYnLCAxKSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0M2JywgMSksIG4oJ0c1JywgMiksXG4gICAgICBuKCdGNScsIDAuNSksIG4oJ0Y1JywgMC41KSwgbignRjUnLCAxKSwgbignRTUnLCAxKSwgbignRTUnLCAxKSxcbiAgICAgIG4oJ0Q1JywgMC41KSwgbignRDUnLCAwLjUpLCBuKCdENScsIDEpLCBuKCdHNScsIDIpLFxuICAgICAgbignQzUnLCAwLjUpLCBuKCdENScsIDAuNSksIG4oJ0U1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdDNicsIDEpLFxuICAgICAgbignQTUnLCAxKSwgbignQzYnLCAxKSwgbignRzUnLCAyKSxcbiAgICAgIG4oJ0M2JywgMSksIG4oJ0E1JywgMC41KSwgbignQzYnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdFNScsIDEpLFxuICAgICAgbignRjUnLCAxKSwgbignRDUnLCAxKSwgbignQzUnLCAyKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtdWxiZXJyeV9idXNoJyxcbiAgICB0aXRsZTogJ0hlcmUgV2UgR28gUm91bmQgdGhlIE11bGJlcnJ5IEJ1c2gnLFxuICAgIHRlbXBvQnBtOiAxMzYsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdHNScsIDEpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMC41KSxcbiAgICAgIG4oJ0c1JywgMC41KSwgbignQjUnLCAwLjUpLCBuKCdENicsIDAuNSksIG4oJ0I1JywgMSksIG4oJ0c1JywgMC41KSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0YjNScsIDAuNSksIG4oJ0Q1JywgMS41KSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0YjNScsIDAuNSksIG4oJ0Q1JywgMS41KSxcbiAgICAgIG4oJ0c1JywgMSksIG4oJ0c1JywgMC41KSwgbignRzUnLCAxKSwgbignRzUnLCAwLjUpLFxuICAgICAgbignRzUnLCAwLjUpLCBuKCdCNScsIDAuNSksIG4oJ0Q2JywgMC41KSwgbignQjUnLCAxKSwgbignRzUnLCAwLjUpLFxuICAgICAgbignQTUnLCAxKSwgbignRiM1JywgMC41KSwgbignRDUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0YjNScsIDAuNSksIG4oJ0c1JywgMi41KSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdmYXJtZXJfaW5fdGhlX2RlbGwnLFxuICAgIHRpdGxlOiAnVGhlIEZhcm1lciBpbiB0aGUgRGVsbCcsXG4gICAgdGVtcG9CcG06IDEyOCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M1JywgMC41KSwgbignRjUnLCAxKSwgbignRjUnLCAwLjUpLCBuKCdGNScsIDEpLCBuKCdGNScsIDAuNSksIG4oJ0Y1JywgMi41KSxcbiAgICAgIG4oJ0M1JywgMC41KSwgbignRzUnLCAxKSwgbignRzUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMi41KSxcbiAgICAgIG4oJ0Y1JywgMC41KSwgbignQTUnLCAxLjUpLCBuKCdBNScsIDEuNSksXG4gICAgICBuKCdBNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDEuNSksXG4gICAgICBuKCdDNScsIDAuNSksIG4oJ0Y1JywgMSksIG4oJ0Y1JywgMC41KSwgbignRzUnLCAxKSwgbignRTUnLCAwLjUpLCBuKCdGNScsIDIuNSksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnaG90X2Nyb3NzX2J1bnMnLFxuICAgIHRpdGxlOiAnSG90IENyb3NzIEJ1bnMnLFxuICAgIHRlbXBvQnBtOiAxMDgsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdFNScsIDEpLCBuKCdENScsIDEpLCBuKCdDNScsIDIpLFxuICAgICAgbignRTUnLCAxKSwgbignRDUnLCAxKSwgbignQzUnLCAyKSxcbiAgICAgIG4oJ0M1JywgMC41KSwgbignQzUnLCAwLjUpLCBuKCdDNScsIDAuNSksIG4oJ0M1JywgMC41KSxcbiAgICAgIG4oJ0Q1JywgMC41KSwgbignRDUnLCAwLjUpLCBuKCdENScsIDAuNSksIG4oJ0Q1JywgMC41KSxcbiAgICAgIG4oJ0U1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0M1JywgMiksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAndGVuX2dyZWVuX2JvdHRsZXMnLFxuICAgIHRpdGxlOiAnVGVuIEdyZWVuIEJvdHRsZXMnLFxuICAgIHRlbXBvQnBtOiAxMjYsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdDNScsIDEpLCBuKCdDNScsIDEpLCBuKCdDNScsIDAuNSksIG4oJ0Q1JywgMC41KSwgbignRTUnLCAxKSxcbiAgICAgIG4oJ0U1JywgMC41KSwgbignRTUnLCAwLjUpLCBuKCdENScsIDAuNSksIG4oJ0Q1JywgMC41KSwgbignQzUnLCAyKSxcbiAgICAgIG4oJ0M1JywgMSksIG4oJ0M1JywgMSksIG4oJ0M1JywgMC41KSwgbignRDUnLCAwLjUpLCBuKCdFNScsIDEpLFxuICAgICAgbignRTUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0Q1JywgMC41KSwgbignRDUnLCAwLjUpLCBuKCdDNScsIDIpLFxuICAgICAgbignRTUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMSksXG4gICAgICBuKCdGNScsIDAuNSksIG4oJ0U1JywgMC41KSwgbignRDUnLCAxKSwgbignRDUnLCAxKSwgbignRDUnLCAxKSxcbiAgICAgIG4oJ0U1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0Q1JywgMSksXG4gICAgICBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdENScsIDAuNSksIG4oJ0M1JywgMiksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYV90aXNrZXRfYV90YXNrZXQnLFxuICAgIHRpdGxlOiAnQS1UaXNrZXQsIEEtVGFza2V0JyxcbiAgICB0ZW1wb0JwbTogMTI0LFxuICAgIG1lbG9keTogW1xuICAgICAgbignRTUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdFNScsIDEpLFxuICAgICAgbignRTUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdFNScsIDEpLFxuICAgICAgbignRTUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0U1JywgMSksIG4oJ0U1JywgMC41KSxcbiAgICAgIG4oJ0U1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdFNScsIDEpLCBuKCdENScsIDEpLFxuICAgICAgbignRDUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0Y1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdFNScsIDEpLCBuKCdENScsIDEpLCBuKCdDNScsIDIpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JhaW5fcmFpbl9nb19hd2F5JyxcbiAgICB0aXRsZTogJ1JhaW4sIFJhaW4sIEdvIEF3YXknLFxuICAgIHRlbXBvQnBtOiAxMTQsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdHNScsIDEpLCBuKCdFNScsIDEpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRTUnLCAxKSxcbiAgICAgIG4oJ0c1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignRzUnLCAxKSwgbignRTUnLCAxKSxcbiAgICAgIG4oJ0c1JywgMSksIG4oJ0U1JywgMSksIG4oJ0c1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdFNScsIDEpLFxuICAgICAgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0U1JywgMC41KSwgbignRDUnLCAwLjUpLCBuKCdDNScsIDIpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xvbmRvbnNfYnVybmluZycsXG4gICAgdGl0bGU6IFwiTG9uZG9uJ3MgQnVybmluZ1wiLFxuICAgIHRlbXBvQnBtOiAxMTYsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdDNScsIDAuNSksIG4oJ0M1JywgMC41KSwgbignRjUnLCAxKSwgbignRjUnLCAxKSxcbiAgICAgIG4oJ0M1JywgMC41KSwgbignQzUnLCAwLjUpLCBuKCdGNScsIDEpLCBuKCdGNScsIDEpLFxuICAgICAgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMSksIG4oJ0E1JywgMSksXG4gICAgICBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignQTUnLCAxKSwgbignQTUnLCAxKSxcbiAgICAgIG4oJ0M2JywgMS41KSwgbignQzYnLCAxLjUpLCBuKCdDNicsIDEuNSksIG4oJ0M2JywgMS41KSxcbiAgICAgIG4oJ0M2JywgMC41KSwgbignQmI1JywgMC41KSwgbignQTUnLCAxKSwgbignRzUnLCAxKSxcbiAgICAgIG4oJ0M2JywgMC41KSwgbignQmI1JywgMC41KSwgbignQTUnLCAxKSwgbignRjUnLCAyKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdvcmFuZ2VzX2FuZF9sZW1vbnMnLFxuICAgIHRpdGxlOiAnT3JhbmdlcyBhbmQgTGVtb25zJyxcbiAgICB0ZW1wb0JwbTogMTMyLFxuICAgIG1lbG9keTogW1xuICAgICAgbignRzUnLCAxKSwgbignRTUnLCAxKSwgbignRzUnLCAxKSwgbignRTUnLCAxKSwgbignQzUnLCAxKSwgbignRDUnLCAxKSxcbiAgICAgIG4oJ0U1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0c1JywgMSksIG4oJ0U1JywgMSksIG4oJ0M1JywgMiksXG4gICAgICBuKCdHNScsIDEpLCBuKCdFNScsIDEpLCBuKCdHNScsIDEpLCBuKCdFNScsIDEpLCBuKCdDNScsIDEpLCBuKCdENScsIDEpLFxuICAgICAgbignRTUnLCAxKSwgbignRjUnLCAxKSwgbignRDUnLCAxKSwgbignRzUnLCAxKSwgbignRTUnLCAxKSwgbignQzUnLCAyKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwb2xseV9wdXRfdGhlX2tldHRsZV9vbicsXG4gICAgdGl0bGU6ICdQb2xseSBQdXQgdGhlIEtldHRsZSBPbicsXG4gICAgdGVtcG9CcG06IDEyOCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M2JywgMC41KSwgbignQzYnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0Y1JywgMC41KSwgbignQmI1JywgMC41KSwgbignQmI1JywgMC41KSwgbignRzUnLCAxKSxcbiAgICAgIG4oJ0M2JywgMC41KSwgbignQzYnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0Y1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0M1JywgMSksXG4gICAgICBuKCdDNicsIDAuNSksIG4oJ0M2JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0JiNScsIDAuNSksIG4oJ0JiNScsIDAuNSksIG4oJ0c1JywgMSksXG4gICAgICBuKCdBNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRTUnLCAwLjUpLCBuKCdGNScsIDIpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ29hdHNfcGVhc19iZWFucycsXG4gICAgdGl0bGU6ICdPYXRzLCBQZWFzLCBCZWFucyBhbmQgQmFybGV5IEdyb3cnLFxuICAgIHRlbXBvQnBtOiAxMjgsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdDNScsIDAuNSksIG4oJ0Y1JywgMSksIG4oJ0Y1JywgMC41KSwgbignRjUnLCAxKSwgbignRjUnLCAwLjUpLFxuICAgICAgbignQTUnLCAxKSwgbignRzUnLCAwLjUpLCBuKCdGNScsIDEpLCBuKCdDNScsIDAuNSksXG4gICAgICBuKCdGNScsIDEpLCBuKCdGNScsIDAuNSksIG4oJ0Y1JywgMSksIG4oJ0Y1JywgMC41KSxcbiAgICAgIG4oJ0E1JywgMS41KSwgbignRzUnLCAxKSwgbignQzUnLCAwLjUpLFxuICAgICAgbignQTUnLCAxKSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdFNScsIDAuNSksXG4gICAgICBuKCdGNScsIDEpLCBuKCdENScsIDAuNSksIG4oJ0M1JywgMSksIG4oJ0M1JywgMC41KSxcbiAgICAgIG4oJ0Y1JywgMSksIG4oJ0Y1JywgMC41KSwgbignRzUnLCAxKSwgbignRTUnLCAwLjUpLCBuKCdGNScsIDIuNSksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZGlkX3lvdV9ldmVyX3NlZV9hX2xhc3NpZScsXG4gICAgdGl0bGU6ICdEaWQgWW91IEV2ZXIgU2VlIGEgTGFzc2llPycsXG4gICAgdGVtcG9CcG06IDEyNixcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0E1JywgMC41KSwgbignQmI1JywgMC41KSxcbiAgICAgIG4oJ0M2JywgMS41KSwgbignRDYnLCAwLjUpLCBuKCdDNicsIDAuNSksIG4oJ0JiNScsIDAuNSksXG4gICAgICBuKCdBNScsIDEpLCBuKCdGNScsIDEpLCBuKCdGNScsIDEpLFxuICAgICAgbignRzUnLCAxKSwgbignQzUnLCAxKSwgbignQzUnLCAxKSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0E1JywgMC41KSwgbignQmI1JywgMC41KSxcbiAgICAgIG4oJ0M2JywgMS41KSwgbignRDYnLCAwLjUpLCBuKCdDNicsIDAuNSksIG4oJ0JiNScsIDAuNSksXG4gICAgICBuKCdBNScsIDEpLCBuKCdGNScsIDEpLCBuKCdGNScsIDEpLFxuICAgICAgbignRzUnLCAxKSwgbignQzUnLCAxKSwgbignRTUnLCAxKSwgbignRjUnLCAyLjUpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ29oX2RlYXJfd2hhdF9jYW5fdGhlX21hdHRlcl9iZScsXG4gICAgdGl0bGU6ICdPaCwgRGVhciEgV2hhdCBDYW4gdGhlIE1hdHRlciBCZT8nLFxuICAgIHRlbXBvQnBtOiAxMjYsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdHNScsIDIuNSksIG4oJ0c1JywgMSksIG4oJ0U1JywgMC41KSwgbignQzUnLCAxKSwgbignRTUnLCAwLjUpLCBuKCdHNScsIDEuNSksIG4oJ0U1JywgMS41KSxcbiAgICAgIG4oJ0Y1JywgMi41KSwgbignRjUnLCAxKSwgbignRDUnLCAwLjUpLCBuKCdCNCcsIDEpLCBuKCdENScsIDAuNSksIG4oJ0Y1JywgMS41KSwgbignRDUnLCAxLjUpLFxuICAgICAgbignRzUnLCAyLjUpLCBuKCdHNScsIDEpLCBuKCdFNScsIDAuNSksIG4oJ0M1JywgMSksIG4oJ0U1JywgMC41KSxcbiAgICAgIG4oJ0c1JywgMSksIG4oJ0U1JywgMC41KSwgbignQzUnLCAxKSwgbignRTUnLCAwLjUpLFxuICAgICAgbignRDUnLCAxKSwgbignRTUnLCAwLjUpLCBuKCdGNScsIDEpLCBuKCdENScsIDAuNSksIG4oJ0M1JywgMi41KSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdsYXZlbmRlcnNfYmx1ZScsXG4gICAgdGl0bGU6IFwiTGF2ZW5kZXIncyBCbHVlXCIsXG4gICAgdGVtcG9CcG06IDExMixcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M1JywgMSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMSksXG4gICAgICBuKCdHNScsIDEpLCBuKCdGNScsIDAuNSksIG4oJ0U1JywgMC41KSwgbignRDUnLCAwLjUpLCBuKCdDNScsIDAuNSksXG4gICAgICBuKCdDNScsIDEpLCBuKCdHNScsIDEpLCBuKCdHNScsIDEpLCBuKCdHNScsIDMpLFxuICAgICAgbignQzUnLCAxKSwgbignQTUnLCAxKSwgbignQTUnLCAxKSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0c1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0Q1JywgMC41KSxcbiAgICAgIG4oJ0U1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0M1JywgMyksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ3JhbmRfb2xkX2R1a2Vfb2ZfeW9yaycsXG4gICAgdGl0bGU6ICdUaGUgR3JhbmQgT2xkIER1a2Ugb2YgWW9yaycsXG4gICAgdGVtcG9CcG06IDEyOCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M1JywgMC41KSwgbignQzUnLCAwLjUpLFxuICAgICAgbignRjUnLCAxKSwgbignRjUnLCAxKSwgbignRjUnLCAxKSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDAuNSksXG4gICAgICBuKCdBNScsIDEpLCBuKCdBNScsIDEpLCBuKCdBNScsIDEpLCBuKCdBNScsIDAuNSksIG4oJ0JiNScsIDAuNSksXG4gICAgICBuKCdDNicsIDEpLCBuKCdDNicsIDEpLCBuKCdBNScsIDEpLCBuKCdGNScsIDEpLCBuKCdHNScsIDIpLCBuKCdSRVNUJywgMSksXG4gICAgICBuKCdDNScsIDAuNSksIG4oJ0M1JywgMC41KSxcbiAgICAgIG4oJ0Y1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0Y1JywgMC41KSwgbignRzUnLCAwLjUpLFxuICAgICAgbignQTUnLCAxKSwgbignQTUnLCAxKSwgbignQTUnLCAxKSwgbignQTUnLCAwLjUpLCBuKCdCYjUnLCAwLjUpLFxuICAgICAgbignQzYnLCAxKSwgbignQzYnLCAxKSwgbignRzUnLCAxKSwgbignRzUnLCAxKSwgbignRjUnLCAyLjUpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Ffc2FpbG9yX3dlbnRfdG9fc2VhJyxcbiAgICB0aXRsZTogJ0EgU2FpbG9yIFdlbnQgdG8gU2VhJyxcbiAgICB0ZW1wb0JwbTogMTI2LFxuICAgIG1lbG9keTogW1xuICAgICAgbignQzUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0Y1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdDNScsIDEpLFxuICAgICAgbignQzUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0JiNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignQzUnLCAxKSxcbiAgICAgIG4oJ0M1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdDNicsIDAuNSksIG4oJ0E1JywgMC41KSwgbignRjUnLCAxKSxcbiAgICAgIG4oJ0Y1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksXG4gICAgICBuKCdFNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0Y1JywgMS41KSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkb3duX2J5X3RoZV9zdGF0aW9uJyxcbiAgICB0aXRsZTogJ0Rvd24gYnkgdGhlIFN0YXRpb24nLFxuICAgIHRlbXBvQnBtOiAxMTgsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdGNScsIDEpLCBuKCdGNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignQTUnLCAxKSwgbignRjUnLCAxKSxcbiAgICAgIG4oJ0c1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdCYjUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMSksIG4oJ0Y1JywgMSksXG4gICAgICBuKCdGNScsIDEpLCBuKCdGNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignQTUnLCAxKSwgbignRjUnLCAxKSxcbiAgICAgIG4oJ0c1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdCYjUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMSksIG4oJ0Y1JywgMSksXG4gICAgICBuKCdDNicsIDEpLCBuKCdGNScsIDEpLCBuKCdDNicsIDEpLCBuKCdGNScsIDEpLFxuICAgICAgbignRzUnLCAxKSwgbignQzUnLCAxKSwgbignRjUnLCAyKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhbnRzX2dvX21hcmNoaW5nJyxcbiAgICB0aXRsZTogJ1RoZSBBbnRzIEdvIE1hcmNoaW5nJyxcbiAgICB0ZW1wb0JwbTogMTMyLFxuICAgIG1lbG9keTogW1xuICAgICAgbignQjQnLCAwLjUpLFxuICAgICAgbignRTUnLCAxKSwgbignRTUnLCAwLjUpLCBuKCdFNScsIDEpLCBuKCdGIzUnLCAwLjUpLFxuICAgICAgbignRzUnLCAxKSwgbignRiM1JywgMC41KSwgbignRzUnLCAxKSwgbignRTUnLCAwLjUpLFxuICAgICAgbignRDUnLCAxLjUpLCBuKCdCNCcsIDEuNSksIG4oJ0Q1JywgMi41KSwgbignQjQnLCAwLjUpLFxuICAgICAgbignRTUnLCAxKSwgbignRTUnLCAwLjUpLCBuKCdFNScsIDEpLCBuKCdGIzUnLCAwLjUpLFxuICAgICAgbignRzUnLCAxKSwgbignRiM1JywgMC41KSwgbignRzUnLCAxKSwgbignRTUnLCAwLjUpLFxuICAgICAgbignRDUnLCAxLjUpLCBuKCdHNScsIDEuNSksIG4oJ0I1JywgMi41KSwgbignRzUnLCAwLjUpLFxuICAgICAgbignQTUnLCAxKSwgbignQTUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdCNScsIDEuNSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMC41KSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0E1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignQjUnLCAxLjUpLCBuKCdFNScsIDEpLCBuKCdGIzUnLCAwLjUpLFxuICAgICAgbignRzUnLCAxKSwgbignRzUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdGIzUnLCAwLjUpLCBuKCdFNScsIDEpLCBuKCdENScsIDAuNSksIG4oJ0U1JywgMiksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGl0dGxlX2RvZ19nb25lJyxcbiAgICB0aXRsZTogJ09oIFdoZXJlIEhhcyBNeSBMaXR0bGUgRG9nIEdvbmU/JyxcbiAgICB0ZW1wb0JwbTogMTI0LFxuICAgIG1lbG9keTogW1xuICAgICAgbignQzUnLCAxKSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0c1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0M1JywgMSksXG4gICAgICBuKCdGNScsIDEpLCBuKCdHNScsIDEpLCBuKCdBNScsIDEpLCBuKCdHNScsIDIpLCBuKCdDNScsIDEpLFxuICAgICAgbignQTUnLCAxKSwgbignRzUnLCAxKSwgbignRjUnLCAxKSwgbignRDUnLCAxKSwgbignRjUnLCAxKSwgbignQzUnLCAxKSxcbiAgICAgIG4oJ0Y1JywgMSksIG4oJ0E1JywgMSksIG4oJ0c1JywgMSksIG4oJ0Y1JywgMi41KSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdiZWFyX292ZXJfbW91bnRhaW4nLFxuICAgIHRpdGxlOiAnVGhlIEJlYXIgV2VudCBPdmVyIHRoZSBNb3VudGFpbicsXG4gICAgdGVtcG9CcG06IDEyNCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M1JywgMC41KSxcbiAgICAgIG4oJ0Y1JywgMSksIG4oJ0E1JywgMC41KSwgbignQTUnLCAxKSwgbignQTUnLCAwLjUpLFxuICAgICAgbignRzUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0JiNScsIDAuNSksIG4oJ0E1JywgMSksIG4oJ0Y1JywgMC41KSxcbiAgICAgIG4oJ0c1JywgMSksIG4oJ0c1JywgMC41KSwgbignRzUnLCAxKSwgbignRzUnLCAwLjUpLFxuICAgICAgbignRjUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignRjUnLCAxKSwgbignQzUnLCAwLjUpLFxuICAgICAgbignRjUnLCAxKSwgbignQTUnLCAwLjUpLCBuKCdBNScsIDEpLCBuKCdBNScsIDAuNSksXG4gICAgICBuKCdHNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignQmI1JywgMC41KSwgbignQTUnLCAxKSwgbignQzYnLCAwLjUpLFxuICAgICAgbignRDYnLCAxLjUpLCBuKCdDNicsIDEuNSksIG4oJ0JiNScsIDEpLCBuKCdHNScsIDAuNSksIG4oJ0Y1JywgMi41KSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkb195b3VyX2VhcnNfaGFuZ19sb3cnLFxuICAgIHRpdGxlOiAnRG8gWW91ciBFYXJzIEhhbmcgTG93PycsXG4gICAgdGVtcG9CcG06IDEzNCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0U1JywgMC41KSwgbignRDUnLCAwLjUpLFxuICAgICAgbignQzUnLCAxKSwgbignQzUnLCAwLjUpLCBuKCdDNScsIDAuNSksIG4oJ0M1JywgMC41KSwgbignRDUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0Y1JywgMC41KSxcbiAgICAgIG4oJ0c1JywgMSksIG4oJ0M2JywgMSksIG4oJ0M2JywgMSksIG4oJ0E1JywgMC41KSwgbignRzUnLCAwLjUpLFxuICAgICAgbignRTUnLCAxKSwgbignRzUnLCAxKSwgbignQTUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0U1JywgMC41KSwgbignQzUnLCAwLjUpLFxuICAgICAgbignRDUnLCAyKSwgbignRTUnLCAwLjUpLCBuKCdENScsIDAuNSksXG4gICAgICBuKCdDNScsIDEpLCBuKCdDNScsIDAuNSksIG4oJ0M1JywgMC41KSwgbignQzUnLCAwLjUpLCBuKCdENScsIDAuNSksIG4oJ0U1JywgMC41KSwgbignRjUnLCAwLjUpLFxuICAgICAgbignRzUnLCAxKSwgbignQzYnLCAxKSwgbignQzYnLCAxKSwgbignQzYnLCAwLjUpLCBuKCdCNScsIDAuNSksXG4gICAgICBuKCdBNScsIDEpLCBuKCdHNScsIDEpLCBuKCdFNScsIDEpLCBuKCdENScsIDEpLCBuKCdDNScsIDIuNSksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAncm9ja19hX2J5ZV9iYWJ5JyxcbiAgICB0aXRsZTogJ1JvY2stYS1CeWUgQmFieScsXG4gICAgdGVtcG9CcG06IDk2LFxuICAgIG1lbG9keTogW1xuICAgICAgbignRTUnLCAyKSwgbignRzUnLCAxKSwgbignQzYnLCAyKSwgbignQjUnLCAxKSwgbignRzUnLCAzKSxcbiAgICAgIG4oJ0U1JywgMiksIG4oJ0c1JywgMSksIG4oJ0E1JywgMiksIG4oJ0Y1JywgMSksXG4gICAgICBuKCdENScsIDIpLCBuKCdFNScsIDEpLCBuKCdGNScsIDIpLCBuKCdCNScsIDEpLFxuICAgICAgbignQTUnLCAxKSwgbignRzUnLCAxKSwgbignRjUnLCAxKSwgbignRTUnLCAzKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdicmFobXNfbHVsbGFieScsXG4gICAgdGl0bGU6IFwiQnJhaG1zJyBMdWxsYWJ5XCIsXG4gICAgdGVtcG9CcG06IDg4LFxuICAgIG1lbG9keTogW1xuICAgICAgbignRTUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0c1JywgMiksXG4gICAgICBuKCdFNScsIDAuNSksIG4oJ0U1JywgMC41KSwgbignRzUnLCAyKSxcbiAgICAgIG4oJ0U1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdDNicsIDEuNSksIG4oJ0I1JywgMC41KSwgbignQTUnLCAxKSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0c1JywgMSksIG4oJ0Q1JywgMC41KSwgbignRTUnLCAwLjUpLFxuICAgICAgbignRjUnLCAxKSwgbignRDUnLCAxKSwgbignRDUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0Y1JywgMiksXG4gICAgICBuKCdENScsIDAuNSksIG4oJ0Y1JywgMC41KSwgbignQjUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0I1JywgMSksIG4oJ0M2JywgMi41KSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdodXNoX2xpdHRsZV9iYWJ5JyxcbiAgICB0aXRsZTogJ0h1c2gsIExpdHRsZSBCYWJ5JyxcbiAgICB0ZW1wb0JwbTogMTA4LFxuICAgIG1lbG9keTogW1xuICAgICAgbignQzYnLCAxKSwgbignQTUnLCAxKSwgbignQTUnLCAxKSwgbignQTUnLCAwLjUpLCBuKCdCYjUnLCAwLjUpLFxuICAgICAgbignQTUnLCAxKSwgbignRzUnLCAxKSwgbignRzUnLCAyKSxcbiAgICAgIG4oJ0JiNScsIDEpLCBuKCdHNScsIDEpLCBuKCdHNScsIDEpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMC41KSxcbiAgICAgIG4oJ0c1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0Y1JywgMiksXG4gICAgICBuKCdDNicsIDEpLCBuKCdBNScsIDEpLCBuKCdBNScsIDEpLCBuKCdBNScsIDAuNSksIG4oJ0JiNScsIDAuNSksXG4gICAgICBuKCdBNScsIDEpLCBuKCdHNScsIDEpLCBuKCdHNScsIDIpLFxuICAgICAgbignQmI1JywgMSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMC41KSwgbignQTUnLCAwLjUpLFxuICAgICAgbignRzUnLCAxKSwgbignRjUnLCAxKSwgbignRjUnLCAyKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhbGxfdGhyb3VnaF90aGVfbmlnaHQnLFxuICAgIHRpdGxlOiAnQWxsIFRocm91Z2ggdGhlIE5pZ2h0JyxcbiAgICB0ZW1wb0JwbTogOTYsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdGNScsIDEuNSksIG4oJ0U1JywgMC41KSwgbignRDUnLCAxKSwgbignRjUnLCAxKSxcbiAgICAgIG4oJ0c1JywgMS41KSwgbignRjUnLCAwLjUpLCBuKCdFNScsIDEpLCBuKCdDNScsIDEpLFxuICAgICAgbignRDUnLCAxKSwgbignRTUnLCAxKSwgbignRjUnLCAxLjUpLCBuKCdENScsIDAuNSksXG4gICAgICBuKCdHNScsIDIpLCBuKCdGNScsIDIpLFxuICAgICAgbignRjUnLCAxLjUpLCBuKCdFNScsIDAuNSksIG4oJ0Q1JywgMSksIG4oJ0Y1JywgMSksXG4gICAgICBuKCdHNScsIDEuNSksIG4oJ0Y1JywgMC41KSwgbignRTUnLCAxKSwgbignQzUnLCAxKSxcbiAgICAgIG4oJ0Q1JywgMSksIG4oJ0U1JywgMSksIG4oJ0Y1JywgMS41KSwgbignRDUnLCAwLjUpLFxuICAgICAgbignRzUnLCAyKSwgbignRjUnLCAyKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdnb2xkZW5fc2x1bWJlcnMnLFxuICAgIHRpdGxlOiAnR29sZGVuIFNsdW1iZXJzJyxcbiAgICB0ZW1wb0JwbTogOTIsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdFNScsIDEpLCBuKCdHNScsIDEpLCBuKCdBNScsIDEpLCBuKCdHNScsIDEpLCBuKCdDNicsIDIpLCBuKCdHNScsIDIpLFxuICAgICAgbignQTUnLCAxKSwgbignRzUnLCAxKSwgbignRjUnLCAxKSwgbignRTUnLCAxKSwgbignRDUnLCAzKSwgbignUkVTVCcsIDEpLFxuICAgICAgbignRTUnLCAxKSwgbignRzUnLCAxKSwgbignQTUnLCAxKSwgbignRzUnLCAxKSwgbignQzYnLCAyKSwgbignRzUnLCAyKSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0U1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0M1JywgMyksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAneWFua2VlX2Rvb2RsZScsXG4gICAgdGl0bGU6ICdZYW5rZWUgRG9vZGxlJyxcbiAgICB0ZW1wb0JwbTogMTI4LFxuICAgIG1lbG9keTogW1xuICAgICAgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignQjUnLCAwLjUpLFxuICAgICAgbignRzUnLCAwLjUpLCBuKCdCNScsIDAuNSksIG4oJ0E1JywgMSksXG4gICAgICBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdCNScsIDAuNSksXG4gICAgICBuKCdHNScsIDEpLCBuKCdGIzUnLCAxKSxcbiAgICAgIG4oJ0c1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0I1JywgMC41KSxcbiAgICAgIG4oJ0M2JywgMC41KSwgbignQjUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMC41KSxcbiAgICAgIG4oJ0YjNScsIDAuNSksIG4oJ0Q1JywgMC41KSwgbignRTUnLCAwLjUpLCBuKCdGIzUnLCAwLjUpLFxuICAgICAgbignRzUnLCAxKSwgbignRzUnLCAxKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdvaF9zdXNhbm5hJyxcbiAgICB0aXRsZTogJ09oISBTdXNhbm5hJyxcbiAgICB0ZW1wb0JwbTogMTI4LFxuICAgIG1lbG9keTogW1xuICAgICAgbignQzUnLCAwLjUpLCBuKCdENScsIDAuNSksXG4gICAgICBuKCdFNScsIDEpLCBuKCdHNScsIDEpLCBuKCdHNScsIDEuNSksIG4oJ0E1JywgMC41KSxcbiAgICAgIG4oJ0c1JywgMSksIG4oJ0U1JywgMSksIG4oJ0M1JywgMS41KSwgbignRDUnLCAwLjUpLFxuICAgICAgbignRTUnLCAxKSwgbignRTUnLCAxKSwgbignRDUnLCAxKSwgbignQzUnLCAxKSwgbignRDUnLCAzKSxcbiAgICAgIG4oJ0M1JywgMC41KSwgbignRDUnLCAwLjUpLFxuICAgICAgbignRTUnLCAxKSwgbignRzUnLCAxKSwgbignRzUnLCAxLjUpLCBuKCdBNScsIDAuNSksXG4gICAgICBuKCdHNScsIDEpLCBuKCdFNScsIDEpLCBuKCdDNScsIDEuNSksIG4oJ0Q1JywgMC41KSxcbiAgICAgIG4oJ0U1JywgMSksIG4oJ0U1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0M1JywgMyksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY29taW5nX3JvdW5kX3RoZV9tb3VudGFpbicsXG4gICAgdGl0bGU6IFwiU2hlJ2xsIEJlIENvbWluZyAnUm91bmQgdGhlIE1vdW50YWluXCIsXG4gICAgdGVtcG9CcG06IDEzMixcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M1JywgMC41KSwgbignRDUnLCAwLjUpLFxuICAgICAgbignRjUnLCAxKSwgbignRjUnLCAxKSwgbignRjUnLCAxKSwgbignRjUnLCAwLjUpLCBuKCdENScsIDAuNSksXG4gICAgICBuKCdDNScsIDEpLCBuKCdGNScsIDEpLCBuKCdBNScsIDEpLCBuKCdDNicsIDMpLFxuICAgICAgbignRDYnLCAwLjUpLCBuKCdDNicsIDAuNSksXG4gICAgICBuKCdBNScsIDEpLCBuKCdBNScsIDEpLCBuKCdBNScsIDEpLCBuKCdBNScsIDAuNSksIG4oJ0M2JywgMC41KSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0E1JywgMSksIG4oJ0c1JywgMyksXG4gICAgICBuKCdDNScsIDAuNSksIG4oJ0Q1JywgMC41KSxcbiAgICAgIG4oJ0Y1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0Y1JywgMC41KSwgbignRDUnLCAwLjUpLFxuICAgICAgbignQzUnLCAxKSwgbignRjUnLCAxKSwgbignQTUnLCAxKSwgbignQzYnLCAxKSwgbignRDYnLCAxKSwgbignQzYnLCAxKSwgbignQTUnLCAxKSwgbignRjUnLCAyKSxcbiAgICAgIG4oJ0E1JywgMC41KSwgbignRzUnLCAwLjUpLFxuICAgICAgbignRjUnLCAxKSwgbignRjUnLCAxKSwgbignRjUnLCAxKSwgbignRDUnLCAwLjUpLCBuKCdDNScsIDAuNSksXG4gICAgICBuKCdDNScsIDEpLCBuKCdENScsIDEpLCBuKCdFNScsIDEpLCBuKCdGNScsIDMpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NhbXB0b3duX3JhY2VzJyxcbiAgICB0aXRsZTogJ0NhbXB0b3duIFJhY2VzJyxcbiAgICB0ZW1wb0JwbTogMTI4LFxuICAgIG1lbG9keTogW1xuICAgICAgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRTUnLCAwLjUpLFxuICAgICAgbignRzUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRTUnLCAxLjUpLFxuICAgICAgbignRTUnLCAwLjUpLCBuKCdENScsIDEuNSksIG4oJ0U1JywgMC41KSwgbignRDUnLCAxLjUpLFxuICAgICAgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRTUnLCAwLjUpLFxuICAgICAgbignRzUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRTUnLCAxLjUpLFxuICAgICAgbignRDUnLCAxKSwgbignRTUnLCAwLjUpLCBuKCdENScsIDAuNSksIG4oJ0M1JywgMiksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2xlbWVudGluZScsXG4gICAgdGl0bGU6ICdPaCBNeSBEYXJsaW5nLCBDbGVtZW50aW5lJyxcbiAgICB0ZW1wb0JwbTogMTE0LFxuICAgIG1lbG9keTogW1xuICAgICAgbignRDUnLCAwLjc1KSwgbignRDUnLCAwLjI1KSwgbignRDUnLCAxKSwgbignQjQnLCAxKSwgbignRzUnLCAwLjc1KSwgbignRzUnLCAwLjI1KSxcbiAgICAgIG4oJ0c1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0Q1JywgMC43NSksIG4oJ0c1JywgMC4yNSksXG4gICAgICBuKCdCNScsIDEpLCBuKCdCNScsIDAuNzUpLCBuKCdBNScsIDAuMjUpLCBuKCdHNScsIDAuNSksIG4oJ0YjNScsIDAuNSksIG4oJ0E1JywgMiksXG4gICAgICBuKCdBNScsIDAuNzUpLCBuKCdCNScsIDAuMjUpLCBuKCdDNicsIDEpLCBuKCdDNicsIDEpLCBuKCdCNScsIDAuNzUpLCBuKCdBNScsIDAuMjUpLFxuICAgICAgbignQjUnLCAxKSwgbignRzUnLCAxKSwgbignRDUnLCAwLjc1KSwgbignRzUnLCAwLjI1KSxcbiAgICAgIG4oJ0YjNScsIDEpLCBuKCdBNScsIDAuNzUpLCBuKCdFNScsIDAuMjUpLCBuKCdGIzUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMi41KSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdnb190ZWxsX2F1bnRfcmhvZHknLFxuICAgIHRpdGxlOiAnR28gVGVsbCBBdW50IFJob2R5JyxcbiAgICB0ZW1wb0JwbTogMTEyLFxuICAgIG1lbG9keTogW1xuICAgICAgbignRTUnLCAyKSwgbignRTUnLCAxKSwgbignRDUnLCAxKSwgbignQzUnLCAyKSwgbignQzUnLCAyKSxcbiAgICAgIG4oJ0Q1JywgMiksIG4oJ0Q1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0U1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0M1JywgMiksXG4gICAgICBuKCdHNScsIDIpLCBuKCdHNScsIDEpLCBuKCdGNScsIDEpLCBuKCdFNScsIDIpLCBuKCdFNScsIDEpLCBuKCdFNScsIDEpLFxuICAgICAgbignRDUnLCAxKSwgbignRTUnLCAxKSwgbignRjUnLCAxKSwgbignRDUnLCAxKSwgbignQzUnLCAzKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdsaWdodGx5X3JvdycsXG4gICAgdGl0bGU6ICdMaWdodGx5IFJvdycsXG4gICAgdGVtcG9CcG06IDEyMCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0c1JywgMSksIG4oJ0U1JywgMSksIG4oJ0U1JywgMiksIG4oJ0Y1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0Q1JywgMiksXG4gICAgICBuKCdDNScsIDEpLCBuKCdENScsIDEpLCBuKCdFNScsIDEpLCBuKCdGNScsIDEpLCBuKCdHNScsIDEpLCBuKCdHNScsIDEpLCBuKCdHNScsIDIpLFxuICAgICAgbignRzUnLCAxKSwgbignRTUnLCAxKSwgbignRTUnLCAyKSwgbignRjUnLCAxKSwgbignRDUnLCAxKSwgbignRDUnLCAyKSxcbiAgICAgIG4oJ0M1JywgMSksIG4oJ0U1JywgMSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMSksIG4oJ0U1JywgMyksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnb25fdG9wX29mX29sZF9zbW9reScsXG4gICAgdGl0bGU6ICdPbiBUb3Agb2YgT2xkIFNtb2t5JyxcbiAgICB0ZW1wb0JwbTogMTIwLFxuICAgIG1lbG9keTogW1xuICAgICAgbignQzUnLCAwLjUpLCBuKCdDNScsIDAuNSksIG4oJ0U1JywgMSksIG4oJ0c1JywgMSksIG4oJ0M2JywgMyksXG4gICAgICBuKCdBNScsIDEpLCBuKCdBNScsIDEpLCBuKCdGNScsIDEpLCBuKCdHNScsIDEpLCBuKCdBNScsIDEpLCBuKCdHNScsIDMpLFxuICAgICAgbignQzUnLCAwLjUpLCBuKCdDNScsIDAuNSksIG4oJ0U1JywgMSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMyksXG4gICAgICBuKCdENScsIDIpLCBuKCdFNScsIDEpLCBuKCdGNScsIDEpLCBuKCdFNScsIDEpLCBuKCdENScsIDEpLCBuKCdDNScsIDMpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2hvbWVfb25fdGhlX3JhbmdlJyxcbiAgICB0aXRsZTogJ0hvbWUgb24gdGhlIFJhbmdlJyxcbiAgICB0ZW1wb0JwbTogMTEyLFxuICAgIG1lbG9keTogW1xuICAgICAgbignQzUnLCAxKSwgbignQzUnLCAxKSwgbignRjUnLCAxKSwgbignRzUnLCAxKSwgbignQTUnLCAyKSwgbignRjUnLCAwLjUpLCBuKCdFNScsIDAuNSksXG4gICAgICBuKCdENScsIDEpLCBuKCdCYjUnLCAxKSwgbignQmI1JywgMSksIG4oJ0JiNScsIDIpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMC41KSxcbiAgICAgIG4oJ0Y1JywgMSksIG4oJ0U1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0c1JywgMiksIG4oJ0c1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdGNScsIDMpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ215X2Jvbm5pZScsXG4gICAgdGl0bGU6ICdNeSBCb25uaWUgTGllcyBPdmVyIHRoZSBPY2VhbicsXG4gICAgdGVtcG9CcG06IDExNixcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0Q1JywgMSksIG4oJ0I1JywgMS41KSwgbignQTUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdBNScsIDEpLCBuKCdHNScsIDEpLCBuKCdFNScsIDEpLCBuKCdENScsIDEpLCBuKCdCNCcsIDMpLFxuICAgICAgbignRDUnLCAxKSwgbignQjUnLCAxLjUpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMSksIG4oJ0YjNScsIDEpLCBuKCdHNScsIDEpLCBuKCdBNScsIDMpLFxuICAgICAgbignRDUnLCAxKSwgbignQjUnLCAxLjUpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0E1JywgMSksIG4oJ0c1JywgMSksIG4oJ0U1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0I0JywgMyksXG4gICAgICBuKCdENScsIDEpLCBuKCdFNScsIDEpLCBuKCdDNicsIDEpLCBuKCdCNScsIDEpLCBuKCdBNScsIDEpLCBuKCdHNScsIDEpLCBuKCdGIzUnLCAxKSwgbignRzUnLCAzKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICd3b3JraW5nX29uX3RoZV9yYWlscm9hZCcsXG4gICAgdGl0bGU6IFwiSSd2ZSBCZWVuIFdvcmtpbmcgb24gdGhlIFJhaWxyb2FkXCIsXG4gICAgdGVtcG9CcG06IDEyNCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0c1JywgMS41KSwgbignRDUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdENScsIDEpLFxuICAgICAgbignRTUnLCAwLjUpLCBuKCdGIzUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdDNScsIDIpLFxuICAgICAgbignQzUnLCAxLjUpLCBuKCdENScsIDAuNSksIG4oJ0U1JywgMSksIG4oJ0M1JywgMSksIG4oJ0Q1JywgMy41KSxcbiAgICAgIG4oJ0c1JywgMS41KSwgbignRDUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdENScsIDEpLFxuICAgICAgbignRTUnLCAwLjUpLCBuKCdGIzUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdDNScsIDIpLFxuICAgICAgbignRDUnLCAwLjUpLCBuKCdENScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0E1JywgMSksIG4oJ0I1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdHNScsIDMpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ292ZXJfdGhlX3JpdmVyJyxcbiAgICB0aXRsZTogJ092ZXIgdGhlIFJpdmVyIGFuZCBUaHJvdWdoIHRoZSBXb29kcycsXG4gICAgdGVtcG9CcG06IDEyOCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M1JywgMC41KSxcbiAgICAgIG4oJ0Y1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0Y1JywgMC41KSwgbignRTUnLCAwLjUpLCBuKCdGNScsIDAuNSksXG4gICAgICBuKCdHNScsIDIuNSksIG4oJ0c1JywgMC41KSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0E1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMC41KSxcbiAgICAgIG4oJ0JiNScsIDIuNSksIG4oJ0JiNScsIDAuNSksXG4gICAgICBuKCdDNicsIDEpLCBuKCdDNicsIDAuNSksIG4oJ0E1JywgMSksIG4oJ0Y1JywgMC41KSxcbiAgICAgIG4oJ0Y1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0Q1JywgMC41KSxcbiAgICAgIG4oJ0M1JywgMC41KSwgbignQzUnLCAwLjUpLCBuKCdDNScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0c1JywgMC41KSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0c1JywgMC41KSwgbignRjUnLCAyLjUpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ21pY2hhZWxfcm93X3RoZV9ib2F0JyxcbiAgICB0aXRsZTogJ01pY2hhZWwsIFJvdyB0aGUgQm9hdCBBc2hvcmUnLFxuICAgIHRlbXBvQnBtOiAxMTIsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdDNScsIDAuNSksIG4oJ0U1JywgMC41KSwgbignRzUnLCAxLjUpLCBuKCdFNScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0E1JywgMSksXG4gICAgICBuKCdHNScsIDIpLCBuKCdFNScsIDEpLCBuKCdHNScsIDEpLCBuKCdBNScsIDIpLCBuKCdHNScsIDIpLFxuICAgICAgbignRTUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0c1JywgMS41KSwgbignRTUnLCAwLjUpLCBuKCdHNScsIDEpLCBuKCdFNScsIDEpLFxuICAgICAgbignRDUnLCAyKSwgbignRTUnLCAwLjUpLCBuKCdENScsIDAuNSksIG4oJ0M1JywgMSksIG4oJ0M1JywgMi41KSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICd3YWx0emluZ19tYXRpbGRhJyxcbiAgICB0aXRsZTogJ1dhbHR6aW5nIE1hdGlsZGEnLFxuICAgIHRlbXBvQnBtOiAxMTgsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdBNScsIDEpLCBuKCdBNScsIDEpLCBuKCdBNScsIDEpLCBuKCdHNScsIDEpLFxuICAgICAgbignRjUnLCAxLjUpLCBuKCdGNScsIDAuNSksIG4oJ0Q1JywgMSksIG4oJ0M1JywgMSksXG4gICAgICBuKCdGNScsIDEpLCBuKCdGNScsIDEpLCBuKCdHNScsIDEpLCBuKCdBNScsIDEpLCBuKCdDNicsIDMpLCBuKCdSRVNUJywgMSksXG4gICAgICBuKCdBNScsIDEpLCBuKCdDNicsIDEpLCBuKCdENicsIDEpLCBuKCdDNicsIDEpLFxuICAgICAgbignQTUnLCAxLjUpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0Y1JywgMSksXG4gICAgICBuKCdHNScsIDEpLCBuKCdBNScsIDEpLCBuKCdHNScsIDEpLCBuKCdGNScsIDEpLCBuKCdENScsIDIpLCBuKCdDNScsIDIpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2ppbmdsZV9iZWxscycsXG4gICAgdGl0bGU6ICdKaW5nbGUgQmVsbHMnLFxuICAgIHRlbXBvQnBtOiAxMzQsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdFNScsIDEpLCBuKCdFNScsIDEpLCBuKCdFNScsIDIpLFxuICAgICAgbignRTUnLCAxKSwgbignRTUnLCAxKSwgbignRTUnLCAyKSxcbiAgICAgIG4oJ0U1JywgMSksIG4oJ0c1JywgMSksIG4oJ0M1JywgMS41KSwgbignRDUnLCAwLjUpLCBuKCdFNScsIDQpLFxuICAgICAgbignRjUnLCAxKSwgbignRjUnLCAxKSwgbignRjUnLCAxLjUpLCBuKCdGNScsIDAuNSksXG4gICAgICBuKCdGNScsIDEpLCBuKCdFNScsIDEpLCBuKCdFNScsIDEpLCBuKCdFNScsIDAuNSksIG4oJ0U1JywgMC41KSxcbiAgICAgIG4oJ0c1JywgMSksIG4oJ0c1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0Q1JywgMSksIG4oJ0M1JywgMyksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZGVja190aGVfaGFsbHMnLFxuICAgIHRpdGxlOiAnRGVjayB0aGUgSGFsbHMnLFxuICAgIHRlbXBvQnBtOiAxMjgsXG4gICAgbWVsb2R5OiBbXG4gICAgICBuKCdDNicsIDEuNSksIG4oJ0JiNScsIDAuNSksIG4oJ0E1JywgMSksIG4oJ0c1JywgMSksXG4gICAgICBuKCdGNScsIDEpLCBuKCdHNScsIDEpLCBuKCdBNScsIDEpLCBuKCdGNScsIDEpLFxuICAgICAgbignRzUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0JiNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignQTUnLCAxLjUpLCBuKCdHNScsIDAuNSksXG4gICAgICBuKCdGNScsIDEpLCBuKCdFNScsIDEpLCBuKCdGNScsIDIpLFxuICAgICAgbignQzYnLCAxLjUpLCBuKCdCYjUnLCAwLjUpLCBuKCdBNScsIDEpLCBuKCdHNScsIDEpLFxuICAgICAgbignRjUnLCAxKSwgbignRzUnLCAxKSwgbignQTUnLCAxKSwgbignRjUnLCAxKSxcbiAgICAgIG4oJ0c1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdCYjUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMS41KSwgbignRzUnLCAwLjUpLFxuICAgICAgbignRjUnLCAxKSwgbignRTUnLCAxKSwgbignRjUnLCAyKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICd3ZV93aXNoX3lvdV9hX21lcnJ5X2NocmlzdG1hcycsXG4gICAgdGl0bGU6ICdXZSBXaXNoIFlvdSBhIE1lcnJ5IENocmlzdG1hcycsXG4gICAgdGVtcG9CcG06IDEzNixcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0M1JywgMSksXG4gICAgICBuKCdGNScsIDEpLCBuKCdGNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdFNScsIDAuNSksXG4gICAgICBuKCdENScsIDEpLCBuKCdENScsIDEpLCBuKCdENScsIDEpLFxuICAgICAgbignRzUnLCAxKSwgbignRzUnLCAwLjUpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignRjUnLCAwLjUpLFxuICAgICAgbignRTUnLCAxKSwgbignQzUnLCAxKSwgbignQzUnLCAxKSxcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0E1JywgMC41KSwgbignQmI1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdHNScsIDAuNSksXG4gICAgICBuKCdGNScsIDEpLCBuKCdENScsIDEpLCBuKCdDNScsIDAuNSksIG4oJ0M1JywgMC41KSxcbiAgICAgIG4oJ0Q1JywgMSksIG4oJ0c1JywgMSksIG4oJ0U1JywgMSksIG4oJ0Y1JywgMi41KSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdncmVlbnNsZWV2ZXMnLFxuICAgIHRpdGxlOiAnR3JlZW5zbGVldmVzJyxcbiAgICB0ZW1wb0JwbTogMTEyLFxuICAgIG1lbG9keTogW1xuICAgICAgbignRDUnLCAwLjUpLFxuICAgICAgbignRjUnLCAxKSwgbignRzUnLCAwLjUpLCBuKCdBNScsIDEpLCBuKCdCNScsIDAuNSksXG4gICAgICBuKCdBNScsIDEuNSksIG4oJ0c1JywgMSksIG4oJ0U1JywgMC41KSxcbiAgICAgIG4oJ0M1JywgMSksIG4oJ0Q1JywgMC41KSwgbignRTUnLCAxKSwgbignRjUnLCAwLjUpLFxuICAgICAgbignRDUnLCAxKSwgbignRDUnLCAwLjUpLCBuKCdDIzUnLCAxKSwgbignRDUnLCAwLjUpLFxuICAgICAgbignRTUnLCAxLjUpLCBuKCdDIzUnLCAxKSwgbignQTQnLCAwLjUpLCBuKCdENScsIDIuNSksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2NhcmJvcm91Z2hfZmFpcicsXG4gICAgdGl0bGU6ICdTY2FyYm9yb3VnaCBGYWlyJyxcbiAgICB0ZW1wb0JwbTogMTA4LFxuICAgIG1lbG9keTogW1xuICAgICAgbignRDUnLCAyKSwgbignRDUnLCAxKSwgbignQTUnLCAyKSwgbignQTUnLCAxKSxcbiAgICAgIG4oJ0U1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0U1JywgMSksIG4oJ0Q1JywgMyksXG4gICAgICBuKCdSRVNUJywgMSksIG4oJ0E1JywgMSksIG4oJ0M2JywgMSksIG4oJ0Q2JywgMiksIG4oJ0M2JywgMSksXG4gICAgICBuKCdBNScsIDEpLCBuKCdCNScsIDEpLCBuKCdHNScsIDEpLCBuKCdBNScsIDMpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2F1bGRfbGFuZ19zeW5lJyxcbiAgICB0aXRsZTogJ0F1bGQgTGFuZyBTeW5lJyxcbiAgICB0ZW1wb0JwbTogMTA4LFxuICAgIG1lbG9keTogW1xuICAgICAgbignQzUnLCAxKSxcbiAgICAgIG4oJ0Y1JywgMS41KSwgbignRjUnLCAwLjUpLCBuKCdGNScsIDEpLCBuKCdBNScsIDEpLFxuICAgICAgbignRzUnLCAxLjUpLCBuKCdGNScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0E1JywgMSksXG4gICAgICBuKCdGNScsIDEuNSksIG4oJ0Y1JywgMC41KSwgbignQTUnLCAxKSwgbignQzYnLCAxKSwgbignRDYnLCAzKSwgbignRDYnLCAxKSxcbiAgICAgIG4oJ0M2JywgMS41KSwgbignQTUnLCAwLjUpLCBuKCdBNScsIDEpLCBuKCdGNScsIDEpLFxuICAgICAgbignRzUnLCAxLjUpLCBuKCdGNScsIDAuNSksIG4oJ0c1JywgMSksIG4oJ0E1JywgMSksXG4gICAgICBuKCdGNScsIDEuNSksIG4oJ0Q1JywgMC41KSwgbignRDUnLCAxKSwgbignQzUnLCAxKSwgbignRjUnLCAzKSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzaW1wbGVfZ2lmdHMnLFxuICAgIHRpdGxlOiAnU2ltcGxlIEdpZnRzJyxcbiAgICB0ZW1wb0JwbTogMTA4LFxuICAgIG1lbG9keTogW1xuICAgICAgbignQzUnLCAwLjUpLCBuKCdDNScsIDAuNSksXG4gICAgICBuKCdGNScsIDEpLCBuKCdGNScsIDAuNSksIG4oJ0c1JywgMC41KSwgbignQTUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0E1JywgMC41KSwgbignQmI1JywgMC41KSxcbiAgICAgIG4oJ0M2JywgMSksIG4oJ0M2JywgMC41KSwgbignQmI1JywgMC41KSwgbignQTUnLCAxKSwgbignRzUnLCAwLjUpLCBuKCdGNScsIDAuNSksXG4gICAgICBuKCdHNScsIDEpLCBuKCdHNScsIDEpLCBuKCdHNScsIDEpLCBuKCdBNScsIDAuNSksIG4oJ0c1JywgMC41KSxcbiAgICAgIG4oJ0Y1JywgMSksIG4oJ0c1JywgMC41KSwgbignRTUnLCAwLjUpLCBuKCdDNScsIDEpLCBuKCdSRVNUJywgMC41KSwgbignQzUnLCAwLjUpLFxuICAgICAgbignRjUnLCAxKSwgbignRjUnLCAwLjUpLCBuKCdHNScsIDAuNSksIG4oJ0E1JywgMSksIG4oJ0c1JywgMC41KSwgbignQTUnLCAwLjUpLFxuICAgICAgbignQmI1JywgMSksIG4oJ0E1JywgMC41KSwgbignRzUnLCAwLjUpLCBuKCdGNScsIDIpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FtYXppbmdfZ3JhY2UnLFxuICAgIHRpdGxlOiAnQW1hemluZyBHcmFjZScsXG4gICAgdGVtcG9CcG06IDk2LFxuICAgIG1lbG9keTogW1xuICAgICAgbignQzUnLCAxKSxcbiAgICAgIG4oJ0Y1JywgMiksIG4oJ0E1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdBNScsIDIpLCBuKCdHNScsIDEpLFxuICAgICAgbignRjUnLCAyKSwgbignRDUnLCAxKSwgbignQzUnLCAyKSwgbignQzUnLCAxKSxcbiAgICAgIG4oJ0Y1JywgMiksIG4oJ0E1JywgMC41KSwgbignRjUnLCAwLjUpLCBuKCdBNScsIDIpLCBuKCdHNScsIDEpLCBuKCdDNicsIDMpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2t1bWJheWEnLFxuICAgIHRpdGxlOiAnS3VtYmF5YScsXG4gICAgdGVtcG9CcG06IDk2LFxuICAgIG1lbG9keTogW1xuICAgICAgbignQzUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0c1JywgMiksIG4oJ0c1JywgMS41KSwgbignRzUnLCAwLjUpLFxuICAgICAgbignQTUnLCAyKSwgbignQTUnLCAxKSwgbignRzUnLCAxKSwgbignUkVTVCcsIDEpLFxuICAgICAgbignQzUnLCAwLjUpLCBuKCdFNScsIDAuNSksIG4oJ0c1JywgMS41KSwgbignRzUnLCAwLjUpLFxuICAgICAgbignRjUnLCAyKSwgbignRTUnLCAxKSwgbignRDUnLCAxKSwgbignQzUnLCAyLjUpLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3N3aW5nX2xvd19zd2VldF9jaGFyaW90JyxcbiAgICB0aXRsZTogJ1N3aW5nIExvdywgU3dlZXQgQ2hhcmlvdCcsXG4gICAgdGVtcG9CcG06IDEwMCxcbiAgICBtZWxvZHk6IFtcbiAgICAgIG4oJ0E1JywgMSksIG4oJ0Y1JywgMyksIG4oJ0E1JywgMSksIG4oJ0Y1JywgMS41KSwgbignRjUnLCAwLjUpLCBuKCdENScsIDEpLCBuKCdDNScsIDEpLFxuICAgICAgbignRjUnLCAxKSwgbignRjUnLCAxKSwgbignRjUnLCAwLjUpLCBuKCdGNScsIDAuNSksIG4oJ0E1JywgMSksIG4oJ0E1JywgMSksIG4oJ0M2JywgMyksXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAncmVkX3JpdmVyX3ZhbGxleScsXG4gICAgdGl0bGU6ICdSZWQgUml2ZXIgVmFsbGV5JyxcbiAgICB0ZW1wb0JwbTogMTA4LFxuICAgIG1lbG9keTogW1xuICAgICAgbignQzUnLCAxKSwgbignRjUnLCAxKSxcbiAgICAgIG4oJ0E1JywgMiksIG4oJ0E1JywgMSksIG4oJ0E1JywgMSksIG4oJ0c1JywgMSksIG4oJ0E1JywgMSksIG4oJ0c1JywgMSksIG4oJ0Y1JywgMSksIG4oJ0E1JywgMyksXG4gICAgICBuKCdSRVNUJywgMSksIG4oJ0M1JywgMSksIG4oJ0Y1JywgMSksXG4gICAgICBuKCdBNScsIDIpLCBuKCdGNScsIDEpLCBuKCdBNScsIDEpLCBuKCdDNicsIDEpLCBuKCdCYjUnLCAxKSwgbignQTUnLCAxKSwgbignRzUnLCAxKSwgbignRzUnLCAzKSxcbiAgICBdLFxuICB9LFxuXTtcblxuZnVuY3Rpb24gc2h1ZmZsZWRDb3B5PFQ+KGl0ZW1zOiByZWFkb25seSBUW10pOiBUW10ge1xuICBjb25zdCBhcnIgPSBbLi4uaXRlbXNdO1xuICBmb3IgKGxldCBpID0gYXJyLmxlbmd0aCAtIDE7IGkgPiAwOyBpLS0pIHtcbiAgICBjb25zdCBqID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogKGkgKyAxKSk7XG4gICAgW2FycltpXSwgYXJyW2pdXSA9IFthcnJbal0sIGFycltpXV07XG4gIH1cbiAgcmV0dXJuIGFycjtcbn1cblxuLyoqXG4gKiBTZWxlY3RzIGBjb3VudGAgZGlzdGluY3QgbnVyc2VyeSByaHltZXMgaW4gcmFuZG9tIG9yZGVyIGZvciBhIHZveWFnZS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNlbGVjdFZveWFnZVJoeW1lcyhjb3VudDogbnVtYmVyKTogTnVyc2VyeVJoeW1lW10ge1xuICByZXR1cm4gc2h1ZmZsZWRDb3B5KE5VUlNFUllfUkhZTUVTKS5zbGljZSgwLCBjb3VudCk7XG59XG5cbi8qKlxuICogQnVpbGRzIGBvcHRpb25Db3VudGAgdW5pcXVlIG11bHRpcGxlLWNob2ljZSB0aXRsZXMgY29udGFpbmluZyBgY29ycmVjdC50aXRsZWBcbiAqIGFuZCByYW5kb21seSBjaG9zZW4gZGlzdHJhY3RvcnMgZnJvbSBgcG9vbGAsIHNodWZmbGVkIGluIHJhbmRvbSBvcmRlci5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkQ2hvaWNlc0ZvclJoeW1lKFxuICBjb3JyZWN0OiBOdXJzZXJ5Umh5bWUsXG4gIHBvb2w6IHJlYWRvbmx5IE51cnNlcnlSaHltZVtdID0gTlVSU0VSWV9SSFlNRVMsXG4gIG9wdGlvbkNvdW50ID0gNCxcbik6IHN0cmluZ1tdIHtcbiAgY29uc3Qgc2VlbiA9IG5ldyBTZXQ8c3RyaW5nPihbY29ycmVjdC50aXRsZV0pO1xuICBjb25zdCBkaXN0cmFjdG9yczogc3RyaW5nW10gPSBbXTtcblxuICBmb3IgKGNvbnN0IGNhbmRpZGF0ZSBvZiBzaHVmZmxlZENvcHkocG9vbCkpIHtcbiAgICBpZiAoc2Vlbi5oYXMoY2FuZGlkYXRlLnRpdGxlKSkgY29udGludWU7XG4gICAgc2Vlbi5hZGQoY2FuZGlkYXRlLnRpdGxlKTtcbiAgICBkaXN0cmFjdG9ycy5wdXNoKGNhbmRpZGF0ZS50aXRsZSk7XG4gICAgaWYgKGRpc3RyYWN0b3JzLmxlbmd0aCA+PSBvcHRpb25Db3VudCAtIDEpIGJyZWFrO1xuICB9XG5cbiAgcmV0dXJuIHNodWZmbGVkQ29weShbY29ycmVjdC50aXRsZSwgLi4uZGlzdHJhY3RvcnNdKTtcbn1cbiIsICJpbXBvcnQgdHlwZSB7IE1lbG9keU5vdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBOT1RFX0ZSRVFTOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge1xuICBHMzogMTk2LjAsXG4gICdHIzMnOiAyMDcuNjUsXG4gIEFiMzogMjA3LjY1LFxuICBBMzogMjIwLjAsXG4gICdBIzMnOiAyMzMuMDgsXG4gIEJiMzogMjMzLjA4LFxuICBCMzogMjQ2Ljk0LFxuICBDNDogMjYxLjYzLFxuICAnQyM0JzogMjc3LjE4LFxuICBEYjQ6IDI3Ny4xOCxcbiAgRDQ6IDI5My42NixcbiAgJ0QjNCc6IDMxMS4xMyxcbiAgRWI0OiAzMTEuMTMsXG4gIEU0OiAzMjkuNjMsXG4gIEY0OiAzNDkuMjMsXG4gICdGIzQnOiAzNjkuOTksXG4gIEdiNDogMzY5Ljk5LFxuICBHNDogMzkyLjAsXG4gICdHIzQnOiA0MTUuMyxcbiAgQWI0OiA0MTUuMyxcbiAgQTQ6IDQ0MC4wLFxuICAnQSM0JzogNDY2LjE2LFxuICBCYjQ6IDQ2Ni4xNixcbiAgQjQ6IDQ5My44OCxcbiAgQzU6IDUyMy4yNSxcbiAgJ0MjNSc6IDU1NC4zNyxcbiAgRGI1OiA1NTQuMzcsXG4gIEQ1OiA1ODcuMzMsXG4gICdEIzUnOiA2MjIuMjUsXG4gIEViNTogNjIyLjI1LFxuICBFNTogNjU5LjI1LFxuICBGNTogNjk4LjQ2LFxuICAnRiM1JzogNzM5Ljk5LFxuICBHYjU6IDczOS45OSxcbiAgRzU6IDc4My45OSxcbiAgJ0cjNSc6IDgzMC42MSxcbiAgQWI1OiA4MzAuNjEsXG4gIEE1OiA4ODAuMCxcbiAgJ0EjNSc6IDkzMi4zMyxcbiAgQmI1OiA5MzIuMzMsXG4gIEI1OiA5ODcuNzcsXG4gIEM2OiAxMDQ2LjUsXG4gICdDIzYnOiAxMTA4LjczLFxuICBEYjY6IDExMDguNzMsXG4gIEQ2OiAxMTc0LjY2LFxuICAnRCM2JzogMTI0NC41MSxcbiAgRWI2OiAxMjQ0LjUxLFxuICBFNjogMTMxOC41MSxcbiAgRjY6IDEzOTYuOTEsXG4gICdGIzYnOiAxNDc5Ljk4LFxuICBHYjY6IDE0NzkuOTgsXG4gIEc2OiAxNTY3Ljk4LFxufTtcblxuaW50ZXJmYWNlIFNjaGVkdWxlZE5vdGUge1xuICBmcmVxOiBudW1iZXI7XG4gIHN0YXJ0U2VjOiBudW1iZXI7XG4gIGR1cmF0aW9uU2VjOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBXaGlzdGxlQXVkaW8ge1xuICBwcml2YXRlIHNjZW5lOiBQaGFzZXIuU2NlbmU7XG4gIHByaXZhdGUgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBub2lzZUJ1ZmZlcjogQXVkaW9CdWZmZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBhY3RpdmVOb2RlczogQXVkaW9Ob2RlW10gPSBbXTtcbiAgcHJpdmF0ZSBhY3RpdmVPc2NpbGxhdG9yczogQXVkaW9TY2hlZHVsZWRTb3VyY2VOb2RlW10gPSBbXTtcbiAgcHJpdmF0ZSBiZ206IFBoYXNlci5Tb3VuZC5CYXNlU291bmQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBtdXRlZCA9IGZhbHNlO1xuICBwcml2YXRlIHVubG9ja2VkID0gZmFsc2U7XG5cbiAgLy8gRGV0ZXJtaW5pc3RpYyB0aW1lbGluZSBmb3Igd2hpc3RsZSBzdGF0ZSAmIG5vdGUgZXZlbnRzXG4gIHByaXZhdGUgcGxheWluZyA9IGZhbHNlO1xuICBwcml2YXRlIGVsYXBzZWRTZWMgPSAwO1xuICBwcml2YXRlIHRvdGFsRHVyYXRpb25TZWMgPSAwO1xuICBwcml2YXRlIHRpbWVsaW5lOiBTY2hlZHVsZWROb3RlW10gPSBbXTtcbiAgcHJpdmF0ZSBuZXh0Tm90ZUV2ZW50SWR4ID0gMDtcbiAgcHJpdmF0ZSBvbk5vdGVFbWl0PzogKG5vdGVJbmRleDogbnVtYmVyLCBmcmVxOiBudW1iZXIpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25Db21wbGV0ZT86ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3Ioc2NlbmU6IFBoYXNlci5TY2VuZSwgaW5pdGlhbE11dGVkID0gZmFsc2UpIHtcbiAgICB0aGlzLnNjZW5lID0gc2NlbmU7XG4gICAgdGhpcy5tdXRlZCA9IGluaXRpYWxNdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm11dGVkO1xuICB9XG5cbiAgcHVibGljIGlzV2hpc3RsaW5nKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLnBsYXlpbmc7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrKCk6IHZvaWQge1xuICAgIHRoaXMudW5sb2NrZWQgPSB0cnVlO1xuICAgIGNvbnN0IHNvdW5kTWdyID0gdGhpcy5zY2VuZS5zb3VuZCBhcyB1bmtub3duIGFzIHsgY29udGV4dD86IEF1ZGlvQ29udGV4dCB9O1xuICAgIGlmIChzb3VuZE1nciAmJiBzb3VuZE1nci5jb250ZXh0KSB7XG4gICAgICB0aGlzLmN0eCA9IHNvdW5kTWdyLmNvbnRleHQ7XG4gICAgfSBlbHNlIGlmICghdGhpcy5jdHgpIHtcbiAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgd2luZG93LkF1ZGlvQ29udGV4dCB8fFxuICAgICAgICAod2luZG93IGFzIHVua25vd24gYXMgeyB3ZWJraXRBdWRpb0NvbnRleHQ6IHR5cGVvZiBBdWRpb0NvbnRleHQgfSkud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgaWYgKEF1ZGlvQ3R4KSB7XG4gICAgICAgIHRoaXMuY3R4ID0gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuY3R4ICYmIHRoaXMuY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdGhpcy5jdHgucmVzdW1lKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH1cbiAgICB0aGlzLmVuc3VyZU5vaXNlQnVmZmVyKCk7XG4gICAgdGhpcy5lbnN1cmVCZ21TdGFydGVkKCk7XG4gIH1cblxuICBwcml2YXRlIGVuc3VyZU5vaXNlQnVmZmVyKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHggfHwgdGhpcy5ub2lzZUJ1ZmZlcikgcmV0dXJuO1xuICAgIGNvbnN0IGxlbmd0aCA9IHRoaXMuY3R4LnNhbXBsZVJhdGUgKiAyO1xuICAgIGNvbnN0IGJ1ZmZlciA9IHRoaXMuY3R4LmNyZWF0ZUJ1ZmZlcigxLCBsZW5ndGgsIHRoaXMuY3R4LnNhbXBsZVJhdGUpO1xuICAgIGNvbnN0IGRhdGEgPSBidWZmZXIuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgbGV0IGIwID0gMDtcbiAgICBsZXQgYjEgPSAwO1xuICAgIGxldCBiMiA9IDA7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgY29uc3Qgd2hpdGUgPSBNYXRoLnJhbmRvbSgpICogMiAtIDE7XG4gICAgICBiMCA9IDAuOTk3NjUgKiBiMCArIHdoaXRlICogMC4wOTkwNDY7XG4gICAgICBiMSA9IDAuOTYzICogYjEgKyB3aGl0ZSAqIDAuMjk2NTE2NDtcbiAgICAgIGIyID0gMC41NyAqIGIyICsgd2hpdGUgKiAxLjA1MjY5MTM7XG4gICAgICBkYXRhW2ldID0gKGIwICsgYjEgKyBiMiArIHdoaXRlICogMC4xODQ4KSAqIDAuMDg7XG4gICAgfVxuICAgIHRoaXMubm9pc2VCdWZmZXIgPSBidWZmZXI7XG4gIH1cblxuICBwcml2YXRlIGVuc3VyZUJnbVN0YXJ0ZWQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnVubG9ja2VkKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLmJnbSAmJiB0aGlzLnNjZW5lLmNhY2hlLmF1ZGlvLmV4aXN0cygnc2VhX3NoYW50eV9iZ20nKSkge1xuICAgICAgdGhpcy5iZ20gPSB0aGlzLnNjZW5lLnNvdW5kLmFkZCgnc2VhX3NoYW50eV9iZ20nLCB7XG4gICAgICAgIGxvb3A6IHRydWUsXG4gICAgICAgIHZvbHVtZTogdGhpcy5tdXRlZCA/IDAgOiAwLjM2LFxuICAgICAgfSk7XG4gICAgICB0aGlzLmJnbS5wbGF5KCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmJnbSkge1xuICAgICAgaWYgKCF0aGlzLmJnbS5pc1BsYXlpbmcpIHtcbiAgICAgICAgdGhpcy5iZ20ucGxheSgpO1xuICAgICAgfVxuICAgICAgdGhpcy51cGRhdGVCZ21Wb2x1bWUoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUJnbVZvbHVtZSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYmdtKSByZXR1cm47XG4gICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5tdXRlZCA/IDAgOiB0aGlzLnBsYXlpbmcgPyAwLjEyIDogMC4zNjtcbiAgICBjb25zdCBzb3VuZE9iaiA9IHRoaXMuYmdtIGFzIFBoYXNlci5Tb3VuZC5XZWJBdWRpb1NvdW5kO1xuICAgIGlmICh0eXBlb2Ygc291bmRPYmouc2V0Vm9sdW1lID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICBzb3VuZE9iai5zZXRWb2x1bWUodGFyZ2V0KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm11dGVkID0gbXV0ZWQ7XG4gICAgdGhpcy5zY2VuZS5zb3VuZC5tdXRlID0gbXV0ZWQ7XG4gICAgaWYgKG11dGVkKSB7XG4gICAgICB0aGlzLnN0b3BBdWRpb05vZGVzKCk7XG4gICAgfVxuICAgIHRoaXMudXBkYXRlQmdtVm9sdW1lKCk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLnNldE11dGVkKCF0aGlzLm11dGVkKTtcbiAgICByZXR1cm4gdGhpcy5tdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2Z4KGtleTogc3RyaW5nLCB2b2x1bWUgPSAwLjY1KTogdm9pZCB7XG4gICAgaWYgKHRoaXMubXV0ZWQgfHwgIXRoaXMudW5sb2NrZWQpIHJldHVybjtcbiAgICBpZiAodGhpcy5zY2VuZS5jYWNoZS5hdWRpby5leGlzdHMoa2V5KSkge1xuICAgICAgdGhpcy5zY2VuZS5zb3VuZC5wbGF5KGtleSwgeyB2b2x1bWUgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN0b3BXaGlzdGxlKCk6IHZvaWQge1xuICAgIHRoaXMucGxheWluZyA9IGZhbHNlO1xuICAgIHRoaXMuZWxhcHNlZFNlYyA9IDA7XG4gICAgdGhpcy50b3RhbER1cmF0aW9uU2VjID0gMDtcbiAgICB0aGlzLnRpbWVsaW5lID0gW107XG4gICAgdGhpcy5uZXh0Tm90ZUV2ZW50SWR4ID0gMDtcbiAgICB0aGlzLm9uTm90ZUVtaXQgPSB1bmRlZmluZWQ7XG4gICAgdGhpcy5vbkNvbXBsZXRlID0gdW5kZWZpbmVkO1xuICAgIHRoaXMuc3RvcEF1ZGlvTm9kZXMoKTtcbiAgICB0aGlzLnVwZGF0ZUJnbVZvbHVtZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdG9wQXVkaW9Ob2RlcygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHNyYyBvZiB0aGlzLmFjdGl2ZU9zY2lsbGF0b3JzKSB7XG4gICAgICB0cnkge1xuICAgICAgICBzcmMuc3RvcCgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIEFscmVhZHkgc3RvcHBlZFxuICAgICAgfVxuICAgICAgdHJ5IHtcbiAgICAgICAgc3JjLmRpc2Nvbm5lY3QoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBJZ25vcmVcbiAgICAgIH1cbiAgICB9XG4gICAgZm9yIChjb25zdCBub2RlIG9mIHRoaXMuYWN0aXZlTm9kZXMpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIG5vZGUuZGlzY29ubmVjdCgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIElnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLmFjdGl2ZU9zY2lsbGF0b3JzID0gW107XG4gICAgdGhpcy5hY3RpdmVOb2RlcyA9IFtdO1xuICB9XG5cbiAgcHVibGljIHBsYXlNZWxvZHkoXG4gICAgbWVsb2R5OiBNZWxvZHlOb3RlW10sXG4gICAgdGVtcG9CcG06IG51bWJlcixcbiAgICBvbk5vdGVFbWl0PzogKG5vdGVJbmRleDogbnVtYmVyLCBmcmVxOiBudW1iZXIpID0+IHZvaWQsXG4gICAgb25Db21wbGV0ZT86ICgpID0+IHZvaWQsXG4gICk6IHZvaWQge1xuICAgIHRoaXMuc3RvcFdoaXN0bGUoKTtcblxuICAgIGNvbnN0IHNlY1BlckJlYXQgPSA2MCAvIHRlbXBvQnBtO1xuICAgIGxldCBjdXJzb3IgPSAwLjA4O1xuICAgIGNvbnN0IHNjaGVkdWxlZDogU2NoZWR1bGVkTm90ZVtdID0gW107XG5cbiAgICBmb3IgKGNvbnN0IGl0ZW0gb2YgbWVsb2R5KSB7XG4gICAgICBjb25zdCBub3RlRHVyID0gTWF0aC5tYXgoMC4wOCwgaXRlbS5iZWF0cyAqIHNlY1BlckJlYXQpO1xuICAgICAgaWYgKGl0ZW0ubm90ZSAhPT0gJ1JFU1QnKSB7XG4gICAgICAgIGNvbnN0IGZyZXEgPSBOT1RFX0ZSRVFTW2l0ZW0ubm90ZV0gPz8gNTIzLjI1O1xuICAgICAgICBzY2hlZHVsZWQucHVzaCh7XG4gICAgICAgICAgZnJlcSxcbiAgICAgICAgICBzdGFydFNlYzogY3Vyc29yLFxuICAgICAgICAgIGR1cmF0aW9uU2VjOiBub3RlRHVyICogMC44OCxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICBjdXJzb3IgKz0gbm90ZUR1cjtcbiAgICB9XG5cbiAgICB0aGlzLnRpbWVsaW5lID0gc2NoZWR1bGVkO1xuICAgIHRoaXMudG90YWxEdXJhdGlvblNlYyA9IGN1cnNvciArIDAuMTI7XG4gICAgdGhpcy5lbGFwc2VkU2VjID0gMDtcbiAgICB0aGlzLm5leHROb3RlRXZlbnRJZHggPSAwO1xuICAgIHRoaXMucGxheWluZyA9IHRydWU7XG4gICAgdGhpcy5vbk5vdGVFbWl0ID0gb25Ob3RlRW1pdDtcbiAgICB0aGlzLm9uQ29tcGxldGUgPSBvbkNvbXBsZXRlO1xuICAgIHRoaXMudXBkYXRlQmdtVm9sdW1lKCk7XG5cbiAgICBpZiAoIXRoaXMubXV0ZWQgJiYgdGhpcy51bmxvY2tlZCkge1xuICAgICAgdGhpcy5zY2hlZHVsZVdlYkF1ZGlvV2hpc3RsZShzY2hlZHVsZWQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2NoZWR1bGVXZWJBdWRpb1doaXN0bGUobm90ZXM6IFNjaGVkdWxlZE5vdGVbXSk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHgpIHtcbiAgICAgIHRoaXMudW5sb2NrKCk7XG4gICAgfVxuICAgIGlmICghdGhpcy5jdHgpIHJldHVybjtcbiAgICBpZiAodGhpcy5jdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0aGlzLmN0eC5yZXN1bWUoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuICAgIHRoaXMuZW5zdXJlTm9pc2VCdWZmZXIoKTtcblxuICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4O1xuICAgIGNvbnN0IGJhc2VUaW1lID0gY3R4LmN1cnJlbnRUaW1lICsgMC4wMjtcblxuICAgIGNvbnN0IG1hc3RlciA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgbWFzdGVyLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4zMiwgYmFzZVRpbWUpO1xuICAgIG1hc3Rlci5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgdGhpcy5hY3RpdmVOb2Rlcy5wdXNoKG1hc3Rlcik7XG5cbiAgICAvLyBFeHByZXNzaXZlIHZpYnJhdG8gTEZPIHNoYXJlZCBhY3Jvc3MgcGhyYXNlXG4gICAgY29uc3QgbGZvID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBsZm8udHlwZSA9ICdzaW5lJztcbiAgICBsZm8uZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDUuNiwgYmFzZVRpbWUpO1xuICAgIGNvbnN0IGxmb0dhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGxmb0dhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSg3LjUsIGJhc2VUaW1lKTtcbiAgICBsZm8uY29ubmVjdChsZm9HYWluKTtcbiAgICBsZm8uc3RhcnQoYmFzZVRpbWUpO1xuICAgIGxmby5zdG9wKGJhc2VUaW1lICsgdGhpcy50b3RhbER1cmF0aW9uU2VjICsgMC4xKTtcbiAgICB0aGlzLmFjdGl2ZU9zY2lsbGF0b3JzLnB1c2gobGZvKTtcbiAgICB0aGlzLmFjdGl2ZU5vZGVzLnB1c2gobGZvR2Fpbik7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IG5vdGVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBuID0gbm90ZXNbaV07XG4gICAgICBjb25zdCB0MCA9IGJhc2VUaW1lICsgbi5zdGFydFNlYztcbiAgICAgIGNvbnN0IHQxID0gdDAgKyBuLmR1cmF0aW9uU2VjO1xuICAgICAgY29uc3QgYXR0YWNrID0gTWF0aC5taW4oMC4wMjgsIG4uZHVyYXRpb25TZWMgKiAwLjIpO1xuICAgICAgY29uc3QgcmVsZWFzZSA9IE1hdGgubWluKDAuMDU1LCBuLmR1cmF0aW9uU2VjICogMC4yOCk7XG5cbiAgICAgIC8vIFdoaXN0bGUgZnVuZGFtZW50YWwgKHdhcm0gc2luZSlcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICAgIC8vIEdlbnRsZSBuYXR1cmFsIGxpcCBzY29vcCBpbnRvIHBpdGNoIGF0IG5vdGUgb25zZXRcbiAgICAgIGNvbnN0IHN0YXJ0RnJlcSA9IGkgPT09IDAgPyBuLmZyZXEgKiAwLjk0IDogbi5mcmVxICogMC45NzU7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKHN0YXJ0RnJlcSwgdDApO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKG4uZnJlcSwgdDAgKyAwLjAzMik7XG4gICAgICBsZm9HYWluLmNvbm5lY3Qob3NjLmZyZXF1ZW5jeSk7XG5cbiAgICAgIC8vIFNvZnQgYWlyeSAybmQgaGFybW9uaWNcbiAgICAgIGNvbnN0IG92ZXJ0b25lID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIG92ZXJ0b25lLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgICAgb3ZlcnRvbmUuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKHN0YXJ0RnJlcSAqIDIsIHQwKTtcbiAgICAgIG92ZXJ0b25lLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKG4uZnJlcSAqIDIsIHQwICsgMC4wMzIpO1xuXG4gICAgICBjb25zdCBvdmVydG9uZUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3ZlcnRvbmVHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wNDUsIHQwKTtcblxuICAgICAgLy8gTm90ZSBhbXBsaXR1ZGUgZW52ZWxvcGVcbiAgICAgIGNvbnN0IG5vdGVHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG5vdGVHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDAxLCB0MCk7XG4gICAgICBub3RlR2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuODUsIHQwICsgYXR0YWNrKTtcbiAgICAgIG5vdGVHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC43NiwgTWF0aC5tYXgodDAgKyBhdHRhY2ssIHQxIC0gcmVsZWFzZSkpO1xuICAgICAgbm90ZUdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwMSwgdDEpO1xuXG4gICAgICBvc2MuY29ubmVjdChub3RlR2Fpbik7XG4gICAgICBvdmVydG9uZS5jb25uZWN0KG92ZXJ0b25lR2Fpbik7XG4gICAgICBvdmVydG9uZUdhaW4uY29ubmVjdChub3RlR2Fpbik7XG5cbiAgICAgIC8vIEJyZWF0aHkgYWlyIGxheWVyIHZpYSBiYW5kcGFzcy1maWx0ZXJlZCBwaW5rIG5vaXNlXG4gICAgICBpZiAodGhpcy5ub2lzZUJ1ZmZlcikge1xuICAgICAgICBjb25zdCBicmVhdGggPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGJyZWF0aC5idWZmZXIgPSB0aGlzLm5vaXNlQnVmZmVyO1xuICAgICAgICBicmVhdGgubG9vcCA9IHRydWU7XG4gICAgICAgIGNvbnN0IGJwID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgICAgICBicC50eXBlID0gJ2JhbmRwYXNzJztcbiAgICAgICAgYnAuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKG4uZnJlcSAqIDEuMTUsIHQwKTtcbiAgICAgICAgYnAuUS5zZXRWYWx1ZUF0VGltZSg3LjUsIHQwKTtcbiAgICAgICAgY29uc3QgYnJlYXRoR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIGJyZWF0aEdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMDEsIHQwKTtcbiAgICAgICAgYnJlYXRoR2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMTQsIHQwICsgYXR0YWNrKTtcbiAgICAgICAgYnJlYXRoR2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDAxLCB0MSk7XG4gICAgICAgIGJyZWF0aC5jb25uZWN0KGJwKTtcbiAgICAgICAgYnAuY29ubmVjdChicmVhdGhHYWluKTtcbiAgICAgICAgYnJlYXRoR2Fpbi5jb25uZWN0KG1hc3Rlcik7XG4gICAgICAgIGJyZWF0aC5zdGFydCh0MCk7XG4gICAgICAgIGJyZWF0aC5zdG9wKHQxICsgMC4wMik7XG4gICAgICAgIHRoaXMuYWN0aXZlT3NjaWxsYXRvcnMucHVzaChicmVhdGgpO1xuICAgICAgICB0aGlzLmFjdGl2ZU5vZGVzLnB1c2goYnAsIGJyZWF0aEdhaW4pO1xuICAgICAgfVxuXG4gICAgICBub3RlR2Fpbi5jb25uZWN0KG1hc3Rlcik7XG4gICAgICBvc2Muc3RhcnQodDApO1xuICAgICAgb3NjLnN0b3AodDEgKyAwLjAyKTtcbiAgICAgIG92ZXJ0b25lLnN0YXJ0KHQwKTtcbiAgICAgIG92ZXJ0b25lLnN0b3AodDEgKyAwLjAyKTtcblxuICAgICAgdGhpcy5hY3RpdmVPc2NpbGxhdG9ycy5wdXNoKG9zYywgb3ZlcnRvbmUpO1xuICAgICAgdGhpcy5hY3RpdmVOb2Rlcy5wdXNoKG5vdGVHYWluLCBvdmVydG9uZUdhaW4pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoZGVsdGFTZWM6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5wbGF5aW5nKSByZXR1cm47XG4gICAgdGhpcy5lbGFwc2VkU2VjICs9IGRlbHRhU2VjO1xuXG4gICAgd2hpbGUgKFxuICAgICAgdGhpcy5uZXh0Tm90ZUV2ZW50SWR4IDwgdGhpcy50aW1lbGluZS5sZW5ndGggJiZcbiAgICAgIHRoaXMuZWxhcHNlZFNlYyA+PSB0aGlzLnRpbWVsaW5lW3RoaXMubmV4dE5vdGVFdmVudElkeF0uc3RhcnRTZWNcbiAgICApIHtcbiAgICAgIGNvbnN0IG5vdGUgPSB0aGlzLnRpbWVsaW5lW3RoaXMubmV4dE5vdGVFdmVudElkeF07XG4gICAgICB0aGlzLm9uTm90ZUVtaXQ/Lih0aGlzLm5leHROb3RlRXZlbnRJZHgsIG5vdGUuZnJlcSk7XG4gICAgICB0aGlzLm5leHROb3RlRXZlbnRJZHgrKztcbiAgICB9XG5cbiAgICBpZiAodGhpcy5lbGFwc2VkU2VjID49IHRoaXMudG90YWxEdXJhdGlvblNlYykge1xuICAgICAgY29uc3QgY2IgPSB0aGlzLm9uQ29tcGxldGU7XG4gICAgICB0aGlzLnBsYXlpbmcgPSBmYWxzZTtcbiAgICAgIHRoaXMudXBkYXRlQmdtVm9sdW1lKCk7XG4gICAgICBjYj8uKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGRlc3Ryb3koKTogdm9pZCB7XG4gICAgdGhpcy5zdG9wV2hpc3RsZSgpO1xuICAgIGlmICh0aGlzLmJnbSkge1xuICAgICAgdGhpcy5iZ20uc3RvcCgpO1xuICAgICAgdGhpcy5iZ20uZGVzdHJveSgpO1xuICAgICAgdGhpcy5iZ20gPSBudWxsO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB0eXBlIHsgSXNsYW5kQ29uZmlnLCBXZWF0aGVyVHlwZSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFdlYXRoZXJQYXJ0aWNsZSB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICByb3RTcGVlZDogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xuICBiYXNlQWxwaGE6IG51bWJlcjtcbiAgYmFzZVNjYWxlOiBudW1iZXI7XG4gIGtpbmQ6IFdlYXRoZXJUeXBlO1xufVxuXG5leHBvcnQgY2xhc3MgV2VhdGhlck92ZXJsYXkge1xuICBwcml2YXRlIHNjZW5lOiBQaGFzZXIuU2NlbmU7XG4gIHByaXZhdGUgdGludFJlY3Q6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgcmFpbmJvd0FyYzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHN1bmJlYW1zOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcGFydGljbGVzOiBXZWF0aGVyUGFydGljbGVbXSA9IFtdO1xuICBwcml2YXRlIGFjdGl2ZVdlYXRoZXI6IFdlYXRoZXJUeXBlID0gJ3N0YXJsaWdodCc7XG4gIHByaXZhdGUgd2lkdGggPSAxMjgwO1xuICBwcml2YXRlIGhlaWdodCA9IDcyMDtcbiAgcHJpdmF0ZSB0aW1lQWNjdW0gPSAwO1xuXG4gIGNvbnN0cnVjdG9yKHNjZW5lOiBQaGFzZXIuU2NlbmUsIHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyKSB7XG4gICAgdGhpcy5zY2VuZSA9IHNjZW5lO1xuICAgIHRoaXMud2lkdGggPSB3aWR0aDtcbiAgICB0aGlzLmhlaWdodCA9IGhlaWdodDtcblxuICAgIHRoaXMuZW5zdXJlVGV4dHVyZXMoKTtcblxuICAgIHRoaXMudGludFJlY3QgPSBzY2VuZS5hZGRcbiAgICAgIC5yZWN0YW5nbGUod2lkdGggLyAyLCBoZWlnaHQgLyAyLCB3aWR0aCwgaGVpZ2h0LCAweDBiMWE0YSwgMClcbiAgICAgIC5zZXRTY3JvbGxGYWN0b3IoMClcbiAgICAgIC5zZXREZXB0aCg0MCk7XG5cbiAgICB0aGlzLnN1bmJlYW1zID0gc2NlbmUuYWRkLmdyYXBoaWNzKCkuc2V0U2Nyb2xsRmFjdG9yKDApLnNldERlcHRoKDQxKTtcbiAgICB0aGlzLnJhaW5ib3dBcmMgPSBzY2VuZS5hZGQuZ3JhcGhpY3MoKS5zZXRTY3JvbGxGYWN0b3IoMCkuc2V0RGVwdGgoNDEpO1xuXG4gICAgdGhpcy5jcmVhdGVQYXJ0aWNsZVBvb2woNDIpO1xuICB9XG5cbiAgcHJpdmF0ZSBlbnN1cmVUZXh0dXJlcygpOiB2b2lkIHtcbiAgICBjb25zdCB0ZXggPSB0aGlzLnNjZW5lLnRleHR1cmVzO1xuXG4gICAgaWYgKCF0ZXguZXhpc3RzKCd3eF9zdGFyJykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLnNjZW5lLm1ha2UuZ3JhcGhpY3MoeyB4OiAwLCB5OiAwIH0pO1xuICAgICAgZy5maWxsU3R5bGUoMHhmZmU5N2QsIDEpO1xuICAgICAgZy5maWxsQ2lyY2xlKDEyLCAxMiwgNSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZmZmZiwgMC45KTtcbiAgICAgIGcuZmlsbFJlY3QoMTEsIDIsIDIsIDIwKTtcbiAgICAgIGcuZmlsbFJlY3QoMiwgMTEsIDIwLCAyKTtcbiAgICAgIGcuZ2VuZXJhdGVUZXh0dXJlKCd3eF9zdGFyJywgMjQsIDI0KTtcbiAgICAgIGcuZGVzdHJveSgpO1xuICAgIH1cblxuICAgIGlmICghdGV4LmV4aXN0cygnd3hfcmFpbicpKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5zY2VuZS5tYWtlLmdyYXBoaWNzKHsgeDogMCwgeTogMCB9KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4YzRmMWZmLCAwLjkpO1xuICAgICAgZy5maWxsUm91bmRlZFJlY3QoMiwgMCwgMywgMjAsIDEuNSk7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgnd3hfcmFpbicsIDcsIDIwKTtcbiAgICAgIGcuZGVzdHJveSgpO1xuICAgIH1cblxuICAgIGlmICghdGV4LmV4aXN0cygnd3hfcHVmZicpKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5zY2VuZS5tYWtlLmdyYXBoaWNzKHsgeDogMCwgeTogMCB9KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZmZmZmLCAwLjk1KTtcbiAgICAgIGcuZmlsbENpcmNsZSgxMiwgMTQsIDgpO1xuICAgICAgZy5maWxsQ2lyY2xlKDIwLCAxMiwgOSk7XG4gICAgICBnLmZpbGxDaXJjbGUoMTYsIDgsIDcpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ3d4X3B1ZmYnLCAzMiwgMjQpO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuXG4gICAgaWYgKCF0ZXguZXhpc3RzKCd3eF9sZWFmJykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLnNjZW5lLm1ha2UuZ3JhcGhpY3MoeyB4OiAwLCB5OiAwIH0pO1xuICAgICAgZy5maWxsU3R5bGUoMHhmZjhjMmIsIDEpO1xuICAgICAgZy5maWxsRWxsaXBzZSgxMCwgOCwgMTYsIDkpO1xuICAgICAgZy5maWxsU3R5bGUoMHhkOTQ4MGYsIDEpO1xuICAgICAgZy5maWxsUmVjdCgyLCA3LCAxNiwgMik7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgnd3hfbGVhZicsIDIwLCAxNik7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICBpZiAoIXRleC5leGlzdHMoJ3d4X3NwYXJrbGUnKSkge1xuICAgICAgY29uc3QgZyA9IHRoaXMuc2NlbmUubWFrZS5ncmFwaGljcyh7IHg6IDAsIHk6IDAgfSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZmZmZiwgMC45NSk7XG4gICAgICBnLmZpbGxDaXJjbGUoOCwgOCwgNSk7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgnd3hfc3BhcmtsZScsIDE2LCAxNik7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICBpZiAoIXRleC5leGlzdHMoJ3d4X3dpbmQnKSkge1xuICAgICAgY29uc3QgZyA9IHRoaXMuc2NlbmUubWFrZS5ncmFwaGljcyh7IHg6IDAsIHk6IDAgfSk7XG4gICAgICBnLmxpbmVTdHlsZSgzLCAweGZmZmZmZiwgMC41NSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oMiwgMTApO1xuICAgICAgZy5saW5lVG8oNDQsIDEwKTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ3d4X3dpbmQnLCA0OCwgMjApO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVQYXJ0aWNsZVBvb2woY291bnQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5zY2VuZS5hZGRcbiAgICAgICAgLmltYWdlKDAsIDAsICd3eF9zcGFya2xlJylcbiAgICAgICAgLnNldFNjcm9sbEZhY3RvcigwKVxuICAgICAgICAuc2V0RGVwdGgoNDIpXG4gICAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICBzcHJpdGUsXG4gICAgICAgIHZ4OiAwLFxuICAgICAgICB2eTogMCxcbiAgICAgICAgcm90U3BlZWQ6IDAsXG4gICAgICAgIHBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICAgIGJhc2VBbHBoYTogMC43LFxuICAgICAgICBiYXNlU2NhbGU6IDEsXG4gICAgICAgIGtpbmQ6ICdzdGFybGlnaHQnLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGFwcGx5SXNsYW5kV2VhdGhlcihpc2xhbmQ6IElzbGFuZENvbmZpZyk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlV2VhdGhlciA9IGlzbGFuZC53ZWF0aGVyVHlwZTtcblxuICAgIHRoaXMuc2NlbmUudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnRpbnRSZWN0LFxuICAgICAgZmlsbEFscGhhOiBpc2xhbmQuc2t5VGludEFscGhhLFxuICAgICAgZHVyYXRpb246IDYwMCxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgfSk7XG4gICAgdGhpcy50aW50UmVjdC5zZXRGaWxsU3R5bGUoaXNsYW5kLnNreVRpbnRIZXgsIHRoaXMudGludFJlY3QuZmlsbEFscGhhKTtcblxuICAgIHRoaXMucmVkcmF3QmFja2Ryb3BBY2NlbnRzKCk7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMucGFydGljbGVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICB0aGlzLmNvbmZpZ3VyZVBhcnRpY2xlKHRoaXMucGFydGljbGVzW2ldLCBpLCB0cnVlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd0JhY2tkcm9wQWNjZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnN1bmJlYW1zLmNsZWFyKCk7XG4gICAgdGhpcy5yYWluYm93QXJjLmNsZWFyKCk7XG5cbiAgICBpZiAoXG4gICAgICB0aGlzLmFjdGl2ZVdlYXRoZXIgPT09ICdzdW5iZWFtcycgfHxcbiAgICAgIHRoaXMuYWN0aXZlV2VhdGhlciA9PT0gJ2dvbGRlbl9zdW4nIHx8XG4gICAgICB0aGlzLmFjdGl2ZVdlYXRoZXIgPT09ICdkYW5kZWxpb24nXG4gICAgKSB7XG4gICAgICBjb25zdCBiZWFtQ29sb3IgPSB0aGlzLmFjdGl2ZVdlYXRoZXIgPT09ICdnb2xkZW5fc3VuJyA/IDB4ZmZlMDczIDogMHhmZmY1Yjg7XG4gICAgICBjb25zdCBiZWFtQWxwaGEgPSB0aGlzLmFjdGl2ZVdlYXRoZXIgPT09ICdnb2xkZW5fc3VuJyA/IDAuMTQgOiAwLjA5O1xuICAgICAgdGhpcy5zdW5iZWFtcy5maWxsU3R5bGUoYmVhbUNvbG9yLCBiZWFtQWxwaGEpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICAgICAgY29uc3QgdG9wWCA9IHRoaXMud2lkdGggKiAoMC4xOCArIGkgKiAwLjIyKTtcbiAgICAgICAgdGhpcy5zdW5iZWFtcy5maWxsVHJpYW5nbGUoXG4gICAgICAgICAgdG9wWCxcbiAgICAgICAgICAtMjAsXG4gICAgICAgICAgdG9wWCArIDk1LFxuICAgICAgICAgIC0yMCxcbiAgICAgICAgICB0b3BYICsgMjQwLFxuICAgICAgICAgIHRoaXMuaGVpZ2h0ICogMC44NSxcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5hY3RpdmVXZWF0aGVyID09PSAncmFpbmJvd19taXN0Jykge1xuICAgICAgY29uc3QgY29sb3JzID0gWzB4ZmY1OTVlLCAweGZmY2EzYSwgMHg4YWM5MjYsIDB4MTk4MmM0LCAweDZhNGM5M107XG4gICAgICBjb25zdCBjeCA9IHRoaXMud2lkdGggKiAwLjU7XG4gICAgICBjb25zdCBjeSA9IHRoaXMuaGVpZ2h0ICogMC41NjtcbiAgICAgIGNvbnN0IGJhc2VSID0gTWF0aC5taW4odGhpcy53aWR0aCwgdGhpcy5oZWlnaHQpICogMC40NDtcbiAgICAgIGNvbG9ycy5mb3JFYWNoKChjb2wsIGlkeCkgPT4ge1xuICAgICAgICB0aGlzLnJhaW5ib3dBcmMubGluZVN0eWxlKDEwLCBjb2wsIDAuMjQpO1xuICAgICAgICB0aGlzLnJhaW5ib3dBcmMuYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMucmFpbmJvd0FyYy5hcmMoY3gsIGN5LCBiYXNlUiAtIGlkeCAqIDEwLCBNYXRoLlBJICogMS4wNSwgTWF0aC5QSSAqIDEuOTUsIGZhbHNlKTtcbiAgICAgICAgdGhpcy5yYWluYm93QXJjLnN0cm9rZVBhdGgoKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY29uZmlndXJlUGFydGljbGUocDogV2VhdGhlclBhcnRpY2xlLCBpbmRleDogbnVtYmVyLCByYW5kb21pemVQb3M6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gdGhpcy53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5oZWlnaHQ7XG4gICAgY29uc3QgcyA9IHAuc3ByaXRlO1xuICAgIHAua2luZCA9IHRoaXMuYWN0aXZlV2VhdGhlcjtcbiAgICBzLnNldFRpbnQoMHhmZmZmZmYpO1xuICAgIHMuc2V0Um90YXRpb24oMCk7XG5cbiAgICBpZiAocmFuZG9taXplUG9zKSB7XG4gICAgICBzLnNldFBvc2l0aW9uKE1hdGgucmFuZG9tKCkgKiB3LCBNYXRoLnJhbmRvbSgpICogaCAqIDAuODIpO1xuICAgIH1cblxuICAgIHN3aXRjaCAodGhpcy5hY3RpdmVXZWF0aGVyKSB7XG4gICAgICBjYXNlICdzdGFybGlnaHQnOiB7XG4gICAgICAgIHMuc2V0VGV4dHVyZShpbmRleCAlIDIgPT09IDAgPyAnd3hfc3RhcicgOiAnd3hfc3BhcmtsZScpO1xuICAgICAgICBzLnNldFRpbnQoaW5kZXggJSAzID09PSAwID8gMHhmZmU1NjYgOiAweGEzZjdmZik7XG4gICAgICAgIHAudnggPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxODtcbiAgICAgICAgcC52eSA9IC0xMiAtIE1hdGgucmFuZG9tKCkgKiAxNDtcbiAgICAgICAgcC5yb3RTcGVlZCA9IDAuNjtcbiAgICAgICAgcC5iYXNlQWxwaGEgPSAwLjg1O1xuICAgICAgICBwLmJhc2VTY2FsZSA9IDAuNDUgKyBNYXRoLnJhbmRvbSgpICogMC41NTtcbiAgICAgICAgcy5zZXRWaXNpYmxlKGluZGV4IDwgMzApO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ3N1bmJlYW1zJzoge1xuICAgICAgICBzLnNldFRleHR1cmUoJ3d4X3NwYXJrbGUnKTtcbiAgICAgICAgcy5zZXRUaW50KDB4ZmZmNGEzKTtcbiAgICAgICAgcC52eCA9IDE4ICsgTWF0aC5yYW5kb20oKSAqIDIwO1xuICAgICAgICBwLnZ5ID0gLTggKyBNYXRoLnJhbmRvbSgpICogMTY7XG4gICAgICAgIHAucm90U3BlZWQgPSAwO1xuICAgICAgICBwLmJhc2VBbHBoYSA9IDAuNjU7XG4gICAgICAgIHAuYmFzZVNjYWxlID0gMC40ICsgTWF0aC5yYW5kb20oKSAqIDAuNTtcbiAgICAgICAgcy5zZXRWaXNpYmxlKGluZGV4IDwgMjQpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ3JhaW4nOiB7XG4gICAgICAgIHMuc2V0VGV4dHVyZSgnd3hfcmFpbicpO1xuICAgICAgICBzLnNldFJvdGF0aW9uKC0wLjIyKTtcbiAgICAgICAgcC52eCA9IC05NTtcbiAgICAgICAgcC52eSA9IDQ3MCArIE1hdGgucmFuZG9tKCkgKiAxNTA7XG4gICAgICAgIHAucm90U3BlZWQgPSAwO1xuICAgICAgICBwLmJhc2VBbHBoYSA9IDAuNzI7XG4gICAgICAgIHAuYmFzZVNjYWxlID0gMC44ICsgTWF0aC5yYW5kb20oKSAqIDAuNTtcbiAgICAgICAgcy5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2RhbmRlbGlvbic6IHtcbiAgICAgICAgcy5zZXRUZXh0dXJlKCd3eF9zcGFya2xlJyk7XG4gICAgICAgIHMuc2V0VGludCgweGZmZmRmMCk7XG4gICAgICAgIHAudnggPSAyOCArIE1hdGgucmFuZG9tKCkgKiAyODtcbiAgICAgICAgcC52eSA9IC02ICsgTWF0aC5yYW5kb20oKSAqIDE4O1xuICAgICAgICBwLnJvdFNwZWVkID0gMC40O1xuICAgICAgICBwLmJhc2VBbHBoYSA9IDAuNzU7XG4gICAgICAgIHAuYmFzZVNjYWxlID0gMC41NSArIE1hdGgucmFuZG9tKCkgKiAwLjU7XG4gICAgICAgIHMuc2V0VmlzaWJsZShpbmRleCA8IDI4KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdnb2xkZW5fc3VuJzoge1xuICAgICAgICBzLnNldFRleHR1cmUoJ3d4X3NwYXJrbGUnKTtcbiAgICAgICAgcy5zZXRUaW50KDB4ZmZkMjU3KTtcbiAgICAgICAgcC52eCA9IDEyICsgTWF0aC5yYW5kb20oKSAqIDE2O1xuICAgICAgICBwLnZ5ID0gLTEwIC0gTWF0aC5yYW5kb20oKSAqIDE0O1xuICAgICAgICBwLnJvdFNwZWVkID0gMDtcbiAgICAgICAgcC5iYXNlQWxwaGEgPSAwLjY1O1xuICAgICAgICBwLmJhc2VTY2FsZSA9IDAuNDUgKyBNYXRoLnJhbmRvbSgpICogMC41NTtcbiAgICAgICAgcy5zZXRWaXNpYmxlKGluZGV4IDwgMjYpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ21pc3RfZHJpenpsZSc6IHtcbiAgICAgICAgaWYgKGluZGV4IDwgMTApIHtcbiAgICAgICAgICBzLnNldFRleHR1cmUoJ3d4X3B1ZmYnKTtcbiAgICAgICAgICBzLnNldFRpbnQoMHhkY2ViZjcpO1xuICAgICAgICAgIHAudnggPSAyNCArIE1hdGgucmFuZG9tKCkgKiAxODtcbiAgICAgICAgICBwLnZ5ID0gMDtcbiAgICAgICAgICBwLmJhc2VBbHBoYSA9IDAuMzQ7XG4gICAgICAgICAgcC5iYXNlU2NhbGUgPSAyLjYgKyBNYXRoLnJhbmRvbSgpICogMS44O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHMuc2V0VGV4dHVyZSgnd3hfcmFpbicpO1xuICAgICAgICAgIHMuc2V0Um90YXRpb24oLTAuMTQpO1xuICAgICAgICAgIHAudnggPSAtNDA7XG4gICAgICAgICAgcC52eSA9IDMyMCArIE1hdGgucmFuZG9tKCkgKiAxMDA7XG4gICAgICAgICAgcC5iYXNlQWxwaGEgPSAwLjQ1O1xuICAgICAgICAgIHAuYmFzZVNjYWxlID0gMC42NSArIE1hdGgucmFuZG9tKCkgKiAwLjM1O1xuICAgICAgICB9XG4gICAgICAgIHAucm90U3BlZWQgPSAwO1xuICAgICAgICBzLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnYXV0dW1uX2xlYXZlcyc6IHtcbiAgICAgICAgcy5zZXRUZXh0dXJlKCd3eF9sZWFmJyk7XG4gICAgICAgIGNvbnN0IGxlYWZDb2xvcnMgPSBbMHhmZjdiMjksIDB4ZTg0ODI1LCAweGY3YjgwMSwgMHhkOTZiMjddO1xuICAgICAgICBzLnNldFRpbnQobGVhZkNvbG9yc1tpbmRleCAlIGxlYWZDb2xvcnMubGVuZ3RoXSk7XG4gICAgICAgIHAudnggPSA1NSArIE1hdGgucmFuZG9tKCkgKiA0NTtcbiAgICAgICAgcC52eSA9IDYwICsgTWF0aC5yYW5kb20oKSAqIDQ1O1xuICAgICAgICBwLnJvdFNwZWVkID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMy41O1xuICAgICAgICBwLmJhc2VBbHBoYSA9IDAuODg7XG4gICAgICAgIHAuYmFzZVNjYWxlID0gMC43ICsgTWF0aC5yYW5kb20oKSAqIDAuNTU7XG4gICAgICAgIHMuc2V0VmlzaWJsZShpbmRleCA8IDI4KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICd3aW5kX3dvb2wnOiB7XG4gICAgICAgIGlmIChpbmRleCAlIDMgPT09IDApIHtcbiAgICAgICAgICBzLnNldFRleHR1cmUoJ3d4X3dpbmQnKTtcbiAgICAgICAgICBwLnZ4ID0gMTcwICsgTWF0aC5yYW5kb20oKSAqIDkwO1xuICAgICAgICAgIHAudnkgPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAyMDtcbiAgICAgICAgICBwLmJhc2VBbHBoYSA9IDAuMzg7XG4gICAgICAgICAgcC5iYXNlU2NhbGUgPSAxLjAgKyBNYXRoLnJhbmRvbSgpICogMC44O1xuICAgICAgICAgIHAucm90U3BlZWQgPSAwO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHMuc2V0VGV4dHVyZSgnd3hfcHVmZicpO1xuICAgICAgICAgIHAudnggPSA3NSArIE1hdGgucmFuZG9tKCkgKiA0NTtcbiAgICAgICAgICBwLnZ5ID0gTWF0aC5zaW4oaW5kZXgpICogMTQ7XG4gICAgICAgICAgcC5iYXNlQWxwaGEgPSAwLjg7XG4gICAgICAgICAgcC5iYXNlU2NhbGUgPSAwLjYgKyBNYXRoLnJhbmRvbSgpICogMC41NTtcbiAgICAgICAgICBwLnJvdFNwZWVkID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMS4yO1xuICAgICAgICB9XG4gICAgICAgIHMuc2V0VmlzaWJsZShpbmRleCA8IDMwKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdwdWZmeV9jbG91ZHMnOiB7XG4gICAgICAgIHMuc2V0VGV4dHVyZSgnd3hfcHVmZicpO1xuICAgICAgICBwLnZ4ID0gMjggKyBNYXRoLnJhbmRvbSgpICogMjA7XG4gICAgICAgIHAudnkgPSAwO1xuICAgICAgICBwLnJvdFNwZWVkID0gMDtcbiAgICAgICAgcC5iYXNlQWxwaGEgPSAwLjU7XG4gICAgICAgIHAuYmFzZVNjYWxlID0gMS44ICsgTWF0aC5yYW5kb20oKSAqIDEuODtcbiAgICAgICAgaWYgKHJhbmRvbWl6ZVBvcykge1xuICAgICAgICAgIHMuc2V0WSgyOCArIE1hdGgucmFuZG9tKCkgKiBoICogMC4zMik7XG4gICAgICAgIH1cbiAgICAgICAgcy5zZXRWaXNpYmxlKGluZGV4IDwgMTIpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ3JhaW5ib3dfbWlzdCc6IHtcbiAgICAgICAgY29uc3QgcHJpc20gPSBbMHhmZjdlYjksIDB4ZmZkMTY2LCAweDdhZTU4MiwgMHg0Y2M5ZjAsIDB4Yzc3ZGZmXTtcbiAgICAgICAgcy5zZXRUZXh0dXJlKGluZGV4ICUgMiA9PT0gMCA/ICd3eF9zdGFyJyA6ICd3eF9zcGFya2xlJyk7XG4gICAgICAgIHMuc2V0VGludChwcmlzbVtpbmRleCAlIHByaXNtLmxlbmd0aF0pO1xuICAgICAgICBwLnZ4ID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMjg7XG4gICAgICAgIHAudnkgPSAtMTggLSBNYXRoLnJhbmRvbSgpICogMjA7XG4gICAgICAgIHAucm90U3BlZWQgPSAxLjE7XG4gICAgICAgIHAuYmFzZUFscGhhID0gMC44NTtcbiAgICAgICAgcC5iYXNlU2NhbGUgPSAwLjU1ICsgTWF0aC5yYW5kb20oKSAqIDAuNTU7XG4gICAgICAgIHMuc2V0VmlzaWJsZShpbmRleCA8IDM0KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcy5zZXRTY2FsZShwLmJhc2VTY2FsZSk7XG4gICAgcy5zZXRBbHBoYShwLmJhc2VBbHBoYSk7XG4gIH1cblxuICBwdWJsaWMgcmVzaXplKHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy53aWR0aCA9IHdpZHRoO1xuICAgIHRoaXMuaGVpZ2h0ID0gaGVpZ2h0O1xuICAgIHRoaXMudGludFJlY3Quc2V0UG9zaXRpb24od2lkdGggLyAyLCBoZWlnaHQgLyAyKTtcbiAgICB0aGlzLnRpbnRSZWN0LnNldFNpemUod2lkdGgsIGhlaWdodCk7XG4gICAgdGhpcy5yZWRyYXdCYWNrZHJvcEFjY2VudHMoKTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoZGVsdGFTZWM6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMudGltZUFjY3VtICs9IGRlbHRhU2VjO1xuICAgIGNvbnN0IHcgPSB0aGlzLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLmhlaWdodDtcblxuICAgIGlmICh0aGlzLnN1bmJlYW1zLnZpc2libGUpIHtcbiAgICAgIHRoaXMuc3VuYmVhbXMuc2V0QWxwaGEoMC43NSArIDAuMjUgKiBNYXRoLnNpbih0aGlzLnRpbWVBY2N1bSAqIDEuMSkpO1xuICAgIH1cblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5wYXJ0aWNsZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnBhcnRpY2xlc1tpXTtcbiAgICAgIGNvbnN0IHMgPSBwLnNwcml0ZTtcbiAgICAgIGlmICghcy52aXNpYmxlKSBjb250aW51ZTtcblxuICAgICAgY29uc3Qgd29iYmxlID1cbiAgICAgICAgcC5raW5kID09PSAnZGFuZGVsaW9uJyB8fCBwLmtpbmQgPT09ICdhdXR1bW5fbGVhdmVzJyB8fCBwLmtpbmQgPT09ICd3aW5kX3dvb2wnXG4gICAgICAgICAgPyBNYXRoLnNpbih0aGlzLnRpbWVBY2N1bSAqIDIuNCArIHAucGhhc2UpICogMjJcbiAgICAgICAgICA6IDA7XG5cbiAgICAgIHMueCArPSBwLnZ4ICogZGVsdGFTZWM7XG4gICAgICBzLnkgKz0gKHAudnkgKyB3b2JibGUpICogZGVsdGFTZWM7XG4gICAgICBzLnJvdGF0aW9uICs9IHAucm90U3BlZWQgKiBkZWx0YVNlYztcblxuICAgICAgaWYgKHAua2luZCA9PT0gJ3N0YXJsaWdodCcgfHwgcC5raW5kID09PSAncmFpbmJvd19taXN0JyB8fCBwLmtpbmQgPT09ICdzdW5iZWFtcycpIHtcbiAgICAgICAgY29uc3QgcHVsc2UgPSAwLjU1ICsgMC40NSAqIE1hdGguc2luKHRoaXMudGltZUFjY3VtICogMy4yICsgcC5waGFzZSk7XG4gICAgICAgIHMuc2V0QWxwaGEocC5iYXNlQWxwaGEgKiBwdWxzZSk7XG4gICAgICB9XG5cbiAgICAgIGlmIChzLnggPiB3ICsgOTApIHMueCA9IC04MDtcbiAgICAgIGlmIChzLnggPCAtOTApIHMueCA9IHcgKyA4MDtcbiAgICAgIGlmIChzLnkgPiBoICsgNTApIHtcbiAgICAgICAgcy55ID0gLTMwO1xuICAgICAgICBzLnggPSBNYXRoLnJhbmRvbSgpICogdztcbiAgICAgIH1cbiAgICAgIGlmIChzLnkgPCAtNTApIHtcbiAgICAgICAgcy55ID0gaCAqIDAuNzg7XG4gICAgICAgIHMueCA9IE1hdGgucmFuZG9tKCkgKiB3O1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImNvbnN0IG1lbW9yeVN0b3JlID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcblxuZXhwb3J0IGludGVyZmFjZSBTYXZlZFN0YXRzIHtcbiAgYmVzdFNjb3JlOiBudW1iZXI7XG4gIHZpY3RvcmllczogbnVtYmVyO1xuICBtdXRlZDogYm9vbGVhbjtcbn1cblxuY29uc3QgREVGQVVMVF9TVEFUUzogU2F2ZWRTdGF0cyA9IHtcbiAgYmVzdFNjb3JlOiAwLFxuICB2aWN0b3JpZXM6IDAsXG4gIG11dGVkOiBmYWxzZSxcbn07XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU2F2ZWRTdGF0cygpOiBQcm9taXNlPFNhdmVkU3RhdHM+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBwZlN0b3JhZ2UgPSB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZTtcbiAgICBpZiAocGZTdG9yYWdlKSB7XG4gICAgICBjb25zdCByZXN1bHQgPSBhd2FpdCBQcm9taXNlLnJhY2U8U2F2ZWRTdGF0cyB8IG51bGw+KFtcbiAgICAgICAgcGZTdG9yYWdlLmdldDxTYXZlZFN0YXRzPignbWVsb2R5X3ZveWFnZV9zdGF0cycsIERFRkFVTFRfU1RBVFMpLFxuICAgICAgICBuZXcgUHJvbWlzZTxudWxsPigocmVzb2x2ZSkgPT4gc2V0VGltZW91dCgoKSA9PiByZXNvbHZlKG51bGwpLCA0MDApKSxcbiAgICAgIF0pO1xuICAgICAgaWYgKHJlc3VsdCAmJiB0eXBlb2YgcmVzdWx0ID09PSAnb2JqZWN0Jykge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIGJlc3RTY29yZTogTnVtYmVyKHJlc3VsdC5iZXN0U2NvcmUpIHx8IDAsXG4gICAgICAgICAgdmljdG9yaWVzOiBOdW1iZXIocmVzdWx0LnZpY3RvcmllcykgfHwgMCxcbiAgICAgICAgICBtdXRlZDogQm9vbGVhbihyZXN1bHQubXV0ZWQpLFxuICAgICAgICB9O1xuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIHN0b3JhZ2UgcmVhZCBmYWlsdXJlXG4gIH1cblxuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IHdpbmRvdy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnY2FwdGFpbl9zZWFzYWx0X3N0YXRzJyk7XG4gICAgaWYgKHJhdykge1xuICAgICAgY29uc3QgcGFyc2VkID0gSlNPTi5wYXJzZShyYXcpIGFzIFBhcnRpYWw8U2F2ZWRTdGF0cz47XG4gICAgICByZXR1cm4ge1xuICAgICAgICBiZXN0U2NvcmU6IE51bWJlcihwYXJzZWQuYmVzdFNjb3JlKSB8fCAwLFxuICAgICAgICB2aWN0b3JpZXM6IE51bWJlcihwYXJzZWQudmljdG9yaWVzKSB8fCAwLFxuICAgICAgICBtdXRlZDogQm9vbGVhbihwYXJzZWQubXV0ZWQpLFxuICAgICAgfTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIGNvbnN0IG1lbSA9IG1lbW9yeVN0b3JlLmdldCgnY2FwdGFpbl9zZWFzYWx0X3N0YXRzJyk7XG4gICAgaWYgKG1lbSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGFyc2VkID0gSlNPTi5wYXJzZShtZW0pIGFzIFBhcnRpYWw8U2F2ZWRTdGF0cz47XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgYmVzdFNjb3JlOiBOdW1iZXIocGFyc2VkLmJlc3RTY29yZSkgfHwgMCxcbiAgICAgICAgICB2aWN0b3JpZXM6IE51bWJlcihwYXJzZWQudmljdG9yaWVzKSB8fCAwLFxuICAgICAgICAgIG11dGVkOiBCb29sZWFuKHBhcnNlZC5tdXRlZCksXG4gICAgICAgIH07XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gSWdub3JlIHBhcnNlIGVycm9yXG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHsgLi4uREVGQVVMVF9TVEFUUyB9O1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRzKHN0YXRzOiBTYXZlZFN0YXRzKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcGZTdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gICAgaWYgKHBmU3RvcmFnZSkge1xuICAgICAgYXdhaXQgcGZTdG9yYWdlLnNldCgnbWVsb2R5X3ZveWFnZV9zdGF0cycsIHN0YXRzKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIEZhbGwgYmFjayBiZWxvd1xuICB9XG5cbiAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHN0YXRzKTtcbiAgbWVtb3J5U3RvcmUuc2V0KCdjYXB0YWluX3NlYXNhbHRfc3RhdHMnLCBzZXJpYWxpemVkKTtcbiAgdHJ5IHtcbiAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnNldEl0ZW0oJ2NhcHRhaW5fc2Vhc2FsdF9zdGF0cycsIHNlcmlhbGl6ZWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBTYW5kYm94ZWQgaWZyYW1lIGxvY2FsU3RvcmFnZSBibG9ja2VkOyBtZW1vcnlTdG9yZSBhbHJlYWR5IHVwZGF0ZWRcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaGlkZVRvdWNoR2FtZXBhZCgpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMobnVsbCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIFNhZmUgZmFsbGJhY2sgb3V0c2lkZSBwbGF0Zm9ybVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQ0FuQixzQkFBbUI7OztBQ0VaLE1BQU0sVUFBMEI7QUFBQSxJQUNyQztBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osWUFBWTtBQUFBLE1BQ1osYUFBYTtBQUFBLE1BQ2IsYUFBYTtBQUFBLE1BQ2IsYUFBYTtBQUFBLE1BQ2IsWUFBWTtBQUFBLE1BQ1osY0FBYztBQUFBLE1BQ2QsWUFBWTtBQUFBLElBQ2Q7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixZQUFZO0FBQUEsTUFDWixhQUFhO0FBQUEsTUFDYixhQUFhO0FBQUEsTUFDYixhQUFhO0FBQUEsTUFDYixZQUFZO0FBQUEsTUFDWixjQUFjO0FBQUEsTUFDZCxZQUFZO0FBQUEsSUFDZDtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLFlBQVk7QUFBQSxNQUNaLGFBQWE7QUFBQSxNQUNiLGFBQWE7QUFBQSxNQUNiLGFBQWE7QUFBQSxNQUNiLFlBQVk7QUFBQSxNQUNaLGNBQWM7QUFBQSxNQUNkLFlBQVk7QUFBQSxJQUNkO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osWUFBWTtBQUFBLE1BQ1osYUFBYTtBQUFBLE1BQ2IsYUFBYTtBQUFBLE1BQ2IsYUFBYTtBQUFBLE1BQ2IsWUFBWTtBQUFBLE1BQ1osY0FBYztBQUFBLE1BQ2QsWUFBWTtBQUFBLElBQ2Q7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixZQUFZO0FBQUEsTUFDWixhQUFhO0FBQUEsTUFDYixhQUFhO0FBQUEsTUFDYixhQUFhO0FBQUEsTUFDYixZQUFZO0FBQUEsTUFDWixjQUFjO0FBQUEsTUFDZCxZQUFZO0FBQUEsSUFDZDtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLFlBQVk7QUFBQSxNQUNaLGFBQWE7QUFBQSxNQUNiLGFBQWE7QUFBQSxNQUNiLGFBQWE7QUFBQSxNQUNiLFlBQVk7QUFBQSxNQUNaLGNBQWM7QUFBQSxNQUNkLFlBQVk7QUFBQSxJQUNkO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osWUFBWTtBQUFBLE1BQ1osYUFBYTtBQUFBLE1BQ2IsYUFBYTtBQUFBLE1BQ2IsYUFBYTtBQUFBLE1BQ2IsWUFBWTtBQUFBLE1BQ1osY0FBYztBQUFBLE1BQ2QsWUFBWTtBQUFBLElBQ2Q7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixZQUFZO0FBQUEsTUFDWixhQUFhO0FBQUEsTUFDYixhQUFhO0FBQUEsTUFDYixhQUFhO0FBQUEsTUFDYixZQUFZO0FBQUEsTUFDWixjQUFjO0FBQUEsTUFDZCxZQUFZO0FBQUEsSUFDZDtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLFlBQVk7QUFBQSxNQUNaLGFBQWE7QUFBQSxNQUNiLGFBQWE7QUFBQSxNQUNiLGFBQWE7QUFBQSxNQUNiLFlBQVk7QUFBQSxNQUNaLGNBQWM7QUFBQSxNQUNkLFlBQVk7QUFBQSxJQUNkO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osWUFBWTtBQUFBLE1BQ1osYUFBYTtBQUFBLE1BQ2IsYUFBYTtBQUFBLE1BQ2IsYUFBYTtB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QU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQy9ELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNyQyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3RCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRSxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxNQUMvRDtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqQyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakMsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0MsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3QyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxNQUM3RDtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqQyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDekUsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3QyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakMsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsTUFDN0Q7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqRCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakMsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqQyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqQyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLE1BQ2pEO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDakQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNyRCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2pELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNyQyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRSxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRSxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNuRSxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLE1BQ25EO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0MsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakUsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3QyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxNQUNuRTtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRSxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqQyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsTUFDbkM7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDL0QsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ3JDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDakQsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ3JDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsTUFDakQ7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3QyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqQyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakMsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdFLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3RSxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakMsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLE1BQ25DO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElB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RyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUM3RSxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDN0UsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNyRCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLE1BQ3JEO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQy9ELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2pFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDekYsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ3JELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLFFBQVEsR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxNQUNoRjtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUN6QixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDakYsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxRQUFRLEdBQUc7QUFBQSxRQUNyRCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUN6QixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDakYsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxRQUFRLEdBQUc7QUFBQSxRQUNyRCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUN6QixFQUFFLE9BQU8sR0FBRztBQUFBLFFBQUcsRUFBRSxPQUFPLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDckYsRUFBRSxPQUFPLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUM3RyxFQUFFLE1BQU0sQ0FBQztBQUFBLE1BQ1g7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNYLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDckQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNyRCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ3JELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxRQUFRLEdBQUc7QUFBQSxRQUN2QyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3RCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3RCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxPQUFPLENBQUM7QUFBQSxRQUM5RCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxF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UUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqQyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pGLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pFLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsTUFDM0Y7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqQyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3RCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3RSxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakMsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0QsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLE1BQ25DO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDakQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDakUsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ3RDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUN0QyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2pELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2pFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxNQUNuRjtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDN0UsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQzdFLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUN2QyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ3JELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxNQUMvRTtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakMsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pDLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDckQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNyRCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsTUFDbkM7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0QsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakUsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0QsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakUsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0QsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0QsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3RixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxNQUNuRTtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDbkMsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ25DLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDN0YsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUMzRixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLE1BQzNGO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3RSxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3RCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxNQUNuRTtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqRCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDckQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNsRCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxPQUFPLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLE1BQ3BEO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNyRSxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDckUsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ3JFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxNQUN2RTtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxPQUFPLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQy9GLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0YsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUMvRixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLE1BQ3JEO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQy9ELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDakQsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDckMsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2pELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLE1BQ2pFO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQzFCLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFDdEQsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqQyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQ2xELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFDdEQsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsTUFDakQ7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUMzRixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQzNGLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQy9ELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDakQsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsTUFDakU7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2pFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0MsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2pFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsTUFDL0M7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDekIsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDN0QsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFDOUQsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLFFBQVEsQ0FBQztBQUFBLFFBQ3ZFLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ3pCLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQzdELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQzlELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLE1BQzdEO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzNHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxPQUFPLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzVHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzNHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxNQUNyRTtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3RCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDOUUsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0QsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzlFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0MsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLE1BQ25DO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDWCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQ2xELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDbEQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNyRCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQ2xELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDbEQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNyRCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUN6RyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxPQUFPLEdBQUc7QUFBQSxRQUMxRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLE1BQzFGO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDVCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDckUsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDekQsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ3JFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsTUFDakQ7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNYLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDakQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDbEUsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRSxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2pELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxPQUFPLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2xFLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxPQUFPLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLE1BQ3BFO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ3pCLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDN0YsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDN0QsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQzdFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNyQyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQzdGLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQzdELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLE1BQzdEO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ3pELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0MsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3QyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLE1BQy9DO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNyQyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDckMsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakUsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3RCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLE1BQzdGO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQzlELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqQyxFQUFFLE9BQU8sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUM5RCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakMsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFDOUQsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pDLEVBQUUsT0FBTyxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQzlELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxNQUNuQztBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakQsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNyQixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakQsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxNQUN2QjtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDckUsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLFFBQVEsQ0FBQztBQUFBLFFBQ3ZFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNyRSxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxNQUMzRDtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ3JELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNyQyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ3JELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE9BQU8sQ0FBQztBQUFBLFFBQ3RCLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDckQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEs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QUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQzdELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdGLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ3pCLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQzdELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsTUFDL0M7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNyRCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ3JELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDckQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNyRCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ3JELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsTUFDbkQ7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLElBQUk7QUFBQSxRQUFHLEVBQUUsTUFBTSxJQUFJO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxJQUFJO0FBQUEsUUFBRyxFQUFFLE1BQU0sSUFBSTtBQUFBLFFBQ2pGLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLElBQUk7QUFBQSxRQUFHLEVBQUUsTUFBTSxJQUFJO0FBQUEsUUFDbkQsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxJQUFJO0FBQUEsUUFBRyxFQUFFLE1BQU0sSUFBSTtBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2hGLEVBQUUsTUFBTSxJQUFJO0FBQUEsUUFBRyxFQUFFLE1BQU0sSUFBSTtBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sSUFBSTtBQUFBLFFBQUcsRUFBRSxNQUFNLElBQUk7QUFBQSxRQUNqRixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxJQUFJO0FBQUEsUUFBRyxFQUFFLE1BQU0sSUFBSTtBQUFBLFFBQ25ELEVBQUUsT0FBTyxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sSUFBSTtBQUFBLFFBQUcsRUFBRSxNQUFNLElBQUk7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxNQUNyRjtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUN6RCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDckUsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ3JFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLE1BQzNEO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNyRSxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pGLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNyRSxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxNQUMzRDtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3RCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDckUsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0QsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLE1BQ3ZFO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDckYsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsT0FBTyxDQUFDO0FBQUEsUUFBRyxFQUFFLE9BQU8sQ0FBQztBQUFBLFFBQUcsRUFBRSxPQUFPLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQzVFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsTUFDdkY7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxPQUFPLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2xHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3RyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE9BQU8sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxNQUNoRztBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDbEQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDL0QsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqRCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxPQUFPLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2xELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsTUFDM0Y7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNYLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUN6QixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRSxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQUcsRUFBRSxPQUFPLEdBQUc7QUFBQSxRQUMzQixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2pELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2pFLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2pFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxNQUN2QztBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0UsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDekQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLE1BQ2pFO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0MsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqRCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsUUFBUSxDQUFDO0FBQUEsUUFDdkUsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3QyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxNQUN2RTtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakMsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDakQsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDN0QsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsTUFDM0Q7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNsRCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdDLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxPQUFPLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNsRixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakMsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNsRCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdDLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxPQUFPLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNsRixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsTUFDbkM7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNULEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2pFLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqQyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRSxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakMsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE9BQU8sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDbEUsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLE1BQ2pEO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDWCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2pELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNyQyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQ2pELEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxPQUFPLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDbEQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxNQUN0RDtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0MsRUFBRSxRQUFRLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDM0QsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxNQUMvQztBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ1QsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNqRCxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUN6RSxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ2pELEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDakQsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsTUFDL0Q7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDekIsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxPQUFPLEdBQUc7QUFBQSxRQUM5RixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsT0FBTyxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDOUUsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDN0QsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsUUFBUSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQy9FLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUM3RSxFQUFFLE9BQU8sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLE1BQ3BEO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxRQUNOLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDVCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUM3RCxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQzdDLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxNQUMzRTtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUNqRSxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLFFBQVEsQ0FBQztBQUFBLFFBQy9DLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFDckQsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxNQUNqRDtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixRQUFRO0FBQUEsUUFDTixFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sR0FBRztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ3JGLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLEdBQUc7QUFBQSxRQUFHLEVBQUUsTUFBTSxHQUFHO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsTUFDdkY7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDckIsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFDN0YsRUFBRSxRQUFRLENBQUM7QUFBQSxRQUFHLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQ25DLEVBQUUsTUFBTSxDQUFDO0FBQUEsUUFBRyxFQUFFLE1BQU0sQ0FBQztBQUFBLFFBQUcsRUFBRSxNQUFNLENBQUM7QUFBQSxRQUFHLEVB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QUFNLFFBQVEsR0FBRyxRQUFRO0FBQ3pCLFlBQU0sV0FDSixDQUFDLEdBQUcsYUFDSixPQUFPLFVBQVUsZUFBQUMsUUFBTyxTQUFTLFNBQVMsVUFDMUMsT0FBTyxVQUFVLGVBQUFBLFFBQU8sU0FBUyxTQUFTLFVBQzFDLEVBQUUsT0FBTyxLQUNULEVBQUUsT0FBTyxLQUNULEVBQUUsT0FBTyxLQUNULEVBQUUsT0FBTztBQUNYLFVBQUksVUFBVSxnQkFBZ0I7QUFDNUIsa0JBQVUsZUFBZSxZQUFZLENBQUM7QUFBQSxNQUN4QztBQUNBLFVBQUksWUFBWSxLQUFLLFVBQVU7QUFDN0IsY0FBTSxJQUFJLEtBQUssU0FBUztBQUN4QixVQUFFLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQztBQUNkLFVBQUUsQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDO0FBQ2QsVUFBRSxDQUFDLElBQUksSUFBSSxFQUFFLENBQUM7QUFDZCxVQUFFLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQztBQUFBLE1BQ2hCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxNQUFNLFNBQXVDO0FBQUEsSUFDM0MsTUFBTSxlQUFBQSxRQUFPO0FBQUEsSUFDYixRQUFRO0FBQUEsSUFDUixPQUFPLE9BQU87QUFBQSxJQUNkLFFBQVEsT0FBTztBQUFBLElBQ2YsaUJBQWlCO0FBQUEsSUFDakIsT0FBTztBQUFBLE1BQ0wsTUFBTSxlQUFBQSxRQUFPLE1BQU07QUFBQSxNQUNuQixZQUFZLGVBQUFBLFFBQU8sTUFBTTtBQUFBLElBQzNCO0FBQUEsSUFDQSxRQUFRO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxjQUFjO0FBQUEsSUFDaEI7QUFBQSxJQUNBLFdBQVc7QUFBQSxNQUNULFVBQVUsQ0FBQ0QsVUFBUztBQUNsQix1Q0FBK0JBLEtBQUk7QUFBQSxNQUNyQztBQUFBLElBQ0Y7QUFBQSxJQUNBLE9BQU8sQ0FBQyxXQUFXLFdBQVc7QUFBQSxFQUNoQztBQUVBLE1BQU0sT0FBTyxJQUFJLGVBQUFDLFFBQU8sS0FBSyxNQUFNO0FBR25DLE9BQUssUUFBUSxpQkFBaUIsb0JBQW9CLENBQUMsTUFBTTtBQUN2RCxNQUFFLGVBQWU7QUFBQSxFQUNuQixDQUFDOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgIm4iLCAiUGhhc2VyIiwgIm4iLCAiZ2FtZSIsICJQaGFzZXIiXQp9Cg==
