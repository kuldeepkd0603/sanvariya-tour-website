export type SceneViewMode = 'overview' | 'office-exterior' | 'office-interior' | 'office-poster' | 'vehicle';

export interface VehicleSceneAsset {
  vehicleId: string;
  glbUrl: string;
  parkingPosition: [number, number, number];
  parkingRotationY: number;
  inspectDistance: number;
  expectedDimensions: { width: number; height: number; length: number };
}

export interface SceneManifestJson {
  streetEnvironmentGlb?: string | null;
  officeExteriorGlb?: string | null;
  officeInteriorGlb?: string | null;
  officePosterImage?: string | null;
  vehicles?: Record<string, string | null>;
}

export const sceneManifest = {
  dracoDecoderPath: 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/',
  environment: {
    streetGlbUrl: '/models/street-environment.glb',
    officeExteriorGlbUrl: '/models/office-exterior.glb',
    officeInteriorGlbUrl: '/models/office-interior.glb',
    posterTextureUrl: '/images/office-poster.jpg',
    officePosition: [0, 0.08, -7.8] as [number, number, number],
  },
  cameraPresets: {
    overview: {
      position: [-4.5, 4.8, 15.2] as [number, number, number],
      target: [0.8, 1.4, -2.5] as [number, number, number],
    },
    'office-exterior': {
      position: [1.6, 2.3, 3.6] as [number, number, number],
      target: [0, 1.85, -6.2] as [number, number, number],
    },
    'office-interior': {
      position: [0, 1.8, -3.9] as [number, number, number],
      target: [0, 1.7, -8.8] as [number, number, number],
    },
    'office-poster': {
      position: [-1.4, 1.85, -6.2] as [number, number, number],
      target: [-2.0, 1.9, -10.1] as [number, number, number],
    },
  },
  // Natural staggered Ujjain street & office apron parking layout
  vehicles: [
    {
      vehicleId: 'v1',
      glbUrl: '/models/vehicles/dzire.glb',
      parkingPosition: [-7.6, 0.08, -2.5],
      parkingRotationY: 0.36,
      inspectDistance: 4.8,
      expectedDimensions: { width: 1.73, height: 1.51, length: 3.99 },
    },
    {
      vehicleId: 'v2',
      glbUrl: '/models/vehicles/eeco.glb',
      parkingPosition: [-4.2, 0.08, -2.9],
      parkingRotationY: 0.14,
      inspectDistance: 5.0,
      expectedDimensions: { width: 1.47, height: 1.82, length: 3.67 },
    },
    {
      vehicleId: 'v3',
      glbUrl: '/models/vehicles/ertiga.glb',
      parkingPosition: [-1.2, 0.005, 1.9],
      parkingRotationY: -1.35,
      inspectDistance: 5.4,
      expectedDimensions: { width: 1.73, height: 1.69, length: 4.39 },
    },
    {
      vehicleId: 'v4',
      glbUrl: '/models/vehicles/innova.glb',
      parkingPosition: [3.2, 0.08, -2.4],
      parkingRotationY: -0.32,
      inspectDistance: 5.7,
      expectedDimensions: { width: 1.83, height: 1.79, length: 4.73 },
    },
    {
      vehicleId: 'v5',
      glbUrl: '/models/vehicles/urbania.glb',
      parkingPosition: [7.4, 0.08, -2.8],
      parkingRotationY: -0.18,
      inspectDistance: 6.8,
      expectedDimensions: { width: 2.09, height: 2.55, length: 5.44 },
    },
    {
      vehicleId: 'v6',
      glbUrl: '/models/vehicles/traveller.glb',
      parkingPosition: [10.6, 0.005, 2.2],
      parkingRotationY: -1.42,
      inspectDistance: 7.4,
      expectedDimensions: { width: 1.98, height: 2.67, length: 6.2 },
    },
  ] as VehicleSceneAsset[],
};
