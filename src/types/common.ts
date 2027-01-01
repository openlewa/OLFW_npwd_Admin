export interface ServerResp<T = any> {
  status: 'ok' | 'error';
  data?: T;
  msg?: string;
}

export interface Permissions {
  online_players?: string[];
  player_options?: string[];
  vehicle_options?: string[];
  weapon_options?: string[];
  teleport?: string[];
  world?: string[];
  appearance?: string[];
  misc?: string[];
}

export interface OnlinePlayer {
  id: number;
  name: string;
  ping: number;
}

export interface SelfStatus {
  godMode: boolean;
  invisible: boolean;
  stamina: boolean;
  noRagdoll: boolean;
  vehGodMode: boolean;
  noclip: boolean;
}

export interface SavedLocation {
  id: string;
  name: string;
  x: number;
  y: number;
  z: number;
  heading: number;
}

export interface WorldState {
  hour: number;
  minute: number;
  frozen: boolean;
  weather: string;
  blackout: boolean;
}

export interface VehicleInfo {
  inVehicle: boolean;
  model?: string;
  liveryCount?: number;
  extras?: { id: number; enabled: boolean }[];
  plate?: string;
}

export interface ServerInfo {
  name: string;
  maxPlayers: number;
  playerCount: number;
  resourceName: string;
  version: string;
}

export type Page =
  | 'main'
  | 'online_players'
  | 'player_options'
  | 'vehicle_options'
  | 'weapon_options'
  | 'teleport'
  | 'world'
  | 'appearance'
  | 'misc';
