import React, { useMemo, useState } from 'react';
import { Check, Coins, Lock, Sparkles } from 'lucide-react';
import { playSparkleSuccess, unlockAudio } from '../audio/brassAudio';
import { getInstrumentConfig } from '../data/instruments';
import {
  STICKERS,
  STICKER_CATEGORIES,
  getWardrobeItemsForInstrument,
} from '../data/rewards';
import type { EquippedItems, GameState, WardrobeItemDef } from '../types/game';
import { OwlMascot } from './OwlMascot';

interface WardrobeViewProps {
  gameState: GameState;
  onBuyAndEquip: (item: WardrobeItemDef) => void;
  onEquipSlot: (slot: keyof EquippedItems, itemId: string | null) => void;
}

export const WardrobeView: React.FC<WardrobeViewProps> = ({
  gameState,
  onBuyAndEquip,
  onEquipSlot,
}) => {
  const { player, unlockedRewards } = gameState;
  const inst = getInstrumentConfig(player.instrument);
  const [activeTab, setActiveTab] = useState<'wardrobe' | 'stickers'>('wardrobe');
  const [activeSlot, setActiveSlot] = useState<WardrobeItemDef['slot']>('hat');

  const slots: { id: WardrobeItemDef['slot']; labelNb: string; emoji: string }[] = useMemo(
    () => [
      { id: 'hat', labelNb: 'Hatter', emoji: '🧙' },
      { id: 'scarf', labelNb: 'Skjerf', emoji: '🧣' },
      { id: 'accessory', labelNb: 'Tilbehør', emoji: '👓' },
      { id: 'instrument', labelNb: inst.pluralNb, emoji: '🎺' },
    ],
    [inst.pluralNb],
  );

  const wardrobeItems = useMemo(
    () => getWardrobeItemsForInstrument(player.instrument),
    [player.instrument],
  );

  const ownedWardrobeIds = new Set(
    unlockedRewards.filter((r) => r.type === 'wardrobe').map((r) => r.id),
  );
  const ownedStickerIds = new Set(
    unlockedRewards.filter((r) => r.type === 'sticker').map((r) => r.id),
  );

  const itemsInSlot = wardrobeItems.filter((i) => i.slot === activeSlot);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-3 pb-10 pt-2 sm:px-6">
      {/* Sub-navigation: Wardrobe vs Sticker Book */}
      <div className="flex justify-center gap-3">
        <button
          onClick={() => setActiveTab('wardrobe')}
          className={`magic-btn rounded-2xl border-2 px-6 py-3 text-base font-extrabold ${
            activeTab === 'wardrobe'
              ? 'border-amber-300 bg-amber-400/20 text-amber-100'
              : 'border-slate-700 bg-slate-900/75 text-slate-300'
          }`}
        >
          🧙 Ugle-garderobe
        </button>
        <button
          onClick={() => setActiveTab('stickers')}
          className={`magic-btn rounded-2xl border-2 px-6 py-3 text-base font-extrabold ${
            activeTab === 'stickers'
              ? 'border-amber-300 bg-amber-400/20 text-amber-100'
              : 'border-slate-700 bg-slate-900/75 text-slate-300'
          }`}
        >
          🏅 Klistremerkebok ({ownedStickerIds.size}/{STICKERS.length})
        </button>
      </div>

      {activeTab === 'wardrobe' ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Live Owl Preview */}
          <div className="enchanted-panel flex flex-col items-center justify-center rounded-3xl p-6 text-center md:col-span-5">
            <OwlMascot
              equipped={player.equippedItems}
              house={player.owlHouse}
              instrumentType={player.instrument}
              mood="happy"
              size="lg"
              className="animate-float"
            />
            <h3 className="mt-3 text-2xl font-extrabold text-amber-100">
              {player.displayName}s snøugle
            </h3>
            <span className="mt-1 rounded-full bg-indigo-900/80 border border-indigo-400/30 px-3 py-0.5 text-xs font-extrabold text-indigo-200">
              🎺 {inst.shortKeyNb}
            </span>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/20 px-4 py-1.5 text-lg font-extrabold text-yellow-300">
              <Coins className="h-5 w-5" />
              {player.coins} stjernemynter
            </div>
            <p className="mt-3 text-xs font-semibold text-slate-300">
              Tjen flere stjernemynter ved å spille nivåer, Smart repetisjon og konserter!
            </p>
          </div>

          {/* Shop & Equip Grid */}
          <div className="enchanted-panel rounded-3xl p-4 sm:p-5 md:col-span-7">
            <div className="mb-4 flex flex-wrap gap-2">
              {slots.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSlot(s.id)}
                  className={`magic-btn flex-1 rounded-xl border-2 px-3 py-2.5 text-sm font-extrabold ${
                    activeSlot === s.id
                      ? 'border-amber-300 bg-indigo-900 text-amber-100'
                      : 'border-slate-700 bg-slate-900/70 text-slate-300'
                  }`}
                >
                  {s.emoji} {s.labelNb}
                </button>
              ))}
            </div>

            {(activeSlot === 'hat' || activeSlot === 'accessory') && player.equippedItems[activeSlot] && (
              <button
                onClick={() => onEquipSlot(activeSlot, null)}
                className="mb-3 w-full rounded-xl border border-slate-700 bg-slate-900/60 py-2 text-xs font-bold text-slate-300 hover:bg-slate-800"
              >
                Ta av nåværende {activeSlot === 'hat' ? 'hatt' : 'tilbehør'}
              </button>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {itemsInSlot.map((item) => {
                const isOwned = item.cost === 0 || ownedWardrobeIds.has(item.id);
                const isEquipped = player.equippedItems[item.slot] === item.id;
                const canAfford = player.coins >= item.cost;

                return (
                  <div
                    key={item.id}
                    className={`flex flex-col justify-between rounded-2xl border-2 p-4 ${
                      isEquipped
                        ? 'border-emerald-400 bg-emerald-950/35'
                        : isOwned
                          ? 'border-amber-400/35 bg-slate-900/80'
                          : 'border-slate-700/80 bg-slate-950/75'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl">{item.emoji}</span>
                        {isEquipped && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/25 px-2.5 py-0.5 text-xs font-extrabold text-emerald-200">
                            <Check className="h-3.5 w-3.5" /> På!
                          </span>
                        )}
                      </div>
                      <h4 className="mt-2 text-base font-extrabold text-amber-50">{item.nameNb}</h4>
                      <p className="mt-0.5 text-xs font-semibold text-slate-300">{item.descriptionNb}</p>
                    </div>

                    <div className="mt-4">
                      {isOwned ? (
                        <button
                          onClick={() => {
                            unlockAudio();
                            playSparkleSuccess();
                            onEquipSlot(item.slot, item.id);
                          }}
                          disabled={isEquipped}
                          className={`magic-btn w-full rounded-xl py-2.5 text-sm font-extrabold ${
                            isEquipped
                              ? 'bg-emerald-500/20 text-emerald-200 cursor-default'
                              : 'bg-indigo-600 text-white hover:bg-indigo-500'
                          }`}
                        >
                          {isEquipped ? 'Valgt ✨' : 'Ta på uglen'}
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            if (!canAfford) return;
                            unlockAudio();
                            playSparkleSuccess();
                            onBuyAndEquip(item);
                          }}
                          disabled={!canAfford}
                          className={`magic-btn flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-extrabold ${
                            canAfford
                              ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950'
                              : 'bg-slate-800 text-slate-400 cursor-not-allowed'
                          }`}
                        >
                          <Coins className="h-4 w-4" />
                          Lås opp ({item.cost})
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* CATEGORIZED STICKER BOOK (25 STICKERS!) */
        <div className="flex flex-col gap-5">
          <div className="enchanted-panel flex flex-wrap items-center justify-between gap-3 rounded-3xl p-5">
            <div>
              <h3 className="text-2xl font-extrabold text-amber-100">
                🏅 Korps-klistremerkeboka
              </h3>
              <p className="text-sm font-semibold text-slate-300">
                Samle magiske merker fra Smart repetisjon, Lynrunder, Tryllebrygg og alle 10 verdener!
              </p>
            </div>
            <div className="rounded-2xl bg-amber-500/20 border border-amber-400/35 px-4 py-2 text-lg font-extrabold text-amber-200">
              {ownedStickerIds.size} / {STICKERS.length} opplåst
            </div>
          </div>

          {STICKER_CATEGORIES.map((cat) => {
            const catStickers = STICKERS.filter((s) => s.category === cat.id);
            const catOwned = catStickers.filter((s) => ownedStickerIds.has(s.id)).length;
            return (
              <div key={cat.id} className="enchanted-panel rounded-3xl p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-lg font-extrabold text-amber-200 sm:text-xl">
                    {cat.emoji} {cat.titleNb}
                  </h4>
                  <span className="rounded-full bg-slate-900/80 border border-amber-400/25 px-3 py-0.5 text-xs font-extrabold text-amber-300">
                    {catOwned} / {catStickers.length}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {catStickers.map((sticker) => {
                    const unlocked = ownedStickerIds.has(sticker.id);
                    return (
                      <div
                        key={sticker.id}
                        className={`flex flex-col items-center rounded-2xl border-2 p-4 text-center transition ${
                          unlocked
                            ? 'border-amber-300/60 bg-gradient-to-b from-indigo-900/90 to-slate-900 shadow-lg shadow-amber-500/10'
                            : 'border-slate-800 bg-slate-950/60 opacity-65'
                        }`}
                      >
                        <div className={`text-4xl ${unlocked ? '' : 'grayscale opacity-40'}`}>
                          {unlocked ? sticker.emoji : <Lock className="h-9 w-9 text-slate-600" />}
                        </div>
                        <h5 className="mt-2 text-sm font-extrabold text-amber-50">{sticker.nameNb}</h5>
                        <p className="mt-1 text-xs font-semibold text-slate-300">{sticker.descriptionNb}</p>
                        {unlocked && (
                          <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-extrabold text-amber-300">
                            <Sparkles className="h-3 w-3" /> Opplåst!
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
