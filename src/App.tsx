import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HookSlide,
  StudySlide,
  ProblemSlide,
  DashboardSlide,
  ForecastingSlide,
  AlertsSlide,
  TransactionViewerSlide,
  UploadCsvSlide,
  UserRolesSlide,
  AdminSlide,
  SecuritySlide,
  SimulatorSlide,
  CompetitorsSlide,
  RealTimeEdgeSlide,
  FutureWorkSlide,
  GrandCanvasSlide,
  ConclusionSlide
} from './components/FinalSlides';
import './index.css';

const slides = [
  HookSlide,
  StudySlide,
  ProblemSlide,
  DashboardSlide,
  ForecastingSlide,
  AlertsSlide,
  TransactionViewerSlide,
  UploadCsvSlide,
  UserRolesSlide,
  AdminSlide,
  SecuritySlide,
  SimulatorSlide,
  CompetitorsSlide,
  RealTimeEdgeSlide,
  FutureWorkSlide,
  GrandCanvasSlide,
  ConclusionSlide
];

function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [direction, setDirection] = useState(1);
  const [key, setKey] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Presentation Clicker support (PageDown/PageUp) + Keyboard Arrows/Space
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        handlePrev();
      } else if (e.key === 'r' || e.key === 'R') {
        handleReplay();
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex]);

  const handleNext = () => {
    if (currentSlideIndex < slides.length - 1) {
      setDirection(1);
      setCurrentSlideIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      setDirection(-1);
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  const handleReplay = () => {
    setKey(prev => prev + 1);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const slideVariants: import('framer-motion').Variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 }
      }
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 }
      }
    })
  };

  const CurrentSlideComponent = slides[currentSlideIndex];

  return (
    <div ref={containerRef} className={`app-container ${isFullscreen ? 'is-fullscreen' : ''}`}>
      
      {/* Background Grid */}
      <div className="bg-grid" />

      {/* Presentation Viewer */}
      <main 
        className="presentation-viewer" 
        style={{ width: '100vw', height: '100vh', cursor: 'pointer' }}
        onClick={(e) => {
          if (e.clientX < window.innerWidth / 2) {
            handlePrev();
          } else {
            handleNext();
          }
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          handlePrev();
        }}
      >

        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={`${currentSlideIndex}-${key}`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'absolute' }}
          >
            <CurrentSlideComponent />
          </motion.div>
        </AnimatePresence>

      </main>
      
    </div>
  );
}

export default App;
