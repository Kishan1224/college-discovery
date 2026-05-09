'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Send, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const questionSchema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters').max(150, 'Title must be less than 150 characters'),
  content: z.string().min(20, 'Content must be at least 20 characters'),
  collegeId: z.string().optional()
});

type QuestionFormData = z.infer<typeof questionSchema>;

interface College {
  id: string;
  name: string;
  slug: string;
  shortName: string;
}

export default function AskQuestionPage() {
  const [loading, setLoading] = useState(false);
  const [colleges, setColleges] = useState<College[]>([]);
  const [collegeSearch, setCollegeSearch] = useState('');
  const [showCollegeDropdown, setShowCollegeDropdown] = useState(false);
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm<QuestionFormData>({
    resolver: zodResolver(questionSchema)
  });

  const title = watch('title');
  const content = watch('content');

  useEffect(() => {
    fetchColleges();
  }, []);

  const fetchColleges = async () => {
    try {
      const response = await fetch('/api/colleges?limit=50');
      const data = await response.json();
      if (response.ok) {
        setColleges(data.colleges || []);
      }
    } catch (error) {
      console.error('Failed to fetch colleges:', error);
    }
  };

  const filteredColleges = colleges.filter(college =>
    college.name.toLowerCase().includes(collegeSearch.toLowerCase()) ||
    college.shortName.toLowerCase().includes(collegeSearch.toLowerCase())
  );

  const onSubmit = async (data: QuestionFormData) => {
    setLoading(true);
    try {
      const payload = {
        ...data,
        collegeId: selectedCollege?.id || null
      };

      const response = await fetch('/api/questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok) {
        router.push(`/qa/${result.id}`);
      } else {
        alert(result.error || 'Failed to post question');
      }
    } catch (error) {
      console.error('Failed to post question:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Q&A
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Ask a Question</h1>
          <p className="text-gray-600 mt-1">
            Get answers from students and alumni about colleges, courses, and careers
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm p-8"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Question Title *
              </label>
              <input
                {...register('title')}
                type="text"
                placeholder="e.g., How are placements at IIT Bombay for CSE?"
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${
                  errors.title ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              <div className="flex justify-between mt-1">
                {errors.title && (
                  <p className="text-sm text-red-600">{errors.title.message}</p>
                )}
                <span className={`text-sm ${title && title.length > 150 ? 'text-red-600' : 'text-gray-500'}`}>
                  {title?.length || 0}/150
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Details *
              </label>
              <textarea
                {...register('content')}
                rows={6}
                placeholder="Provide more details about your question. Be specific about what you'd like to know..."
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none ${
                  errors.content ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              <div className="flex justify-between mt-1">
                {errors.content && (
                  <p className="text-sm text-red-600">{errors.content.message}</p>
                )}
                <span className="text-sm text-gray-500">
                  {content?.length || 0} characters
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Related College (Optional)
              </label>
              <div className="relative">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search for a college..."
                    value={selectedCollege ? selectedCollege.name : collegeSearch}
                    onChange={(e) => {
                      setCollegeSearch(e.target.value);
                      setShowCollegeDropdown(true);
                      if (selectedCollege) {
                        setSelectedCollege(null);
                        setValue('collegeId', '');
                      }
                    }}
                    onFocus={() => setShowCollegeDropdown(true)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>

                {showCollegeDropdown && collegeSearch && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {filteredColleges.length === 0 ? (
                      <div className="p-4 text-gray-500 text-center">
                        No colleges found
                      </div>
                    ) : (
                      filteredColleges.map((college) => (
                        <button
                          key={college.id}
                          type="button"
                          onClick={() => {
                            setSelectedCollege(college);
                            setCollegeSearch('');
                            setShowCollegeDropdown(false);
                            setValue('collegeId', college.id);
                          }}
                          className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                        >
                          <div className="font-medium text-gray-900">{college.name}</div>
                          <div className="text-sm text-gray-500">{college.shortName}</div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
              {selectedCollege && (
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-sm text-indigo-600">
                    Selected: {selectedCollege.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCollege(null);
                      setValue('collegeId', '');
                    }}
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => router.back()}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Posting...' : 'Post Question'}
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
