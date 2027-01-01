import React, { useEffect, useState, useCallback } from 'react';
import ReactDOM from 'react-dom';
import { Theme } from '@mui/material';
import { IPhoneSettings } from '@npwd/types';
import { i18n } from 'i18next';
import styled from '@emotion/styled';
import fetchNui from './utils/fetchNui';
import { Permissions, SelfStatus, Page } from './types/common';
import { isEnvBrowser } from './utils/misc';

import MainMenu from './pages/Main';
import OnlinePlayers from './pages/OnlinePlayers';
import PlayerOptions from './pages/PlayerOptions';
import VehicleOptions from './pages/VehicleOptions';
import WeaponOptions from './pages/WeaponOptions';
import TeleportPage from './pages/Teleport';
import WorldPage from './pages/World';
import AppearancePage from './pages/Appearance';
import MiscPage from './pages/Misc';

interface AppProps {
  theme: Theme;
  i18n: i18n;
  settings: IPhoneSettings;
}

const Container = styled.div<{ isDark: boolean }>`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 100vh;
  max-height: 100%;
  background: ${({ isDark }) => (isDark ? '#121212' : '#fafafa')};
  color: ${({ isDark }) => (isDark ? '#f5f5f5' : '#111')};
  font-family: 'Roboto', 'Segoe UI', sans-serif;
`;

const MOCK_PERMISSIONS: Permissions = {
  online_players: ['spectate', 'teleport', 'bring', 'kick', 'freeze', 'kill', 'summon', 'message'],
  player_options: ['godmode', 'invisible', 'stamina', 'noragdoll', 'wanted', 'heal'],
  vehicle_options: ['spawn', 'repair', 'godmode', 'mods', 'tuning', 'delete'],
  weapon_options: ['give', 'remove', 'ammo', 'attachments'],
  teleport: ['waypoint', 'coords', 'saved'],
  world: ['time', 'weather', 'blackout', 'freeze_time'],
  appearance: ['ped', 'clothing', 'outfits'],
  misc: ['noclip', 'coords', 'serverinfo'],
};

const MOCK_SELF_STATUS: SelfStatus = {
  godMode: false,
  invisible: false,
  stamina: false,
  noRagdoll: false,
  vehGodMode: false,
  noclip: false,
};

const App: React.FC<AppProps> = ({ theme, settings }) => {
  const isDark = settings?.theme?.value === 'dark' || !settings?.theme;
  const [permissions, setPermissions] = useState<Permissions>({});
  const [selfStatus, setSelfStatus] = useState<SelfStatus>(MOCK_SELF_STATUS);
  const [page, setPage] = useState<Page>('main');
  const [loading, setLoading] = useState(true);

  const loadInitialData = useCallback(async () => {
    setLoading(true);
    try {
      const permsResp = await fetchNui<{ status: string; data: Permissions }>(
        'npwd_admin:getPermissions',
        {},
        { status: 'ok', data: MOCK_PERMISSIONS },
      );
      if (permsResp.status === 'ok') setPermissions(permsResp.data || {});

      const statusResp = await fetchNui<{ status: string; data: SelfStatus }>(
        'npwd_admin:getSelfStatus',
        {},
        { status: 'ok', data: MOCK_SELF_STATUS },
      );
      if (statusResp.status === 'ok') setSelfStatus(statusResp.data || MOCK_SELF_STATUS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  const navigate = useCallback((p: Page) => setPage(p), []);
  const goBack = useCallback(() => setPage('main'), []);

  const pageProps = { permissions, selfStatus, setSelfStatus, goBack, isDark };

  const renderPage = () => {
    if (loading) {
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, opacity: 0.5 }}>
          Loading…
        </div>
      );
    }
    switch (page) {
      case 'online_players': return <OnlinePlayers {...pageProps} />;
      case 'player_options': return <PlayerOptions {...pageProps} />;
      case 'vehicle_options': return <VehicleOptions {...pageProps} />;
      case 'weapon_options': return <WeaponOptions {...pageProps} />;
      case 'teleport':       return <TeleportPage {...pageProps} />;
      case 'world':          return <WorldPage {...pageProps} />;
      case 'appearance':     return <AppearancePage {...pageProps} />;
      case 'misc':           return <MiscPage {...pageProps} />;
      default:               return <MainMenu permissions={permissions} navigate={navigate} isDark={isDark} />;
    }
  };

  return <Container isDark={isDark}>{renderPage()}</Container>;
};

// Dev mode: mount directly onto #root
if (isEnvBrowser()) {
  const rootEl = document.getElementById('root');
  if (rootEl) {
    ReactDOM.render(
      <App theme={{} as Theme} i18n={{} as i18n} settings={{ theme: { value: 'dark' } } as any} />,
      rootEl,
    );
  }
}

export default App;
