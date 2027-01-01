import React, { useCallback, useEffect, useState } from 'react';
import {
  Typography, Button, TextField, Chip, Slider, Tabs, Tab,
  Dialog, DialogTitle, DialogContent, DialogActions,
} from '@mui/material';
import styled from '@emotion/styled';
import fetchNui from '../utils/fetchNui';
import PageHeader from '../components/PageHeader';
import { Permissions } from '../types/common';

interface Props {
  permissions: Permissions;
  goBack: () => void;
  isDark: boolean;
}

interface ClothingSlot {
  id: number;
  label: string;
  drawable: number;
  texture: number;
  drawableMax: number;
  textureMax: number;
  removable?: boolean;
}

interface ClothingState {
  components: ClothingSlot[];
  props: ClothingSlot[];
  hasFivemAppearance: boolean;
  appearanceResource?: string | null;
  persistNote?: string;
}

interface OutfitSlot {
  slot: number;
  name?: string | null;
  empty: boolean;
}

const Scrollable = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem 0;
`;

const SectionTitle = styled(Typography)`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b71c1c;
  padding: 0.5rem 1rem 0.15rem;
` as typeof Typography;

const SlotCard = styled.div<{ isDark: boolean; active?: boolean }>`
  margin: 0.35rem 0.75rem;
  padding: 0.55rem 0.7rem;
  border-radius: 10px;
  background: ${({ isDark, active }) => (active ? (isDark ? '#2a1515' : '#ffebee') : isDark ? '#1a1a1a' : '#f3f3f3')};
  border: 1px solid ${({ active, isDark }) => (active ? '#b71c1c' : isDark ? '#2a2a2a' : '#e0e0e0')};
