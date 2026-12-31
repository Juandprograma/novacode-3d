import * as THREE from "three";
import { STATION_META, type StationId } from "@/constants/stations";

/* ============================================================
 *  OBJETIVOS DE NAVEGACIÓN / TELETRANSPORTE.
 *  Derivados de STATION_META para evitar duplicar posiciones:
 *  la cámara sigue al vehículo a y=0.5 sobre cada estación.
 * ============================================================ */

export const NAV_TARGETS: Record<StationId, THREE.Vector3> = Object.fromEntries(
  Object.values(STATION_META).map((station) => [
    station.id,
    new THREE.Vector3(station.position[0], 0.5, station.position[2]),
  ])
) as Record<StationId, THREE.Vector3>;