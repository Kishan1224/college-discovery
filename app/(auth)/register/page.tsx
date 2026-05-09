'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { signIn } from 'next-auth/react'

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    name: '', email: '',
    password: '', confirm: '',
  })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const strength = (p: string) => {
    let s = 0
    if (p.length >= 8) s++
    if (/[A-Z]/.test(p)) s++
    if (/[0-9]/.test(p)) s++
    if (/[^A-Za-z0-9]/.test(p)) s++
    return s
  }
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong']
  const strengthColor = [
    '', '#EF4444', '#F59E0B', '#10B981', '#059669',
  ]
  const s = strength(form.password)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.name || !form.email ||
        !form.password || !form.confirm) {
      setError('Please fill in all fields')
      return
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match')
      return
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Registration failed')
        return
      }
      await signIn('credentials', {
        email: form.email,
        password: form.password,
        redirect: false,
      })
      router.push('/dashboard')
    } catch {
      setError('Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%', height: 50,
    border: '2px solid #E2E8F0',
    borderRadius: 12, padding: '0 16px',
    fontSize: 15, color: '#0F172A',
    outline: 'none', boxSizing: 'border-box' as const,
    backgroundColor: '#F8FAFC',
    transition: 'border-color 0.2s',
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      backgroundColor: '#F8FAFC',
    }}>

      {/* LEFT PANEL */}
      <div style={{
        flex: 1,
        background: 'linear-gradient(145deg, #7C3AED 0%, #6D28D9 50%, #4F46E5 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '60px 48px',
        position: 'relative',
        overflow: 'hidden',
      }} className="hidden lg:flex">

        <div style={{
          position: 'absolute', top: -60, right: -60,
          width: 280, height: 280, borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)',
        }}/>
        <div style={{
          position: 'absolute', bottom: -80, left: -40,
          width: 320, height: 320, borderRadius: '50%',
          background: 'rgba(255,255,255,0.04)',
        }}/>

        <div style={{
          position: 'relative', zIndex: 1,
          textAlign: 'center', maxWidth: 380,
        }}>
          <div style={{
            fontSize: 64, marginBottom: 24,
          }}>🚀</div>

          <h2 style={{
            color: 'white', fontSize: 34,
            fontWeight: 800, lineHeight: 1.2,
            margin: '0 0 16px',
          }}>
            Start Your College<br/>Journey Today
          </h2>

          <p style={{
            color: 'rgba(255,255,255,0.75)',
            fontSize: 16, lineHeight: 1.7,
            margin: '0 0 40px',
          }}>
            Create a free account and unlock access to
            500+ college profiles, comparison tools,
            and personalized recommendations.
          </p>

          {/* Benefit cards */}
          {[
            {icon: '🔖', text: 'Save colleges to your wishlist'},
            {icon: '⚖️', text: 'Compare up to 3 colleges at once'},
            {icon: '🎯', text: 'Get personalized rank predictions'},
            {icon: '💬', text: 'Join student discussions'},
          ].map((b, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center',
              gap: 14, marginBottom: 16,
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: 12, padding: '12px 16px',
              textAlign: 'left',
              border: '1px solid rgba(255,255,255,0.12)',
            }}>
              <span style={{fontSize: 22}}>{b.icon}</span>
              <span style={{
                color: 'rgba(255,255,255,0.9)',
                fontSize: 14, fontWeight: 500,
              }}>{b.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL — Form */}
      <div style={{
        width: '100%', maxWidth: 540,
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center',
        padding: '48px 48px',
        backgroundColor: 'white',
        boxShadow: '-4px 0 40px rgba(0,0,0,0.06)',
        overflowY: 'auto',
      }}>

        {/* Top */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', marginBottom: 40,
        }}>
          <Link href="/" style={{
            display: 'flex', alignItems: 'center',
            gap: 8, textDecoration: 'none',
          }}>
            <span style={{fontSize: 22}}>🎓</span>
            <span style={{
              fontSize: 18, fontWeight: 700, color: '#0F172A',
            }}>EduFind</span>
          </Link>
          <span style={{color: '#64748B', fontSize: 14}}>
            Have account?{' '}
            <Link href="/login" style={{
              color: '#4F46E5', fontWeight: 600,
              textDecoration: 'none',
            }}>Sign in</Link>
          </span>
        </div>

        {/* Heading */}
        <div style={{marginBottom: 32}}>
          <h2 style={{
            fontSize: 28, fontWeight: 800,
            color: '#0F172A', margin: '0 0 8px',
          }}>Create your account ✨</h2>
          <p style={{color: '#64748B', fontSize: 15, margin: 0}}>
            Free forever. No credit card required.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div style={{
            backgroundColor: '#FEF2F2',
            border: '1px solid #FECACA',
            borderRadius: 10, padding: '12px 16px',
            color: '#DC2626', fontSize: 14,
            marginBottom: 20,
          }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div style={{marginBottom: 18}}>
            <label style={{
              display: 'block', fontSize: 13,
              fontWeight: 600, color: '#374151',
              marginBottom: 7, textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}>Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={e =>
                setForm({...form, name: e.target.value})}
              placeholder="Rahul Sharma"
              style={inputStyle}
              onFocus={e =>
                e.target.style.borderColor = '#4F46E5'}
              onBlur={e =>
                e.target.style.borderColor = '#E2E8F0'}
            />
          </div>

          {/* Email */}
          <div style={{marginBottom: 18}}>
            <label style={{
              display: 'block', fontSize: 13,
              fontWeight: 600, color: '#374151',
              marginBottom: 7, textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}>Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={e =>
                setForm({...form, email: e.target.value})}
              placeholder="you@example.com"
              style={inputStyle}
              onFocus={e =>
                e.target.style.borderColor = '#4F46E5'}
              onBlur={e =>
                e.target.style.borderColor = '#E2E8F0'}
            />
          </div>

          {/* Password */}
          <div style={{marginBottom: 8}}>
            <label style={{
              display: 'block', fontSize: 13,
              fontWeight: 600, color: '#374151',
              marginBottom: 7, textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}>Password</label>
            <div style={{position: 'relative'}}>
              <input
                type={showPass ? 'text' : 'password'}
                value={form.password}
                onChange={e =>
                  setForm({...form, password: e.target.value})}
                placeholder="Min. 8 characters"
                style={{...inputStyle, paddingRight: 48}}
                onFocus={e =>
                  e.target.style.borderColor = '#4F46E5'}
                onBlur={e =>
                  e.target.style.borderColor = '#E2E8F0'}
              />
              <button type="button"
                onClick={() => setShowPass(!showPass)}
                style={{
                  position: 'absolute', right: 14,
                  top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none',
                  cursor: 'pointer', fontSize: 18,
                  color: '#94A3B8', padding: 0,
                }}>
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Password strength */}
          {form.password.length > 0 && (
            <div style={{marginBottom: 18}}>
              <div style={{
                display: 'flex', gap: 4, marginBottom: 4,
              }}>
                {[1,2,3,4].map(i => (
                  <div key={i} style={{
                    flex: 1, height: 4, borderRadius: 2,
                    backgroundColor: i <= s
                      ? strengthColor[s] : '#E2E8F0',
                    transition: 'background-color 0.3s',
                  }}/>
                ))}
              </div>
              <span style={{
                fontSize: 12, color: strengthColor[s],
                fontWeight: 600,
              }}>
                {strengthLabel[s]}
              </span>
            </div>
          )}

          {/* Confirm password */}
          <div style={{marginBottom: 28}}>
            <label style={{
              display: 'block', fontSize: 13,
              fontWeight: 600, color: '#374151',
              marginBottom: 7, textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}>Confirm Password</label>
            <input
              type="password"
              value={form.confirm}
              onChange={e =>
                setForm({...form, confirm: e.target.value})}
              placeholder="Repeat your password"
              style={{
                ...inputStyle,
                borderColor: form.confirm && form.password
                  !== form.confirm ? '#EF4444' : '#E2E8F0',
              }}
              onFocus={e =>
                e.target.style.borderColor = '#4F46E5'}
              onBlur={e => {
                e.target.style.borderColor =
                  form.confirm && form.password !== form.confirm
                    ? '#EF4444' : '#E2E8F0'
              }}
            />
            {form.confirm && form.password !== form.confirm && (
              <p style={{
                color: '#EF4444', fontSize: 12,
                marginTop: 4,
              }}>Passwords do not match</p>
            )}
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
              fontWeight: 700,
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 8,
              transition: 'all 0.2s',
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
                Creating account...
              </>
            ) : 'Create Free Account →'}
          </button>

          {/* Divider */}
          <div style={{
            display: 'flex', alignItems: 'center',
            gap: 16, margin: '24px 0',
          }}>
            <div style={{flex:1, height:1, backgroundColor:'#E2E8F0'}}/>
            <span style={{color:'#94A3B8', fontSize:13}}>
              or sign up with
            </span>
            <div style={{flex:1, height:1, backgroundColor:'#E2E8F0'}}/>
          </div>

          {/* Google */}
          <button
            type="button"
            onClick={() =>
              signIn('google', {callbackUrl: '/dashboard'})}
            style={{
              width: '100%', height: 50,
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
        </form>

        <p style={{
          color: '#94A3B8', fontSize: 12,
          textAlign: 'center', marginTop: 24,
          lineHeight: 1.6,
        }}>
          By creating an account, you agree to our{' '}
          <Link href="#" style={{
            color: '#4F46E5', textDecoration: 'none',
          }}>Terms</Link>
          {' '}and{' '}
          <Link href="#" style={{
            color: '#4F46E5', textDecoration: 'none',
          }}>Privacy Policy</Link>
        </p>

        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  )
}
