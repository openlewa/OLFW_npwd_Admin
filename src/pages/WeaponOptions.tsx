import React, { useState } from 'react';
import {
  Typography, Button, Chip, TextField,
  Dialog, DialogTitle, DialogContent, DialogActions, Slider,
  Accordion, AccordionSummary, AccordionDetails,
} from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import styled from '@emotion/styled';
import fetchNui from '../utils/fetchNui';
import PageHeader from '../components/PageHeader';
import { Permissions } from '../types/common';

interface Props {
  permissions: Permissions;
  goBack: () => void;
  isDark: boolean;
}

interface WeaponEntry {
  name: string;
  hash: string;
}

const WEAPON_CATEGORIES: Record<string, WeaponEntry[]> = {
  Pistols: [
    { name: 'Pistol', hash: 'WEAPON_PISTOL' },
    { name: 'Pistol MkII', hash: 'WEAPON_PISTOL_MK2' },
    { name: 'Combat Pistol', hash: 'WEAPON_COMBATPISTOL' },
    { name: 'Heavy Pistol', hash: 'WEAPON_HEAVYPISTOL' },
    { name: 'Vintage Pistol', hash: 'WEAPON_VINTAGEPISTOL' },
    { name: 'SNS Pistol', hash: 'WEAPON_SNSPISTOL' },
    { name: 'Pistol .50', hash: 'WEAPON_PISTOL50' },
  ],
  SMGs: [
    { name: 'Micro SMG', hash: 'WEAPON_MICROSMG' },
    { name: 'SMG', hash: 'WEAPON_SMG' },
    { name: 'SMG MkII', hash: 'WEAPON_SMG_MK2' },
    { name: 'Assault SMG', hash: 'WEAPON_ASSAULTSMG' },
    { name: 'Combat PDW', hash: 'WEAPON_COMBATPDW' },
    { name: 'Machine Pistol', hash: 'WEAPON_MACHINEPISTOL' },
  ],
  Rifles: [
    { name: 'Assault Rifle', hash: 'WEAPON_ASSAULTRIFLE' },
    { name: 'Assault Rifle MkII', hash: 'WEAPON_ASSAULTRIFLE_MK2' },
    { name: 'Carbine Rifle', hash: 'WEAPON_CARBINERIFLE' },
    { name: 'Carbine Rifle MkII', hash: 'WEAPON_CARBINERIFLE_MK2' },
    { name: 'Advanced Rifle', hash: 'WEAPON_ADVANCEDRIFLE' },
    { name: 'Special Carbine', hash: 'WEAPON_SPECIALCARBINE' },
    { name: 'Bullpup Rifle', hash: 'WEAPON_BULLPUPRIFLE' },
    { name: 'Compact Rifle', hash: 'WEAPON_COMPACTRIFLE' },
  ],
  Shotguns: [
    { name: 'Pump Shotgun', hash: 'WEAPON_PUMPSHOTGUN' },
    { name: 'Pump Shotgun MkII', hash: 'WEAPON_PUMPSHOTGUN_MK2' },
    { name: 'Sawed-Off Shotgun', hash: 'WEAPON_SAWNOFFSHOTGUN' },
    { name: 'Assault Shotgun', hash: 'WEAPON_ASSAULTSHOTGUN' },
    { name: 'Bullpup Shotgun', hash: 'WEAPON_BULLPUPSHOTGUN' },
    { name: 'Heavy Shotgun', hash: 'WEAPON_HEAVYSHOTGUN' },
  ],
  Snipers: [
    { name: 'Sniper Rifle', hash: 'WEAPON_SNIPERRIFLE' },
    { name: 'Heavy Sniper', hash: 'WEAPON_HEAVYSNIPER' },
    { name: 'Heavy Sniper MkII', hash: 'WEAPON_HEAVYSNIPER_MK2' },
    { name: 'Marksman Rifle', hash: 'WEAPON_MARKSMANRIFLE' },
  ],
  Heavy: [
    { name: 'RPG', hash: 'WEAPON_RPG' },
    { name: 'Grenade Launcher', hash: 'WEAPON_GRENADELAUNCHER' },
    { name: 'Minigun', hash: 'WEAPON_MINIGUN' },
    { name: 'Compact Grenade Launcher', hash: 'WEAPON_COMPACTLAUNCHER' },
    { name: 'Railgun', hash: 'WEAPON_RAILGUN' },
  ],
  Throwables: [
    { name: 'Grenade', hash: 'WEAPON_GRENADE' },
    { name: 'Sticky Bomb', hash: 'WEAPON_STICKYBOMB' },
    { name: 'Proximity Mine', hash: 'WEAPON_PROXMINE' },
    { name: 'Smoke Grenade', hash: 'WEAPON_SMOKEGRENADE' },
    { name: 'Molotov', hash: 'WEAPON_MOLOTOV' },
    { name: 'Flare', hash: 'WEAPON_FLARE' },
  ],
  Melee: [
    { name: 'Knife', hash: 'WEAPON_KNIFE' },
    { name: 'Crowbar', hash: 'WEAPON_CROWBAR' },
    { name: 'Nightstick', hash: 'WEAPON_NIGHTSTICK' },
    { name: 'Baseball Bat', hash: 'WEAPON_BASEBALLBAT' },
    { name: 'Hammer', hash: 'WEAPON_HAMMER' },
    { name: 'Switchblade', hash: 'WEAPON_SWITCHBLADE' },
    { name: 'Machete', hash: 'WEAPON_MACHETE' },
  ],
};

