export default async function handler(req, res) {
  const { limit = '10', page = '0', notification_type } = req.query;
  const accessCode = req.headers['x-access-code'];

  try {
    let backendUrl = `http://localhost:4000/api/notifications?limit=${limit}&page=${page}`;
    if (notification_type) {
      backendUrl += `&notification_type=${notification_type}`;
    }

    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'x-access-code': accessCode || 'QkbpxH',
      },
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: 'Failed to fetch notifications' });
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
