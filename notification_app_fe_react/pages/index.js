import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Tabs,
  Tab,
  Paper,
  Card,
  CardContent,
  Typography,
  Chip,
  CircularProgress,
  Alert,
  Pagination,
  Stack,
  TextField,
  InputAdornment,
  Button,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

const ACCESS_CODE = 'QkbpxH';
const LIMIT = 10;

function TabPanel({ children, value, index }) {
  return (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ pt: 2 }}>{children}</Box>}
    </div>
  );
}

export default function Home() {
  const [tabValue, setTabValue] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');

  const tabs = ['All', 'Placement', 'Result', 'Event'];
  const typeMap = { 'All': null, 'Placement': 'Placement', 'Result': 'Result', 'Event': 'Event' };

  const loadNotifications = async (pageNum = 0, tabType = null) => {
    setLoading(true);
    setError(null);
    try {
      let url = `/api/notifications?limit=${LIMIT}&page=${pageNum}`;
      if (tabType) url += `&notification_type=${tabType}`;

      const res = await fetch(url, {
        headers: { 'x-access-code': ACCESS_CODE },
      });

      if (!res.ok) throw new Error(`Error ${res.status}`);
      
      const data = await res.json();
      setNotifications(data.notifications || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.message);
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications(page, typeMap[tabs[tabValue]]);
  }, [tabValue, page]);

  useEffect(() => {
    if (!search.trim()) {
      setFilteredNotifications(notifications);
    } else {
      const filtered = notifications.filter(n =>
        n.Message.toLowerCase().includes(search.toLowerCase())
      );
      setFilteredNotifications(filtered);
    }
  }, [search, notifications]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setPage(0);
    setSearch('');
  };

  const handlePageChange = (event, value) => {
    setPage(value - 1);
  };

  const getTypeColor = (type) => {
    switch (type.toLowerCase()) {
      case 'placement':
        return '#3b82f6';
      case 'result':
        return '#10b981';
      case 'event':
        return '#f59e0b';
      default:
        return '#6b7280';
    }
  };

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <Container maxWidth="sm" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 0.5 }}>
          Campus Notifications
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Stay updated with placements, results, and events
        </Typography>
      </Box>

      {/* Tabs */}
      <Paper sx={{ mb: 2 }}>
        <Tabs value={tabValue} onChange={handleTabChange}>
          {tabs.map((tab) => (
            <Tab key={tab} label={tab} />
          ))}
        </Tabs>
      </Paper>

      {/* Search */}
      <TextField
        fullWidth
        placeholder="Search..."
        variant="outlined"
        size="small"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 2 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: '#9ca3af', mr: 1 }} />
            </InputAdornment>
          ),
          endAdornment: search && (
            <InputAdornment position="end">
              <ClearIcon
                onClick={() => setSearch('')}
                sx={{ cursor: 'pointer', color: '#9ca3af' }}
              />
            </InputAdornment>
          ),
        }}
      />

      {/* Content */}
      <TabPanel value={tabValue} index={0}>
        <NotificationList
          items={filteredNotifications}
          loading={loading}
          error={error}
          total={total}
          page={page}
          onPageChange={handlePageChange}
          totalPages={totalPages}
          getTypeColor={getTypeColor}
        />
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <NotificationList
          items={filteredNotifications}
          loading={loading}
          error={error}
          total={total}
          page={page}
          onPageChange={handlePageChange}
          totalPages={totalPages}
          getTypeColor={getTypeColor}
        />
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <NotificationList
          items={filteredNotifications}
          loading={loading}
          error={error}
          total={total}
          page={page}
          onPageChange={handlePageChange}
          totalPages={totalPages}
          getTypeColor={getTypeColor}
        />
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <NotificationList
          items={filteredNotifications}
          loading={loading}
          error={error}
          total={total}
          page={page}
          onPageChange={handlePageChange}
          totalPages={totalPages}
          getTypeColor={getTypeColor}
        />
      </TabPanel>
    </Container>
  );
}

function NotificationList({
  items,
  loading,
  error,
  total,
  page,
  onPageChange,
  totalPages,
  getTypeColor,
}) {
  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
        <CircularProgress size={40} />
      </Box>
    );
  }

  if (items.length === 0) {
    return <Alert severity="info">No notifications found</Alert>;
  }

  return (
    <Box>
      <Stack spacing={1.5}>
        {items.map((notif) => (
          <Card key={notif.ID} variant="outlined">
            <CardContent sx={{ pb: 1.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>
                {notif.Message}
              </Typography>
              <Typography variant="caption" color="textSecondary" sx={{ mb: 1, display: 'block' }}>
                {notif.Timestamp}
              </Typography>
              <Chip
                label={notif.Type}
                size="small"
                sx={{ backgroundColor: getTypeColor(notif.Type), color: 'white' }}
              />
            </CardContent>
          </Card>
        ))}
      </Stack>

      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          <Pagination
            count={totalPages}
            page={page + 1}
            onChange={onPageChange}
            size="small"
          />
        </Box>
      )}
    </Box>
  );
}
