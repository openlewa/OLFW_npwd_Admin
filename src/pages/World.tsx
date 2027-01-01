import React, { useState, useEffect, useCallback } from 'react';
import {
  Typography, Button, Slider, Switch,
  Select, MenuItem, FormControl, InputLabel,
  Divider,
} from '@mui/material';
import styled from '@emotion/styled';
import fetchNui from '../utils/fetchNui';
import PageHeader from '../components/PageHeader';
import { Permissions, WorldState } from '../types/common';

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

const WEATHER_OPTIONS = [
  'EXTRASUNNY', 'CLEAR', 'CLOUDS', 'SMOG', 'FOGGY', 'OVERCAST',
  'RAIN', 'THUNDER', 'CLEARING', 'NEUTRAL', 'SNOW', 'BLIZZARD',
  'SNOWLIGHT', 'XMAS', 'HALLOWEEN',
];

const WEATHER_ICONS: Record<string, string> = {
  EXTRASUNNY: '☀️', CLEAR: '🌤', CLOUDS: '⛅', SMOG: '🌫', FOGGY: '🌫',
  OVERCAST: '☁️', RAIN: '🌧', THUNDER: '⛈', CLEARING: '🌦', NEUTRAL: '🌡',
  SNOW: '❄️', BLIZZARD: '🌨', SNOWLIGHT: '❄️', XMAS: '🎄', HALLOWEEN: '🎃',
};

const MOCK_WORLD: WorldState = { hour: 12, minute: 0, frozen: false, weather: 'EXTRASUNNY', blackout: false };

const WorldPage: React.FC<Props> = ({ permissions, goBack, isDark }) => {
  const perms = permissions.world || [];
  const [world, setWorld] = useState<WorldState>(MOCK_WORLD);
  const [hour, setHour] = useState(12);
  const [minute, setMinute] = useState(0);
  const [freezeTime, setFreezeTime] = useState(false);
  const [weather, setWeather] = useState('EXTRASUNNY');
  const [busy, setBusy] = useState(false);

  const loadWorld = useCallback(async () => {
    const resp = await fetchNui<{ status: string; data: WorldState }>(
      'npwd_admin:getWorldState',
      {},
      { status: 'ok', data: MOCK_WORLD },
    );
    if (resp.status === 'ok' && resp.data) {
      setWorld(resp.data);
      setHour(resp.data.hour);
      setMinute(resp.data.minute);
      setFreezeTime(resp.data.frozen);
      setWeather(resp.data.weather || 'EXTRASUNNY');
    }
  }, []);

  useEffect(() => { loadWorld(); }, [loadWorld]);

  const applyTime = async () => {
    setBusy(true);
    try {
      await fetchNui('npwd_admin:setTime', { hour, minute, freeze: freezeTime }, { status: 'ok' });
    } finally {
      setBusy(false);
    }
  };

  const applyWeather = async (w: string) => {
    setWeather(w);
    setBusy(true);
    try {
      await fetchNui('npwd_admin:setWeather', { weather: w }, { status: 'ok' });
    } finally {
      setBusy(false);
    }
  };

  const toggleBlackout = async () => {
    const next = !world.blackout;
    setWorld({ ...world, blackout: next });
    setBusy(true);
    try {
      await fetchNui('npwd_admin:setBlackout', { enabled: next }, { status: 'ok' });
    } finally {
      setBusy(false);
    }
  };

  const hourLabel = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

  return (
    <>
      <PageHeader title="World" onBack={goBack} isDark={isDark} />
      <Scrollable>
        {perms.includes('time') && (
          <>
            <SectionTitle>Time — {hourLabel}</SectionTitle>
            <div style={{ padding: '0.5rem 1.25rem 0.25rem' }}>
              <Typography sx={{ fontSize: '0.72rem', color: '#aaa', mb: 0.25 }}>Hour (0–23)</Typography>
              <Slider value={hour} onChange={(_, v) => setHour(v as number)} min={0} max={23} step={1} marks valueLabelDisplay="auto" sx={{ color: '#b71c1c', mb: 0.5 }} />
              <Typography sx={{ fontSize: '0.72rem', color: '#aaa', mb: 0.25 }}>Minute (0–59)</Typography>
              <Slider value={minute} onChange={(_, v) => setMinute(v as number)} min={0} max={59} step={1} valueLabelDisplay="auto" sx={{ color: '#b71c1c' }} />
            </div>

            {perms.includes('freeze_time') && (
              <Row isDark={isDark}>
                <Label>Freeze Time</Label>
                <Switch
                  checked={freezeTime}
                  onChange={(e) => setFreezeTime(e.target.checked)}
                  size="small"
                  sx={{ '& .MuiSwitch-thumb': { background: freezeTime ? '#b71c1c' : undefined } }}
                />
              </Row>
            )}

            <div style={{ padding: '0.25rem 1rem 0.5rem' }}>
              <Button fullWidth variant="outlined" color="error" size="small" disabled={busy} onClick={applyTime}>
                Apply Time
              </Button>
            </div>

            {/* Quick time presets */}
            <div style={{ padding: '0.25rem 1rem 0.5rem', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {[['Dawn', 6, 0], ['Noon', 12, 0], ['Sunset', 18, 0], ['Night', 22, 0], ['Midnight', 0, 0]].map(([label, h, m]) => (
                <Button
                  key={label as string}
                  size="small"
                  variant="text"
                  sx={{ fontSize: '0.7rem', color: '#b71c1c', px: 0.75 }}
                  disabled={busy}
                  onClick={() => { setHour(h as number); setMinute(m as number); }}
                >
                  {label as string}
                </Button>
              ))}
            </div>
          </>
        )}

        {perms.includes('weather') && (
          <>
            <Divider sx={{ my: 0.5, borderColor: isDark ? '#2a2a2a' : '#eee' }} />
            <SectionTitle>Weather — {WEATHER_ICONS[weather] || ''} {weather}</SectionTitle>
            <div style={{ padding: '0.25rem 1rem 0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              {WEATHER_OPTIONS.map((w) => (
                <Button
                  key={w}
                  size="small"
                  variant={weather === w ? 'contained' : 'outlined'}
                  color="error"
                  disabled={busy}
                  onClick={() => applyWeather(w)}
                  sx={{ fontSize: '0.65rem', px: 0.75, py: 0.25, minWidth: 0 }}
                >
                  {WEATHER_ICONS[w] || ''} {w.toLowerCase()}
                </Button>
              ))}
            </div>
          </>
        )}

        {perms.includes('blackout') && (
          <>
            <Divider sx={{ my: 0.5, borderColor: isDark ? '#2a2a2a' : '#eee' }} />
            <Row isDark={isDark}>
              <Label>Blackout Mode</Label>
              <Switch
                checked={world.blackout}
                onChange={toggleBlackout}
                disabled={busy}
                size="small"
                sx={{ '& .MuiSwitch-thumb': { background: world.blackout ? '#b71c1c' : undefined } }}
              />
            </Row>
          </>
        )}
      </Scrollable>
    </>
  );
};

export default WorldPage;
