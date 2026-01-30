import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactPlayer from 'react-player';
import { ArrowLeft, Play, CheckCircle, Clock, PlayCircle, ChevronRight, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function VideoTutorial() {
  const navigate = useNavigate();
  const [currentVideo, setCurrentVideo] = useState('intro');
  const [playing, setPlaying] = useState(false);
  const [completedVideos, setCompletedVideos] = useState([]);

  // Using relevant dashboard/analytics videos as placeholders
  // REPLACE these with your actual Kama biz-Data tutorial videos once recorded
  const videos = {
    intro: {
      title: "Introduction to Kama biz-Data",
      duration: "2:00",
      description: "Welcome! Get a complete overview of the platform, understand what problems it solves, and see what you'll learn in this tutorial series.",
      // Dashboard analytics overview video - good example of what to create
      url: "https://www.youtube.com/watch?v=yZlTEHYP0kk",
      thumbnail: "https://img.youtube.com/vi/yZlTEHYP0kk/maxresdefault.jpg"
    },
    setup: {
      title: "Quick Setup Guide",
      duration: "5:00",
      description: "Step-by-step walkthrough: Create your account, authenticate with Google OAuth, configure your first API connection, and connect Google Sheets in under 5 minutes.",
      // Google OAuth setup tutorial
      url: "https://www.youtube.com/watch?v=roxC8SMs7HU",
      thumbnail: "https://img.youtube.com/vi/roxC8SMs7HU/maxresdefault.jpg"
    },
    dashboard: {
      title: "Understanding Your Dashboard",
      duration: "4:00",
      description: "Deep dive into all 10 KPIs: Learn what each metric means, how to interpret the data visualizations, and identify actionable insights for your business.",
      // Analytics dashboard tutorial
      url: "https://www.youtube.com/watch?v=0b2JAbPP0Dc",
      thumbnail: "https://img.youtube.com/vi/0b2JAbPP0Dc/maxresdefault.jpg"
    },
    api: {
      title: "API Configuration Masterclass",
      duration: "6:00",
      description: "Complete guide to connecting your e-commerce platform: Configure REST API endpoints, set up authentication headers, test your connection, and troubleshoot common issues.",
      // REST API tutorial
      url: "https://www.youtube.com/watch?v=s7wmiS2mSXY",
      thumbnail: "https://img.youtube.com/vi/s7wmiS2mSXY/maxresdefault.jpg"
    },
    sheets: {
      title: "Google Sheets Integration",
      duration: "4:00",
      description: "Master the sync process: Find your Spreadsheet ID, connect your sheet, perform your first sync, and set up automated workflows with your existing spreadsheets.",
      // Google Sheets API tutorial
      url: "https://www.youtube.com/watch?v=zCEJurLGFRk",
      thumbnail: "https://img.youtube.com/vi/zCEJurLGFRk/maxresdefault.jpg"
    },
    tips: {
      title: "Pro Tips & Best Practices",
      duration: "3:00",
      description: "Expert strategies to maximize value: Optimization tips, common pitfalls to avoid, workflow automation ideas, and how to make data-driven decisions faster.",
      // Business intelligence best practices
      url: "https://www.youtube.com/watch?v=yZlTEHYP0kk",
      thumbnail: "https://img.youtube.com/vi/yZlTEHYP0kk/maxresdefault.jpg"
    }
  };

  const videoOrder = ['intro', 'setup', 'dashboard', 'api', 'sheets', 'tips'];

  const handleVideoEnd = () => {
    if (!completedVideos.includes(currentVideo)) {
      setCompletedVideos([...completedVideos, currentVideo]);
    }
    
    const currentIndex = videoOrder.indexOf(currentVideo);
    if (currentIndex < videoOrder.length - 1) {
      setCurrentVideo(videoOrder[currentIndex + 1]);
      setPlaying(true);
    } else {
      setPlaying(false);
    }
  };

  const handleVideoSelect = (videoKey) => {
    setCurrentVideo(videoKey);
    setPlaying(true);
  };

  const progressPercentage = (completedVideos.length / videoOrder.length) * 100;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-neutral-200 bg-white sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          <Button
            onClick={() => navigate(-1)}
            className="border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-3 md:px-4 py-2 rounded-md text-sm"
            data-testid="back-btn"
          >
            <ArrowLeft className="w-4 h-4 md:mr-2" />
            <span className="hidden md:inline">Back</span>
          </Button>

          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden sm:block text-sm text-neutral-600">
              {completedVideos.length} / {videoOrder.length} completed
            </div>
            <div className="w-24 md:w-32 h-2 bg-neutral-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-12">
        {/* Title */}
        <div className="text-center mb-6 md:mb-8">
          <h1 className="font-outfit text-2xl md:text-4xl font-bold mb-2 md:mb-3">Video Tutorials</h1>
          <p className="text-neutral-600 text-sm md:text-lg">Complete step-by-step guide to mastering Kama biz-Data</p>
          
          {/* Notice */}
          <div className="mt-4 max-w-2xl mx-auto bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="text-left">
                <p className="text-sm text-yellow-800 font-medium mb-1">Placeholder Videos</p>
                <p className="text-xs text-yellow-700">
                  These are example videos showing similar topics. Record your actual Kama biz-Data tutorials and replace the URLs in the code.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-4 md:gap-8">
          {/* Video Player */}
          <div className="lg:col-span-2">
            <div className="bg-neutral-900 rounded-lg md:rounded-xl overflow-hidden shadow-2xl mb-4 md:mb-6">
              <div className="relative aspect-video">
                <ReactPlayer
                  url={videos[currentVideo].url}
                  playing={playing}
                  controls={true}
                  width="100%"
                  height="100%"
                  onEnded={handleVideoEnd}
                  config={{
                    youtube: {
                      playerVars: { 
                        modestbranding: 1,
                        rel: 0
                      }
                    }
                  }}
                />
              </div>
            </div>

            {/* Video Info */}
            <div className="bg-white border-2 border-neutral-200 rounded-lg md:rounded-xl p-4 md:p-6">
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <div className="flex-1">
                  <h2 className="font-outfit text-xl md:text-2xl font-semibold mb-2">{videos[currentVideo].title}</h2>
                  <p className="text-neutral-600 text-sm md:text-base">{videos[currentVideo].description}</p>
                </div>
                {completedVideos.includes(currentVideo) && (
                  <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-primary flex-shrink-0 ml-3" />
                )}
              </div>
              
              <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs md:text-sm text-neutral-500">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {videos[currentVideo].duration}
                </span>
                <span>•</span>
                <span>Free Tutorial</span>
                {completedVideos.includes(currentVideo) && (
                  <>
                    <span>•</span>
                    <span className="text-primary font-medium">Completed</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Playlist */}
          <div className="lg:col-span-1">
            <div className="bg-white border-2 border-neutral-200 rounded-lg md:rounded-xl p-4 md:p-6 lg:sticky lg:top-24">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-outfit text-lg md:text-xl font-semibold">Course Content</h3>
                <span className="text-xs md:text-sm text-neutral-500">{videoOrder.length} videos</span>
              </div>
              
              <div className="space-y-2">
                {videoOrder.map((videoKey, index) => {
                  const isActive = currentVideo === videoKey;
                  const isCompleted = completedVideos.includes(videoKey);
                  
                  return (
                    <button
                      key={videoKey}
                      onClick={() => handleVideoSelect(videoKey)}
                      className={`w-full text-left p-3 md:p-4 rounded-lg transition-all ${
                        isActive
                          ? 'bg-primary/10 border-2 border-primary shadow-sm'
                          : isCompleted
                          ? 'bg-primary/5 border-2 border-primary/20'
                          : 'bg-neutral-50 border-2 border-transparent hover:border-neutral-300'
                      }`}
                      data-testid={`video-${videoKey}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isActive 
                            ? 'bg-primary text-white' 
                            : isCompleted
                            ? 'bg-primary/20 text-primary'
                            : 'bg-neutral-200 text-neutral-600'
                        }`}>
                          {isCompleted ? (
                            <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />
                          ) : isActive ? (
                            <Play className="w-4 h-4 md:w-5 md:h-5" />
                          ) : (
                            <span className="text-xs md:text-sm font-semibold">{index + 1}</span>
                          )}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm md:text-base mb-1 line-clamp-2">
                            {videos[videoKey].title}
                          </div>
                          <div className="text-xs text-neutral-500">{videos[videoKey].duration}</div>
                        </div>

                        {isActive && (
                          <ChevronRight className="w-5 h-5 text-primary flex-shrink-0" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Course Stats */}
              <div className="mt-6 pt-6 border-t border-neutral-200">
                <div className="text-center space-y-3">
                  <div className="flex items-center justify-center gap-4 text-sm">
                    <div>
                      <div className="text-2xl font-bold text-primary">{videoOrder.length}</div>
                      <div className="text-xs text-neutral-600">Videos</div>
                    </div>
                    <div className="w-px h-8 bg-neutral-300" />
                    <div>
                      <div className="text-2xl font-bold text-primary">24</div>
                      <div className="text-xs text-neutral-600">Minutes</div>
                    </div>
                  </div>
                  
                  {completedVideos.length === videoOrder.length ? (
                    <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                      <CheckCircle className="w-8 h-8 text-primary mx-auto mb-2" />
                      <p className="text-sm font-medium text-primary">Course Completed! 🎉</p>
                    </div>
                  ) : (
                    <Button
                      onClick={() => navigate('/login')}
                      className="w-full bg-primary text-white hover:bg-primary/90 px-4 py-3 rounded-md font-semibold"
                      data-testid="start-free-trial-btn"
                    >
                      Start Free Trial
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-8 md:mt-12 grid sm:grid-cols-3 gap-4 md:gap-6">
          <div className="bg-primary/5 border-2 border-primary/20 rounded-xl p-4 md:p-6 text-center">
            <PlayCircle className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-3" />
            <h4 className="font-semibold mb-2 text-sm md:text-base">Written Documentation</h4>
            <p className="text-xs md:text-sm text-neutral-600 mb-3 md:mb-4">Prefer reading? Check our comprehensive guides</p>
            <Button
              onClick={() => navigate('/docs')}
              className="w-full border border-primary bg-white hover:bg-primary/5 text-primary px-4 py-2 rounded-md text-sm"
            >
              Read Docs
            </Button>
          </div>

          <div className="bg-accent/5 border-2 border-accent/20 rounded-xl p-4 md:p-6 text-center">
            <PlayCircle className="w-6 h-6 md:w-8 md:h-8 text-accent mx-auto mb-3" />
            <h4 className="font-semibold mb-2 text-sm md:text-base">Try It Live</h4>
            <p className="text-xs md:text-sm text-neutral-600 mb-3 md:mb-4">Ready to start? Access your dashboard now</p>
            <Button
              onClick={() => navigate('/login')}
              className="w-full border border-accent bg-white hover:bg-accent/5 text-accent px-4 py-2 rounded-md text-sm"
            >
              Go to Dashboard
            </Button>
          </div>

          <div className="bg-neutral-100 border-2 border-neutral-300 rounded-xl p-4 md:p-6 text-center">
            <PlayCircle className="w-6 h-6 md:w-8 md:h-8 text-neutral-700 mx-auto mb-3" />
            <h4 className="font-semibold mb-2 text-sm md:text-base">Need Help?</h4>
            <p className="text-xs md:text-sm text-neutral-600 mb-3 md:mb-4">Questions? We're here to help you succeed</p>
            <Button
              className="w-full border border-neutral-400 bg-white hover:bg-neutral-50 text-neutral-700 px-4 py-2 rounded-md text-sm"
            >
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
