import React, { useEffect, useState, useCallback } from 'react';
import {
  Typography, IconButton, List, ListItemButton, ListItemText,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, CircularProgress, Chip,
} from '@mui/material';
import { Refresh } from '@mui/icons-material';
import styled from '@emotion/styled';
import fetchNui from '../utils/fetchNui';
import PageHeader from '../components/PageHeader';
import { OnlinePlayer, Permissions } from '../types/common';

interface Props {
  permissions: Permissions;
  goBack: () => void;
  isDark: boolean;
}

interface ActionItem {
  key: string;
  label: string;
  perm: string;
  danger?: boolean;
}

const ACTIONS: ActionItem[] = [
  { key: 'teleport', label: 'Teleport to',  perm: 'teleport' },
  { key: 'bring',    label: 'Bring here',   perm: 'bring' },
  { key: 'summon',   label: 'Summon',       perm: 'summon' },
  { key: 'spectate', label: 'Spectate',     perm: 'spectate' },
  { key: 'freeze',   label: 'Freeze',       perm: 'freeze' },
  { key: 'unfreeze', label: 'Unfreeze',     perm: 'freeze' },
  { key: 'kill',     label: 'Kill',         perm: 'kill',   danger: true },
  { key: 'kick',     label: 'Kick',         perm: 'kick',   danger: true },
  { key: 'message',  label: 'Send Message', perm: 'message' },
];

const Scrollable = styled.div`
  flex: 1;
  overflow-y: auto;
`;

const PingChip = styled.span<{ ping: number }>`
  font-size: 0.65rem;
  padding: 1px 6px;
  border-radius: 999px;
  background: ${({ ping }) => (ping < 100 ? '#2e7d32' : ping < 200 ? '#e65100' : '#c62828')};
  color: #fff;
  margin-left: 6px;
`;

const OnlinePlayers: React.FC<Props> = ({ permissions, goBack, isDark }) => {
  const [players, setPlayers] = useState<OnlinePlayer[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<OnlinePlayer | null>(null);
  const [msgDialog, setMsgDialog] = useState(false);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const perms = permissions.online_players || [];

  const loadPlayers = useCallback(async () => {
    setLoading(true);
    try {
      const resp = await fetchNui<{ status: string; data: OnlinePlayer[] }>(
        'npwd_admin:getPlayers',
        {},
        { status: 'ok', data: [{ id: 1, name: 'TestPlayer', ping: 45 }, { id: 2, name: 'AnotherPlayer', ping: 150 }] },
      );
      if (resp.status === 'ok') setPlayers(resp.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadPlayers(); }, [loadPlayers]);

  const handleAction = async (actionKey: string) => {
    if (!selected) return;
    setBusy(true);

    if (actionKey === 'message') {
      setMsgDialog(true);
      setBusy(false);
      return;
    }

    try {
      await fetchNui(
        'npwd_admin:playerAction',
        { action: actionKey, targetId: selected.id },
        { status: 'ok' },
      );
    } finally {
      setBusy(false);
      setSelected(null);
      if (actionKey === 'kick') loadPlayers();
    }
  };

  const sendMessage = async () => {
    if (!selected || !message.trim()) return;
    setBusy(true);
    try {
      await fetchNui(
        'npwd_admin:sendMessage',
        { targetId: selected.id, message: message.trim() },
        { status: 'ok' },
      );
    } finally {
      setBusy(false);
      setMsgDialog(false);
      setMessage('');
      setSelected(null);
    }
  };

  return (
    <>
      <PageHeader
        title={`Online Players (${players.length})`}
        onBack={goBack}
        isDark={isDark}
        action={
          <IconButton size="small" onClick={loadPlayers} sx={{ color: isDark ? '#aaa' : '#555' }}>
            <Refresh fontSize="small" />
          </IconButton>
        }
      />
      <Scrollable>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
            <CircularProgress size={24} sx={{ color: '#b71c1c' }} />
          </div>
        ) : players.length === 0 ? (
          <Typography sx={{ textAlign: 'center', opacity: 0.5, mt: 3 }}>No players online</Typography>
        ) : (
          <List dense disablePadding>
            {players.map((p) => (
              <ListItemButton
                key={p.id}
                onClick={() => setSelected(p)}
                sx={{ borderBottom: `1px solid ${isDark ? '#2a2a2a' : '#eee'}` }}
              >
                <ListItemText
                  primary={
                    <span>
                      [{p.id}] {p.name}
                      <PingChip ping={p.ping}>{p.ping}ms</PingChip>
                    </span>
                  }
                />
              </ListItemButton>
            ))}
          </List>
        )}
      </Scrollable>

      {/* Player action dialog */}
      <Dialog
        open={!!selected && !msgDialog}
        onClose={() => setSelected(null)}
        PaperProps={{ sx: { background: isDark ? '#1e1e1e' : '#fff', color: isDark ? '#f5f5f5' : '#111', minWidth: 260 } }}
      >
        <DialogTitle sx={{ pb: 0.5, fontSize: '0.95rem', fontWeight: 700 }}>
          {selected?.name}
        </DialogTitle>
        <DialogContent sx={{ pt: '0.5rem !important', pb: 0 }}>
          {ACTIONS.filter((a) => perms.includes(a.perm)).map((a) => (
            <Button
              key={a.key}
              fullWidth
              variant={a.danger ? 'contained' : 'text'}
              color={a.danger ? 'error' : 'inherit'}
              disabled={busy}
              onClick={() => handleAction(a.key)}
              sx={{ justifyContent: 'flex-start', mb: 0.25, textTransform: 'none', fontSize: '0.85rem' }}
            >
              {a.label}
            </Button>
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelected(null)} size="small" sx={{ color: '#888' }}>Cancel</Button>
        </DialogActions>
      </Dialog>

      {/* Private message dialog */}
      <Dialog
        open={msgDialog}
        onClose={() => { setMsgDialog(false); setSelected(null); }}
        PaperProps={{ sx: { background: isDark ? '#1e1e1e' : '#fff', color: isDark ? '#f5f5f5' : '#111', minWidth: 280 } }}
      >
        <DialogTitle sx={{ fontSize: '0.9rem', fontWeight: 700 }}>
          Message to {selected?.name}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            size="small"
            label="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') sendMessage(); }}
            InputProps={{ sx: { color: isDark ? '#f5f5f5' : '#111' } }}
            InputLabelProps={{ sx: { color: isDark ? '#aaa' : '#555' } }}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setMsgDialog(false); setSelected(null); }} sx={{ color: '#888' }}>Cancel</Button>
          <Button onClick={sendMessage} disabled={!message.trim() || busy} variant="contained" color="error" size="small">
            Send
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default OnlinePlayers;
