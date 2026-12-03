# Sanvariya Travels — Real-World 3D Capture Pipeline (`public/models/`)

`Real3DEnvironment.tsx` loads photogrammetry / 3D scan assets declared in `public/models/manifest.json` using `GLTFLoader` + `DRACOLoader` + `validateVehicleGlb()`.

Primitive placeholder meshes are **not** rendered. When `manifest.json` entries are `null`, the homepage displays the exact list of missing capture files plus a local `.glb` preview tool and verified client fleet photography.

## Required Production Assets

Update `public/models/manifest.json` with paths once exported:
- `/models/street-environment.glb` — Actual Ujjain road, asphalt, kerbs, footpaths & neighbouring buildings
- `/models/office-exterior.glb` — Actual Sanvariya Travels office building, entrance & signboard
- `/models/office-interior.glb` — Actual office interior walls, desk & furniture
- `/images/office-poster.jpg` — High-resolution photograph of the actual company wall poster
- `/models/vehicles/dzire.glb` — Maruti Suzuki Dzire (`v1`)
- `/models/vehicles/eeco.glb` — Maruti Suzuki Eeco (`v2`)
- `/models/vehicles/ertiga.glb` — Maruti Suzuki Ertiga (`v3`)
- `/models/vehicles/innova.glb` — Toyota Innova (`v4`)
- `/models/vehicles/urbania.glb` — Force Urbania (`v5`)
- `/models/vehicles/traveller.glb` — Force Traveller (`v6`)
