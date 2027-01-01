import React, { useState, useEffect, useCallback } from 'react';
import {
  Typography, Button, TextField, Select, MenuItem,
  FormControl, InputLabel, Divider, Switch, Chip,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Slider, Tabs, Tab,
} from '@mui/material';
import styled from '@emotion/styled';
import fetchNui from '../utils/fetchNui';
import PageHeader from '../components/PageHeader';
import VehicleTuning from './VehicleTuning';
import { Permissions, SelfStatus, VehicleInfo } from '../types/common';

interface Props {
  permissions: Permissions;
  selfStatus: SelfStatus;
  setSelfStatus: (s: SelfStatus) => void;
  goBack: () => void;
  isDark: boolean;
}

const Scrollable = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem 0;
`;

const Row = styled.div<{ isDark: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 1rem;
  border-bottom: 1px solid ${({ isDark }) => (isDark ? '#2a2a2a' : '#eee')};
`;

const SectionTitle = styled(Typography)`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b71c1c;
  padding: 0.5rem 1rem 0.15rem;
` as typeof Typography;

const Label = styled(Typography)`
  font-size: 0.85rem;
  font-weight: 500;
` as typeof Typography;

const ActionBtn = styled(Button)`
  min-width: 72px;
  font-size: 0.75rem;
` as typeof Button;

const CATEGORIES: Record<string, string[]> = {
  Emergency: ['police', 'police2', 'police3', 'police4', 'ambulance', 'firetruk', 'fbi', 'fbi2', 'sheriff'],
  Sports: ['adder', 'zentorno', 't20', 'osiris', 'reaper', 'turismor', 'entityxf', 'vacca', 'cheetah', 'voltic'],
  Muscle: ['dominator', 'dominator2', 'gauntlet', 'sabregt', 'vigero', 'blade', 'buccaneer', 'dukes'],
  Sedans: ['buffalo', 'buffalo2', 'buffalo3', 'emperor', 'ingot', 'premier', 'schafter2', 'tailgater'],
  SUV: ['baller', 'baller2', 'cavalcade', 'cavalcade2', 'huntley', 'granger', 'patriot', 'rancherxl'],
  Motorcycles: ['bati', 'bati2', 'akuma', 'gargoyle', 'hexer', 'sanchez', 'sovereign', 'vindicator'],
  Military: ['rhino', 'lazer', 'hydra', 'barracks', 'insurgent', 'mesa3', 'technical', 'valkyrie'],
  Utility: ['trash', 'bulldozer', 'forklift', 'tractor', 'mower', 'handler', 'rigger'],
};