`;

const COMMON_PEDS = [
  'mp_m_freemode_01', 'mp_f_freemode_01',
  's_m_y_cop_01', 's_f_y_cop_01',
  'a_m_y_business_01', 'a_f_y_business_01',
  'g_m_y_ballaorig_01', 'a_m_m_skater_01',
  'csb_chef', 'ig_chef', 'u_m_m_prolsec_01',
  's_m_m_doctor_01', 's_f_m_paramedic_01',
];

const MOCK_CLOTHING: ClothingState = {
  components: [
    { id: 11, label: 'Tops', drawable: 15, texture: 0, drawableMax: 80, textureMax: 5 },
    { id: 4, label: 'Legs', drawable: 21, texture: 0, drawableMax: 60, textureMax: 8 },
    { id: 6, label: 'Shoes', drawable: 34, texture: 0, drawableMax: 40, textureMax: 4 },
  ],
  props: [
    { id: 0, label: 'Hat', drawable: -1, texture: 0, drawableMax: 20, textureMax: 0, removable: true },
    { id: 1, label: 'Glasses', drawable: 5, texture: 0, drawableMax: 15, textureMax: 3, removable: true },
  ],
  hasFivemAppearance: true,
  persistNote: 'Outfits saved in KVP.',
};

const AppearancePage: React.FC<Props> = ({ permissions, goBack, isDark }) => {
  const perms = permissions.appearance || [];
  const [tab, setTab] = useState(0);
  const [model, setModel] = useState('');
  const [busy, setBusy] = useState(false);
  const [clothing, setClothing] = useState<ClothingState | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<{ kind: 'component' | 'prop'; id: number } | null>(null);
  const [outfits, setOutfits] = useState<OutfitSlot[]>([]);
  const [saveDialog, setSaveDialog] = useState<number | null>(null);
  const [saveName, setSaveName] = useState('');
  const [slotFilter, setSlotFilter] = useState('');

  const canPed = perms.includes('ped');
  const canClothing = perms.includes('clothing');
  const canOutfits = perms.includes('outfits');

  const loadClothing = useCallback(async () => {
    if (!canClothing) return;
    setBusy(true);
    try {
      const resp = await fetchNui<{ status: string; data: ClothingState }>(
        'npwd_admin:getClothingState',
        {},
        { status: 'ok', data: MOCK_CLOTHING },
      );
      if (resp.status === 'ok') setClothing(resp.data);
    } finally {
      setBusy(false);
    }
  }, [canClothing]);

  const loadOutfits = useCallback(async () => {
    if (!canOutfits) return;
    const resp = await fetchNui<{ status: string; data: { slots: OutfitSlot[] } }>(
      'npwd_admin:getOutfits',
      {},
      {
        status: 'ok',
        data: {
          slots: Array.from({ length: 8 }, (_, i) => ({
            slot: i + 1,
            empty: i > 0,
            name: i === 0 ? 'Casual' : null,
          })),
        },
      },
    );
    if (resp.status === 'ok') setOutfits(resp.data?.slots || []);
  }, [canOutfits]);

  useEffect(() => {
    if (tab === 1) loadClothing();
    if (tab === 2) loadOutfits();
  }, [tab, loadClothing, loadOutfits]);

  const setPedModel = async (m: string) => {
    const target = m.trim() || model.trim();
    if (!target) return;
    setBusy(true);
    try {
      await fetchNui('npwd_admin:setPedModel', { model: target }, { status: 'ok' });
    } finally {
      setBusy(false);
    }
  };

  const updateComponent = async (id: number, drawable: number, texture: number) => {
    setBusy(true);
    try {
      const resp = await fetchNui<{ status: string; data: ClothingSlot }>(
        'npwd_admin:setClothingComponent',
        { id, drawable, texture },
        {
          status: 'ok',
          data: {
            id,
            label: '',
            drawable,
            texture,
            drawableMax: clothing?.components.find((c) => c.id === id)?.drawableMax || 0,
            textureMax: Math.max(0, 4),
          },
        },
      );
      if (resp.status === 'ok' && clothing) {
        setClothing({
          ...clothing,
          components: clothing.components.map((c) =>
            c.id === id
              ? {
                  ...c,
                  drawable: resp.data.drawable,
                  texture: resp.data.texture,
                  drawableMax: resp.data.drawableMax,
                  textureMax: resp.data.textureMax,
                }
              : c,
          ),
        });
      }
    } finally {
      setBusy(false);
    }
  };

  const updateProp = async (id: number, drawable: number, texture: number, remove = false) => {
    setBusy(true);
    try {
      const resp = await fetchNui<{ status: string; data: ClothingSlot }>(
        'npwd_admin:setClothingProp',
        { id, drawable, texture, remove },
        {
          status: 'ok',
          data: {
            id,
            label: '',
            drawable: remove ? -1 : drawable,
            texture: remove ? 0 : texture,
            drawableMax: clothing?.props.find((p) => p.id === id)?.drawableMax || 0,
            textureMax: remove ? 0 : 3,
            removable: true,
          },
        },
      );
      if (resp.status === 'ok' && clothing) {
        setClothing({
          ...clothing,
          props: clothing.props.map((p) =>
            p.id === id
              ? {
                  ...p,
                  drawable: resp.data.drawable,
                  texture: resp.data.texture,
                  drawableMax: resp.data.drawableMax,
                  textureMax: resp.data.textureMax,
                }
              : p,
          ),
        });
      }
    } finally {
      setBusy(false);
    }
  };

  const openFullEditor = async () => {
    setBusy(true);
    try {
      await fetchNui('npwd_admin:openFivemAppearance', {}, { status: 'ok' });
    } finally {
      setBusy(false);
    }
  };

  const saveOutfit = async () => {
    if (saveDialog == null) return;
    setBusy(true);
    try {
      await fetchNui('npwd_admin:saveOutfit', { slot: saveDialog, name: saveName }, { status: 'ok' });
      await loadOutfits();
    } finally {
      setBusy(false);
      setSaveDialog(null);
      setSaveName('');
    }
  };

  const loadOutfit = async (slot: number) => {
    setBusy(true);
    try {
      await fetchNui('npwd_admin:loadOutfit', { slot }, { status: 'ok' });
      if (canClothing) await loadClothing();
    } finally {
      setBusy(false);
    }
  };

  const deleteOutfit = async (slot: number) => {
    setBusy(true);
    try {
      await fetchNui('npwd_admin:deleteOutfit', { slot }, { status: 'ok' });
      await loadOutfits();
    } finally {
      setBusy(false);
    }
  };

  const activeSlot =
    selectedSlot && clothing
      ? selectedSlot.kind === 'component'
        ? clothing.components.find((c) => c.id === selectedSlot.id)
        : clothing.props.find((p) => p.id === selectedSlot.id)
      : null;

  const filteredComponents =
    clothing?.components.filter((c) =>
      !slotFilter.trim()
        ? true
        : c.label.toLowerCase().includes(slotFilter.toLowerCase()) || String(c.id).includes(slotFilter),
    ) || [];

  const filteredProps =
    clothing?.props.filter((p) =>
      !slotFilter.trim()
        ? true
        : p.label.toLowerCase().includes(slotFilter.toLowerCase()) || String(p.id).includes(slotFilter),
    ) || [];

  const tabs: { label: string; show: boolean }[] = [
    { label: 'Ped', show: canPed },
    { label: 'Clothing', show: canClothing },
    { label: 'Outfits', show: canOutfits },
  ];
  const visibleTabs = tabs.filter((t) => t.show);
  const currentLabel = visibleTabs[tab]?.label;

  if (!canPed && !canClothing && !canOutfits) {
    return (
      <>
        <PageHeader title="Appearance" onBack={goBack} isDark={isDark} />
        <Typography sx={{ textAlign: 'center', opacity: 0.5, mt: 3 }}>No permission</Typography>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Appearance" onBack={goBack} isDark={isDark} />
      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        variant="fullWidth"
        textColor="inherit"
        TabIndicatorProps={{ style: { background: '#b71c1c' } }}
        sx={{ borderBottom: `1px solid ${isDark ? '#2a2a2a' : '#eee'}`, minHeight: 36 }}
      >
        {visibleTabs.map((t) => (
          <Tab key={t.label} label={t.label} sx={{ minHeight: 36, fontSize: '0.75rem' }} />
        ))}
      </Tabs>

      <Scrollable>
        {currentLabel === 'Ped' && canPed && (
          <>
            <SectionTitle>Ped Model</SectionTitle>
            <div style={{ padding: '0.5rem 1rem 0.25rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <TextField
                size="small"
                fullWidth
                label="Model name"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') setPedModel(model); }}
                placeholder="e.g. mp_m_freemode_01"
                InputProps={{ sx: { color: isDark ? '#f5f5f5' : '#111' } }}
                InputLabelProps={{ sx: { color: isDark ? '#aaa' : '#555' } }}
                sx={{ mb: 0.5 }}
              />
              <Button fullWidth variant="contained" color="error" size="small" disabled={busy || !model.trim()} onClick={() => setPedModel(model)}>
                Apply Model
              </Button>
            </div>
            <SectionTitle>Quick Select</SectionTitle>
            <div style={{ padding: '0.25rem 1rem 0.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              {COMMON_PEDS.map((p) => (
                <Chip
                  key={p}
                  label={p}
                  size="small"
                  disabled={busy}
                  onClick={() => setPedModel(p)}
                  sx={{
                    cursor: 'pointer',
                    fontSize: '0.65rem',
                    background: isDark ? '#2a2a2a' : '#e0e0e0',
                    color: isDark ? '#f5f5f5' : '#111',
                    '&:hover': { background: '#b71c1c', color: '#fff' },
                  }}
                />
              ))}
            </div>
          </>
        )}

        {currentLabel === 'Clothing' && canClothing && (
          <>
            {clothing?.hasFivemAppearance && (
              <div style={{ padding: '0.5rem 1rem 0.25rem' }}>
                <Button fullWidth variant="outlined" color="error" size="small" disabled={busy} onClick={openFullEditor}>
                  Open {clothing.appearanceResource || 'fivem-appearance'} editor
                </Button>
              </div>
            )}
            <div style={{ padding: '0.5rem 1rem 0.25rem' }}>
              <TextField
                size="small"
                fullWidth
                label="Filter slots"
                value={slotFilter}
                onChange={(e) => setSlotFilter(e.target.value)}
                InputProps={{ sx: { color: isDark ? '#f5f5f5' : '#111' } }}
                InputLabelProps={{ sx: { color: isDark ? '#aaa' : '#555' } }}
              />
            </div>

            <SectionTitle>Components (0–11)</SectionTitle>
            {filteredComponents.map((c) => (
              <SlotCard
                key={`c-${c.id}`}
                isDark={isDark}
                active={selectedSlot?.kind === 'component' && selectedSlot.id === c.id}
                onClick={() => setSelectedSlot({ kind: 'component', id: c.id })}
              >
                <Typography sx={{ fontSize: '0.8rem', fontWeight: 600 }}>
                  {c.label} <span style={{ opacity: 0.5 }}>#{c.id}</span>
                </Typography>
                <Typography sx={{ fontSize: '0.7rem', color: '#888' }}>
                  Drawable {c.drawable}/{c.drawableMax} · Texture {c.texture}/{c.textureMax}
                </Typography>
              </SlotCard>
            ))}

            <SectionTitle>Props</SectionTitle>
            {filteredProps.map((p) => (
              <SlotCard
                key={`p-${p.id}`}
                isDark={isDark}
                active={selectedSlot?.kind === 'prop' && selectedSlot.id === p.id}
                onClick={() => setSelectedSlot({ kind: 'prop', id: p.id })}
              >
                <Typography sx={{ fontSize: '0.8rem', fontWeight: 600 }}>
                  {p.label} <span style={{ opacity: 0.5 }}>#{p.id}</span>
                </Typography>
                <Typography sx={{ fontSize: '0.7rem', color: '#888' }}>
                  {p.drawable < 0 ? 'Removed' : `Drawable ${p.drawable}/${p.drawableMax} · Texture ${p.texture}/${p.textureMax}`}
                </Typography>
              </SlotCard>
            ))}

            {activeSlot && selectedSlot && (
              <div style={{ padding: '0.5rem 1rem 1rem', borderTop: `1px solid ${isDark ? '#2a2a2a' : '#eee'}`, marginTop: '0.5rem' }}>
                <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, mb: 0.5 }}>
                  Edit {activeSlot.label}
                </Typography>
                <Typography sx={{ fontSize: '0.7rem', color: '#aaa' }}>Drawable</Typography>
                <Slider
                  value={Math.max(selectedSlot.kind === 'prop' ? -1 : 0, activeSlot.drawable)}
                  min={selectedSlot.kind === 'prop' ? -1 : 0}
                  max={Math.max(0, activeSlot.drawableMax)}
                  step={1}
                  valueLabelDisplay="auto"
                  disabled={busy}
                  onChange={(_, v) => {
                    const drawable = v as number;
                    if (selectedSlot.kind === 'component') {
                      updateComponent(selectedSlot.id, drawable, 0);
                    } else if (drawable < 0) {
                      updateProp(selectedSlot.id, -1, 0, true);
                    } else {
                      updateProp(selectedSlot.id, drawable, 0);
                    }
                  }}
                  sx={{ color: '#b71c1c', mb: 1 }}
                />
                {activeSlot.drawable >= 0 && (
                  <>
                    <Typography sx={{ fontSize: '0.7rem', color: '#aaa' }}>Texture</Typography>
                    <Slider
                      value={activeSlot.texture}
                      min={0}
                      max={Math.max(0, activeSlot.textureMax)}
                      step={1}
                      valueLabelDisplay="auto"
                      disabled={busy || activeSlot.textureMax <= 0}
                      onChange={(_, v) => {
                        const texture = v as number;
                        if (selectedSlot.kind === 'component') {
                          updateComponent(selectedSlot.id, activeSlot.drawable, texture);
                        } else {
                          updateProp(selectedSlot.id, activeSlot.drawable, texture);
                        }
                      }}
                      sx={{ color: '#b71c1c' }}
                    />
                  </>
                )}
                {selectedSlot.kind === 'prop' && (
                  <Button
                    fullWidth
                    size="small"
                    variant="outlined"
                    disabled={busy}
                    onClick={() => updateProp(selectedSlot.id, -1, 0, true)}
                    sx={{ mt: 0.5, color: '#888' }}
                  >
                    Remove Prop
                  </Button>
                )}
                <Typography sx={{ fontSize: '0.65rem', color: '#888', mt: 0.75 }}>
                  Changes preview live on your ped.
                </Typography>
              </div>
            )}

            {clothing?.persistNote && (
              <Typography sx={{ fontSize: '0.68rem', color: '#888', px: 1, pb: 1 }}>
                {clothing.persistNote}
              </Typography>
            )}
          </>
        )}

        {currentLabel === 'Outfits' && canOutfits && (
          <>
            <SectionTitle>Saved Outfits (KVP)</SectionTitle>
            {outfits.map((o) => (
              <SlotCard key={o.slot} isDark={isDark}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <div>
                    <Typography sx={{ fontSize: '0.82rem', fontWeight: 600 }}>
                      Slot {o.slot}{o.name ? ` — ${o.name}` : ''}
                    </Typography>
                    <Typography sx={{ fontSize: '0.68rem', color: '#888' }}>
                      {o.empty ? 'Empty' : 'Saved'}
                    </Typography>
                  </div>
                  <div style={{ display: 'flex', gap: '0.25rem' }}>
                    <Button size="small" variant="outlined" color="error" disabled={busy} onClick={() => { setSaveDialog(o.slot); setSaveName(o.name || ''); }} sx={{ fontSize: '0.65rem' }}>
                      Save
                    </Button>
                    <Button size="small" variant="contained" color="error" disabled={busy || o.empty} onClick={() => loadOutfit(o.slot)} sx={{ fontSize: '0.65rem' }}>
                      Load
                    </Button>
                    <Button size="small" disabled={busy || o.empty} onClick={() => deleteOutfit(o.slot)} sx={{ fontSize: '0.65rem', color: '#888', minWidth: 32 }}>
                      ✕
                    </Button>
                  </div>
                </div>
              </SlotCard>
            ))}
            <Typography sx={{ fontSize: '0.68rem', color: '#888', px: 1, pb: 1 }}>
              Persistence: resource KVP. ND_Core has no dedicated appearance column in the openlewa schema; fivem-appearance sync is best-effort when present.
            </Typography>
          </>
        )}
      </Scrollable>

      <Dialog
        open={saveDialog != null}
        onClose={() => setSaveDialog(null)}
        PaperProps={{ sx: { background: isDark ? '#1e1e1e' : '#fff', color: isDark ? '#f5f5f5' : '#111', minWidth: 260 } }}
      >
        <DialogTitle sx={{ fontSize: '0.9rem', fontWeight: 700 }}>Save Outfit Slot {saveDialog}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            size="small"
            label="Name"
            value={saveName}
            onChange={(e) => setSaveName(e.target.value)}
            InputProps={{ sx: { color: isDark ? '#f5f5f5' : '#111' } }}
            InputLabelProps={{ sx: { color: isDark ? '#aaa' : '#555' } }}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSaveDialog(null)} sx={{ color: '#888' }}>Cancel</Button>
          <Button onClick={saveOutfit} variant="contained" color="error" size="small" disabled={busy}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AppearancePage;
