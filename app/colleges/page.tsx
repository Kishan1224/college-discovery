'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Search, ChevronDown, Bookmark, BookmarkCheck } from 'lucide-react'
import { formatFees, formatPackage } from '@/lib/utils'
import type { College } from '@/types'

function CollegesPageContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [colleges, setColleges] = useState<College[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [savedColleges, setSavedColleges] = useState<Set<string>>(new Set())
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '')
  const [selectedStates, setSelectedStates] = useState<string[]>([])
  const [selectedType, setSelectedType] = useState('')
  const [minFees, setMinFees] = useState('')
  const [maxFees, setMaxFees] = useState('')
  const [selectedRating, setSelectedRating] = useState('')
  const [sortBy, setSortBy] = useState('rating')
  const [expandedFilters, setExpandedFilters] = useState({
    state: true,
    type: true,
    fees: false,
    rating: false
  })

  useEffect(() => {
    fetchColleges()
    fetchSavedColleges()
  }, [searchParams])

  const fetchColleges = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams(searchParams.toString())
      const response = await fetch(`/api/colleges?${params.toString()}`)
      const data = await response.json()
      setColleges(data.colleges || [])
      setTotal(data.total || 0)
    } catch (error) {
      console.error('Failed to fetch colleges:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchSavedColleges = async () => {
    try {
      const response = await fetch('/api/saved')
      if (response.ok) {
        const data = await response.json()
        setSavedColleges(new Set(data.saved || []))
      }
    } catch (error) {
      console.error('Failed to fetch saved colleges:', error)
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F8FAFC' }}>
      {/* Main Container */}
      <div style={{ display: 'flex', maxWidth: '1400px', margin: '0 auto', minHeight: '100vh' }}>
        
        {/* Left Sidebar - Filters */}
        <div style={{
          width: '320px',
          backgroundColor: 'white',
          borderRight: '1px solid #E5E7EB',
          padding: '24px',
          height: '100vh',
          overflowY: 'auto',
          position: 'sticky',
          top: 0
        }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px', color: '#1F2937' }}>
            Filters
          </h2>

          {/* Search */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9CA3AF'
              }} />
              <input
                type="text"
                placeholder="Search colleges..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 12px 12px 40px',
                  border: '1px solid #D1D5DB',
                  borderRadius: '8px',
                  fontSize: '14px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const params = new URLSearchParams(searchParams.toString())
                    if (searchTerm) {
                      params.set('search', searchTerm)
                    } else {
                      params.delete('search')
                    }
                    router.push(`/colleges?${params.toString()}`)
                  }
                }}
              />
            </div>
          </div>

          {/* Apply Filters Button */}
          <button
            onClick={() => {
              const params = new URLSearchParams(searchParams.toString())
              if (searchTerm) params.set('search', searchTerm)
              if (selectedStates.length > 0) params.set('states', selectedStates.join(','))
              if (selectedType) params.set('type', selectedType)
              if (minFees) params.set('minFees', minFees)
              if (maxFees) params.set('maxFees', maxFees)
              if (selectedRating) params.set('rating', selectedRating)
              if (sortBy) params.set('sortBy', sortBy)
              router.push(`/colleges?${params.toString()}`)
            }}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#4F46E5',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              marginTop: '24px'
            }}
          >
            Apply Filters
          </button>
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          {/* Header */}
          <div style={{ marginBottom: '32px' }}>
            <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#1F2937', marginBottom: '8px' }}>
              Colleges
            </h1>
            <p style={{ color: '#64748B', fontSize: '16px', margin: 0 }}>
              Find your dream college from {total || 0}+ institutions
            </p>
          </div>

          {/* Results Grid */}
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid #E5E7EB',
                  height: '280px'
                }}>
                  <div style={{ width: '60px', height: '12px', backgroundColor: '#E5E7EB', borderRadius: '4px', marginBottom: '16px' }} />
                  <div style={{ width: '80%', height: '16px', backgroundColor: '#E5E7EB', borderRadius: '4px', marginBottom: '12px' }} />
                  <div style={{ width: '100%', height: '140px', backgroundColor: '#E5E7EB', borderRadius: '4px', marginBottom: '16px' }} />
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
              {colleges.map((college) => (
                <div key={college.id} style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '1px solid #E5E7EB',
                  transition: 'all 0.2s',
                  cursor: 'pointer'
                }}>
                  {/* College Image */}
                  <div style={{ height: '160px', backgroundColor: '#F8FAFC', position: 'relative', overflow: 'hidden' }}>
                    <img 
                      src={`https://picsum.photos/400/200?random=${college.id}`} 
                      alt={college.name}
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover' 
                      }} 
                    />
                    <div style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {college.rating}★
                    </div>
                  </div>

                  {/* College Info */}
                  <div style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <div>
                        <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1F2937', margin: '0 0 4px', lineHeight: '1.3' }}>
                          {college.name}
                        </h3>
                        <p style={{ color: '#64748B', fontSize: '14px', margin: 0 }}>
                          {college.location}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => {
                            const newSaved = new Set(savedColleges)
                            if (newSaved.has(college.id)) {
                              newSaved.delete(college.id)
                            } else {
                              newSaved.add(college.id)
                            }
                            setSavedColleges(newSaved)
                          }}
                          style={{
                            padding: '8px',
                            backgroundColor: savedColleges.has(college.id) ? '#FEF3C7' : 'white',
                            border: '1px solid #D1D5DB',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          {savedColleges.has(college.id) ? (
                            <BookmarkCheck size={16} color="#4F46E5" />
                          ) : (
                            <Bookmark size={16} color="#64748B" />
                          )}
                        </button>
                        <a
                          href={`/colleges/${college.slug}`}
                          style={{
                            padding: '8px',
                            backgroundColor: 'white',
                            border: '1px solid #D1D5DB',
                            borderRadius: '6px',
                            textDecoration: 'none',
                            color: '#4F46E5',
                            fontSize: '14px',
                            fontWeight: '500',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            cursor: 'pointer'
                          }}
                        >
                          View Details
                        </a>
                      </div>
                    </div>

                    {/* Stats */}
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '12px' }}>
                      <div style={{ flex: 1, textAlign: 'center' }}>
                        <div style={{ fontSize: '12px', color: '#64748B', marginBottom: '4px' }}>Fees</div>
                        <div style={{ fontSize: '16px', fontWeight: '700', color: '#1F2937' }}>
                          {formatFees(college.annualFees)}
                        </div>
                      </div>
                      <div style={{ flex: 1, textAlign: 'center' }}>
                        <div style={{ fontSize: '12px', color: '#64748B', marginBottom: '4px' }}>Package</div>
                        <div style={{ fontSize: '16px', fontWeight: '700', color: '#1F2937' }}>
                          {formatPackage(college.avgPackage)} LPA
                        </div>
                      </div>
                      <div style={{ flex: 1, textAlign: 'center' }}>
                        <div style={{ fontSize: '12px', color: '#64748B', marginBottom: '4px' }}>Placement</div>
                        <div style={{ fontSize: '16px', fontWeight: '700', color: '#1F2937' }}>
                          {college.placementPercent}%
                        </div>
                      </div>
                    </div>

                    {/* Tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {college.type && (
                        <span style={{
                          padding: '4px 8px',
                          backgroundColor: '#EFF6FF',
                          color: '#1D4ED8',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: '500'
                        }}>
                          {college.type}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function CollegesPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CollegesPageContent />
    </Suspense>
  )
}
