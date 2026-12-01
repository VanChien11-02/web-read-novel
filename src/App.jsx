import React, { useState, useEffect, useCallback } from 'react';
import AmbientAtmosphere from './components/background/AmbientAtmosphere';
import GrassLayer from './components/background/GrassLayer';
import Header from './components/header/Header';
import CategoryTabs from './components/header/CategoryTabs';
import Bookshelf from './components/bookshelf/Bookshelf';
import BookTitleDisplay from './components/book-details/BookTitleDisplay';
import GlassControls from './components/controls/GlassControls';
import Footer from './components/footer/Footer';

// Audiobook Container (Cô lập state audio khỏi App để tránh re-render kệ sách mỗi giây)
import AudiobookContainer from './components/audiobook/AudiobookContainer';

// Modals & Common
import BookReaderModal from './components/modals/BookReaderModal';
import FeedbackModal from './components/modals/FeedbackModal';
import DonationModal from './components/modals/DonationModal';
import AuthModal from './components/modals/AuthModal';
import Toast from './components/common/Toast';

// Hooks
import useBookshelf from './hooks/useBookshelf';

export default function App() {
  // Dark mode state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem('retro_bookshelf_dark_mode') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('retro_bookshelf_dark_mode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('retro_bookshelf_dark_mode', 'false');
    }
  }, [isDarkMode]);

  // Bookshelf logic
  const {
    filteredBooks,
    selectedBook,
    activeCategory,
    searchQuery,
    setSelectedBook,
    setActiveCategory,
    setSearchQuery,
    selectPrevBook,
    selectNextBook,
  } = useBookshelf();

  // Modal states
  const [isReaderOpen, setIsReaderOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login');

  // Toast state
  const [toastMessage, setToastMessage] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setIsToastVisible(true);
    setTimeout(() => {
      setIsToastVisible(false);
    }, 3500);
  }, []);

  const handleToggleDarkMode = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, []);

  const handleOpenDonate = useCallback(() => setIsDonateModalOpen(true), []);
  const handleCloseDonate = useCallback(() => setIsDonateModalOpen(false), []);
  const handleOpenAuth = useCallback((mode = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  }, []);
  const handleCloseAuth = useCallback(() => setIsAuthModalOpen(false), []);
  const handleOpenReader = useCallback(() => setIsReaderOpen(true), []);
  const handleCloseReader = useCallback(() => setIsReaderOpen(false), []);
  const handleOpenFeedback = useCallback(() => setIsFeedbackModalOpen(true), []);
  const handleCloseFeedback = useCallback(() => setIsFeedbackModalOpen(false), []);
  const handleCloseToast = useCallback(() => setIsToastVisible(false), []);

  const handleFeedbackSubmitted = useCallback(
    (feedbackData) => {
      try {
        const savedFeedbacks = JSON.parse(localStorage.getItem('retro_bookshelf_feedbacks') || '[]');
        savedFeedbacks.push(feedbackData);
        localStorage.setItem('retro_bookshelf_feedbacks', JSON.stringify(savedFeedbacks));
      } catch {
        // ignore
      }
      showToast(`Cảm ơn bạn đã gửi góp ý: "${feedbackData.title}"!`);
    },
    [showToast]
  );

  // Hỗ trợ phím bàn phím: Mũi tên trái/phải để chuyển sách, Enter để đọc thử
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        isReaderOpen ||
        isFeedbackModalOpen ||
        isDonateModalOpen ||
        isAuthModalOpen ||
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA'
      ) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        selectPrevBook();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        selectNextBook();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (selectedBook) {
          setIsReaderOpen(true);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isReaderOpen,
    isFeedbackModalOpen,
    isDonateModalOpen,
    isAuthModalOpen,
    selectPrevBook,
    selectNextBook,
    selectedBook,
  ]);

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden font-sans text-stone-800 dark:text-stone-100 transition-colors duration-500 select-none pb-14 md:pb-12">
      {/* 1. Nền mờ hoài niệm tối ưu GPU (radial-gradient thuần) */}
      <AmbientAtmosphere isDarkMode={isDarkMode} />

      {/* 2. Lớp cỏ xanh ngắt nghệ thuật ở đáy màn hình */}
      <GrassLayer isDarkMode={isDarkMode} />

      {/* ================= KHỐI TRÊN (Header & Category Tabs) ================= */}
      <div className="w-full flex flex-col items-center">
        <Header
          onOpenDonate={handleOpenDonate}
          onOpenAuth={handleOpenAuth}
          isDarkMode={isDarkMode}
        />
        <CategoryTabs
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          isDarkMode={isDarkMode}
        />
      </div>

      {/* ================= KHỐI GIỮA (Kệ sách 3D + Audio Player + Controls) ================= */}
      <main className="flex-1 flex flex-col justify-center items-center my-auto w-full z-10 py-1">
        {/* Phần trên: Kệ sách 3D và bìa sách (hỗ trợ vuốt ngang trên Mobile) */}
        <Bookshelf
          books={filteredBooks}
          selectedBook={selectedBook}
          onSelectBook={setSelectedBook}
          onOpenReader={handleOpenReader}
          onPrev={selectPrevBook}
          onNext={selectNextBook}
        />

        {/* 1. Tên truyện và năm xuất bản + Mũi tên điều hướng 2 bên */}
        <BookTitleDisplay
          selectedBook={selectedBook}
          onPrev={selectPrevBook}
          onNext={selectNextBook}
          isDarkMode={isDarkMode}
        />

        {/* 2, 3, 4: Trình phát Audio Đọc Truyện (Độc lập, hỗ trợ mở rộng & thu gọn MiniAudioBar) */}
        <AudiobookContainer
          book={selectedBook}
          isDarkMode={isDarkMode}
        />

        {/* 5: Thanh tìm kiếm, Góp ý, Hẹn giờ và Nhạc nền phụ */}
        <GlassControls
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          isDarkMode={isDarkMode}
          onToggleDarkMode={handleToggleDarkMode}
          onOpenFeedbackModal={handleOpenFeedback}
        />
      </main>

      {/* ================= KHỐI ĐÁY (Footer) ================= */}
      <Footer isDarkMode={isDarkMode} />

      {/* ================= MODALS & TOAST ================= */}
      <BookReaderModal
        book={selectedBook}
        isOpen={isReaderOpen}
        onClose={handleCloseReader}
      />

      <FeedbackModal
        isOpen={isFeedbackModalOpen}
        onClose={handleCloseFeedback}
        onSubmitFeedback={handleFeedbackSubmitted}
      />

      <DonationModal
        isOpen={isDonateModalOpen}
        onClose={handleCloseDonate}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        initialMode={authModalMode}
        onClose={handleCloseAuth}
        onNotify={showToast}
      />

      <Toast
        message={toastMessage}
        isVisible={isToastVisible}
        onClose={handleCloseToast}
      />
    </div>
  );
}
