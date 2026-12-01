/**
 * Capability Matrix + Project Evidence Links
 */

PORTFOLIO_DATA.skillGroups = [
{
        category: "Runtime & Architecture",
        items: [
            {
                id: "decoupled-events",
                label: "ScriptableObject Event Channels",
                summary: "Decoupling systems through asset-backed events so gameplay, UI, and audio can react without tight references.",
                projects: ["luzzbiteyear", "space7"]
            },
            {
                id: "object-pooling",
                label: "Object Pooling & Runtime Hygiene",
                summary: "Reusing frequent projectiles, enemies, and feedback instances to avoid allocation spikes and scene clutter.",
                projects: ["canary-grave", "luzzbiteyear", "space7"]
            }
        ]
    },

    {
        category: "Gameplay & AI Systems",
        items: [
            {
                id: "state-machines",
                label: "C# State Machines",
                summary: "Encapsulating player movement states (like wallrunning/climbing) and enemy behavior states with clear transitions.",
                projects: ["towerup", "canary-grave", "luzzbiteyear"]
            },
            {
                id: "spatial-placement",
                label: "Spatial Placement & Mode Logic",
                summary: "Handling mode switching and real-time placement validation for building and world interaction.",
                projects: ["space7"]
            }
        ]
    },

    {
        category: "Editor Tooling & Workflow",
        items: [
            {
                id: "editor-tooling",
                label: "Unity Editor Tools",
                summary: "Building custom editor utilities—such as a Blender-inspired ArrayModifier—to speed up level and layout iteration.",
                projects: ["towerup", "space7"]
            },
            {
                id: "team-workflow",
                label: "Animator & Audio/VFX Integration",
                summary: "Wiring state machine behaviours, SFX/VFX triggers, and modular scripts into shared team repositories.",
                projects: ["canary-grave", "luzzbiteyear", "space7"]
            }
        ]
    }

    /** INSERT NEXT CATEGORY ENTRY HERE */
];