export default function Home() {
  const wikiUrl = "https://upload.wikimedia.org/wikipedia/commons/9/9d/Toyota_logo.svg";
  const downloadUrl = "/api/download?src=wiki";

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '24px',
      padding: '32px',
      fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, Apple Color Emoji, Segoe UI Emoji'
    }}>
      <h1 style={{ margin: 0, fontSize: '28px' }}>Toyota Logo Downloader</h1>
      <p style={{ color: '#555', margin: 0 }}>Preview below. Click to download the SVG file.</p>

      <div style={{
        width: '320px',
        height: '220px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        background: 'linear-gradient(180deg, #fff, #fafafa)'
      }}>
        <img src={wikiUrl} alt="Toyota logo" style={{ maxWidth: '80%', maxHeight: '80%' }} />
      </div>

      <a href={downloadUrl} style={{
        backgroundColor: '#111827',
        color: 'white',
        padding: '12px 16px',
        borderRadius: '8px',
        textDecoration: 'none',
        fontWeight: 600
      }}>
        Download Toyota Logo (SVG)
      </a>

      <p style={{ color: '#6b7280', fontSize: '12px' }}>
        Source: Wikimedia Commons. For educational and non-commercial use.
      </p>
    </main>
  );
}
