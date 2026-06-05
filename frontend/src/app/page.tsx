'use client'
import { getExpressUsers, getExpressProducts, getPythonBooks, getPythonTasks } from '@/services/queryes';
import React from 'react'

type User = { id: number; name: string; email: string; role: string };
type Product = { id: number; name: string; price: number; stock: number };
type Book = { id: number; title: string; author: string; rating: number };
type Task = { id: number; task: string; status: string; priority: string };

const statusColors: Record<string, string> = {
  completed: '#10b981',
  'in-progress': '#f59e0b',
  pending: '#6366f1',
};

const priorityColors: Record<string, string> = {
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#22d3ee',
};

const roleColors: Record<string, string> = {
  Admin: '#8b5cf6',
  Editor: '#3b82f6',
  Viewer: '#6b7280',
};

export default function Page() {
  const { data: usersRes, isLoading: usersLoading, isError: usersError } = getExpressUsers();
  const { data: productsRes, isLoading: productsLoading, isError: productsError } = getExpressProducts();
  const { data: booksRes, isLoading: booksLoading, isError: booksError } = getPythonBooks();
  const { data: tasksRes, isLoading: tasksLoading, isError: tasksError } = getPythonTasks();

  const users: User[] = usersRes?.data?.data ?? [];
  const products: Product[] = productsRes?.data?.data ?? [];
  const books: Book[] = booksRes?.data?.data ?? [];
  const tasks: Task[] = tasksRes?.data?.data ?? [];

  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)',
      padding: '2rem',
      fontFamily: "'Geist', 'Inter', system-ui, sans-serif",
      color: '#e2e8f0',
    }}>
      {/* Header */}
      <header style={{
        textAlign: 'center',
        marginBottom: '3rem',
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '0.5rem',
          letterSpacing: '-0.02em',
        }}>
          ⚡ Full-Stack Connection Dashboard
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>
          Live data from <span style={{ color: '#22d3ee', fontWeight: 600 }}>Express.js</span> &amp; <span style={{ color: '#34d399', fontWeight: 600 }}>Python FastAPI</span> backends
        </p>
      </header>

      {/* Backend Status Indicators */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '2rem',
        marginBottom: '2.5rem',
        flexWrap: 'wrap',
      }}>
        <StatusPill
          label="Express.js :5000"
          connected={!usersError && !usersLoading}
          loading={usersLoading}
          error={usersError}
          color="#22d3ee"
        />
        <StatusPill
          label="FastAPI :8000"
          connected={!booksError && !booksLoading}
          loading={booksLoading}
          error={booksError}
          color="#34d399"
        />
      </div>

      {/* Grid of data cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
        gap: '1.5rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>

        {/* ─── Express: Users ───────────────── */}
        <DataCard
          title="👥 Users"
          subtitle="from Express.js"
          accentColor="#22d3ee"
          loading={usersLoading}
          error={usersError}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Name', 'Email', 'Role'].map(h => (
                  <th key={h} style={{
                    textAlign: 'left',
                    padding: '0.5rem 0.75rem',
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#64748b',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} style={{ transition: 'background 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <td style={{ padding: '0.6rem 0.75rem', fontSize: '0.9rem', fontWeight: 500 }}>{u.name}</td>
                  <td style={{ padding: '0.6rem 0.75rem', fontSize: '0.85rem', color: '#94a3b8' }}>{u.email}</td>
                  <td style={{ padding: '0.6rem 0.75rem' }}>
                    <Badge label={u.role} color={roleColors[u.role] ?? '#6b7280'} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </DataCard>

        {/* ─── Express: Products ────────────── */}
        <DataCard
          title="📦 Products"
          subtitle="from Express.js"
          accentColor="#22d3ee"
          loading={productsLoading}
          error={productsError}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {products.map(p => (
              <div key={p.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.75rem 1rem',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '0.75rem',
                border: '1px solid rgba(255,255,255,0.05)',
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(34,211,238,0.06)';
                  e.currentTarget.style.borderColor = 'rgba(34,211,238,0.15)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{p.name}</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.15rem' }}>
                    Stock: {p.stock} units
                  </div>
                </div>
                <div style={{
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: '#22d3ee',
                  fontVariantNumeric: 'tabular-nums',
                }}>₹{p.price.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </DataCard>

        {/* ─── Python: Books ───────────────── */}
        <DataCard
          title="📚 Books"
          subtitle="from Python FastAPI"
          accentColor="#34d399"
          loading={booksLoading}
          error={booksError}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {books.map(b => (
              <div key={b.id} style={{
                padding: '0.75rem 1rem',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '0.75rem',
                border: '1px solid rgba(255,255,255,0.05)',
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(52,211,153,0.06)';
                  e.currentTarget.style.borderColor = 'rgba(52,211,153,0.15)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{b.title}</div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.15rem' }}>by {b.author}</div>
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    color: '#facc15',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                  }}>
                    ★ {b.rating}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </DataCard>

        {/* ─── Python: Tasks ───────────────── */}
        <DataCard
          title="✅ Tasks"
          subtitle="from Python FastAPI"
          accentColor="#34d399"
          loading={tasksLoading}
          error={tasksError}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {tasks.map(t => (
              <div key={t.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.75rem 1rem',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '0.75rem',
                border: '1px solid rgba(255,255,255,0.05)',
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(52,211,153,0.06)';
                  e.currentTarget.style.borderColor = 'rgba(52,211,153,0.15)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{t.task}</div>
                  <Badge label={t.status} color={statusColors[t.status] ?? '#6b7280'} />
                </div>
                <Badge label={t.priority} color={priorityColors[t.priority] ?? '#6b7280'} />
              </div>
            ))}
          </div>
        </DataCard>
      </div>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        marginTop: '3rem',
        color: '#475569',
        fontSize: '0.85rem',
      }}>
        Built with Next.js + Express.js + FastAPI
      </footer>
    </main>
  )
}

// ─── Sub-components ──────────────────────────────────────

function StatusPill({ label, connected, loading, error, color }: {
  label: string; connected: boolean; loading: boolean; error: boolean; color: string;
}) {
  const dotColor = loading ? '#f59e0b' : error ? '#ef4444' : '#10b981';
  const statusText = loading ? 'connecting…' : error ? 'disconnected' : 'connected';

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.6rem',
      padding: '0.5rem 1.25rem',
      borderRadius: '999px',
      background: 'rgba(255,255,255,0.04)',
      border: `1px solid rgba(255,255,255,0.08)`,
      backdropFilter: 'blur(10px)',
      fontSize: '0.85rem',
    }}>
      <span style={{
        width: 8,
        height: 8,
        borderRadius: '50%',
        background: dotColor,
        boxShadow: `0 0 8px ${dotColor}`,
        display: 'inline-block',
        animation: loading ? 'pulse 1.5s infinite' : 'none',
      }} />
      <span style={{ color, fontWeight: 600 }}>{label}</span>
      <span style={{ color: '#64748b' }}>•</span>
      <span style={{ color: '#94a3b8' }}>{statusText}</span>
    </div>
  );
}

