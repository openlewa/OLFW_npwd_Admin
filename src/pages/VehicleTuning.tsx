import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Typography, Button, TextField, Switch, Chip, Slider,
  Accordion, AccordionSummary, AccordionDetails, Select, MenuItem, FormControl, InputLabel,
} from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import styled from '@emotion/styled';
import fetchNui from '../utils/fetchNui';

interface Props {
  isDark: boolean;
  enabled: boolean;
}

interface ModOption {
  index: number;
  label: string;
}

interface VehicleMod {
  type: number;
  label: string;
  toggle: boolean;
  enabled: boolean;
  count: number;
  current: number;
  options: ModOption[];
}

interface TuningState {
  inVehicle: boolean;
  model?: string;
  mods?: VehicleMod[];
  wheelType?: number;
  wheelTypes?: { id: number; label: string }[];
  customTires?: boolean;
  windowTint?: number;
  windowTints?: { id: number; label: string }[];
  plateType?: number;
  plateTypes?: { id: number; label: string }[];
  xenonColor?: number;
  xenonColors?: { id: number; label: string }[];
  pearlescent?: number;
  wheelColor?: number;
  interiorColor?: number;
  dashboardColor?: number;
}

const SectionTitle = styled(Typography)`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b71c1c;
  padding: 0.5rem 1rem 0.15rem;
` as typeof Typography;

