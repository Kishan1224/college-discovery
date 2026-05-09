'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { TrendingUp, Search } from 'lucide-react'
import { formatFees, formatPackage } from '@/lib/utils'

const exams = [
  'JEE Main', 'JEE Advanced', 'BITSAT', 'VITEEE', 'SRMJEEE',
  'MHT-CET', 'AP EAPCET', 'TS EAPCET'
]

const categories = ['General', 'OBC', 'SC', 'ST', 'EWS']

export default function PredictorPage() {
  const router = useRouter()
  const [exam, setExam] = useState('')
  const [rank, setRank] = useState('')
  const [category, setCategory] = useState('General')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<any[] | null>(null)
  const [error, setError] = useState('')

  const handlePredict = async () => {
    if (!exam || !rank || parseInt(rank) <= 0) {
      setError('Please fill all fields correctly')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch(`/api/predictor?exam=${encodeURIComponent(exam)}&rank=${rank}&category=${category}`)
      const data = await response.json()

      if (response.ok) {
        setResults(data.colleges)
      } else {
        setError(data.error || 'Something went wrong')
      }
    } catch (err) {
      setError('Failed to fetch predictions')
    } finally {
      setLoading(false)
    }
  }

  const getChanceColor = (chance: string) => {
    switch (chance) {
      case 'High': return { bg: '#DCFCE7', color: '#16A34A', border: '#BBF7D0' }
      case 'Moderate': return { bg: '#FEF3C7', color: '#D97706', border: '#FDE68A' }
      case 'Low': return { bg: '#FEE2E2', color: '#DC2626', border: '#FECACA' }
      default: return { bg: '#F3F4F6', color: '#6B7280', border: '#E5E7EB' }
    }
  }

  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px', display: 'flex', gap: 28 }}>
        
        {/* LEFT SIDEBAR - FORM */}
        <div style={{ width: 380, flexShrink: 0 }}>
          <div style={{
            position: 'sticky', top: 80,
            height: 'fit-content',
            backgroundColor: 'white',
            borderRadius: 16,
            border: '1px solid #E2E8F0',
            padding: 32
          }}>
            
            <h2 style={{
              fontSize: 24, fontWeight: 700,
              color: '#0F172A', margin: '0 0 24px'
            }}>
              College Predictor
            </h2>
            
            <p style={{
              color: '#64748B', fontSize: 14,
              lineHeight: 1.6, marginBottom: 24
            }}>
              Find colleges based on your exam rank and category
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              
              {/* Exam Select */}
              <div>
                <label style={{
                  display: 'block', fontSize: 14, fontWeight: 600,
                  color: '#374151', marginBottom: 8
                }}>
                  Select Exam
                </label>
                <select
                  value={exam}
                  onChange={(e) => setExam(e.target.value)}
                  style={{
                    width: '100%', height: 44,
                    border: '1px solid #E2E8F0', borderRadius: 10,
                    padding: '0 12px', fontSize: 14,
                    backgroundColor: 'white'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#4F46E5'}
                  onBlur={(e) => e.target.style.borderColor = '#E2E8F0'}
                >
                  <option value="">Choose an exam</option>
                  {exams.map((e) => (
                    <option key={e} value={e}>{e}</option>
                  ))}
                </select>
              </div>

              {/* Rank Input */}
              <div>
                <label style={{
                  display: 'block', fontSize: 14, fontWeight: 600,
                  color: '#374151', marginBottom: 8
                }}>
                  Your Rank
                </label>
                <input
                  type="number"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                  placeholder="Enter your rank"
                  style={{
                    width: '100%', height: 44,
                    border: '1px solid #E2E8F0', borderRadius: 10,
                    padding: '0 12px', fontSize: 14,
                    backgroundColor: 'white'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#4F46E5'}
                  onBlur={(e) => e.target.style.borderColor = '#E2E8F0'}
                />
              </div>

              {/* Category Select */}
              <div>
                <label style={{
                  display: 'block', fontSize: 14, fontWeight: 600,
                  color: '#374151', marginBottom: 8
                }}>
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={{
                    width: '100%', height: 44,
                    border: '1px solid #E2E8F0', borderRadius: 10,
                    padding: '0 12px', fontSize: 14,
                    backgroundColor: 'white'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#4F46E5'}
                  onBlur={(e) => e.target.style.borderColor = '#E2E8F0'}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Error Message */}
              {error && (
                <div style={{
                  backgroundColor: '#FEE2E2', border: '1px solid #FECACA',
                  borderRadius: 10, padding: 12,
                  color: '#DC2626', fontSize: 14
                }}>
                  {error}
                </div>
              )}

              {/* Predict Button */}
              <button
                onClick={handlePredict}
                disabled={loading}
                style={{
                  width: '100%', height: 44,
                  backgroundColor: loading ? '#94A3B8' : '#4F46E5',
                  color: 'white', border: 'none',
                  borderRadius: 10, fontSize: 14,
                  fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer'
                }}
                onMouseEnter={(e) => {
                  if (!loading) e.currentTarget.style.backgroundColor = '#3730A3'
                }}
                onMouseLeave={(e) => {
                  if (!loading) e.currentTarget.style.backgroundColor = '#4F46E5'
                }}
              >
                {loading ? 'Finding Colleges...' : 'Find My Colleges'}
              </button>
            </div>

            {/* Info Box */}
            <div style={{
              marginTop: 24, padding: 16,
              backgroundColor: '#EEF2FF', borderRadius: 10,
              border: '1px solid #C7D2FE'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  backgroundColor: '#4F46E5', color: 'white',
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 16
                }}>
                  💡
                </div>
                <span style={{ fontWeight: 600, color: '#4F46E5', fontSize: 14 }}>
                  How it works
                </span>
              </div>
              <p style={{ color: '#64748B', fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                Enter your exam details and get personalized college recommendations based on historical cutoffs and placement data.
              </p>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT - RESULTS */}
        <div style={{ flex: 1 }}>
          
          {results === null ? (
            /* Empty State */
            <div style={{
              backgroundColor: 'white',
              borderRadius: 16, border: '1px solid #E2E8F0',
              padding: '60px 40px', textAlign: 'center'
            }}>
              <div style={{
                width: 80, height: 80, borderRadius: '50%',
                backgroundColor: '#F1F5F9', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 24px'
              }}>
                <TrendingUp size={32} color="#94A3B8" />
              </div>
              <h3 style={{
                fontSize: 20, fontWeight: 700,
                color: '#0F172A', margin: '0 0 8px'
              }}>
                Find Your Dream College
              </h3>
              <p style={{
                color: '#64748B', fontSize: 15,
                lineHeight: 1.6, margin: 0, maxWidth: 400
              }}>
                Enter your exam rank and category to get personalized college recommendations based on historical data.
              </p>
            </div>
          ) : results.length === 0 ? (
            /* No Results */
            <div style={{
              backgroundColor: 'white',
              borderRadius: 16, border: '1px solid #E2E8F0',
              padding: '60px 40px', textAlign: 'center'
            }}>
              <div style={{
                width: 80, height: 80, borderRadius: '50%',
                backgroundColor: '#FEE2E2', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 24px'
              }}>
                <Search size={32} color="#DC2626" />
              </div>
              <h3 style={{
                fontSize: 20, fontWeight: 700,
                color: '#0F172A', margin: '0 0 8px'
              }}>
                No Colleges Found
              </h3>
              <p style={{
                color: '#64748B', fontSize: 15,
                lineHeight: 1.6, margin: 0
              }}>
                Try with a different rank or exam category
              </p>
            </div>
          ) : (
            /* Results Grid */
            <div>
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', marginBottom: 24
              }}>
                <h3 style={{
                  fontSize: 18, fontWeight: 700,
                  color: '#0F172A', margin: 0
                }}>
                  {results.length} Colleges Found
                </h3>
                <p style={{
                  color: '#64748B', fontSize: 14, margin: 0
                }}>
                  Based on your {exam} rank
                </p>
              </div>

              <div style={{
                display: 'grid', gap: 16
              }}>
                {results.map((college, index) => {
                  const chanceColors = getChanceColor(college.chance)
                  
                  return (
                    <div
                      key={college.id}
                      style={{
                        backgroundColor: 'white',
                        borderRadius: 16, border: '1px solid #E2E8F0',
                        padding: 20, display: 'flex', gap: 20,
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onClick={() => router.push(`/colleges/${college.slug}`)}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)'
                        e.currentTarget.style.borderColor = '#A5B4FC'
                        e.currentTarget.style.transform = 'translateY(-1px)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = 'none'
                        e.currentTarget.style.borderColor = '#E2E8F0'
                        e.currentTarget.style.transform = 'translateY(0px)'
                      }}
                    >
                      
                      {/* Image */}
                      <div style={{ flexShrink: 0 }}>
                        <img
                          src={college.imageUrl}
                          alt={college.name}
                          style={{
                            width: 120, height: 80, borderRadius: 12,
                            objectFit: 'cover', backgroundColor: '#EEF2FF'
                          }}
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(college.shortName)}&background=4F46E5&color=fff&size=120&bold=true`
                          }}
                        />
                      </div>

                      {/* Content */}
                      <div style={{ flex: 1 }}>
                        <div style={{
                          display: 'flex', justifyContent: 'space-between',
                          alignItems: 'flex-start', marginBottom: 8
                        }}>
                          <h4 style={{
                            fontSize: 16, fontWeight: 700,
                            color: '#0F172A', margin: 0
                          }}>
                            {college.name}
                          </h4>
                          <span style={{
                            backgroundColor: chanceColors.bg,
                            color: chanceColors.color,
                            border: `1px solid ${chanceColors.border}`,
                            borderRadius: 100, padding: '4px 12px',
                            fontSize: 12, fontWeight: 600
                          }}>
                            {college.chance} Chance
                          </span>
                        </div>

                        <p style={{
                          color: '#64748B', fontSize: 13,
                          marginBottom: 12
                        }}>
                          📍 {college.location}
                        </p>

                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(4,1fr)',
                          gap: 0, border: '1px solid #F1F5F9',
                          borderRadius: 8, overflow: 'hidden'
                        }}>
                          {[
                            { label: 'Rating', value: college.rating },
                            { label: 'Fees', value: formatFees(college.annualFees) },
                            { label: 'Placement', value: college.placementPercent + '%' },
                            { label: 'Package', value: formatPackage(college.avgPackage) }
                          ].map((stat, statIndex) => (
                            <div key={stat.label} style={{
                              padding: '8px 12px', textAlign: 'center',
                              borderRight: statIndex < 3 ? '1px solid #F1F5F9' : 'none',
                              backgroundColor: statIndex % 2 === 0 ? 'white' : '#FAFAFA'
                            }}>
                              <div style={{
                                fontSize: 13, fontWeight: 600,
                                color: '#0F172A'
                              }}>
                                {stat.value}
                              </div>
                              <div style={{
                                fontSize: 10, color: '#94A3B8',
                                marginTop: 2, textTransform: 'uppercase'
                              }}>
                                {stat.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
