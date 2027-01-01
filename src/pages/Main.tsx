import React from 'react';
import { Typography } from '@mui/material';
import {
  People,
  Person,
  DirectionsCar,
  GpsFixed,
  Public,
  MiscellaneousServices,
  Security,
  Colorize,
} from '@mui/icons-material';
import styled from '@emotion/styled';
import { Permissions, Page } from '../types/common';

interface Props {
  permissions: Permissions;
  navigate: (page: Page) => void;
  isDark: boolean;
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow-y: auto;
`;

const TitleBar = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1rem 0.5rem;
  border-bottom: 1px solid #b71c1c44;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  padding: 0.75rem;
`;

const Tile = styled.button<{ isDark: boolean; disabled?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 1.1rem 0.5rem;
  border-radius: 12px;
  border: none;
  cursor: ${({ disabled }) => (disabled ? 'default' : 'pointer')};
  opacity: ${({ disabled }) => (disabled ? 0.35 : 1)};
  background: ${({ isDark }) => (isDark ? '#1e1e1e' : '#f0f0f0')};
  color: ${({ isDark }) => (isDark ? '#f5f5f5' : '#222')};
  transition: background 0.15s;
  &:hover {
    background: ${({ isDark, disabled }) =>
      disabled ? (isDark ? '#1e1e1e' : '#f0f0f0') : isDark ? '#2a2a2a' : '#e0e0e0'};
  }
  &:active {
    background: ${({ isDark }) => (isDark ? '#333' : '#d0d0d0')};
  }
`;

interface MenuEntry {
  page: Page;
  label: string;
  icon: React.ReactElement;
  permKey: keyof Permissions;
}

const MENU_ENTRIES: MenuEntry[] = [
  { page: 'online_players',  label: 'Online Players',   icon: <People />,                    permKey: 'online_players' },
  { page: 'player_options',  label: 'Player Options',   icon: <Person />,                    permKey: 'player_options' },
  { page: 'vehicle_options', label: 'Vehicle Options',  icon: <DirectionsCar />,              permKey: 'vehicle_options' },
  { page: 'weapon_options',  label: 'Weapon Options',   icon: <Security />,                  permKey: 'weapon_options' },
  { page: 'teleport',        label: 'Teleport',         icon: <GpsFixed />,                  permKey: 'teleport' },
  { page: 'world',           label: 'World',            icon: <Public />,                    permKey: 'world' },
  { page: 'appearance',      label: 'Appearance',       icon: <Colorize />,                  permKey: 'appearance' },
  { page: 'misc',            label: 'Misc',             icon: <MiscellaneousServices />,      permKey: 'misc' },
];

const Main: React.FC<Props> = ({ permissions, navigate, isDark }) => (
  <Wrapper>
    <TitleBar>
      <Security sx={{ color: '#b71c1c', fontSize: '1.3rem' }} />
      <Typography variant="h6" fontWeight={700} sx={{ fontSize: '1rem', color: '#b71c1c' }}>
        Admin Panel
      </Typography>
    </TitleBar>
    <Grid>
      {MENU_ENTRIES.map(({ page, label, icon, permKey }) => {
        const hasPerm = permissions[permKey] !== undefined;
        return (
          <Tile
            key={page}
            isDark={isDark}
            disabled={!hasPerm}
            onClick={() => hasPerm && navigate(page)}
          >
            {React.cloneElement(icon, { sx: { fontSize: '1.8rem', color: hasPerm ? '#b71c1c' : undefined } })}
            <Typography variant="caption" fontWeight={600} sx={{ textAlign: 'center', fontSize: '0.75rem' }}>
              {label}
            </Typography>
          </Tile>
        );
      })}
    </Grid>
  </Wrapper>
);

export default Main;
