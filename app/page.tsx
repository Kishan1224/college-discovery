'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Search, ExternalLink, MessageCircle } from 'lucide-react'
import { CollegeCard } from '@/components/colleges/CollegeCard'
import { AnimatedCounter } from '@/components/shared/AnimatedCounter'
import type { College } from '@/types'

interface Question {
  id: string
  title: string
  content: string
  authorName: string
  _count: {
    answers: number
  }
  views: number
  createdAt: string
}

export default function HomePage() {
  const router = useRouter()
  const [featured, setFeatured] = useState<College[]>([])
  const [recentQuestions, setRecentQuestions] = useState<Question[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [collegesRes, questionsRes] = await Promise.all([
          fetch('/api/colleges?limit=6&sortBy=rating'),
          fetch('/api/questions?limit=4')
        ])
        
        const collegesData = await collegesRes.json()
        const questionsData = await questionsRes.json()
        
        setFeatured(collegesData.colleges || [])
        setRecentQuestions(questionsData.questions || [])
      } catch (error) {
        console.error('Failed to fetch data:', error)
      }
    }
    fetchData()
  }, [])

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/colleges?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const handlePredictorSubmit = () => {
    router.push('/predictor')
  }

  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh' }}>
      
      {/* HERO SECTION */}
      <div style={{
        minHeight: '92vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 40%, #F0F9FF 100%)'
      }}>
        
        {/* Dot grid pattern */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          backgroundImage: 'radial-gradient(#C7D2FE 1.5px, transparent 1.5px)',
          backgroundSize: '28px 28px', opacity: 0.5
        }}/>
        
        {/* Floating orbs */}
        <div style={{
          position: 'absolute', top: -100, left: -100, width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(79,70,229,0.12), transparent 70%)',
          animation: 'float1 10s ease-in-out infinite', zIndex: 0, pointerEvents: 'none'
        }}/>
        <div style={{
          position: 'absolute', bottom: -80, right: -80, width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(245,158,11,0.1), transparent 70%)',
          animation: 'float2 12s ease-in-out infinite', zIndex: 0, pointerEvents: 'none'
        }}/>
        <div style={{
          position: 'absolute', top: '40%', right: '15%', width: 300, height: 300,
          background: 'radial-gradient(circle, rgba(16,185,129,0.08), transparent 70%)',
          animation: 'float1 14s ease-in-out infinite reverse', zIndex: 0, pointerEvents: 'none'
        }}/>
        
        {/* Content */}
        <div style={{
          position: 'relative', zIndex: 10, maxWidth: 900,
          margin: '0 auto', padding: '80px 24px 60px', textAlign: 'center'
        }}>
          
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            backgroundColor: 'white', border: '1px solid #C7D2FE',
            borderRadius: 100, padding: '8px 20px',
            fontSize: 14, color: '#4F46E5', fontWeight: 500,
            boxShadow: '0 2px 12px rgba(79,70,229,0.12)',
            marginBottom: 28
          }}>
            🎓 Trusted by 50,000+ students across India
          </div>
          
          {/* H1 */}
          <h1 style={{fontSize: 'clamp(40px,6vw,72px)',
            fontWeight: 800, lineHeight: 1.1, marginBottom: 20}}>
            <span style={{color: '#0F172A'}}>Discover Your </span>
            <span style={{
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Dream College</span>
          </h1>
          
          {/* Subtext */}
          <p style={{fontSize: 20, color: '#64748B', 
            maxWidth: 600, margin: '0 auto 40px',
            lineHeight: 1.7}}>
            Compare 500+ colleges, check real placement data, 
            read student reviews and make the right choice.
          </p>
          
          {/* Search box */}
          <div style={{
            maxWidth: 640, margin: '0 auto',
            backgroundColor: 'white',
            borderRadius: 20, padding: 6,
            boxShadow: '0 8px 40px rgba(79,70,229,0.15)',
            border: '2px solid transparent',
            display: 'flex', alignItems: 'center', gap: 4
          }}>
            <Search size={18} color="#94A3B8" style={{ marginLeft: 10 }} />
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              style={{
                flex: 1, height: 48, border: 'none', outline: 'none',
                fontSize: 16, padding: '0 12px',
                backgroundColor: 'transparent', color: '#0F172A'
              }} 
              placeholder="Search colleges, city, course..."
            />
            <button 
              onClick={handleSearch}
              style={{
                backgroundColor: '#4F46E5', color: 'white',
                border: 'none', borderRadius: 14,
                height: 44, padding: '0 28px',
                fontSize: 15, fontWeight: 600, cursor: 'pointer'
              }}
            >
              Search
            </button>
          </div>
          
          {/* Popular searches */}
          <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
            <span style={{color: '#94A3B8', fontSize: 14}}>Popular: </span>
            {['IIT Colleges', 'NIT Colleges', 'MBA', 'Top Placement'].map((term) => (
              <button
                key={term}
                onClick={() => router.push(`/colleges?search=${encodeURIComponent(term)}`)}
                style={{
                  backgroundColor: 'white', border: '1px solid #E2E8F0',
                  borderRadius: 100, padding: '6px 16px',
                  fontSize: 13, color: '#64748B', cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#A5B4FC'
                  e.currentTarget.style.color = '#4F46E5'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#E2E8F0'
                  e.currentTarget.style.color = '#64748B'
                }}
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* STATS SECTION */}
      <div style={{
        backgroundColor: 'white',
        borderTop: '1px solid #E2E8F0',
        borderBottom: '1px solid #E2E8F0',
        padding: '40px 24px'
      }}>
        <div style={{
          maxWidth: 900, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
          textAlign: 'center', gap: 0
        }}>
          {[
            { label: 'Colleges', value: 500, suffix: '+' },
            { label: 'States', value: 28, suffix: '' },
            { label: 'Courses', value: 200, suffix: '+' },
            { label: 'Students', value: 50, suffix: 'K+' }
          ].map((stat, index) => (
            <div key={stat.label} style={{
              borderRight: index < 3 ? '1px solid #E2E8F0' : 'none',
              padding: '0 16px'
            }}>
              <div style={{fontSize: 40, fontWeight: 800, color: '#4F46E5'}}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div style={{fontSize: 14, color: '#64748B', marginTop: 4}}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURED COLLEGES */}
      <div style={{ backgroundColor: '#F8FAFC', padding: '80px 24px' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          display: 'flex', justifyContent: 'space-between', marginBottom: 32
        }}>
          <div>
            <h2 style={{fontSize: 28, fontWeight: 700, color: '#0F172A', margin: 0}}>
              Top Ranked Colleges
            </h2>
            <div style={{width: 48, height: 3, backgroundColor: '#4F46E5', marginTop: 8}}/>
            <p style={{color: '#64748B', fontSize: 14, marginTop: 8}}>
              Based on NIRF rankings & placement data
            </p>
          </div>
          <a 
            href="/colleges" 
            style={{color: '#4F46E5', fontWeight: 500, textDecoration: 'none'}}
          >
            View All Colleges →
          </a>
        </div>
        
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24}}>
          {featured.map((college) => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
      </div>

      {/* PREDICTOR CTA SECTION */}
      <div style={{
        background: 'linear-gradient(135deg, #4338CA, #4F46E5, #6366F1)',
        padding: '80px 24px'
      }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          display: 'flex', alignItems: 'center', 
          justifyContent: 'space-between', gap: 48,
          flexWrap: 'wrap'
        }}>
          
          {/* Left */}
          <div style={{flex: 1, minWidth: 300}}>
            <p style={{
              color: 'rgba(255,255,255,0.8)', fontSize: 14, fontWeight: 500, margin: 0
            }}>
              🎯 Know Your Chances
            </p>
            <h2 style={{
              color: 'white', fontSize: 36, fontWeight: 700, margin: '8px 0 12px'
            }}>
              Find Colleges That Match Your Rank
            </h2>
            <p style={{
              color: 'rgba(255,255,255,0.75)', fontSize: 16, lineHeight: 1.6, margin: 0
            }}>
              Enter your JEE/BITSAT rank and instantly see 
              which colleges you can get into
            </p>
            
            <div style={{display: 'flex', gap: 24, marginTop: 24}}>
              {[
                '10K+ Students',
                '98% Accuracy', 
                '50+ Exams'
              ].map((stat) => (
                <div key={stat} style={{color: 'white', fontSize: 14}}>
                  <span style={{fontWeight: 700}}>{stat.split(' ')[0]}</span>{' '}
                  <span style={{opacity: 0.8}}>{stat.split(' ').slice(1).join(' ')}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right */}
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 20, padding: 28, minWidth: 340
          }}>
            <h3 style={{
              color: 'white', fontWeight: 600, marginBottom: 20, margin: 0
            }}>
              Check Your Eligibility
            </h3>
            
            <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
              <select style={{
                width: '100%', height: 44,
                backgroundColor: 'rgba(255,255,255,0.15)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: 10, padding: '0 12px',
                color: 'white', fontSize: 14
              }}>
                <option value="">Select Exam</option>
                <option value="jee-main">JEE Main</option>
                <option value="jee-advanced">JEE Advanced</option>
                <option value="bitsat">BITSAT</option>
                <option value="viteee">VITEEE</option>
                <option value="srmjeee">SRMJEEE</option>
                <option value="mht-cet">MHT-CET</option>
                <option value="ap-eapcet">AP EAPCET</option>
                <option value="ts-eapcet">TS EAPCET</option>
              </select>
              
              <input 
                type="number"
                placeholder="Enter your rank e.g. 5000"
                style={{
                  width: '100%', height: 44,
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: 10, padding: '0 12px',
                  color: 'white', fontSize: 14
                }}
              />
              
              <select style={{
                width: '100%', height: 44,
                backgroundColor: 'rgba(255,255,255,0.15)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: 10, padding: '0 12px',
                color: 'white', fontSize: 14
              }}>
                <option value="">Select Category</option>
                <option value="general">General</option>
                <option value="obc">OBC</option>
                <option value="sc">SC</option>
                <option value="st">ST</option>
                <option value="ews">EWS</option>
              </select>
              
              <button 
                onClick={handlePredictorSubmit}
                style={{
                  width: '100%', height: 44,
                  backgroundColor: '#F59E0B',
                  border: 'none', borderRadius: 10,
                  color: '#0F172A', fontSize: 15,
                  fontWeight: 700, cursor: 'pointer'
                }}
              >
                Check Now →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div style={{ backgroundColor: 'white', padding: '80px 24px' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto', textAlign: 'center'
        }}>
          <h2 style={{fontSize: 32, fontWeight: 700, color: '#0F172A', margin: 0}}>
            How EduFind Works
          </h2>
          <p style={{color: '#64748B', marginTop: 8, marginBottom: 48}}>
            Simple steps to find your perfect college
          </p>
          
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 32
          }}>
            {[
              {
                emoji: '🔍',
                title: 'Search',
                desc: 'Browse 500+ colleges with smart filters and find the ones that match your preferences'
              },
              {
                emoji: '⚖️', 
                title: 'Compare',
                desc: 'Compare colleges side by side on fees, placements, rankings and other key parameters'
              },
              {
                emoji: '🎓',
                title: 'Decide',
                desc: 'Read reviews, check cutoffs and make an informed decision about your future'
              }
            ].map((step, index) => (
              <div key={step.title} style={{
                backgroundColor: '#F8FAFC',
                borderRadius: 20, padding: 32,
                border: '1px solid #E2E8F0',
                textAlign: 'center',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#EEF2FF'
                e.currentTarget.style.borderColor = '#C7D2FE'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#F8FAFC'
                e.currentTarget.style.borderColor = '#E2E8F0'
              }}
              >
                <div style={{
                  width: 52, height: 52, borderRadius: '50%',
                  backgroundColor: '#4F46E5', color: 'white',
                  fontSize: 22, fontWeight: 700,
                  display: 'flex', alignItems: 'center', 
                  justifyContent: 'center', margin: '0 auto'
                }}>
                  {index + 1}
                </div>
                <div style={{marginTop: 16, fontSize: 36}}>
                  {step.emoji}
                </div>
                <h3 style={{
                  marginTop: 12, fontSize: 18, fontWeight: 700, color: '#0F172A'
                }}>
                  {step.title}
                </h3>
                <p style={{
                  marginTop: 8, fontSize: 14, color: '#64748B', lineHeight: 1.6
                }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RECENT DISCUSSIONS */}
      <div style={{ backgroundColor: '#F8FAFC', padding: '64px 24px' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          display: 'flex', justifyContent: 'space-between', marginBottom: 32
        }}>
          <div>
            <h2 style={{fontSize: 28, fontWeight: 700, color: '#0F172A', margin: 0}}>
              💬 Recent Discussions
            </h2>
            <div style={{width: 48, height: 3, backgroundColor: '#4F46E5', marginTop: 8}}/>
            <p style={{color: '#64748B', fontSize: 14, marginTop: 8}}>
              Questions from students across India
            </p>
          </div>
          <a 
            href="/qa" 
            style={{color: '#4F46E5', fontWeight: 500, textDecoration: 'none'}}
          >
            View All →
          </a>
        </div>
        
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 20
        }}>
          {recentQuestions.map((question) => (
            <div key={question.id} style={{
              backgroundColor: 'white',
              borderRadius: 16, border: '1px solid #E2E8F0',
              padding: 20, cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onClick={() => router.push(`/qa/${question.id}`)}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)'
              e.currentTarget.style.borderColor = '#A5B4FC'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none'
              e.currentTarget.style.borderColor = '#E2E8F0'
            }}
            >
              <h3 style={{
                fontSize: 16, fontWeight: 600, color: '#0F172A',
                marginBottom: 8, lineHeight: 1.4
              }}>
                {question.title}
              </h3>
              <p style={{
                fontSize: 14, color: '#64748B', lineHeight: 1.5,
                marginBottom: 12, display: '-webkit-box',
                WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}>
                {question.content}
              </p>
              <div style={{
                display: 'flex', gap: 16, fontSize: 13, color: '#94A3B8'
              }}>
                <span>{question.authorName}</span>
                <span>{question._count.answers} answers</span>
                <span>{question.views} views</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
