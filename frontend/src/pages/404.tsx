export default function NotFoundPage() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center',
      backgroundColor: '#f4f4f4',
      color: '#333'
    }}>
      <h1 style={{ fontSize: '4rem', margin: '0' }}>404</h1>
      <h2 style={{ fontSize: '2rem', margin: '0 0 1rem 0' }}>Page Not Found</h2>
      <p style={{ fontSize: '1.2rem', margin: '0 0 2rem 0' }}>
        Sorry, the page you're looking for doesn't exist.
      </p>
      <a href="/app/dashboard" style={{
        padding: '0.5rem 1rem',
        backgroundColor: '#007bff',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '4px'
      }}>
        Go Home
      </a>
    </div>
  );
}