const VehicleOptions: React.FC<Props> = ({ permissions, selfStatus, setSelfStatus, goBack, isDark }) => {
  const perms = permissions.vehicle_options || [];
  const [tab, setTab] = useState(0);
  const [spawnModel, setSpawnModel] = useState('');
  const [spawnCategory, setSpawnCategory] = useState('Sports');
  const [vehInfo, setVehInfo] = useState<VehicleInfo>({ inVehicle: false });
  const [busy, setBusy] = useState(false);
  const [colorDialog, setColorDialog] = useState(false);
  const [primary, setPrimary] = useState(0);
  const [secondary, setSecondary] = useState(0);
  const [neonDialog, setNeonDialog] = useState(false);
  const [neonR, setNeonR] = useState(255);
  const [neonG, setNeonG] = useState(0);
  const [neonB, setNeonB] = useState(120);
  const [plateText, setPlateText] = useState('');

  const loadVehicleInfo = useCallback(async () => {
    const resp = await fetchNui<{ status: string; data: VehicleInfo }>(
      'npwd_admin:getVehicleInfo',
      {},
      { status: 'ok', data: { inVehicle: true, model: 'ADDER', liveryCount: 3, extras: [{ id: 1, enabled: true }, { id: 2, enabled: false }], plate: 'ADMIN00' } },
    );
    if (resp.status === 'ok') setVehInfo(resp.data || { inVehicle: false });
  }, []);

  useEffect(() => { loadVehicleInfo(); }, [loadVehicleInfo]);

  const spawnVehicle = async (model: string) => {
    if (!model.trim()) return;
    setBusy(true);
    try {
      await fetchNui('npwd_admin:spawnVehicle', { model: model.trim().toLowerCase() }, { status: 'ok' });
      setTimeout(loadVehicleInfo, 1500);
    } finally {
      setBusy(false);
    }
  };

  const vehicleAction = async (action: string, extra?: Record<string, unknown>) => {
    setBusy(true);
    try {
      await fetchNui('npwd_admin:vehicleAction', { action, ...extra }, { status: 'ok' });
      if (['repair', 'clean', 'plate'].includes(action)) setTimeout(loadVehicleInfo, 500);
    } finally {
      setBusy(false);
    }
  };

  const toggleVehGodMode = async () => {
    const newVal = !selfStatus.vehGodMode;
    const resp = await fetchNui<{ status: string; state?: SelfStatus }>(
      'npwd_admin:toggleSelf',
      { key: 'vehGodMode', value: newVal },
      { status: 'ok', state: { ...selfStatus, vehGodMode: newVal } },
    );
    if (resp.status === 'ok' && resp.state) setSelfStatus(resp.state);
  };

  const applyColor = () => {
    vehicleAction('color', { primary, secondary });
    setColorDialog(false);
  };

  const applyNeon = () => {
    vehicleAction('neon', { r: neonR, g: neonG, b: neonB });
    setNeonDialog(false);
  };

  const hasSpawn = perms.includes('spawn');
  const hasRepair = perms.includes('repair');
  const hasGodMode = perms.includes('godmode');
  const hasMods = perms.includes('mods');
  const hasTuning = perms.includes('tuning') || hasMods;
  const hasDelete = perms.includes('delete');

  return (
    <>
      <PageHeader title="Vehicle Options" onBack={goBack} isDark={isDark} />
      {hasTuning && (
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          variant="fullWidth"
          textColor="inherit"
          TabIndicatorProps={{ style: { background: '#b71c1c' } }}
          sx={{ borderBottom: `1px solid ${isDark ? '#2a2a2a' : '#eee'}`, minHeight: 36 }}
        >
          <Tab label="Basics" sx={{ minHeight: 36, fontSize: '0.75rem' }} />
          <Tab label="Tuning" sx={{ minHeight: 36, fontSize: '0.75rem' }} />
        </Tabs>
      )}
      <Scrollable>
        {tab === 1 && hasTuning ? (
          <VehicleTuning isDark={isDark} enabled={hasTuning} />
        ) : (
        <>
        {hasSpawn && (
          <>
            <SectionTitle>Spawn Vehicle</SectionTitle>
            <div style={{ padding: '0.5rem 1rem 0.25rem' }}>
              <FormControl fullWidth size="small" sx={{ mb: 1 }}>
                <InputLabel sx={{ color: isDark ? '#aaa' : '#555' }}>Category</InputLabel>
                <Select
                  value={spawnCategory}
                  label="Category"
                  onChange={(e) => setSpawnCategory(e.target.value)}
                  sx={{ color: isDark ? '#f5f5f5' : '#111' }}
                >
                  {Object.keys(CATEGORIES).map((c) => (
                    <MenuItem key={c} value={c}>{c}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.5rem' }}>
                {CATEGORIES[spawnCategory]?.map((m) => (
                  <Chip
                    key={m}
                    label={m}
                    size="small"
                    onClick={() => spawnVehicle(m)}
                    disabled={busy}
                    sx={{
                      cursor: 'pointer',
                      fontSize: '0.7rem',
                      background: isDark ? '#2a2a2a' : '#e0e0e0',
                      color: isDark ? '#f5f5f5' : '#111',
                      '&:hover': { background: '#b71c1c', color: '#fff' },
                    }}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <TextField
                  size="small"
                  fullWidth
                  label="Model name"
                  value={spawnModel}
                  onChange={(e) => setSpawnModel(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') spawnVehicle(spawnModel); }}
                  placeholder="e.g. adder"
                  InputProps={{ sx: { color: isDark ? '#f5f5f5' : '#111' } }}
                  InputLabelProps={{ sx: { color: isDark ? '#aaa' : '#555' } }}
                />
                <Button
                  variant="contained"
                  color="error"
                  size="small"
                  disabled={!spawnModel.trim() || busy}
                  onClick={() => spawnVehicle(spawnModel)}
                  sx={{ whiteSpace: 'nowrap' }}
                >
                  Spawn
                </Button>
              </div>
            </div>
          </>
        )}

        {(hasRepair || hasGodMode || hasMods || hasDelete) && (
          <>
            <Divider sx={{ my: 0.5, borderColor: isDark ? '#2a2a2a' : '#eee' }} />
            <SectionTitle>
              Current Vehicle {vehInfo.inVehicle ? `(${vehInfo.model || '?'})` : '(not in vehicle)'}
            </SectionTitle>

            {hasGodMode && (
              <Row isDark={isDark}>
                <Label>Vehicle God Mode</Label>
                <Switch
                  checked={selfStatus.vehGodMode}
                  onChange={toggleVehGodMode}
                  size="small"
                  disabled={busy}
                  sx={{ '& .MuiSwitch-thumb': { background: selfStatus.vehGodMode ? '#b71c1c' : undefined } }}
                />
              </Row>
            )}

            {hasRepair && (
              <>
                <Row isDark={isDark}>
                  <Label>Repair Vehicle</Label>
                  <ActionBtn variant="outlined" color="error" size="small" disabled={busy || !vehInfo.inVehicle} onClick={() => vehicleAction('repair')}>
                    Repair
                  </ActionBtn>
                </Row>
                <Row isDark={isDark}>
                  <Label>Clean Vehicle</Label>
                  <ActionBtn variant="outlined" color="error" size="small" disabled={busy || !vehInfo.inVehicle} onClick={() => vehicleAction('clean')}>
                    Clean
                  </ActionBtn>
                </Row>
                <Row isDark={isDark}>
                  <Label>Flip Upright</Label>
                  <ActionBtn variant="outlined" color="error" size="small" disabled={busy || !vehInfo.inVehicle} onClick={() => vehicleAction('flip')}>
                    Flip
                  </ActionBtn>
                </Row>
              </>
            )}

            {hasMods && (
              <>
                <Row isDark={isDark}>
                  <Label>Custom Colors</Label>
                  <ActionBtn variant="outlined" color="error" size="small" disabled={busy || !vehInfo.inVehicle} onClick={() => setColorDialog(true)}>
                    Colors
                  </ActionBtn>
                </Row>
                {vehInfo.liveryCount && vehInfo.liveryCount > 0 ? (
                  <Row isDark={isDark}>
                    <Label>Livery (0–{vehInfo.liveryCount - 1})</Label>
                    <div style={{ display: 'flex', gap: '0.25rem' }}>
                      {Array.from({ length: Math.min(vehInfo.liveryCount, 8) }, (_, i) => (
                        <Chip
                          key={i}
                          label={i}
                          size="small"
                          disabled={busy}
                          onClick={() => vehicleAction('livery', { livery: i })}
                          sx={{ cursor: 'pointer', fontSize: '0.65rem', minWidth: 28, background: isDark ? '#2a2a2a' : '#e0e0e0', color: isDark ? '#f5f5f5' : '#111', '&:hover': { background: '#b71c1c', color: '#fff' } }}
                        />
                      ))}
                    </div>
                  </Row>
                ) : null}
                <Row isDark={isDark}>
                  <Label>Neon Lights</Label>
                  <div style={{ display: 'flex', gap: '0.25rem' }}>
                    <ActionBtn variant="outlined" color="error" size="small" disabled={busy || !vehInfo.inVehicle} onClick={() => setNeonDialog(true)}>
                      Set
                    </ActionBtn>
                    <ActionBtn variant="outlined" size="small" disabled={busy || !vehInfo.inVehicle} onClick={() => vehicleAction('neon_off')} sx={{ color: '#888' }}>
                      Off
                    </ActionBtn>
                  </div>
                </Row>
                <Row isDark={isDark}>
                  <Label>License Plate</Label>
                  <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
                    <TextField
                      size="small"
                      value={plateText}
                      onChange={(e) => setPlateText(e.target.value.slice(0, 8).toUpperCase())}
                      placeholder={vehInfo.plate || 'PLATE'}
                      inputProps={{ maxLength: 8, style: { width: 72, fontSize: '0.75rem', color: isDark ? '#f5f5f5' : '#111' } }}
                    />
                    <ActionBtn variant="outlined" color="error" size="small" disabled={busy || !vehInfo.inVehicle || !plateText.trim()} onClick={() => vehicleAction('plate', { plate: plateText })}>
                      Set
                    </ActionBtn>
                  </div>
                </Row>
              </>
            )}

            {vehInfo.extras && vehInfo.extras.length > 0 && hasMods && (
              <>
                <SectionTitle>Extras</SectionTitle>
                <div style={{ padding: '0.25rem 1rem 0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                  {vehInfo.extras.map((ex) => (
                    <Chip
                      key={ex.id}
                      label={`Extra ${ex.id}${ex.enabled ? ' ✓' : ''}`}
                      size="small"
                      disabled={busy}
                      onClick={() => vehicleAction('extra', { extra: ex.id })}
                      sx={{
                        cursor: 'pointer',
                        fontSize: '0.7rem',
                        background: ex.enabled ? '#b71c1c' : isDark ? '#2a2a2a' : '#e0e0e0',
                        color: ex.enabled ? '#fff' : isDark ? '#f5f5f5' : '#111',
                      }}
                    />
                  ))}
                </div>
              </>
            )}

            {hasDelete && (
              <Row isDark={isDark}>
                <Label>Delete Vehicle</Label>
                <ActionBtn variant="contained" color="error" size="small" disabled={busy || !vehInfo.inVehicle} onClick={() => vehicleAction('delete')}>
                  Delete
                </ActionBtn>
              </Row>
            )}
          </>
        )}
        </>
        )}
      </Scrollable>

      {/* Color Dialog */}
      <Dialog open={colorDialog} onClose={() => setColorDialog(false)}
        PaperProps={{ sx: { background: isDark ? '#1e1e1e' : '#fff', color: isDark ? '#f5f5f5' : '#111', minWidth: 280 } }}>
        <DialogTitle sx={{ fontSize: '0.9rem', fontWeight: 700 }}>Vehicle Colors</DialogTitle>
        <DialogContent>
          <Typography variant="caption" sx={{ color: '#aaa' }}>Primary color (0–159)</Typography>
          <Slider value={primary} onChange={(_, v) => setPrimary(v as number)} min={0} max={159} valueLabelDisplay="auto" sx={{ color: '#b71c1c', mb: 1 }} />
          <Typography variant="caption" sx={{ color: '#aaa' }}>Secondary color (0–159)</Typography>
          <Slider value={secondary} onChange={(_, v) => setSecondary(v as number)} min={0} max={159} valueLabelDisplay="auto" sx={{ color: '#b71c1c' }} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setColorDialog(false)} sx={{ color: '#888' }}>Cancel</Button>
          <Button onClick={applyColor} variant="contained" color="error" size="small">Apply</Button>
        </DialogActions>
      </Dialog>

      {/* Neon Dialog */}
      <Dialog open={neonDialog} onClose={() => setNeonDialog(false)}
        PaperProps={{ sx: { background: isDark ? '#1e1e1e' : '#fff', color: isDark ? '#f5f5f5' : '#111', minWidth: 280 } }}>
        <DialogTitle sx={{ fontSize: '0.9rem', fontWeight: 700 }}>Neon Color (RGB)</DialogTitle>
        <DialogContent>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <div style={{ width: 36, height: 36, borderRadius: 6, background: `rgb(${neonR},${neonG},${neonB})`, border: '1px solid #444' }} />
            <Typography variant="caption" sx={{ color: '#aaa' }}>Preview</Typography>
          </div>
          {[['R', neonR, setNeonR], ['G', neonG, setNeonG], ['B', neonB, setNeonB]].map(([label, val, setter]) => (
            <div key={label as string} style={{ marginBottom: '0.5rem' }}>
              <Typography variant="caption" sx={{ color: '#aaa' }}>{label as string}</Typography>
              <Slider value={val as number} onChange={(_, v) => (setter as (n: number) => void)(v as number)} min={0} max={255} valueLabelDisplay="auto" sx={{ color: '#b71c1c' }} />
            </div>
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setNeonDialog(false)} sx={{ color: '#888' }}>Cancel</Button>
          <Button onClick={applyNeon} variant="contained" color="error" size="small">Apply</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default VehicleOptions;
