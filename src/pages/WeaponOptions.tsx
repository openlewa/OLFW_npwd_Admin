import React, { useState, useMemo } from 'react';
import {
  Typography, Button, TextField,
  Dialog, DialogTitle, DialogContent, DialogActions, Slider,
  Accordion, AccordionSummary, AccordionDetails, Switch, Chip,
  Tabs, Tab,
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

interface WeaponComponent {
  hash: string;
  label: string;
  type: string;
  equipped: boolean;
}

interface TintEntry {
  id: number;
  label: string;
}

interface AttachmentState {
  weapon: string | null;
  components: WeaponComponent[];
  tint: number;
  tints: TintEntry[];
  isMk2: boolean;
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
  padding: 0.35rem 1rem;
  border-bottom: 1px solid ${({ isDark }) => (isDark ? '#2a2a2a' : '#eee')};
  gap: 0.5rem;
`;

const MOCK_ATTACHMENTS: AttachmentState = {
  weapon: 'WEAPON_PISTOL',
  components: [
    { hash: 'COMPONENT_PISTOL_CLIP_02', label: 'Extended Clip', type: 'Magazine', equipped: false },
    { hash: 'COMPONENT_AT_PI_FLSH', label: 'Flashlight', type: 'Flashlight', equipped: true },
    { hash: 'COMPONENT_AT_PI_SUPP_02', label: 'Suppressor', type: 'Suppressor', equipped: false },
  ],
  tint: 0,
  tints: [
    { id: 0, label: 'Default / Black' },
    { id: 2, label: 'Gold' },
    { id: 3, label: 'Pink' },
  ],
  isMk2: false,
};

const WeaponOptions: React.FC<Props> = ({ permissions, goBack, isDark }) => {
  const perms = permissions.weapon_options || [];
  const [tab, setTab] = useState(0);
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState('');
  const [ammoDialog, setAmmoDialog] = useState<string | null>(null);
  const [ammoCount, setAmmoCount] = useState(250);
  const [attachments, setAttachments] = useState<AttachmentState | null>(null);
  const [attachSearch, setAttachSearch] = useState('');
  const [selectedWeapon, setSelectedWeapon] = useState<string>('');

  const canGive = perms.includes('give');
  const canRemove = perms.includes('remove');
  const canAmmo = perms.includes('ammo');
  const canAttach = perms.includes('attachments');

  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return WEAPON_CATEGORIES;
    const out: Record<string, WeaponEntry[]> = {};
    Object.entries(WEAPON_CATEGORIES).forEach(([cat, weapons]) => {
      const rows = weapons.filter((w) => w.name.toLowerCase().includes(q) || w.hash.toLowerCase().includes(q));
      if (rows.length) out[cat] = rows;
    });
    return out;
  }, [search]);

  const groupedComponents = useMemo(() => {
    if (!attachments) return {} as Record<string, WeaponComponent[]>;
    const q = attachSearch.trim().toLowerCase();
    const groups: Record<string, WeaponComponent[]> = {};
    attachments.components.forEach((c) => {
      if (q && !c.label.toLowerCase().includes(q) && !c.type.toLowerCase().includes(q)) return;
      if (!groups[c.type]) groups[c.type] = [];
      groups[c.type].push(c);
    });
    return groups;
  }, [attachments, attachSearch]);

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

  const loadAttachments = async (weapon?: string) => {
    setBusy(true);
    try {
      const resp = await fetchNui<{ status: string; data: AttachmentState }>(
        'npwd_admin:getWeaponAttachments',
        { weapon: weapon || selectedWeapon || undefined },
        { status: 'ok', data: { ...MOCK_ATTACHMENTS, weapon: weapon || MOCK_ATTACHMENTS.weapon } },
      );
      if (resp.status === 'ok') {
        setAttachments(resp.data);
        if (resp.data?.weapon) setSelectedWeapon(resp.data.weapon);
      }
    } finally {
      setBusy(false);
    }
  };

  const toggleComponent = async (comp: WeaponComponent) => {
    if (!attachments?.weapon) return;
    setBusy(true);
    try {
      const resp = await fetchNui<{ status: string; equipped?: boolean }>(
        'npwd_admin:setWeaponComponent',
        { weapon: attachments.weapon, component: comp.hash, enable: !comp.equipped },
        { status: 'ok', equipped: !comp.equipped },
      );
      if (resp.status === 'ok') {
        setAttachments({
          ...attachments,
          components: attachments.components.map((c) =>
            c.hash === comp.hash ? { ...c, equipped: resp.equipped === true } : c,
          ),
        });
      }
    } finally {
      setBusy(false);
    }
  };

  const setTint = async (tint: number) => {
    if (!attachments?.weapon) return;
    setBusy(true);
    try {
      await fetchNui('npwd_admin:setWeaponTint', { weapon: attachments.weapon, tint }, { status: 'ok' });
      setAttachments({ ...attachments, tint });
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader title="Weapon Options" onBack={goBack} isDark={isDark} />
      {(canAttach || canGive) && (
        <Tabs
          value={tab}
          onChange={(_, v) => {
            setTab(v);
            if (v === 1 && canAttach) loadAttachments();
          }}
          variant="fullWidth"
          textColor="inherit"
          TabIndicatorProps={{ style: { background: '#b71c1c' } }}
          sx={{ borderBottom: `1px solid ${isDark ? '#2a2a2a' : '#eee'}`, minHeight: 36 }}
        >
          <Tab label="Weapons" sx={{ minHeight: 36, fontSize: '0.75rem' }} />
          {canAttach && <Tab label="Attachments" sx={{ minHeight: 36, fontSize: '0.75rem' }} />}
        </Tabs>
      )}

      <Scrollable>
        {tab === 0 && (
          <>
            <div style={{ padding: '0.5rem 1rem 0.25rem' }}>
              <TextField
                size="small"
                fullWidth
                label="Search weapons"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{ sx: { color: isDark ? '#f5f5f5' : '#111' } }}
                InputLabelProps={{ sx: { color: isDark ? '#aaa' : '#555' } }}
              />
            </div>
            {canRemove && (
              <div style={{ padding: '0.25rem 1rem' }}>
                <Button fullWidth variant="contained" color="error" size="small" disabled={busy} onClick={removeAll}>
                  Remove All Weapons
                </Button>
              </div>
            )}

            {Object.entries(filteredCategories).map(([category, weapons]) => (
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
                          <Button size="small" variant="outlined" color="error" disabled={busy} onClick={() => giveWeapon(w.hash)} sx={{ minWidth: 40, fontSize: '0.65rem', px: 0.75 }}>
                            Give
                          </Button>
                        )}
                        {canAttach && (
                          <Button
                            size="small"
                            variant="outlined"
                            disabled={busy}
                            onClick={() => {
                              setSelectedWeapon(w.hash);
                              setTab(1);
                              loadAttachments(w.hash);
                            }}
                            sx={{ minWidth: 40, fontSize: '0.65rem', px: 0.75, color: '#b71c1c' }}
                          >
                            Att
                          </Button>
                        )}
                        {canAmmo && (
                          <Button size="small" variant="outlined" disabled={busy} onClick={() => setAmmoDialog(w.hash)} sx={{ minWidth: 40, fontSize: '0.65rem', px: 0.75, color: '#888' }}>
                            Ammo
                          </Button>
                        )}
                        {canRemove && (
                          <Button size="small" disabled={busy} onClick={() => removeWeapon(w.hash)} sx={{ minWidth: 40, fontSize: '0.65rem', px: 0.75, color: '#555' }}>
                            ✕
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </AccordionDetails>
              </Accordion>
            ))}
          </>
        )}

        {tab === 1 && canAttach && (
          <>
            <div style={{ padding: '0.5rem 1rem', display: 'flex', gap: '0.4rem' }}>
              <TextField
                size="small"
                fullWidth
                label="Weapon hash"
                value={selectedWeapon}
                onChange={(e) => setSelectedWeapon(e.target.value.toUpperCase())}
                placeholder="WEAPON_PISTOL"
                InputProps={{ sx: { color: isDark ? '#f5f5f5' : '#111', fontSize: '0.8rem' } }}
                InputLabelProps={{ sx: { color: isDark ? '#aaa' : '#555' } }}
              />
              <Button variant="contained" color="error" size="small" disabled={busy} onClick={() => loadAttachments(selectedWeapon)}>
                Load
              </Button>
            </div>
            <div style={{ padding: '0 1rem 0.5rem' }}>
              <Button fullWidth variant="outlined" color="error" size="small" disabled={busy} onClick={() => loadAttachments('')}>
                Use currently equipped weapon
              </Button>
            </div>

            {attachments?.weapon ? (
              <>
                <SectionTitle>{attachments.weapon}{attachments.isMk2 ? ' (Mk II)' : ''}</SectionTitle>
                <div style={{ padding: '0.25rem 1rem' }}>
                  <TextField
                    size="small"
                    fullWidth
                    label="Search components"
                    value={attachSearch}
                    onChange={(e) => setAttachSearch(e.target.value)}
                    InputProps={{ sx: { color: isDark ? '#f5f5f5' : '#111' } }}
                    InputLabelProps={{ sx: { color: isDark ? '#aaa' : '#555' } }}
                  />
                </div>

                {Object.keys(groupedComponents).length === 0 ? (
                  <Typography sx={{ textAlign: 'center', opacity: 0.5, py: 2, fontSize: '0.8rem' }}>
                    No compatible components
                  </Typography>
                ) : (
                  Object.entries(groupedComponents).map(([type, comps]) => (
                    <div key={type}>
                      <SectionTitle>{type}</SectionTitle>
                      {comps.map((c) => (
                        <Row key={c.hash} isDark={isDark}>
                          <Typography sx={{ fontSize: '0.8rem' }}>{c.label}</Typography>
                          <Switch
                            size="small"
                            checked={c.equipped}
                            disabled={busy}
                            onChange={() => toggleComponent(c)}
                            sx={{ '& .MuiSwitch-thumb': { background: c.equipped ? '#b71c1c' : undefined } }}
                          />
                        </Row>
                      ))}
                    </div>
                  ))
                )}

                <SectionTitle>Tint</SectionTitle>
                <div style={{ padding: '0.25rem 1rem 0.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                  {(attachments.tints || []).map((t) => (
                    <Chip
                      key={t.id}
                      label={t.label}
                      size="small"
                      disabled={busy}
                      onClick={() => setTint(t.id)}
                      sx={{
                        cursor: 'pointer',
                        fontSize: '0.65rem',
                        background: attachments.tint === t.id ? '#b71c1c' : isDark ? '#2a2a2a' : '#e0e0e0',
                        color: attachments.tint === t.id ? '#fff' : isDark ? '#f5f5f5' : '#111',
                      }}
                    />
                  ))}
                </div>
              </>
            ) : (
              <Typography sx={{ textAlign: 'center', opacity: 0.5, mt: 3, fontSize: '0.85rem' }}>
                Select a weapon to edit attachments
              </Typography>
            )}
          </>
        )}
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
          <Slider value={ammoCount} onChange={(_, v) => setAmmoCount(v as number)} min={0} max={9999} step={50} valueLabelDisplay="auto" sx={{ color: '#b71c1c' }} />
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
