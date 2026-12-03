# Client Capture Checklist — Real-World 3D Street, Office & Fleet (Sanvariya Travels, Ujjain)

No primitive/box placeholders remain in the codebase. To activate the full photorealistic 3D scene on the homepage, capture and export the following assets using RealityCapture, Polycam, or Blender (Draco-compressed `.glb`, metric scale `1 unit = 1 meter`, `Y-up`, tyres resting at `y = 0`):

## 1. Real Ujjain Street & Neighbouring Buildings (`street-environment.glb`)
- Capture the actual road width, asphalt surface, kerbs, footpaths, neighbouring shops/buildings, compound walls, and roadside details outside your Ujjain office under natural overcast/daylight conditions.

## 2. Real Sanvariya Travels Office Exterior & Interior (`office-exterior.glb`, `office-interior.glb`, `office-poster.jpg`)
- Capture the exact building exterior, entrance doors, windows, original `SANVARIYA TRAVELS` signboard, interior desk, chairs, and a straight-on glare-free photo of your real wall poster (`public/images/office-poster.jpg`).

## 3. All 6 Real Vehicles (Individual 360° Scanned `.glb` Models, >= 1,500 triangles, PBR materials)
1. `public/models/vehicles/dzire.glb` — Maruti Suzuki Dzire
2. `public/models/vehicles/eeco.glb` — Maruti Suzuki Eeco
3. `public/models/vehicles/ertiga.glb` — Maruti Suzuki Ertiga
4. `public/models/vehicles/innova.glb` — Toyota Innova (exact client variant/year)
5. `public/models/vehicles/urbania.glb` — Force Urbania
6. `public/models/vehicles/traveller.glb` — Force Traveller (plus clean exterior photograph)

Once placed in `public/models/`, register their paths in `public/models/manifest.json`.
