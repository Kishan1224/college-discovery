'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Plus, X, Search, ExternalLink } from 'lucide-react';
import { formatFees, formatPackage } from '@/lib/utils';

interface College {
  id: string;
  name: string;
  shortName: string;
  location: string;
  city: string;
  state: string;
  type: string;
  established: number;
  accreditation: string;
  rating: number;
  annualFees: number;
  placementPercent: number;
  avgPackage: number;
  highestPackage: number;
  ranking?: number;
  website?: string;
  imageUrl: string;
}

function ComparePageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [colleges, setColleges] = useState<College[]>([]);
  const [selectedColleges, setSelectedColleges] = useState<College[]>([]);
  const [showSearchModal, setShowSearchModal] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<College[]>([]);
  const [loading, setLoading] = useState(false);

  const ids = searchParams.get('ids')?.split(',').filter(Boolean) || [];

  useEffect(() => {
    if (ids.length >= 2) {
      fetchColleges();
    }
  }, [ids]);

  useEffect(() => {
    if (searchQuery) {
      searchColleges();
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const fetchColleges = async () => {
    try {
      const response = await fetch(`/api/compare?ids=${ids.join(',')}`);
      const data = await response.json();
      setSelectedColleges(data.colleges || []);
    } catch (error) {
      console.error('Failed to fetch colleges:', error);
    }
  };

  const searchColleges = async () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/colleges?search=${encodeURIComponent(searchQuery)}`);
      const data = await response.json();
      setSearchResults(data.colleges?.slice(0, 5) || []);
    } catch (error) {
      console.error('Failed to search colleges:', error);
    } finally {
      setLoading(false);
    }
  };

  const addCollege = (college: College, index: number) => {
    const newColleges = [...selectedColleges];
    newColleges[index] = college;
    setSelectedColleges(newColleges);
    setShowSearchModal(null);
    setSearchQuery('');
    setSearchResults([]);
    
    // Update URL
    const newIds = newColleges.filter(c => c).map(c => c.id);
    router.push(`/colleges/compare?ids=${newIds.join(',')}`);
  };

  const removeCollege = (index: number) => {
    const newColleges = [...selectedColleges];
    newColleges[index] = null as any;
    setSelectedColleges(newColleges);
    
    // Update URL
    const newIds = newColleges.filter(c => c).map(c => c.id);
    if (newIds.length >= 2) {
      router.push(`/colleges/compare?ids=${newIds.join(',')}`);
    } else {
      router.push('/colleges/compare');
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F8FAFC' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: 'center', marginBottom: '2rem' }}
        >
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1F2937', marginBottom: '0.5rem' }}>
            Compare Colleges
          </h1>
          <p style={{ color: '#6B7280' }}>
            Compare up to 3 colleges side by side to make the best choice
          </p>
        </motion.div>

        {/* College Selection */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              style={{
                backgroundColor: 'white',
                borderRadius: '0.75rem',
                border: '2px dashed #D1D5DB',
                padding: '1.5rem',
              }}
            >
              {selectedColleges[index] ? (
                <div style={{ position: 'relative' }}>
                  <button
                    onClick={() => removeCollege(index)}
                    style={{
                      position: 'absolute',
                      top: '-0.5rem',
                      right: '-0.5rem',
                      width: '2rem',
                      height: '2rem',
                      backgroundColor: '#EF4444',
                      color: 'white',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <X size={16} />
                  </button>
                  
                  <div style={{ textAlign: 'center' }}>
                    <img
                      src={selectedColleges[index].imageUrl}
                      alt={selectedColleges[index].name}
                      style={{
                        width: '5rem',
                        height: '5rem',
                        margin: '0 auto 1rem',
                        borderRadius: '0.5rem',
                        objectFit: 'cover',
                      }}
                    />
                    <h3 style={{ fontWeight: '600', color: '#1F2937', marginBottom: '0.25rem' }}>
                      {selectedColleges[index].name}
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: '#6B7280', marginBottom: '0.5rem' }}>
                      {selectedColleges[index].location}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
                      <span style={{
                        padding: '0.25rem 0.5rem',
                        backgroundColor: '#DBEAFE',
                        color: '#1D4ED8',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                      }}>
                        {selectedColleges[index].type}
                      </span>
                      <span style={{
                        padding: '0.25rem 0.5rem',
                        backgroundColor: '#D1FAE5',
                        color: '#059669',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                      }}>
                        {selectedColleges[index].rating}★
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowSearchModal(index)}
                  style={{
                    width: '100%',
                    height: '10rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#9CA3AF',
                    border: 'none',
                    backgroundColor: 'transparent',
                    cursor: 'pointer',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#6B7280'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#9CA3AF'}
                >
                  <Plus size={32} style={{ marginBottom: '0.5rem' }} />
                  <span>Add College {index + 1}</span>
                </button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Search Modal */}
        {showSearchModal !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 50,
            }}
            onClick={() => setShowSearchModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{
                backgroundColor: 'white',
                borderRadius: '0.75rem',
                padding: '1.5rem',
                width: '100%',
                maxWidth: '28rem',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Search College</h3>
                <button
                  onClick={() => setShowSearchModal(null)}
                  style={{ color: '#9CA3AF', cursor: 'pointer' }}
                >
                  <X size={20} />
                </button>
              </div>
              
              <div style={{ position: 'relative', marginBottom: '1rem' }}>
                <Search
                  size={20}
                  style={{
                    position: 'absolute',
                    left: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#9CA3AF',
                  }}
                />
                <input
                  type="text"
                  placeholder="Search for colleges..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    paddingLeft: '2.5rem',
                    paddingRight: '1rem',
                    padding: '0.5rem',
                    border: '1px solid #D1D5DB',
                    borderRadius: '0.5rem',
                    fontSize: '1rem',
                  }}
                  autoFocus
                />
              </div>

              {loading && (
                <div style={{ textAlign: 'center', padding: '1rem' }}>
                  <div style={{
                    display: 'inline-block',
                    width: '1.5rem',
                    height: '1.5rem',
                    border: '2px solid #3B82F6',
                    borderTopColor: 'transparent',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                  }}></div>
                </div>
              )}

              {!loading && searchResults.length > 0 && (
                <div style={{ maxHeight: '15rem', overflowY: 'auto' }}>
                  {searchResults.map((college) => (
                    <button
                      key={college.id}
                      onClick={() => addCollege(college, showSearchModal)}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '0.75rem',
                        border: 'none',
                        borderBottom: '1px solid #F3F4F6',
                        cursor: 'pointer',
                        transition: 'backgroundColor 0.2s',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F9FAFB'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <img
                          src={college.imageUrl}
                          alt={college.name}
                          style={{
                            width: '2.5rem',
                            height: '2.5rem',
                            borderRadius: '0.5rem',
                            objectFit: 'cover',
                            marginRight: '0.75rem',
                          }}
                        />
                        <div>
                          <div style={{ fontWeight: '500', color: '#1F2937' }}>
                            {college.name}
                          </div>
                          <div style={{ fontSize: '0.875rem', color: '#6B7280' }}>
                            {college.location}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {!loading && searchQuery && searchResults.length === 0 && (
                <div style={{ textAlign: 'center', padding: '1rem', color: '#6B7280' }}>
                  No colleges found
                </div>
              )}
            </motion.div>
          </motion.div>
        )}

        {/* Comparison Table */}
        {selectedColleges.filter(c => c).length >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              backgroundColor: 'white',
              borderRadius: '0.75rem',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              overflow: 'hidden',
            }}
          >
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead style={{ backgroundColor: '#F9FAFB' }}>
                  <tr>
                    <th style={{
                      padding: '0.75rem 1.5rem',
                      textAlign: 'left',
                      fontSize: '0.75rem',
                      fontWeight: '500',
                      color: '#6B7280',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}>
                      Feature
                    </th>
                    {selectedColleges.map((college, index) =>
                      college ? (
                        <th key={college.id} style={{
                          padding: '0.75rem 1.5rem',
                          textAlign: 'center',
                          fontSize: '0.75rem',
                          fontWeight: '500',
                          color: '#1F2937',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                        }}>
                          {college.shortName}
                        </th>
                      ) : (
                        <th key={index} style={{ padding: '0.75rem 1.5rem' }}></th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody style={{ backgroundColor: 'white' }}>
                  <tr>
                    <td style={{
                      padding: '1rem 1.5rem',
                      whiteSpace: 'nowrap',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: '#1F2937',
                    }}>
                      Name
                    </td>
                    {selectedColleges.map((college, index) =>
                      college ? (
                        <td key={college.id} style={{
                          padding: '1rem 1.5rem',
                          whiteSpace: 'nowrap',
                          fontSize: '0.875rem',
                          color: '#1F2937',
                          textAlign: 'center',
                        }}>
                          {college.name}
                        </td>
                      ) : (
                        <td key={index} style={{ padding: '1rem 1.5rem' }}></td>
                      )
                    )}
                  </tr>
                  <tr style={{ backgroundColor: '#F9FAFB' }}>
                    <td style={{
                      padding: '1rem 1.5rem',
                      whiteSpace: 'nowrap',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: '#1F2937',
                    }}>
                      Location
                    </td>
                    {selectedColleges.map((college, index) =>
                      college ? (
                        <td key={college.id} style={{
                          padding: '1rem 1.5rem',
                          whiteSpace: 'nowrap',
                          fontSize: '0.875rem',
                          color: '#1F2937',
                          textAlign: 'center',
                        }}>
                          {college.location}
                        </td>
                      ) : (
                        <td key={index} style={{ padding: '1rem 1.5rem' }}></td>
                      )
                    )}
                  </tr>
                  <tr>
                    <td style={{
                      padding: '1rem 1.5rem',
                      whiteSpace: 'nowrap',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: '#1F2937',
                    }}>
                      Type
                    </td>
                    {selectedColleges.map((college, index) =>
                      college ? (
                        <td key={college.id} style={{
                          padding: '1rem 1.5rem',
                          whiteSpace: 'nowrap',
                          fontSize: '0.875rem',
                          color: '#1F2937',
                          textAlign: 'center',
                        }}>
                          {college.type}
                        </td>
                      ) : (
                        <td key={index} style={{ padding: '1rem 1.5rem' }}></td>
                      )
                    )}
                  </tr>
                  <tr style={{ backgroundColor: '#F9FAFB' }}>
                    <td style={{
                      padding: '1rem 1.5rem',
                      whiteSpace: 'nowrap',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: '#1F2937',
                    }}>
                      Rating
                    </td>
                    {selectedColleges.map((college, index) =>
                      college ? (
                        <td key={college.id} style={{
                          padding: '1rem 1.5rem',
                          whiteSpace: 'nowrap',
                          fontSize: '0.875rem',
                          color: '#1F2937',
                          textAlign: 'center',
                        }}>
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            fontWeight: '500',
                            backgroundColor: '#D1FAE5',
                            color: '#059669',
                          }}>
                            {college.rating}★
                          </span>
                        </td>
                      ) : (
                        <td key={index} style={{ padding: '1rem 1.5rem' }}></td>
                      )
                    )}
                  </tr>
                  <tr>
                    <td style={{
                      padding: '1rem 1.5rem',
                      whiteSpace: 'nowrap',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: '#1F2937',
                    }}>
                      Annual Fees
                    </td>
                    {selectedColleges.map((college, index) =>
                      college ? (
                        <td key={college.id} style={{
                          padding: '1rem 1.5rem',
                          whiteSpace: 'nowrap',
                          fontSize: '0.875rem',
                          color: '#1F2937',
                          textAlign: 'center',
                        }}>
                          {formatFees(college.annualFees)}
                        </td>
                      ) : (
                        <td key={index} style={{ padding: '1rem 1.5rem' }}></td>
                      )
                    )}
                  </tr>
                  <tr style={{ backgroundColor: '#F9FAFB' }}>
                    <td style={{
                      padding: '1rem 1.5rem',
                      whiteSpace: 'nowrap',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: '#1F2937',
                    }}>
                      Average Package
                    </td>
                    {selectedColleges.map((college, index) =>
                      college ? (
                        <td key={college.id} style={{
                          padding: '1rem 1.5rem',
                          whiteSpace: 'nowrap',
                          fontSize: '0.875rem',
                          color: '#1F2937',
                          textAlign: 'center',
                        }}>
                          {formatPackage(college.avgPackage)} LPA
                        </td>
                      ) : (
                        <td key={index} style={{ padding: '1rem 1.5rem' }}></td>
                      )
                    )}
                  </tr>
                  <tr>
                    <td style={{
                      padding: '1rem 1.5rem',
                      whiteSpace: 'nowrap',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: '#1F2937',
                    }}>
                      Placement Rate
                    </td>
                    {selectedColleges.map((college, index) =>
                      college ? (
                        <td key={college.id} style={{
                          padding: '1rem 1.5rem',
                          whiteSpace: 'nowrap',
                          fontSize: '0.875rem',
                          color: '#1F2937',
                          textAlign: 'center',
                        }}>
                          {college.placementPercent}%
                        </td>
                      ) : (
                        <td key={index} style={{ padding: '1rem 1.5rem' }}></td>
                      )
                    )}
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {selectedColleges.filter(c => c).length < 2 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              backgroundColor: 'white',
              borderRadius: '1rem',
              border: '2px dashed #D1D5DB',
              padding: '3rem',
              textAlign: 'center',
            }}
          >
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1F2937', marginBottom: '0.5rem' }}>
              Select Colleges to Compare
            </h3>
            <p style={{ color: '#6B7280', marginBottom: '1rem' }}>
              Add 2-3 colleges above to see detailed comparison
            </p>
          </motion.div>
        )}
      </div>
      
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

export default function ComparePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ComparePageContent />
    </Suspense>
  )
}
