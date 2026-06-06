function Header() {
  return (
    <header style={{ width: '100%', background: 'linear-gradient(90deg, #1976d2 0%, #42a5f5 100%)', padding: '24px 0', marginBottom: 32, borderRadius: '0 0 16px 16px', boxShadow: '0 2px 8px rgba(25, 118, 210, 0.08)' }}>
      <h1 style={{ color: '#fff', textAlign: 'center', fontSize: '2.5rem', margin: 0, letterSpacing: 1 }}>Flat Expenses Tracker</h1>
    </header>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <div style={{ maxWidth: 600, margin: '0 auto', padding: 32, borderRadius: 16, boxShadow: '0 2px 16px rgba(0,0,0,0.10)', background: '#f9f9f9' }}>
       
        <nav style={{ display: 'flex', justifyContent: 'center', gap: 24 }}>
          <a href="/register" style={{ padding: '10px 24px', borderRadius: 6, background: '#1976d2', color: '#fff', textDecoration: 'none', fontWeight: 'bold', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>Register</a>
          <a href="/login" style={{ padding: '10px 24px', borderRadius: 6, background: '#fff', color: '#1976d2', textDecoration: 'none', fontWeight: 'bold', border: '2px solid #1976d2', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>Login</a>
        </nav>
      </div>
    </>
  );
}
