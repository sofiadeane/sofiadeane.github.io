// El detalle de cada proyecto, por su id. Un proyecto sin detalle no lleva "Ver más".
import { am2 } from "./am2";
import { codigoAVoluntad } from "./codigo-a-voluntad";
import { dashboard } from "./dashboard";
import { donatrack } from "./donatrack";
import { gestionBicicleteria } from "./gestion-bicicleteria";
import { r2d2 } from "./r2d2";
import { redPorLaInfancia } from "./red-por-la-infancia";
import type { Detail } from "./types";
import { utnBaHelper } from "./utn-ba-helper";

export const details: Record<string, Detail | undefined> = {
  "utn-ba-helper": utnBaHelper,
  "red-por-la-infancia": redPorLaInfancia,
  donatrack,
  "codigo-a-voluntad": codigoAVoluntad,
  am2,
  dashboard,
  "gestion-bicicleteria": gestionBicicleteria,
  r2d2,
};
