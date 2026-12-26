// Hacia dónde mira el pez.
import { Matrix4, Quaternion, Vector3 } from "three";

/**
 * La postura del pez al apuntar la nariz en esa dirección. `facing` dice para qué lado
 * mira (1 derecha, -1 izquierda): así el lomo queda siempre hacia arriba.
 */
export function poseTowards(x: number, y: number, facing: number): Quaternion {
  const nose = new Vector3(x, y, 0).normalize();
  const back = new Vector3(-nose.y, nose.x, 0).multiplyScalar(facing);
  const side = new Vector3().crossVectors(nose, back);
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(nose, back, side));
}
