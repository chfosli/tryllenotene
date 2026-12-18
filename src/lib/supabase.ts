import { createClient } from '@supabase/supabase-js';
import type { GameState, NotationSystem, OwlHouse } from '../types/game';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const supabase =
  SUPABASE_URL && SUPABASE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

const LOCAL_STATE_KEY = 'tryllenotene_state_v1';
const LOCAL_TOKEN_KEY = 'tryllenotene_token_v1';

export function saveLocalGameState(state: GameState): void {
  try {
    localStorage.setItem(LOCAL_STATE_KEY, JSON.stringify(state));
    localStorage.setItem(LOCAL_TOKEN_KEY, state.player.sessionToken);
  } catch {
    // ignore quota errors
  }
}

export function normalizeGameState(state: GameState): GameState {
  const rawEq = state.player.equippedItems as unknown as Record<string, string | null>;
  const rawTransp = state.player.soundTransposition as string;
  return {
    ...state,
    player: {
      ...state.player,
      soundTransposition: rawTransp === 'concert_c' ? 'concert_c' : 'bb_cornet',
      equippedItems: {
        hat: rawEq.hat ?? null,
        scarf: rawEq.scarf ?? `scarf_${state.player.owlHouse}`,
        accessory: rawEq.accessory ?? null,
        instrument: rawEq.instrument ?? 'cornet_classic',
      },
    },
  };
}

export function loadLocalGameState(): GameState | null {
  try {
    const raw = localStorage.getItem(LOCAL_STATE_KEY);
    if (!raw) return null;
    return normalizeGameState(JSON.parse(raw) as GameState);
  } catch {
    return null;
  }
}

export function loadLocalSessionToken(): string | null {
  try {
    return localStorage.getItem(LOCAL_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function clearLocalGameState(): void {
  try {
    localStorage.removeItem(LOCAL_STATE_KEY);
    localStorage.removeItem(LOCAL_TOKEN_KEY);
  } catch {
    // ignore
  }
}

export async function registerPlayerRemote(params: {
  displayName: string;
  magicCode: string;
  owlHouse: OwlHouse;
  notationSystem: NotationSystem;
}): Promise<GameState> {
  if (!supabase) {
    throw new Error('SUPABASE_NOT_CONFIGURED');
  }
  const { data, error } = await supabase.rpc('register_player', {
    p_display_name: params.displayName,
    p_magic_code: params.magicCode,
    p_owl_house: params.owlHouse,
    p_notation_system: params.notationSystem,
  });

  if (error) {
    throw new Error(error.message);
  }
  return normalizeGameState(data as GameState);
}

export async function loginPlayerRemote(params: {
  displayName: string;
  magicCode: string;
}): Promise<GameState> {
  if (!supabase) {
    throw new Error('SUPABASE_NOT_CONFIGURED');
  }
  const { data, error } = await supabase.rpc('login_player', {
    p_display_name: params.displayName,
    p_magic_code: params.magicCode,
  });

  if (error) {
    throw new Error(error.message);
  }
  return normalizeGameState(data as GameState);
}

export async function fetchPlayerStateRemote(sessionToken: string): Promise<GameState | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.rpc('get_player_state', {
    p_session_token: sessionToken,
  });
  if (error) {
    throw new Error(error.message);
  }
  return data ? normalizeGameState(data as GameState) : null;
}

export interface SyncPayload {
  playerUpdates?: Record<string, unknown>;
  levelUpdates?: {
    levelId: string;
    stars: number;
    bestAccuracy: number;
    attempts: number;
    lessonSeen: boolean;
  }[];
  noteDeltas?: { noteId: string; correctDelta: number; wrongDelta: number }[];
  newRewards?: { id: string; type: 'wardrobe' | 'sticker' }[];
}

export async function syncPlayerProgressRemote(
  sessionToken: string,
  payload: SyncPayload,
): Promise<GameState> {
  if (!supabase) {
    throw new Error('SUPABASE_NOT_CONFIGURED');
  }
  const { data, error } = await supabase.rpc('sync_player_progress', {
    p_session_token: sessionToken,
    p_player_updates: payload.playerUpdates ?? {},
    p_level_updates: payload.levelUpdates ?? [],
    p_note_deltas: payload.noteDeltas ?? [],
    p_new_rewards: payload.newRewards ?? [],
  });
  if (error) {
    throw new Error(error.message);
  }
  return normalizeGameState(data as GameState);
}
