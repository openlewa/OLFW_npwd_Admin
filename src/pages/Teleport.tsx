import React, { useState, useEffect, useCallback } from 'react';
import {
  Typography, Button, TextField, List, ListItem,
  ListItemText, ListItemSecondaryAction, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions,
} from '@mui/material';
import { Delete, LocationOn } from '@mui/icons-material';
import styled from '@emotion/styled';
import fetchNui from '../utils/fetchNui';
import PageHeader from '../components/PageHeader';
import { Permissions, SavedLocation } from '../types/common';

interface Props {
  permissions: Permissions;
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

const MOCK_LOCATIONS: SavedLocation[] = [
  { id: '1', name: 'Police HQ', x: 441.3, y: -982.2, z: 30.6, heading: 0 },
];

const TeleportPage: React.FC<Props> = ({ permissions, goBack, isDark }) => {
  const perms = permissions.teleport || [];
  const [busy, setBusy] = useState(false);
  const [coordX, setCoordX] = useState('');
  const [coordY, setCoordY] = useState('');
  const [coordZ, setCoordZ] = useState('');
  const [savedLocs, setSavedLocs] = useState<SavedLocation[]>([]);
  const [saveDialog, setSaveDialog] = useState(false);
  const [saveName, setSaveName] = useState('');

  const loadSaved = useCallback(async () => {
    const resp = await fetchNui<{ status: string; data: SavedLocation[] }>(
      'npwd_admin:getSavedLocations',
      {},
      { status: 'ok', data: MOCK_LOCATIONS },
    );
    if (resp.status === 'ok') setSavedLocs(resp.data || []);
  }, []);

  useEffect(() => { if (perms.includes('saved')) loadSaved(); }, [perms, loadSaved]);

  const tpWaypoint = async () => {
    setBusy(true);
    try { await fetchNui('npwd_admin:teleportWaypoint', {}, { status: 'ok' }); }
    finally { setBusy(false); }
  };

  const tpCoords = async () => {
    setBusy(true);
    try { await fetchNui('npwd_admin:teleportCoords', { x: coordX, y: coordY, z: coordZ }, { status: 'ok' }); }
    finally { setBusy(false); }
  };

  const tpSaved = async (loc: SavedLocation) => {
    setBusy(true);
    try { await fetchNui('npwd_admin:teleportSaved', loc, { status: 'ok' }); }
    finally { setBusy(false); }
  };

  const saveLocation = async () => {
    setBusy(true);
    try {
      const resp = await fetchNui<{ status: string; data: SavedLocation[] }>(
        'npwd_admin:saveLocation',
        { name: saveName.trim() || 'Location' },
        { status: 'ok', data: MOCK_LOCATIONS },
      );
      if (resp.status === 'ok') setSavedLocs(resp.data || []);
    } finally {
      setBusy(false);
      setSaveDialog(false);
      setSaveName('');
    }
  };

  const deleteLocation = async (id: string) => {
    const resp = await fetchNui<{ status: string; data: SavedLocation[] }>(
      'npwd_admin:deleteLocation',
      { id },
      { status: 'ok', data: [] },
    );
    if (resp.status === 'ok') setSavedLocs(resp.data || []);
  };

  const coordsReady = coordX.trim() !== '' && coordY.trim() !== '' && coordZ.trim() !== '';

  return (
    <>
      <PageHeader title="Teleport" onBack={goBack} isDark={isDark} />
      <Scrollable>
        {perms.includes('waypoint') && (
          <>
            <SectionTitle>Waypoint</SectionTitle>
            <Row isDark={isDark}>
              <Label>Teleport to Waypoint</Label>
              <Button variant="outlined" color="error" size="small" disabled={busy} onClick={tpWaypoint}>
                Go
              </Button>
            </Row>
          </>
        )}

        {perms.includes('coords') && (
          <>
            <SectionTitle>Coordinates</SectionTitle>
            <div style={{ padding: '0.5rem 1rem 0.25rem', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {[['X', coordX, setCoordX], ['Y', coordY, setCoordY], ['Z', coordZ, setCoordZ]].map(([l, v, s]) => (
                <TextField
                  key={l as string}
                  size="small"
                  label={l as string}
                  value={v as string}
                  onChange={(e) => (s as (val: string) => void)(e.target.value)}
                  type="number"
                  sx={{ width: '80px' }}
                  InputProps={{ sx: { color: isDark ? '#f5f5f5' : '#111', fontSize: '0.8rem' } }}
                  InputLabelProps={{ sx: { color: isDark ? '#aaa' : '#555', fontSize: '0.8rem' } }}
                />
              ))}
              <Button
                variant="outlined"
                color="error"
                size="small"
                disabled={busy || !coordsReady}
                onClick={tpCoords}
                sx={{ alignSelf: 'center' }}
              >
                Go
              </Button>
            </div>
          </>
        )}

        {perms.includes('saved') && (
          <>
            <SectionTitle>Saved Locations</SectionTitle>
            <div style={{ padding: '0.25rem 1rem 0.5rem' }}>
              <Button
                fullWidth
                variant="outlined"
                color="error"
                size="small"
                disabled={busy}
                onClick={() => setSaveDialog(true)}
                sx={{ mb: 0.5 }}
              >
                Save Current Location
              </Button>
            </div>
            {savedLocs.length === 0 ? (
              <Typography sx={{ textAlign: 'center', opacity: 0.4, fontSize: '0.8rem', pb: 1 }}>
                No saved locations
              </Typography>
            ) : (
              <List dense disablePadding>
                {savedLocs.map((loc) => (
                  <ListItem
                    key={loc.id}
                    sx={{ borderBottom: `1px solid ${isDark ? '#2a2a2a' : '#eee'}`, pr: 8 }}
                  >
                    <LocationOn sx={{ color: '#b71c1c', mr: 1, fontSize: '1rem' }} />
                    <ListItemText
                      primary={<Typography sx={{ fontSize: '0.82rem', fontWeight: 600 }}>{loc.name}</Typography>}
                      secondary={
                        <Typography sx={{ fontSize: '0.68rem', color: '#888' }}>
                          {loc.x.toFixed(1)}, {loc.y.toFixed(1)}, {loc.z.toFixed(1)}
                        </Typography>
                      }
                    />
                    <ListItemSecondaryAction>
                      <Button size="small" variant="text" color="error" sx={{ minWidth: 36, fontSize: '0.7rem' }} disabled={busy} onClick={() => tpSaved(loc)}>
                        Go
                      </Button>
                      <IconButton size="small" onClick={() => deleteLocation(loc.id)} sx={{ color: '#555' }}>
                        <Delete fontSize="small" />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                ))}
              </List>
            )}
          </>
        )}
      </Scrollable>

      <Dialog
        open={saveDialog}
        onClose={() => setSaveDialog(false)}
        PaperProps={{ sx: { background: isDark ? '#1e1e1e' : '#fff', color: isDark ? '#f5f5f5' : '#111', minWidth: 260 } }}
      >
        <DialogTitle sx={{ fontSize: '0.9rem', fontWeight: 700 }}>Save Location</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            size="small"
            label="Name"
            value={saveName}
            onChange={(e) => setSaveName(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') saveLocation(); }}
            InputProps={{ sx: { color: isDark ? '#f5f5f5' : '#111' } }}
            InputLabelProps={{ sx: { color: isDark ? '#aaa' : '#555' } }}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSaveDialog(false)} sx={{ color: '#888' }}>Cancel</Button>
          <Button onClick={saveLocation} variant="contained" color="error" size="small" disabled={busy}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default TeleportPage;
