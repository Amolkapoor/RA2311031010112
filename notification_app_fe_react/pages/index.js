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
} from '@mui/material';
import Link from 'next/link';

const ACCESS_CODE = 'QkbpxH';

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

export default function Home() {
  const [tabValue, setTabValue] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [limit] = useState(10);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setPage(0);
  };

  const fetchNotifications = async (pageNum = 0, type = null) => {
    setLoading(true);
    setError(null);
    try {
      let url = `/api/notifications?limit=${limit}&page=${pageNum}`;
      if (type) {
        url += `&notification_type=${type}`;
      }
      const res = await fetch(url, {
        headers: { 'x-access-code': ACCESS_CODE },
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      setNotifications(data.notifications || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.message || 'Failed to fetch notifications');
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (tabValue === 0) {
      fetchNotifications(page);
    } else if (tabValue === 1) {
      fetchNotifications(page, 'Placement');
    } else if (tabValue === 2) {
      fetchNotifications(page, 'Result');
    } else if (tabValue === 3) {
      fetchNotifications(page, 'Event');
    }
  }, [tabValue, page]);

  const notificationTypeLabel = {
    0: 'All',
    1: 'Placement',
    2: 'Result',
    3: 'Event',
  };

  const getTypeColor = (type) => {
    switch (type.toLowerCase()) {
      case 'placement':
        return '#1976d2';
      case 'result':
        return '#388e3c';
      case 'event':
        return '#f57c00';
      default:
        return '#666';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ mb: 2, fontWeight: 'bold' }}>
          Campus Notifications
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Viewing {notificationTypeLabel[tabValue]} Notifications
        </Typography>
      </Box>

      <Paper sx={{ mb: 4 }}>
        <Tabs value={tabValue} onChange={handleTabChange} aria-label="notification tabs">
          <Tab label="All Notifications" />
          <Tab label="Placement" />
          <Tab label="Result" />
          <Tab label="Event" />
        </Tabs>
      </Paper>

      <TabPanel value={tabValue} index={0}>
        <NotificationList
          notifications={notifications}
          loading={loading}
          error={error}
          getTypeColor={getTypeColor}
          page={page}
          setPage={setPage}
          total={total}
          limit={limit}
        />
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <NotificationList
          notifications={notifications}
          loading={loading}
          error={error}
          getTypeColor={getTypeColor}
          page={page}
          setPage={setPage}
          total={total}
          limit={limit}
        />
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <NotificationList
          notifications={notifications}
          loading={loading}
          error={error}
          getTypeColor={getTypeColor}
          page={page}
          setPage={setPage}
          total={total}
          limit={limit}
        />
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <NotificationList
          notifications={notifications}
          loading={loading}
          error={error}
          getTypeColor={getTypeColor}
          page={page}
          setPage={setPage}
          total={total}
          limit={limit}
        />
      </TabPanel>
    </Container>
  );
}

function NotificationList({ notifications, loading, error, getTypeColor, page, setPage, total, limit }) {
  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!notifications || notifications.length === 0) {
    return <Alert severity="info">No notifications found</Alert>;
  }

  const totalPages = Math.ceil(total / limit);
  const handlePageChange = (event, value) => {
    setPage(value - 1);
  };

  return (
    <Box>
      <Stack spacing={2} sx={{ mb: 4 }}>
        {notifications.map((notif) => (
          <Card key={notif.ID} sx={{ '&:hover': { boxShadow: 4 } }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {notif.Message}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                    {notif.Timestamp}
                  </Typography>
                  <Chip
                    label={notif.Type}
                    size="small"
                    sx={{
                      backgroundColor: getTypeColor(notif.Type),
                      color: 'white',
                      fontWeight: 'bold',
                    }}
                  />
                </Box>
                <Typography variant="caption" color="textSecondary">
                  ID: {notif.ID.substring(0, 8)}...
                </Typography>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Stack>

      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page + 1}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      )}
    </Box>
  );
}
