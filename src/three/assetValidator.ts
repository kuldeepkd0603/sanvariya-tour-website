import * as THREE from 'three';

export interface AssetValidationReport {
  valid: boolean;
  triangleCount: number;
  meshCount: number;
  dimensions: { width: number; height: number; length: number };
  hasPbrMaterials: boolean;
  warnings: string[];
}

export function validateVehicleGlb(
  root: THREE.Object3D,
  expectedDimensions?: { width: number; height: number; length: number }
): AssetValidationReport {
  let triangleCount = 0;
  let meshCount = 0;
  let hasPbrMaterials = false;
  const warnings: string[] = [];

  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      meshCount += 1;
      const geo = obj.geometry;
      if (geo) {
        if (geo.index) {
          triangleCount += geo.index.count / 3;
        } else if (geo.attributes.position) {
          triangleCount += geo.attributes.position.count / 3;
        }
      }
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (m instanceof THREE.MeshStandardMaterial || m instanceof THREE.MeshPhysicalMaterial) {
          hasPbrMaterials = true;
        }
      });
    }
  });

  // Compute metric bounding box and snap tyres/base cleanly to y = 0
  const box = new THREE.Box3().setFromObject(root);
  const size = new THREE.Vector3();
  box.getSize(size);

  if (Number.isFinite(box.min.y)) {
    root.position.y -= box.min.y;
  }

  if (triangleCount < 1500) {
    warnings.push(
      `Low geometry detail (${Math.round(triangleCount)} triangles) — production vehicles require >= 1,500 triangles.`
    );
  }
  if (!hasPbrMaterials) {
    warnings.push('No PBR materials (MeshStandardMaterial / MeshPhysicalMaterial) detected.');
  }
  if (expectedDimensions && size.length() > 0) {
    const ratio = size.y / expectedDimensions.height;
    if (ratio < 0.65 || ratio > 1.45) {
      warnings.push(
        `Model height (${size.y.toFixed(2)}m) differs significantly from expected ${expectedDimensions.height}m.`
      );
    }
  }

  return {
    valid: triangleCount >= 1500 && hasPbrMaterials,
    triangleCount: Math.round(triangleCount),
    meshCount,
    dimensions: {
      width: Number(size.x.toFixed(2)),
      height: Number(size.y.toFixed(2)),
      length: Number(size.z.toFixed(2)),
    },
    hasPbrMaterials,
    warnings,
  };
}
