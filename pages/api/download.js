export default async function handler(req, res) {
  try {
    const { src } = req.query;

    // For now we only support the Wikimedia source explicitly
    const url = src === 'wiki'
      ? 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Toyota_logo.svg'
      : null;

    if (!url) {
      res.status(400).json({ error: 'Unsupported source' });
      return;
    }

    const response = await fetch(url);
    if (!response.ok) {
      res.status(502).json({ error: 'Upstream fetch failed' });
      return;
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    res.setHeader('Content-Type', 'image/svg+xml');
    res.setHeader('Content-Disposition', 'attachment; filename="toyota_logo.svg"');
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ error: 'Unexpected error' });
  }
}