function DataCard({ title, subtitle, accentColor, loading, error, children }: {
  title: string; subtitle: string; accentColor: string;
  loading: boolean; error: boolean; children: React.ReactNode;
}) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      borderRadius: '1rem',
      border: '1px solid rgba(255,255,255,0.06)',
      backdropFilter: 'blur(10px)',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
    }}>
      {/* Accent bar */}
      <div style={{ height: 3, background: `linear-gradient(90deg, ${accentColor}, transparent)` }} />

      <div style={{ padding: '1.25rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>{title}</h2>
          <p style={{ fontSize: '0.75rem', color: accentColor, marginTop: '0.2rem', fontWeight: 500 }}>{subtitle}</p>
        </div>

        {loading ? (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            color: '#64748b',
          }}>
            <span style={{
              display: 'inline-block',
              width: 20,
              height: 20,
              border: `2px solid ${accentColor}33`,
              borderTopColor: accentColor,
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
              marginRight: '0.6rem',
            }} />
            Loading...
          </div>
        ) : error ? (
          <div style={{
            padding: '1.5rem',
            textAlign: 'center',
            color: '#ef4444',
            background: 'rgba(239,68,68,0.06)',
            borderRadius: '0.75rem',
            fontSize: '0.9rem',
          }}>
            ⚠ Failed to connect — is the server running?
          </div>
        ) : children}
      </div>
    </div>
  );
}

function Badge({ label, color }: { label: string; color: string }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: '0.15rem 0.6rem',
      borderRadius: '999px',
      fontSize: '0.7rem',
      fontWeight: 600,
      textTransform: 'capitalize',
      background: `${color}18`,
      color: color,
      border: `1px solid ${color}30`,
      marginTop: '0.25rem',
    }}>
      {label}
    </span>
  );
}