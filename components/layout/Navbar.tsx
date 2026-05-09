'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { useState, useEffect } from 'react'
import { GraduationCap, Menu, X, ChevronDown } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Colleges', href: '/colleges' },
  { label: 'Compare', href: '/colleges/compare' },
  { label: 'Predictor', href: '/predictor' },
  { label: 'Discussion', href: '/qa' },
]

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { data: session } = useSession()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav style={{
        position:'sticky',top:0,zIndex:50,
        backgroundColor:'white',
        borderBottom:'1px solid #E2E8F0',
        boxShadow: scrolled 
          ? '0 2px 12px rgba(0,0,0,0.08)' : 'none',
        transition:'box-shadow 0.2s'
      }}>
        <div style={{
          maxWidth:1280,margin:'0 auto',
          padding:'0 24px',height:64,
          display:'flex',alignItems:'center',
          justifyContent:'space-between'
        }}>
          
          {/* Logo */}
          <Link href="/" style={{
            display:'flex',alignItems:'center',
            gap:8,textDecoration:'none'
          }}>
            <GraduationCap size={28} color="#4F46E5" />
            <span style={{fontSize:20,fontWeight:700,
              color:'#0F172A'}}>EduFind</span>
          </Link>

          {/* Desktop Nav */}
          <div style={{
            display:'flex',alignItems:'center',gap:4
          }} className="hidden md:flex">
            {navLinks.map(link => {
              const active = pathname === link.href
              return (
                <Link key={link.href} href={link.href}
                  style={{
                    padding:'8px 16px',borderRadius:8,
                    fontSize:14,fontWeight: active ? 600 : 500,
                    color: active ? '#4F46E5' : '#475569',
                    backgroundColor: active ? '#EEF2FF' : 'transparent',
                    textDecoration:'none',
                    transition:'all 0.15s'
                  }}
                  onMouseEnter={e => {
                    if(!active) {
                      e.currentTarget.style.backgroundColor='#EEF2FF'
                      e.currentTarget.style.color='#4F46E5'
                    }
                  }}
                  onMouseLeave={e => {
                    if(!active) {
                      e.currentTarget.style.backgroundColor='transparent'
                      e.currentTarget.style.color='#475569'
                    }
                  }}>
                  {link.label}
                </Link>
              )
            })}
          </div>

          {/* Right side */}
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            {session ? (
              <div style={{position:'relative'}}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  style={{
                    display:'flex',alignItems:'center',gap:6,
                    backgroundColor:'transparent',border:'none',
                    cursor:'pointer',padding:'6px 8px',
                    borderRadius:8
                  }}>
                  <div style={{
                    width:36,height:36,borderRadius:'50%',
                    backgroundColor:'#4F46E5',
                    display:'flex',alignItems:'center',
                    justifyContent:'center',
                    color:'white',fontWeight:700,fontSize:14
                  }}>
                    {session.user?.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <ChevronDown size={14} color="#64748B" />
                </button>
                {dropdownOpen && (
                  <div style={{
                    position:'absolute',right:0,top:'calc(100% + 8px)',
                    backgroundColor:'white',
                    border:'1px solid #E2E8F0',
                    borderRadius:12,
                    boxShadow:'0 8px 30px rgba(0,0,0,0.12)',
                    minWidth:180,overflow:'hidden',zIndex:100
                  }}>
                    {[
                      {label:'Dashboard',href:'/dashboard'},
                      {label:'Saved Colleges',href:'/dashboard'},
                    ].map(item => (
                      <Link key={item.label} href={item.href}
                        onClick={() => setDropdownOpen(false)}
                        style={{
                          display:'block',padding:'10px 16px',
                          fontSize:14,color:'#374151',
                          textDecoration:'none',
                          borderBottom:'1px solid #F1F5F9'
                        }}
                        onMouseEnter={e=>
                          e.currentTarget.style.backgroundColor='#EEF2FF'}
                        onMouseLeave={e=>
                          e.currentTarget.style.backgroundColor='white'}>
                        {item.label}
                      </Link>
                    ))}
                    <button
                      onClick={() => signOut()}
                      style={{
                        width:'100%',padding:'10px 16px',
                        fontSize:14,color:'#EF4444',
                        backgroundColor:'transparent',
                        border:'none',cursor:'pointer',
                        textAlign:'left'
                      }}
                      onMouseEnter={e=>
                        (e.currentTarget.style.backgroundColor='#FFF5F5')}
                      onMouseLeave={e=>
                        (e.currentTarget.style.backgroundColor='transparent')}>
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/login" style={{
                  padding:'8px 16px',borderRadius:8,
                  fontSize:14,fontWeight:500,
                  color:'#475569',textDecoration:'none',
                  border:'1px solid #E2E8F0',
                  transition:'all 0.15s'
                }}
                onMouseEnter={e=>{
                  e.currentTarget.style.borderColor='#A5B4FC'
                  e.currentTarget.style.color='#4F46E5'
                }}
                onMouseLeave={e=>{
                  e.currentTarget.style.borderColor='#E2E8F0'
                  e.currentTarget.style.color='#475569'
                }}>
                  Login
                </Link>
                <Link href="/register" style={{
                  padding:'8px 16px',borderRadius:8,
                  fontSize:14,fontWeight:600,
                  color:'white',textDecoration:'none',
                  backgroundColor:'#4F46E5',
                  transition:'all 0.15s'
                }}
                onMouseEnter={e=>
                  e.currentTarget.style.backgroundColor='#3730A3'}
                onMouseLeave={e=>
                  e.currentTarget.style.backgroundColor='#4F46E5'}>
                  Sign Up Free
                </Link>
              </>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                backgroundColor:'transparent',border:'none',
                cursor:'pointer',padding:4
              }}>
              {mobileOpen 
                ? <X size={24} color="#0F172A" />
                : <Menu size={24} color="#0F172A" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div style={{
            borderTop:'1px solid #E2E8F0',
            backgroundColor:'white',
            padding:'16px 24px 24px'
          }}>
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  display:'block',padding:'12px 0',
                  fontSize:15,fontWeight:500,
                  color: pathname===link.href ? '#4F46E5' : '#374151',
                  textDecoration:'none',
                  borderBottom:'1px solid #F1F5F9'
                }}>
                {link.label}
              </Link>
            ))}
            <div style={{marginTop:16,display:'flex',gap:8}}>
              <Link href="/login" style={{
                flex:1,padding:'10px 0',textAlign:'center',
                border:'1px solid #E2E8F0',borderRadius:8,
                fontSize:14,color:'#374151',textDecoration:'none'
              }}>Login</Link>
              <Link href="/register" style={{
                flex:1,padding:'10px 0',textAlign:'center',
                backgroundColor:'#4F46E5',borderRadius:8,
                fontSize:14,color:'white',textDecoration:'none'
              }}>Sign Up</Link>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
