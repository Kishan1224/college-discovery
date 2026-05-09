'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ThumbsUp, Check, MessageSquare, Eye, User, Send } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const answerSchema = z.object({
  content: z.string().min(20, 'Answer must be at least 20 characters')
});

type AnswerFormData = z.infer<typeof answerSchema>;

interface Answer {
  id: string;
  content: string;
  authorName: string;
  helpful: number;
  isAccepted: boolean;
  createdAt: string;
}

interface Question {
  id: string;
  title: string;
  content: string;
  authorName: string;
  authorId: string;
  views: number;
  createdAt: string;
  answers: Answer[];
  college?: {
    name: string;
    slug: string;
  };
}

export default function QuestionDetailPage({ params }: { params: { id: string } }) {
  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(true);
  const [postingAnswer, setPostingAnswer] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<AnswerFormData>({
    resolver: zodResolver(answerSchema)
  });

  useEffect(() => {
    fetchQuestion();
    checkAuth();
  }, [params.id]);

  const fetchQuestion = async () => {
    try {
      const response = await fetch(`/api/questions/${params.id}`);
      const data = await response.json();
      
      if (response.ok) {
        setQuestion(data);
      } else {
        if (response.status === 404) {
          router.push('/404');
        }
      }
    } catch (error) {
      console.error('Failed to fetch question:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/session');
      const data = await response.json();
      if (data.user) {
        setIsAuthenticated(true);
        setCurrentUser(data.user);
      }
    } catch (error) {
      console.error('Failed to check auth:', error);
    }
  };

  const onSubmitAnswer = async (data: AnswerFormData) => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    setPostingAnswer(true);
    try {
      const response = await fetch(`/api/questions/${params.id}/answers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (response.ok) {
        reset();
        fetchQuestion(); // Refresh to show the new answer
      } else {
        alert(result.error || 'Failed to post answer');
      }
    } catch (error) {
      console.error('Failed to post answer:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setPostingAnswer(false);
    }
  };

  const handleMarkHelpful = async (answerId: string) => {
    try {
      const response = await fetch(`/api/questions/${params.id}/answers`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          action: 'helpful',
          answerId
        })
      });

      if (response.ok) {
        fetchQuestion(); // Refresh to update helpful count
      }
    } catch (error) {
      console.error('Failed to mark helpful:', error);
    }
  };

  const handleAcceptAnswer = async (answerId: string) => {
    if (!isAuthenticated || !question || currentUser?.id !== question.authorId) {
      return;
    }

    try {
      const response = await fetch(`/api/questions/${params.id}/answers`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          action: 'accept',
          answerId
        })
      });

      if (response.ok) {
        fetchQuestion(); // Refresh to show accepted answer
      }
    } catch (error) {
      console.error('Failed to accept answer:', error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    return `${Math.floor(days / 30)} months ago`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-4 w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded mb-4 w-2/3"></div>
            <div className="h-32 bg-gray-200 rounded mb-4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Question not found</h1>
            <button
              onClick={() => router.push('/qa')}
              className="text-indigo-600 hover:text-indigo-700"
            >
              Back to Q&A
            </button>
          </div>
        </div>
      </div>
    );
  }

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
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm p-8 mb-6"
        >
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{question.title}</h1>
            
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
              <div className="flex items-center gap-1">
                <User className="w-4 h-4" />
                <span>{question.authorName}</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                <span>{question.views} views</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageSquare className="w-4 h-4" />
                <span>{question.answers.length} answers</span>
              </div>
              <span>•</span>
              <span>{formatDate(question.createdAt)}</span>
            </div>

            {question.college && (
              <div className="mb-4">
                <span className="text-sm text-indigo-600 font-medium">
                  Related to: {question.college.name}
                </span>
              </div>
            )}
          </div>

          <div className="prose max-w-none">
            <p className="text-gray-700 whitespace-pre-wrap">{question.content}</p>
          </div>
        </motion.div>

        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {question.answers.length} {question.answers.length === 1 ? 'Answer' : 'Answers'}
          </h2>

          {question.answers.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No answers yet</h3>
              <p className="text-gray-600 mb-4">
                Be the first to answer this question!
              </p>
            </div>
          ) : (
            question.answers.map((answer, index) => (
              <motion.div
                key={answer.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className={`bg-white rounded-xl shadow-sm p-6 ${
                  answer.isAccepted ? 'border-l-4 border-green-500' : ''
                }`}
              >
                {answer.isAccepted && (
                  <div className="mb-4 p-2 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2 text-green-700 text-sm font-medium">
                      <Check className="w-4 h-4" />
                      Accepted Answer
                    </div>
                  </div>
                )}

                <div className="mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <User className="w-4 h-4" />
                    <span>{answer.authorName}</span>
                    <span>•</span>
                    <span>{formatDate(answer.createdAt)}</span>
                  </div>
                  
                  <div className="prose max-w-none">
                    <p className="text-gray-700 whitespace-pre-wrap">{answer.content}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => handleMarkHelpful(answer.id)}
                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-indigo-600 transition-colors"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span>Helpful ({answer.helpful})</span>
                  </button>

                  {isAuthenticated && 
                   currentUser && 
                   currentUser.id === question.authorId && 
                   !answer.isAccepted && (
                    <button
                      onClick={() => handleAcceptAnswer(answer.id)}
                      className="flex items-center gap-2 text-sm text-green-600 hover:text-green-700 transition-colors"
                    >
                      <Check className="w-4 h-4" />
                      <span>Accept Answer</span>
                    </button>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>

        {isAuthenticated ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-sm p-8 mt-8"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Post Your Answer</h3>
            <form onSubmit={handleSubmit(onSubmitAnswer)} className="space-y-4">
              <div>
                <textarea
                  {...register('content')}
                  rows={4}
                  placeholder="Write your answer here..."
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none ${
                    errors.content ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                {errors.content && (
                  <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>
                )}
              </div>
              <button
                type="submit"
                disabled={postingAnswer}
                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {postingAnswer ? 'Posting...' : 'Post Answer'}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-sm p-8 mt-8 text-center"
          >
            <p className="text-gray-600 mb-4">
              Want to answer this question?
            </p>
            <button
              onClick={() => router.push('/login')}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Sign in to answer
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
