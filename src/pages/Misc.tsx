import React, { useState, useEffect, useCallback } from 'react';
import {
  Typography, Switch, Button, Divider,
} from '@mui/material';
import styled from '@emotion/styled';
import fetchNui from '../utils/fetchNui';
import PageHeader from '../components/PageHeader';
import { Permissions, SelfStatus, ServerInfo } from '../types/common';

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
`;

const Label = styled(Typography)`
  font-size: 0.85rem;
  font-weight: 500;
` as typeof Typography;

const CoordBox = styled.div<{ isDark: boolean }>`
  margin: 0.4rem 1rem;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  background: ${({ isDark }) => (isDark ? '#1a1a1a' : '#f0f0f0')};
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  color: ${({ isDark }) => (isDark ? '#4caf50' : '#2e7d32')};
  line-height: 1.6;
`;

interface Coords {
  x: number;
  y: number;
  z: number;
  heading: number;
}

const MOCK_COORDS: Coords = { x: 441.3, y: -982.2, z: 30.6, heading: 180.0 };
const MOCK_SERVER: ServerInfo = {
  name: 'Dev Server', maxPlayers: 32, playerCount: 1, resourceName: 'npwd_Admin', version: '1.0.0',
};

const MiscPage: React.FC<Props> = ({ permissions, selfStatus, setSelfStatus, goBack, isDark }) => {
  const perms = permissions.misc || [];
  const [coords, setCoords] = useState<Coords | null>(null);
  const [showCoords, setShowCoords] = useState(false);
  const [serverInfo, setServerInfo] = useState<ServerInfo | null>(null);
  const [busy, setBusy] = useState(false);

  const refreshCoords = useCallback(async () => {
    const resp = await fetchNui<{ status: string; data: Coords }>(
      'npwd_admin:getCoords',
      {},
      { status: 'ok', data: MOCK_COORDS },
    );
    if (resp.status === 'ok') setCoords(resp.data || null);
  }, []);

  const loadServerInfo = useCallback(async () => {
    const resp = await fetchNui<{ status: string; data: ServerInfo }>(
      'npwd_admin:getServerInfo',
      {},
      { status: 'ok', data: MOCK_SERVER },
    );
    if (resp.status === 'ok') setServerInfo(resp.data || null);
  }, []);

  useEffect(() => {
    if (perms.includes('coords')) refreshCoords();
    if (perms.includes('serverinfo')) loadServerInfo();
  }, [perms, refreshCoords, loadServerInfo]);

  const toggleNoclip = async () => {
    const newVal = !selfStatus.noclip;
    setBusy(true);
    try {
      const resp = await fetchNui<{ status: string; state?: SelfStatus }>(
        'npwd_admin:toggleSelf',
        { key: 'noclip', value: newVal },
        { status: 'ok', state: { ...selfStatus, noclip: newVal } },
      );
      if (resp.status === 'ok' && resp.state) setSelfStatus(resp.state);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader title="Misc" onBack={goBack} isDark={isDark} />
      <Scrollable>
        {perms.includes('noclip') && (
          <>
            <SectionTitle>Noclip</SectionTitle>
            <Row isDark={isDark}>
              <div>
                <Label>Noclip</Label>
                <Typography sx={{ fontSize: '0.68rem', color: '#888' }}>
                  W/S = forward/back · A/D = strafe · Space = up · Ctrl = down · Shift = fast
                </Typography>
              </div>
              <Switch
                checked={selfStatus.noclip}
                onChange={toggleNoclip}
                disabled={busy}
                size="small"
                sx={{ '& .MuiSwitch-thumb': { background: selfStatus.noclip ? '#b71c1c' : undefined } }}
              />
            </Row>
          </>
        )}

        {perms.includes('coords') && (
          <>
            <Divider sx={{ my: 0.5, borderColor: isDark ? '#2a2a2a' : '#eee' }} />
            <SectionTitle>Coordinates</SectionTitle>
            <Row isDark={isDark}>
              <Label>Show Coordinates</Label>
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <Switch
                  checked={showCoords}
                  onChange={(e) => {
                    setShowCoords(e.target.checked);
                    if (e.target.checked) refreshCoords();
                  }}
                  size="small"
                  sx={{ '& .MuiSwitch-thumb': { background: showCoords ? '#b71c1c' : undefined } }}
                />
                {showCoords && (
                  <Button size="small" variant="text" sx={{ color: '#b71c1c', fontSize: '0.7rem' }} onClick={refreshCoords}>
                    Refresh
                  </Button>
                )}
              </div>
            </Row>
            {showCoords && coords && (
              <CoordBox isDark={isDark}>
                X: {coords.x.toFixed(4)}{'\n'}
                Y: {coords.y.toFixed(4)}{'\n'}
                Z: {coords.z.toFixed(4)}{'\n'}
                H: {coords.heading.toFixed(2)}°
              </CoordBox>
            )}
          </>
        )}

        {perms.includes('serverinfo') && serverInfo && (
          <>
            <Divider sx={{ my: 0.5, borderColor: isDark ? '#2a2a2a' : '#eee' }} />
            <SectionTitle>Server Info</SectionTitle>
            <CoordBox isDark={isDark}>
              Server:   {serverInfo.name}{'\n'}
              Players:  {serverInfo.playerCount} / {serverInfo.maxPlayers}{'\n'}
              Resource: {serverInfo.resourceName} v{serverInfo.version}
            </CoordBox>
          </>
        )}
      </Scrollable>
    </>
  );
};

export default MiscPage;
