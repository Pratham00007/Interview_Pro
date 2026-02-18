import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { practiceAPI, companiesAPI } from '../services/api';
import { Clock, CheckCircle, XCircle, Send } from 'lucide-react';
import './PracticeRound.css';

const PracticeRound = () => {
  const { companyId, roundNumber } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const startSession = async () => {
      try {
        const company = await companiesAPI.getById(companyId);
        const round = company.data.interviewProcess.rounds.find(
          r => r.roundNumber === parseInt(roundNumber)
        );

        const res = await practiceAPI.start({
          companyId,
          roundNumber: parseInt(roundNumber),
          roundType: round.roundType
        });
        setSession(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Error starting session:', error);
        setLoading(false);
      }
    };
    startSession();
  }, [companyId, roundNumber]);

  useEffect(() => {
    if (session) {
      const timer = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [session]);

  const handleSubmitAnswer = async () => {
    if (!selectedAnswer) return;
    
    setSubmitting(true);
    try {
      const question = session.questions[currentQuestionIndex].question;
      await practiceAPI.submitAnswer({
        sessionId: session._id,
        questionId: question._id,
        answer: selectedAnswer,
        timeTaken: timeElapsed
      });

      if (currentQuestionIndex < session.totalQuestions - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedAnswer('');
        setTimeElapsed(0);
      } else {
        // Complete session
        const res = await practiceAPI.complete(session._id);
        navigate(`/report/${res.data._id}`);
      }
    } catch (error) {
      console.error('Error submitting answer:', error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading practice round...</div>;
  }

  if (!session) {
    return <div className="loading">Session not found</div>;
  }

  const currentQuestion = session.questions[currentQuestionIndex]?.question;
  const progress = ((currentQuestionIndex + 1) / session.totalQuestions) * 100;

  return (
    <div className="practice-round-page">
      <div className="practice-header">
        <div className="container">
          <div className="practice-header-content">
            <div className="practice-info">
              <h1>{session.company.name} - Round {roundNumber}</h1>
              <p>Question {currentQuestionIndex + 1} of {session.totalQuestions}</p>
            </div>
            <div className="practice-timer">
              <Clock size={20} />
              <span>{Math.floor(timeElapsed / 60)}:{(timeElapsed % 60).toString().padStart(2, '0')}</span>
            </div>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </div>

      <div className="container practice-content">
        <div 
          className="question-card card"
          key={currentQuestionIndex}
        >
          <div className="question-header">
            <span className={`badge badge-${currentQuestion.difficulty}`}>
              {currentQuestion.difficulty}
            </span>
            <span className="badge badge-primary">{currentQuestion.type}</span>
          </div>

          <h2 className="question-title">{currentQuestion.title}</h2>
          <p className="question-description">{currentQuestion.description}</p>

          {currentQuestion.options && currentQuestion.options.length > 0 ? (
            <div className="options-list">
              {currentQuestion.options.map((option, index) => (
                <div
                  key={index}
                  className={`option-item ${selectedAnswer === option.text ? 'selected' : ''}`}
                  onClick={() => setSelectedAnswer(option.text)}
                >
                  <div className="option-radio">
                    {selectedAnswer === option.text && <div className="radio-fill"></div>}
                  </div>
                  <span>{option.text}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="form-group">
              <label>Your Answer</label>
              <textarea
                value={selectedAnswer}
                onChange={(e) => setSelectedAnswer(e.target.value)}
                className="form-control"
                placeholder="Type your answer here..."
                rows={6}
              ></textarea>
            </div>
          )}

          {currentQuestion.externalLinks && currentQuestion.externalLinks.length > 0 && (
            <div className="external-links">
              <h3>Practice on:</h3>
              <div className="links-grid">
                {currentQuestion.externalLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="external-link-btn"
                  >
                    {link.platform}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="question-actions">
            <button
              className="btn btn-primary btn-large"
              onClick={handleSubmitAnswer}
              disabled={!selectedAnswer || submitting}
            >
              {submitting ? 'Submitting...' : currentQuestionIndex < session.totalQuestions - 1 ? 'Next Question' : 'Complete Round'}
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PracticeRound;
