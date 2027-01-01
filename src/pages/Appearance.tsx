import React, { useState } from 'react';
import {
  Typography, Button, TextField, Chip,
} from '@mui/material';
import styled from '@emotion/styled';
import fetchNui from '../utils/fetchNui';
import PageHeader from '../components/PageHeader';
import { Permissions } from '../types/common';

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

const COMMON_PEDS = [
  'mp_m_freemode_01', 'mp_f_freemode_01',
  's_m_y_cop_01', 's_f_y_cop_01',
  'a_m_y_business_01', 'a_f_y_business_01',
  'g_m_y_ballaorig_01', 'a_m_m_skater_01',
  'csb_chef', 'ig_chef', 'u_m_m_prolsec_01',
  's_m_m_doctor_01', 's_f_m_paramedic_01',
  'a_m_y_beachvesp_01', 'a_f_m_beach_01',
];

const AppearancePage: React.FC<Props> = ({ permissions, goBack, isDark }) => {
  const perms = permissions.appearance || [];
  const [model, setModel] = useState('');
  const [busy, setBusy] = useState(false);

  const setPedModel = async (m: string) => {
    const target = m.trim() || model.trim();
    if (!target) return;
    setBusy(true);
    try {
      await fetchNui('npwd_admin:setPedModel', { model: target }, { status: 'ok' });
    } finally {
      setBusy(false);
    }
  };

  if (!perms.includes('ped')) {
    return (
      <>
        <PageHeader title="Appearance" onBack={goBack} isDark={isDark} />
        <Typography sx={{ textAlign: 'center', opacity: 0.5, mt: 3 }}>No permission</Typography>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Appearance" onBack={goBack} isDark={isDark} />
      <Scrollable>
        <SectionTitle>Ped Model</SectionTitle>
        <div style={{ padding: '0.5rem 1rem 0.25rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <TextField
            size="small"
            fullWidth
            label="Model name"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') setPedModel(model); }}
            placeholder="e.g. mp_m_freemode_01"
            InputProps={{ sx: { color: isDark ? '#f5f5f5' : '#111' } }}
            InputLabelProps={{ sx: { color: isDark ? '#aaa' : '#555' } }}
            sx={{ mb: 0.5 }}
          />
          <Button
            fullWidth
            variant="contained"
            color="error"
            size="small"
            disabled={busy || !model.trim()}
            onClick={() => setPedModel(model)}
          >
            Apply Model
          </Button>
        </div>

        <SectionTitle>Quick Select</SectionTitle>
        <div style={{ padding: '0.25rem 1rem 0.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
          {COMMON_PEDS.map((p) => (
            <Chip
              key={p}
              label={p}
              size="small"
              disabled={busy}
              onClick={() => setPedModel(p)}
              sx={{
                cursor: 'pointer',
                fontSize: '0.65rem',
                background: isDark ? '#2a2a2a' : '#e0e0e0',
                color: isDark ? '#f5f5f5' : '#111',
                '&:hover': { background: '#b71c1c', color: '#fff' },
              }}
            />
          ))}
        </div>

        <Typography sx={{ fontSize: '0.72rem', color: '#888', px: 1, pb: 1 }}>
          Note: Changing to a non-freemode ped removes MP character customisation. Use mp_m_freemode_01 / mp_f_freemode_01 to restore.
        </Typography>
      </Scrollable>
    </>
  );
};

export default AppearancePage;