const Row = styled.div<{ isDark: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 1rem;
  border-bottom: 1px solid ${({ isDark }) => (isDark ? '#2a2a2a' : '#eee')};
  gap: 0.5rem;
`;

const PERFORMANCE_TYPES = new Set([11, 12, 13, 15, 16, 18]);
const VISUAL_TYPES = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 48]);

const MOCK_TUNING: TuningState = {
  inVehicle: true,
  model: 'ADDER',
  mods: [
    {
      type: 11, label: 'Engine', toggle: false, enabled: false, count: 4, current: 2,
      options: [{ index: -1, label: 'Stock' }, { index: 0, label: 'EMS 1' }, { index: 1, label: 'EMS 2' }, { index: 2, label: 'EMS 3' }, { index: 3, label: 'EMS 4' }],
    },
    {
      type: 18, label: 'Turbo', toggle: true, enabled: true, count: 0, current: -1, options: [],
    },
    {
      type: 0, label: 'Spoilers', toggle: false, enabled: false, count: 3, current: 0,
      options: [{ index: -1, label: 'Stock' }, { index: 0, label: 'Spoiler A' }, { index: 1, label: 'Spoiler B' }, { index: 2, label: 'Spoiler C' }],
    },
  ],
  wheelType: 0,
  wheelTypes: [{ id: 0, label: 'Sport' }, { id: 1, label: 'Muscle' }, { id: 7, label: 'High End' }],
  customTires: false,
  windowTint: 0,
  windowTints: [{ id: 0, label: 'None' }, { id: 1, label: 'Pure Black' }, { id: 2, label: 'Dark Smoke' }],
  plateType: 0,
  plateTypes: [{ id: 0, label: 'Blue on White 1' }, { id: 1, label: 'Yellow on Black' }],
  xenonColor: 0,
  xenonColors: [{ id: 0, label: 'White' }, { id: 8, label: 'Red' }],
  pearlescent: 0,
  wheelColor: 0,
  interiorColor: 0,
  dashboardColor: 0,
};

const VehicleTuning: React.FC<Props> = ({ isDark, enabled }) => {
  const [tuning, setTuning] = useState<TuningState | null>(null);
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState('');

  const loadTuning = useCallback(async () => {
    if (!enabled) return;
    setBusy(true);
    try {
      const resp = await fetchNui<{ status: string; data: TuningState }>(
        'npwd_admin:getVehicleTuning',
        {},
        { status: 'ok', data: MOCK_TUNING },
      );
      if (resp.status === 'ok') setTuning(resp.data);
    } finally {
      setBusy(false);
    }
  }, [enabled]);

  useEffect(() => {
    loadTuning();
  }, [loadTuning]);

  const filteredMods = useMemo(() => {
    const mods = tuning?.mods || [];
    const q = search.trim().toLowerCase();
    if (!q) return mods;
    return mods.filter((m) => m.label.toLowerCase().includes(q) || String(m.type).includes(q));
  }, [tuning, search]);

  const performanceMods = filteredMods.filter((m) => PERFORMANCE_TYPES.has(m.type));
  const visualMods = filteredMods.filter((m) => VISUAL_TYPES.has(m.type) || !PERFORMANCE_TYPES.has(m.type));

  const setMod = async (mod: VehicleMod, indexOrEnabled: number | boolean) => {
    setBusy(true);
    try {
      if (mod.toggle) {
        await fetchNui('npwd_admin:setVehicleMod', { type: mod.type, enabled: indexOrEnabled === true }, { status: 'ok' });
        if (tuning?.mods) {
          setTuning({
            ...tuning,
            mods: tuning.mods.map((m) => (m.type === mod.type ? { ...m, enabled: indexOrEnabled === true } : m)),
          });
        }
      } else {
        await fetchNui(
          'npwd_admin:setVehicleMod',
          { type: mod.type, index: indexOrEnabled as number, customTires: tuning?.customTires === true },
          { status: 'ok' },
        );
        if (tuning?.mods) {
          setTuning({
            ...tuning,
            mods: tuning.mods.map((m) => (m.type === mod.type ? { ...m, current: indexOrEnabled as number } : m)),
          });
        }
      }
    } finally {
      setBusy(false);
    }
  };

  const setExtra = async (action: string, value: number | boolean, extra?: Record<string, unknown>) => {
    setBusy(true);
    try {
      await fetchNui('npwd_admin:setVehicleExtraTuning', { action, value, ...extra }, { status: 'ok' });
      if (tuning) {
        if (action === 'windowTint') setTuning({ ...tuning, windowTint: value as number });
        if (action === 'plateType') setTuning({ ...tuning, plateType: value as number });
        if (action === 'xenonColor') setTuning({ ...tuning, xenonColor: value as number });
        if (action === 'customTires') setTuning({ ...tuning, customTires: value as boolean });
        if (action === 'pearlescent') setTuning({ ...tuning, pearlescent: value as number });
        if (action === 'wheelColor') setTuning({ ...tuning, wheelColor: value as number });
        if (action === 'interiorColor') setTuning({ ...tuning, interiorColor: value as number });
        if (action === 'dashboardColor') setTuning({ ...tuning, dashboardColor: value as number });
      }
    } finally {
      setBusy(false);
    }
  };

  const setWheelType = async (wheelType: number) => {
    setBusy(true);
    try {
      const resp = await fetchNui<{ status: string; data?: { mods: VehicleMod[]; wheelType: number } }>(
        'npwd_admin:setVehicleWheelType',
        { wheelType },
        { status: 'ok', data: { mods: tuning?.mods || [], wheelType } },
      );
      if (resp.status === 'ok' && tuning) {
        setTuning({
          ...tuning,
          wheelType: resp.data?.wheelType ?? wheelType,
          mods: resp.data?.mods || tuning.mods,
        });
      }
    } finally {
      setBusy(false);
    }
  };

  const applyPreset = async (preset: 'max' | 'reset') => {
    setBusy(true);
    try {
      const resp = await fetchNui<{ status: string; data?: { mods: VehicleMod[] } }>(
        'npwd_admin:vehicleTuningPreset',
        { preset },
        { status: 'ok', data: { mods: tuning?.mods || [] } },
      );
      if (resp.status === 'ok') await loadTuning();
      else if (resp.data?.mods && tuning) setTuning({ ...tuning, mods: resp.data.mods });
    } finally {
      setBusy(false);
    }
  };

  const renderModList = (mods: VehicleMod[]) =>
    mods.map((mod) => (
      <Accordion
        key={mod.type}
        disableGutters
        sx={{
          background: isDark ? '#1a1a1a' : '#f5f5f5',
          color: isDark ? '#f5f5f5' : '#111',
          '&::before': { display: 'none' },
          borderBottom: `1px solid ${isDark ? '#2a2a2a' : '#ddd'}`,
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMore sx={{ color: isDark ? '#aaa' : '#555', fontSize: '1rem' }} />}
          sx={{ minHeight: 40, '& .MuiAccordionSummary-content': { my: '6px' } }}
        >
          <Typography sx={{ fontSize: '0.8rem', fontWeight: 600 }}>
            {mod.label}
            <span style={{ opacity: 0.45, marginLeft: 6 }}>#{mod.type}</span>
          </Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ pt: 0, pb: 0.75, px: 1 }}>
          {mod.toggle ? (
            <Row isDark={isDark}>
              <Typography sx={{ fontSize: '0.8rem' }}>Enabled</Typography>
              <Switch
                size="small"
                checked={mod.enabled}
                disabled={busy}
                onChange={(e) => setMod(mod, e.target.checked)}
                sx={{ '& .MuiSwitch-thumb': { background: mod.enabled ? '#b71c1c' : undefined } }}
              />
            </Row>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              {mod.options.map((opt) => (
                <Chip
                  key={`${mod.type}-${opt.index}`}
                  label={opt.label}
                  size="small"
                  disabled={busy}
                  onClick={() => setMod(mod, opt.index)}
                  sx={{
                    cursor: 'pointer',
                    fontSize: '0.65rem',
                    maxWidth: '100%',
                    background: mod.current === opt.index ? '#b71c1c' : isDark ? '#2a2a2a' : '#e0e0e0',
                    color: mod.current === opt.index ? '#fff' : isDark ? '#f5f5f5' : '#111',
                  }}
                />
              ))}
            </div>
          )}
        </AccordionDetails>
      </Accordion>
    ));

  if (!enabled) {
    return <Typography sx={{ textAlign: 'center', opacity: 0.5, mt: 3 }}>No tuning permission</Typography>;
  }

  if (!tuning?.inVehicle) {
    return (
      <div style={{ padding: '1rem' }}>
        <Typography sx={{ textAlign: 'center', opacity: 0.5, mb: 1 }}>Sit in a vehicle to tune</Typography>
        <Button fullWidth variant="outlined" color="error" size="small" disabled={busy} onClick={loadTuning}>
          Refresh
        </Button>
      </div>
    );
  }

  return (
    <div>
      <SectionTitle>Presets — {tuning.model || 'Vehicle'}</SectionTitle>
      <div style={{ padding: '0.35rem 1rem', display: 'flex', gap: '0.4rem' }}>
        <Button fullWidth variant="contained" color="error" size="small" disabled={busy} onClick={() => applyPreset('max')}>
          Max Performance
        </Button>
        <Button fullWidth variant="outlined" size="small" disabled={busy} onClick={() => applyPreset('reset')} sx={{ color: '#888' }}>
          Reset
        </Button>
      </div>
      <div style={{ padding: '0.25rem 1rem 0.5rem' }}>
        <TextField
          size="small"
          fullWidth
          label="Search mods"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{ sx: { color: isDark ? '#f5f5f5' : '#111' } }}
          InputLabelProps={{ sx: { color: isDark ? '#aaa' : '#555' } }}
        />
      </div>

      <SectionTitle>Performance</SectionTitle>
      {renderModList(performanceMods)}

      <SectionTitle>Wheels / Glass / Plate</SectionTitle>
      <div style={{ padding: '0.35rem 1rem' }}>
        <FormControl fullWidth size="small" sx={{ mb: 1 }}>
          <InputLabel sx={{ color: isDark ? '#aaa' : '#555' }}>Wheel Type</InputLabel>
          <Select
            value={tuning.wheelType ?? 0}
            label="Wheel Type"
            onChange={(e) => setWheelType(Number(e.target.value))}
            sx={{ color: isDark ? '#f5f5f5' : '#111' }}
          >
            {(tuning.wheelTypes || []).map((w) => (
              <MenuItem key={w.id} value={w.id}>{w.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <Row isDark={isDark}>
          <Typography sx={{ fontSize: '0.8rem' }}>Custom Tires</Typography>
          <Switch
            size="small"
            checked={tuning.customTires === true}
            disabled={busy}
            onChange={(e) => setExtra('customTires', e.target.checked)}
            sx={{ '& .MuiSwitch-thumb': { background: tuning.customTires ? '#b71c1c' : undefined } }}
          />
        </Row>
        <FormControl fullWidth size="small" sx={{ mb: 1, mt: 1 }}>
          <InputLabel sx={{ color: isDark ? '#aaa' : '#555' }}>Window Tint</InputLabel>
          <Select
            value={tuning.windowTint ?? 0}
            label="Window Tint"
            onChange={(e) => setExtra('windowTint', Number(e.target.value))}
            sx={{ color: isDark ? '#f5f5f5' : '#111' }}
          >
            {(tuning.windowTints || []).map((w) => (
              <MenuItem key={w.id} value={w.id}>{w.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl fullWidth size="small" sx={{ mb: 1 }}>
          <InputLabel sx={{ color: isDark ? '#aaa' : '#555' }}>Plate Type</InputLabel>
          <Select
            value={tuning.plateType ?? 0}
            label="Plate Type"
            onChange={(e) => setExtra('plateType', Number(e.target.value))}
            sx={{ color: isDark ? '#f5f5f5' : '#111' }}
          >
            {(tuning.plateTypes || []).map((p) => (
              <MenuItem key={p.id} value={p.id}>{p.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl fullWidth size="small" sx={{ mb: 1 }}>
          <InputLabel sx={{ color: isDark ? '#aaa' : '#555' }}>Xenon Color</InputLabel>
          <Select
            value={tuning.xenonColor ?? 0}
            label="Xenon Color"
            onChange={(e) => setExtra('xenonColor', Number(e.target.value))}
            sx={{ color: isDark ? '#f5f5f5' : '#111' }}
          >
            {(tuning.xenonColors || []).map((x) => (
              <MenuItem key={x.id} value={x.id}>{x.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

      <SectionTitle>Colors (0–159)</SectionTitle>
      <div style={{ padding: '0.25rem 1.1rem 0.5rem' }}>
        {[
          ['Pearlescent', tuning.pearlescent ?? 0, 'pearlescent'],
          ['Wheel Color', tuning.wheelColor ?? 0, 'wheelColor'],
          ['Interior', tuning.interiorColor ?? 0, 'interiorColor'],
          ['Dashboard', tuning.dashboardColor ?? 0, 'dashboardColor'],
        ].map(([label, value, action]) => (
          <div key={action as string} style={{ marginBottom: '0.55rem' }}>
            <Typography sx={{ fontSize: '0.7rem', color: '#aaa' }}>{label as string}: {value as number}</Typography>
            <Slider
              value={value as number}
              min={0}
              max={159}
              step={1}
              disabled={busy}
              valueLabelDisplay="auto"
              onChangeCommitted={(_, v) => setExtra(action as string, v as number)}
              sx={{ color: '#b71c1c' }}
            />
          </div>
        ))}
      </div>

      <SectionTitle>Visual / Benny&apos;s</SectionTitle>
      {renderModList(visualMods)}

      <div style={{ padding: '0.5rem 1rem 1rem' }}>
        <Button fullWidth variant="outlined" color="error" size="small" disabled={busy} onClick={loadTuning}>
          Refresh Tuning
        </Button>
      </div>
    </div>
  );
};

export default VehicleTuning;