const Scrollable = styled.div`
  flex: 1;
  overflow-y: auto;
`;

const WeaponOptions: React.FC<Props> = ({ permissions, goBack, isDark }) => {
  const perms = permissions.weapon_options || [];
  const [busy, setBusy] = useState(false);
  const [ammoDialog, setAmmoDialog] = useState<string | null>(null);
  const [ammoCount, setAmmoCount] = useState(250);

  const canGive = perms.includes('give');
  const canRemove = perms.includes('remove');
  const canAmmo = perms.includes('ammo');

  const giveWeapon = async (hash: string) => {
    setBusy(true);
    try {
      await fetchNui('npwd_admin:giveWeapon', { weapon: hash, ammo: 250 }, { status: 'ok' });
    } finally {
      setBusy(false);
    }
  };

  const removeWeapon = async (hash: string) => {
    setBusy(true);
    try {
      await fetchNui('npwd_admin:removeWeapon', { weapon: hash }, { status: 'ok' });
    } finally {
      setBusy(false);
    }
  };

  const removeAll = async () => {
    setBusy(true);
    try {
      await fetchNui('npwd_admin:removeAllWeapons', {}, { status: 'ok' });
    } finally {
      setBusy(false);
    }
  };

  const applyAmmo = async () => {
    if (!ammoDialog) return;
    setBusy(true);
    try {
      await fetchNui('npwd_admin:setAmmo', { weapon: ammoDialog, ammo: ammoCount, clip: 30 }, { status: 'ok' });
    } finally {
      setBusy(false);
      setAmmoDialog(null);
    }
  };

  return (
    <>
      <PageHeader title="Weapon Options" onBack={goBack} isDark={isDark} />
      <Scrollable>
        {canRemove && (
          <div style={{ padding: '0.5rem 1rem 0.25rem' }}>
            <Button
              fullWidth
              variant="contained"
              color="error"
              size="small"
              disabled={busy}
              onClick={removeAll}
              sx={{ mb: 0.5 }}
            >
              Remove All Weapons
            </Button>
          </div>
        )}

        {Object.entries(WEAPON_CATEGORIES).map(([category, weapons]) => (
          <Accordion
            key={category}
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
              sx={{ minHeight: '40px', '& .MuiAccordionSummary-content': { my: '6px' } }}
            >
              <Typography sx={{ fontSize: '0.85rem', fontWeight: 600 }}>{category}</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ pt: 0, pb: 0.5, px: 1 }}>
              {weapons.map((w) => (
                <div
                  key={w.hash}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.2rem 0',
                    borderBottom: `1px solid ${isDark ? '#2a2a2a' : '#eee'}`,
                  }}
                >
                  <Typography sx={{ fontSize: '0.78rem' }}>{w.name}</Typography>
                  <div style={{ display: 'flex', gap: '0.2rem' }}>
                    {canGive && (
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        disabled={busy}
                        onClick={() => giveWeapon(w.hash)}
                        sx={{ minWidth: 40, fontSize: '0.65rem', px: 0.75 }}
                      >
                        Give
                      </Button>
                    )}
                    {canAmmo && (
                      <Button
                        size="small"
                        variant="outlined"
                        disabled={busy}
                        onClick={() => setAmmoDialog(w.hash)}
                        sx={{ minWidth: 40, fontSize: '0.65rem', px: 0.75, color: '#888' }}
                      >
                        Ammo
                      </Button>
                    )}
                    {canRemove && (
                      <Button
                        size="small"
                        disabled={busy}
                        onClick={() => removeWeapon(w.hash)}
                        sx={{ minWidth: 40, fontSize: '0.65rem', px: 0.75, color: '#555' }}
                      >
                        ✕
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </AccordionDetails>
          </Accordion>
        ))}
      </Scrollable>

      <Dialog
        open={!!ammoDialog}
        onClose={() => setAmmoDialog(null)}
        PaperProps={{ sx: { background: isDark ? '#1e1e1e' : '#fff', color: isDark ? '#f5f5f5' : '#111', minWidth: 260 } }}
      >
        <DialogTitle sx={{ fontSize: '0.9rem', fontWeight: 700 }}>Set Ammo</DialogTitle>
        <DialogContent>
          <Typography variant="caption" sx={{ color: '#aaa', display: 'block', mb: 1 }}>
            {ammoDialog}
          </Typography>
          <Slider
            value={ammoCount}
            onChange={(_, v) => setAmmoCount(v as number)}
            min={0}
            max={9999}
            step={50}
            valueLabelDisplay="auto"
            sx={{ color: '#b71c1c' }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAmmoDialog(null)} sx={{ color: '#888' }}>Cancel</Button>
          <Button onClick={applyAmmo} variant="contained" color="error" size="small">Set</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default WeaponOptions;
