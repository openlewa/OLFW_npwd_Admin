import React, { useState } from 'react';
import { Typography, Switch, Button, Slider, Divider } from '@mui/material';
import styled from '@emotion/styled';
import fetchNui from '../utils/fetchNui';
import PageHeader from '../components/PageHeader';
import { Permissions, SelfStatus } from '../types/common';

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

const Label = styled(Typography)`
  font-size: 0.85rem;
  font-weight: 500;
` as typeof Typography;

const SectionTitle = styled(Typography)<{ isDark?: boolean }>`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b71c1c;
  padding: 0.5rem 1rem 0.15rem;
` as typeof Typography;

const ActionBtn = styled(Button)`
  min-width: 80px;
  font-size: 0.75rem;
` as typeof Button;

interface ToggleEntry {
  key: keyof SelfStatus;
  label: string;
  perm: string;
}

const TOGGLES: ToggleEntry[] = [
  { key: 'godMode',   label: 'God Mode',          perm: 'godmode' },
  { key: 'invisible', label: 'Invisible',          perm: 'invisible' },
  { key: 'stamina',   label: 'Unlimited Stamina',  perm: 'stamina' },
  { key: 'noRagdoll', label: 'No Ragdoll',         perm: 'noragdoll' },
];

const PlayerOptions: React.FC<Props> = ({ permissions, selfStatus, setSelfStatus, goBack, isDark }) => {
  const perms = permissions.player_options || [];
  const [wanted, setWanted] = useState(0);
  const [busy, setBusy] = useState(false);

  const toggle = async (key: keyof SelfStatus) => {
    const newVal = !selfStatus[key];
    setBusy(true);
    try {
      const resp = await fetchNui<{ status: string; state?: SelfStatus }>(
        'npwd_admin:toggleSelf',
        { key, value: newVal },
        { status: 'ok', state: { ...selfStatus, [key]: newVal } },
      );
      if (resp.status === 'ok' && resp.state) setSelfStatus(resp.state);
    } finally {
      setBusy(false);
    }
  };

  const selfAction = async (action: string) => {
    setBusy(true);
    try {
      await fetchNui('npwd_admin:selfAction', { action }, { status: 'ok' });
    } finally {
      setBusy(false);
    }
  };

  const applyWanted = async () => {
    setBusy(true);
    try {
      await fetchNui('npwd_admin:setWanted', { level: wanted }, { status: 'ok' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader title="Player Options" onBack={goBack} isDark={isDark} />
      <Scrollable>
        <SectionTitle>Toggles</SectionTitle>
        {TOGGLES.map(({ key, label, perm }) => {
          const has = perms.includes(perm);
          return (
            <Row key={key} isDark={isDark}>
              <Label style={{ opacity: has ? 1 : 0.4 }}>{label}</Label>
              <Switch
                checked={selfStatus[key] as boolean}
                onChange={() => has && toggle(key)}
                disabled={!has || busy}
                size="small"
                sx={{ '& .MuiSwitch-thumb': { background: selfStatus[key] ? '#b71c1c' : undefined } }}
              />
            </Row>
          );
        })}

        <Divider sx={{ my: 0.5, borderColor: '#2a2a2a' }} />
        <SectionTitle>Actions</SectionTitle>

        {perms.includes('heal') && (
          <>
            <Row isDark={isDark}>
              <Label>Heal &amp; Full Armor</Label>
              <ActionBtn variant="outlined" color="error" size="small" disabled={busy} onClick={() => selfAction('heal')}>
                Apply
              </ActionBtn>
            </Row>
            <Row isDark={isDark}>
              <Label>Full Armor</Label>
              <ActionBtn variant="outlined" color="error" size="small" disabled={busy} onClick={() => selfAction('armor')}>
                Apply
              </ActionBtn>
            </Row>
            <Row isDark={isDark}>
              <Label>Clear Blood / Wetness</Label>
              <ActionBtn variant="outlined" color="error" size="small" disabled={busy} onClick={() => selfAction('clearblood')}>
                Clear
              </ActionBtn>
            </Row>
          </>
        )}

        {perms.includes('wanted') && (
          <>
            <Divider sx={{ my: 0.5, borderColor: '#2a2a2a' }} />
            <SectionTitle>Wanted Level</SectionTitle>
            <div style={{ padding: '0.5rem 1.25rem 0.25rem' }}>
              <Slider
                value={wanted}
                onChange={(_, v) => setWanted(v as number)}
                min={0}
                max={5}
                step={1}
                marks
                valueLabelDisplay="auto"
                sx={{ color: '#b71c1c' }}
              />
            </div>
            <Row isDark={isDark}>
              <Label>Set Wanted Level ({wanted} ★)</Label>
              <ActionBtn variant="outlined" color="error" size="small" disabled={busy} onClick={applyWanted}>
                Set
              </ActionBtn>
            </Row>
            <Row isDark={isDark}>
              <Label>Clear Wanted</Label>
              <ActionBtn variant="outlined" color="error" size="small" disabled={busy} onClick={() => selfAction('clearwanted')}>
                Clear
              </ActionBtn>
            </Row>
          </>
        )}
      </Scrollable>
    </>
  );
};

export default PlayerOptions;
