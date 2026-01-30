import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function VideoTutorial() {
  const navigate = useNavigate();
  const [currentVideo, setCurrentVideo] = useState('intro');

  const videos = {
    intro: {
      title: "Introduction to Kama biz-Data",
      duration: "2:00",
      description: "Overview of the platform and what you'll learn",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with actual video
    },
    setup: {
      title: "Quick Setup Guide",
      duration: "5:00",
      description: "Get started in 5 minutes - authentication, API config, and Google Sheets",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    dashboard: {
      title: "Understanding Your Dashboard",
      duration: "4:00",
      description: "Deep dive into all 10 KPIs and data visualizations",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    api: {
      title: "API Configuration",
      duration: "6:00",
      description: "Connect your e-commerce platform with REST API",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    sheets: {
      title: "Google Sheets Integration",
      duration: "4:00",
      description: "Sync your data automatically with Google Sheets",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    tips: {
      title: "Tips & Best Practices",
      duration: "3:00",
      description: "Get the most out of Kama biz-Data",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
  };

  const videoOrder = ['intro', 'setup', 'dashboard', 'api', 'sheets', 'tips'];

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b border-neutral-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <Button
            onClick={() => navigate(-1)}
            className="border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-4 py-2 rounded-md"
            data-testid="back-btn"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="font-outfit text-3xl md:text-4xl font-bold mb-3">Video Tutorials</h1>
          <p className="text-neutral-600 text-lg">Complete step-by-step guide to mastering Kama biz-Data</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          {/* Video Player */}
          <div className="lg:col-span-2">
            <div className="bg-neutral-900 rounded-xl overflow-hidden shadow-xl mb-6">
              <div className="aspect-video bg-neutral-800 flex items-center justify-center">
                {/* Video Placeholder - Replace with actual iframe when videos are ready */}
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-white text-xl font-semibold mb-2">{videos[currentVideo].title}</h3>
                  <p className="text-neutral-400 mb-4">{videos[currentVideo].description}</p>
                  <div className="text-primary text-sm">Duration: {videos[currentVideo].duration}</div>
                </div>
                
                {/* Uncomment when videos are ready */}
                {/* <iframe
                  className="w-full h-full"
                  src={videos[currentVideo].embedUrl}
                  title={videos[currentVideo].title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe> */}
              </div>
            </div>

            <div className="bg-white border-2 border-neutral-200 rounded-xl p-6">
              <h2 className="font-outfit text-2xl font-semibold mb-3">{videos[currentVideo].title}</h2>
              <p className="text-neutral-600 mb-4">{videos[currentVideo].description}</p>
              <div className="flex items-center gap-4 text-sm text-neutral-500">
                <span>Duration: {videos[currentVideo].duration}</span>
                <span>•</span>
                <span>Free Tutorial</span>
              </div>
            </div>
          </div>

          {/* Video List */}
          <div className="lg:col-span-1">
            <div className="bg-white border-2 border-neutral-200 rounded-xl p-4 md:p-6 sticky top-24">
              <h3 className="font-outfit text-xl font-semibold mb-4">Course Content</h3>
              <div className="space-y-2">
                {videoOrder.map((videoKey, index) => (
                  <button
                    key={videoKey}
                    onClick={() => setCurrentVideo(videoKey)}
                    className={`w-full text-left p-3 md:p-4 rounded-lg transition-all ${
                      currentVideo === videoKey
                        ? 'bg-primary/10 border-2 border-primary'
                        : 'bg-neutral-50 border-2 border-transparent hover:border-neutral-300'
                    }`}
                    data-testid={`video-${videoKey}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        currentVideo === videoKey ? 'bg-primary text-white' : 'bg-neutral-200 text-neutral-600'
                      }`}>
                        {currentVideo === videoKey ? (
                          <Play className="w-4 h-4" />
                        ) : (
                          <span className="text-sm font-semibold">{index + 1}</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm md:text-base mb-1 truncate">{videos[videoKey].title}</div>
                        <div className="text-xs text-neutral-500">{videos[videoKey].duration}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-neutral-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">6 Videos</div>
                  <div className="text-sm text-neutral-600 mb-4">24 minutes total</div>
                  <Button
                    onClick={() => navigate('/login')}
                    className="w-full bg-primary text-white hover:bg-primary/90 px-4 py-3 rounded-md"
                    data-testid="start-free-trial-btn"
                  >
                    Start Free Trial
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-12 grid sm:grid-cols-3 gap-4 md:gap-6">
          <div className="bg-primary/5 border-2 border-primary/20 rounded-xl p-6 text-center">
            <CheckCircle className="w-8 h-8 text-primary mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Written Documentation</h4>
            <p className="text-sm text-neutral-600 mb-4">Prefer reading? Check out our comprehensive guides</p>
            <Button
              onClick={() => navigate('/docs')}
              className="border border-primary bg-white hover:bg-primary/5 text-primary px-4 py-2 rounded-md text-sm"
            >
              Read Docs
            </Button>
          </div>

          <div className="bg-accent/5 border-2 border-accent/20 rounded-xl p-6 text-center">
            <CheckCircle className="w-8 h-8 text-accent mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Live Dashboard</h4>
            <p className="text-sm text-neutral-600 mb-4">Ready to start? Access your dashboard now</p>
            <Button
              onClick={() => navigate('/login')}
              className="border border-accent bg-white hover:bg-accent/5 text-accent px-4 py-2 rounded-md text-sm"
            >
              Go to Dashboard
            </Button>
          </div>

          <div className="bg-neutral-100 border-2 border-neutral-300 rounded-xl p-6 text-center">
            <CheckCircle className="w-8 h-8 text-neutral-700 mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Need Help?</h4>
            <p className="text-sm text-neutral-600 mb-4">Questions? We're here to help you succeed</p>
            <Button
              className="border border-neutral-400 bg-white hover:bg-neutral-50 text-neutral-700 px-4 py-2 rounded-md text-sm"
            >
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
