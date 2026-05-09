'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }
    setLoading(true)
    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })
      if (result?.error) {
        setError('Invalid email or password. Try again.')
      } else {
        router.push('/dashboard')
        router.refresh()
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = () => {
    signIn('google', { callbackUrl: '/dashboard' })
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      backgroundColor: '#F8FAFC',
    }}>

      {/* LEFT PANEL — Decorative */}
      <div style={{
        flex: 1,
        background: 'linear-gradient(145deg, #4338CA 0%, #4F46E5 50%, #6366F1 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '60px 48px',
        position: 'relative',
        overflow: 'hidden',
      }} className="hidden lg:flex">

        {/* Background orbs */}
        <div style={{
          position: 'absolute', top: -80, left: -80,
          width: 300, height: 300, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)',
        }}/>
        <div style={{
          position: 'absolute', bottom: -60, right: -60,
          width: 250, height: 250, borderRadius: '50%',
          background: 'rgba(255,255,255,0.04)',
        }}/>
        <div style={{
          position: 'absolute', top: '40%', right: -40,
          width: 180, height: 180, borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)',
        }}/>

        {/* Content */}
        <div style={{position: 'relative', zIndex: 1,
          textAlign: 'center', maxWidth: 400}}>

          {/* Logo */}
          <div style={{
            width: 72, height: 72,
            backgroundColor: 'rgba(255,255,255,0.15)',
            borderRadius: 20,
            display: 'flex', alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 32px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)',
            fontSize: 36,
          }}>🎓</div>

          <h1 style={{
            color: 'white', fontSize: 36,
            fontWeight: 800, lineHeight: 1.2,
            margin: '0 0 16px',
          }}>
            Your Dream College<br/>Awaits You
          </h1>

          <p style={{
            color: 'rgba(255,255,255,0.75)',
            fontSize: 17, lineHeight: 1.7, margin: '0 0 48px',
          }}>
            Join 50,000+ students who discovered 
            their perfect college using EduFind.
          </p>

          {/* Feature list */}
          {[
            '500+ colleges with verified data',
            'Smart comparison tools',
            'Real student reviews',
            'Rank-based predictor',
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center',
              gap: 12, marginBottom: 16, textAlign: 'left',
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.2)',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', flexShrink: 0,
                fontSize: 14,
              }}>✓</div>
              <span style={{
                color: 'rgba(255,255,255,0.85)', fontSize: 15,
              }}>{item}</span>
            </div>
          ))}

          {/* Stats row */}
          <div style={{
            display: 'flex', gap: 0, marginTop: 48,
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: 16, overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.15)',
          }}>
            {[
              {num: '500+', label: 'Colleges'},
              {num: '50K+', label: 'Students'},
              {num: '98%', label: 'Accuracy'},
            ].map((stat, i) => (
              <div key={i} style={{
                flex: 1, padding: '20px 16px',
                textAlign: 'center',
                borderRight: i < 2
                  ? '1px solid rgba(255,255,255,0.1)' : 'none',
              }}>
                <div style={{
                  color: 'white', fontSize: 22,
                  fontWeight: 800,
                }}>{stat.num}</div>
                <div style={{
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: 12, marginTop: 2,
                }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL — Form */}
      <div style={{
        width: '100%', maxWidth: 520,
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center',
        padding: '48px 48px',
        backgroundColor: 'white',
        boxShadow: '-4px 0 40px rgba(0,0,0,0.06)',
      }}>

        {/* Top link */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', marginBottom: 48,
        }}>
          <Link href="/" style={{
            display: 'flex', alignItems: 'center', gap: 8,
            textDecoration: 'none',
          }}>
            <span style={{fontSize: 22}}>🎓</span>
            <span style={{
              fontSize: 18, fontWeight: 700, color: '#0F172A',
            }}>EduFind</span>
          </Link>
          <span style={{color: '#64748B', fontSize: 14}}>
            No account?{' '}
            <Link href="/register" style={{
              color: '#4F46E5', fontWeight: 600,
              textDecoration: 'none',
            }}>Sign up free</Link>
          </span>
        </div>

        {/* Heading */}
        <div style={{marginBottom: 36}}>
          <h2 style={{
            fontSize: 30, fontWeight: 800,
            color: '#0F172A', margin: '0 0 8px',
          }}>Welcome back 👋</h2>
          <p style={{color: '#64748B', fontSize: 16, margin: 0}}>
            Sign in to continue your college search
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div style={{
            backgroundColor: '#FEF2F2',
            border: '1px solid #FECACA',
            borderRadius: 10, padding: '12px 16px',
            color: '#DC2626', fontSize: 14,
            marginBottom: 20,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div style={{marginBottom: 20}}>
            <label style={{
              display: 'block', fontSize: 14,
              fontWeight: 600, color: '#374151',
              marginBottom: 8,
            }}>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={{
                width: '100%', height: 52,
                border: '2px solid #E2E8F0',
                borderRadius: 12, padding: '0 16px',
                fontSize: 15, color: '#0F172A',
                outline: 'none', boxSizing: 'border-box',
                transition: 'border-color 0.2s',
                backgroundColor: '#F8FAFC',
              }}
              onFocus={e =>
                e.target.style.borderColor = '#4F46E5'}
              onBlur={e =>
                e.target.style.borderColor = '#E2E8F0'}
            />
          </div>

          {/* Password */}
          <div style={{marginBottom: 12}}>
            <label style={{
              display: 'block', fontSize: 14,
              fontWeight: 600, color: '#374151',
              marginBottom: 8,
            }}>Password</label>
            <div style={{position: 'relative'}}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password"
                style={{
                  width: '100%', height: 52,
                  border: '2px solid #E2E8F0',
                  borderRadius: 12,
                  padding: '0 48px 0 16px',
                  fontSize: 15, color: '#0F172A',
                  outline: 'none', boxSizing: 'border-box',
                  transition: 'border-color 0.2s',
                  backgroundColor: '#F8FAFC',
                }}
                onFocus={e =>
                  e.target.style.borderColor = '#4F46E5'}
                onBlur={e =>
                  e.target.style.borderColor = '#E2E8F0'}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute', right: 14,
                  top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none',
                  cursor: 'pointer', fontSize: 18,
                  color: '#94A3B8', padding: 0,
                }}>
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Forgot password */}
          <div style={{
            textAlign: 'right', marginBottom: 28,
          }}>
            <Link href="#" style={{
              color: '#4F46E5', fontSize: 13,
              fontWeight: 500, textDecoration: 'none',
            }}>Forgot password?</Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%', height: 52,
              backgroundColor: loading ? '#818CF8' : '#4F46E5',
              color: 'white', border: 'none',
              borderRadius: 12, fontSize: 16,
              fontWeight: 700, cursor: loading
                ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
              display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 8,
            }}
            onMouseEnter={e => {
              if (!loading)
                e.currentTarget.style.backgroundColor = '#3730A3'
            }}
            onMouseLeave={e => {
              if (!loading)
                e.currentTarget.style.backgroundColor = '#4F46E5'
            }}>
            {loading ? (
              <>
                <span style={{
                  width: 18, height: 18,
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTopColor: 'white',
                  borderRadius: '50%',
                  display: 'inline-block',
                  animation: 'spin 0.8s linear infinite',
                }}/>
                Signing in...
              </>
            ) : 'Sign In →'}
          </button>
        </form>

        {/* Divider */}
        <div style={{
          display: 'flex', alignItems: 'center',
          gap: 16, margin: '28px 0',
        }}>
          <div style={{
            flex: 1, height: 1,
            backgroundColor: '#E2E8F0',
          }}/>
          <span style={{color: '#94A3B8', fontSize: 13}}>
            or continue with
          </span>
          <div style={{
            flex: 1, height: 1,
            backgroundColor: '#E2E8F0',
          }}/>
        </div>

        {/* Google button */}
        <button
          onClick={handleGoogle}
          type="button"
          style={{
            width: '100%', height: 52,
            backgroundColor: 'white',
            border: '2px solid #E2E8F0',
            borderRadius: 12, fontSize: 15,
            fontWeight: 600, color: '#374151',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: 12,
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = '#4F46E5'
            e.currentTarget.style.color = '#4F46E5'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = '#E2E8F0'
            e.currentTarget.style.color = '#374151'
          }}>
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>

        {/* Bottom note */}
        <p style={{
          color: '#94A3B8', fontSize: 12,
          textAlign: 'center', marginTop: 32, lineHeight: 1.6,
        }}>
          By signing in, you agree to our{' '}
          <Link href="#" style={{
            color: '#4F46E5', textDecoration: 'none',
          }}>Terms of Service</Link>
          {' '}and{' '}
          <Link href="#" style={{
            color: '#4F46E5', textDecoration: 'none',
          }}>Privacy Policy</Link>
        </p>

        {/* Spin animation */}
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  )
}
