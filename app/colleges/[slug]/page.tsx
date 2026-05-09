'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { ExternalLink, Bookmark, BookmarkCheck } from 'lucide-react'
import { formatFees, formatPackage } from '@/lib/utils'
import type { College } from '@/types'

export default function CollegeDetailPage() {
  const params = useParams<{ slug: string }>()
  const [college, setCollege] = useState<College | null>(null)
  const [loading, setLoading] = useState(true)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const fetchCollege = async () => {
      try {
        const res = await fetch(`/api/colleges/${params.slug}`)
        if (!res.ok) return
        const json = await res.json()
        setCollege(json)
      } catch (error) {
        console.error('Failed to fetch college:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchCollege()
  }, [params.slug])

  useEffect(() => {
    const checkSaved = async () => {
      if (!college) return
      try {
        const res = await fetch('/api/saved')
        if (res.ok) {
          const savedColleges = await res.json()
          setSaved(savedColleges.some((c: College) => c.id === college.id))
        }
      } catch (error) {
        console.error('Failed to check saved status:', error)
      }
    }
    checkSaved()
  }, [college])

  const toggleSave = async () => {
    if (!college) return
    try {
      await fetch('/api/saved', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collegeId: college.id })
      })
      setSaved(!saved)
    } catch (error) {
      console.error('Failed to toggle save:', error)
    }
  }

  if (loading) {
    return (
      <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh' }}>
        <div style={{ backgroundColor: 'white', borderBottom: '1px solid #E2E8F0' }}>
          <div style={{ height: 220, backgroundColor: '#F1F5F9' }} />
        </div>
      </div>
    )
  }

  if (!college) {
    return (
      <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#0F172A', marginBottom: 8 }}>College not found</h2>
          <p style={{ color: '#64748B' }}>The college you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh' }}>
      
      {/* HERO CARD */}
      <div style={{ backgroundColor: 'white', borderBottom: '1px solid #E2E8F0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          
          {/* Banner image */}
          <div style={{
            height: 220, position: 'relative',
            overflow: 'hidden',
            marginLeft: -24, marginRight: -24
          }}>
            <img
              src={college.bannerUrl || college.imageUrl}
              alt={college.name}
              style={{
                width: '100%', height: '100%',
                objectFit: 'cover'
              }}
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.style.background = 'linear-gradient(135deg, #4F46E5, #7C3AED)'
                target.src = ''
              }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.1))'
            }}/>
          </div>
          
          {/* College info below banner */}
          <div style={{ padding: '24px 0 0' }}>
            
            {/* Name row */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start', flexWrap: 'wrap', gap: 16
            }}>
              <div>
                <h1 style={{
                  fontSize: 32, fontWeight: 800,
                  color: '#0F172A', margin: 0
                }}>
                  {college.name}
                </h1>
                <p style={{
                  color: '#64748B', fontSize: 15,
                  marginTop: 6, display: 'flex',
                  alignItems: 'center', gap: 16, flexWrap: 'wrap'
                }}>
                  <span>📍 {college.city}, {college.state}</span>
                  <span>⭐ {college.rating}</span>
                  <span>Est. {college.established}</span>
                  <span>{college.type}</span>
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {college.accreditation && (
                  <span style={{
                    backgroundColor: '#DBEAFE', color: '#2563EB',
                    borderRadius: 100, padding: '4px 12px',
                    fontSize: 13, fontWeight: 600
                  }}>
                    {college.accreditation}
                  </span>
                )}
                {college.ranking && (
                  <span style={{
                    backgroundColor: '#F1F5F9', color: '#64748B',
                    borderRadius: 100, padding: '4px 10px', fontSize: 12
                  }}>
                    #{college.ranking} NIRF
                  </span>
                )}
              </div>
            </div>
            
            {/* Stats row */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4,1fr)',
              gap: 0, marginTop: 24,
              border: '1px solid #E2E8F0',
              borderRadius: 12, overflow: 'hidden'
            }}>
              {[
                { label: 'Annual Fees', value: formatFees(college.annualFees) },
                { label: 'Placement', value: college.placementPercent + '%' },
                { label: 'Avg Package', value: formatPackage(college.avgPackage) },
                { label: 'College Type', value: college.type }
              ].map((stat, index) => (
                <div key={stat.label} style={{
                  padding: '16px 20px', textAlign: 'center',
                  borderRight: index < 3 ? '1px solid #E2E8F0' : 'none',
                  backgroundColor: index % 2 === 0 ? 'white' : '#FAFAFA'
                }}>
                  <div style={{
                    fontSize: 20, fontWeight: 700,
                    color: '#4F46E5'
                  }}>
                    {stat.value}
                  </div>
                  <div style={{
                    fontSize: 12, color: '#94A3B8',
                    marginTop: 4, textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Action buttons */}
            <div style={{
              display: 'flex', gap: 12,
              padding: '20px 0', flexWrap: 'wrap'
            }}>
              <button
                onClick={toggleSave}
                style={{
                  backgroundColor: saved ? '#F59E0B' : '#4F46E5',
                  color: 'white', border: 'none',
                  borderRadius: 10, padding: '10px 20px',
                  fontSize: 14, fontWeight: 600, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 6
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = saved ? '#D97706' : '#3730A3'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = saved ? '#F59E0B' : '#4F46E5'
                }}
              >
                {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                {saved ? 'Saved' : 'Save College'}
              </button>
              
              <button
                style={{
                  backgroundColor: 'white',
                  border: '1px solid #C7D2FE', color: '#4F46E5',
                  borderRadius: 10, padding: '10px 20px',
                  fontSize: 14, fontWeight: 600, cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#EEF2FF'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'white'
                }}
              >
                ⚖️ Compare
              </button>
              
              {college.website && (
                <a
                  href={college.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center', gap: 6,
                    backgroundColor: '#4F46E5', color: 'white',
                    padding: '10px 20px', borderRadius: 10,
                    fontSize: 14, fontWeight: 600,
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#3730A3'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#4F46E5'
                  }}
                >
                  🌐 Visit Official Website
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT SECTIONS */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px' }}>
        
        {/* Overview */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: 16, border: '1px solid #E2E8F0',
          padding: 32, marginBottom: 24
        }}>
          <h2 style={{
            fontSize: 24, fontWeight: 700,
            color: '#0F172A', margin: '0 0 16px'
          }}>
            Overview
          </h2>
          <p style={{
            color: '#64748B', fontSize: 15,
            lineHeight: 1.7, margin: 0
          }}>
            {college.description || 'No description available for this college.'}
          </p>
        </div>

        {/* Courses */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: 16, border: '1px solid #E2E8F0',
          padding: 32, marginBottom: 24
        }}>
          <h2 style={{
            fontSize: 24, fontWeight: 700,
            color: '#0F172A', margin: '0 0 24px'
          }}>
            Courses Offered
          </h2>
          {college.courses && college.courses.length > 0 ? (
            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%', borderCollapse: 'collapse',
                fontSize: 14
              }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <th style={{ padding: '12px 16px', textAlign: 'left', color: '#374151', fontWeight: 600 }}>
                      Course Name
                    </th>
                    <th style={{ padding: '12px 16px', textAlign: 'center', color: '#374151', fontWeight: 600 }}>
                      Level
                    </th>
                    <th style={{ padding: '12px 16px', textAlign: 'center', color: '#374151', fontWeight: 600 }}>
                      Duration
                    </th>
                    <th style={{ padding: '12px 16px', textAlign: 'center', color: '#374151', fontWeight: 600 }}>
                      Fees
                    </th>
                    <th style={{ padding: '12px 16px', textAlign: 'center', color: '#374151', fontWeight: 600 }}>
                      Seats
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {college.courses.map((course, index) => (
                    <tr key={course.id} style={{
                      borderBottom: '1px solid #F1F5F9',
                      backgroundColor: index % 2 === 0 ? 'white' : '#FAFAFA'
                    }}>
                      <td style={{ padding: '12px 16px', color: '#374151' }}>
                        {course.name}
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'center', color: '#64748B' }}>
                        {course.level}
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'center', color: '#64748B' }}>
                        {course.duration}
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'center', color: '#374151', fontWeight: 600 }}>
                        {formatFees(course.fees)}
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'center', color: '#64748B' }}>
                        {course.seats}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{ color: '#64748B', textAlign: 'center', padding: '40px 0' }}>
              No course information available.
            </p>
          )}
        </div>

        {/* Reviews */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: 16, border: '1px solid #E2E8F0',
          padding: 32
        }}>
          <h2 style={{
            fontSize: 24, fontWeight: 700,
            color: '#0F172A', margin: '0 0 24px'
          }}>
            Student Reviews
          </h2>
          {college.reviews && college.reviews.length > 0 ? (
            <div style={{
              display: 'grid', gap: 20,
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'
            }}>
              {college.reviews.map((review) => (
                <div key={review.id} style={{
                  border: '1px solid #F1F5F9',
                  borderRadius: 12, padding: 20
                }}>
                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'flex-start', marginBottom: 12
                  }}>
                    <div>
                      <h4 style={{
                        fontSize: 16, fontWeight: 600,
                        color: '#0F172A', margin: '0 0 4px'
                      }}>
                        {review.title}
                      </h4>
                      <p style={{
                        fontSize: 13, color: '#64748B', margin: 0
                      }}>
                        {review.author} • {review.batch} • {review.course}
                      </p>
                    </div>
                    <div style={{
                      display: 'flex', gap: 2
                    }}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} style={{
                          color: i < review.rating ? '#F59E0B' : '#E5E7EB',
                          fontSize: 16
                        }}>
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <p style={{
                    color: '#64748B', fontSize: 14,
                    lineHeight: 1.6, margin: 0
                  }}>
                    {review.content}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#64748B', textAlign: 'center', padding: '40px 0' }}>
              No reviews available for this college yet.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
