import React, { useState, useEffect, useCallback } from 'react';
import AmbientAtmosphere from './components/background/AmbientAtmosphere';
import Header from './components/header/Header';
import { BookSearch, FeedbackButton, ThemeToggle } from './components/header/PageControls';
import CategoryTabs from './components/header/CategoryTabs';
import MainWorkspace from './components/MainWorkspace';
import Footer from './components/footer/Footer';

// Modals & Common
import BookReaderModal from './components/modals/BookReaderModal';
import FeedbackModal from './components/modals/FeedbackModal';
import DonationModal from './components/modals/DonationModal';
import AuthModal from './components/modals/AuthModal';
import RequestBookModal from './components/modals/RequestBookModal';
import Toast from './components/common/Toast';

// Hooks
import useBookshelf from './hooks/useBookshelf';

export default function App() {
  // Dark mode state (Mặc định Dark mode hoặc theo lựa chọn đã lưu)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('retro_bookshelf_dark_mode');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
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
    addNewBook,
  } = useBookshelf();

  // Modal states
  const [isReaderOpen, setIsReaderOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login');
  const [isRequestBookModalOpen, setIsRequestBookModalOpen] = useState(false);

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
  const handleOpenRequestBook = useCallback(() => setIsRequestBookModalOpen(true), []);
  const handleCloseRequestBook = useCallback(() => setIsRequestBookModalOpen(false), []);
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

  const handleBookSubmitted = useCallback(
    (newBook) => {
      addNewBook(newBook);
      showToast(`Đã thêm "${newBook.title}" vào kệ Sách của bạn!`);
    },
    [addNewBook, showToast]
  );

  // Phím tắt bàn phím: Mũi tên trái/phải đổi sách, Enter mở đọc thử
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        isReaderOpen ||
        isFeedbackModalOpen ||
        isDonateModalOpen ||
        isAuthModalOpen ||
        isRequestBookModalOpen ||
        e.defaultPrevented ||
        e.target.closest?.('input, textarea, select, dialog')
      ) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        selectPrevBook();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        selectNextBook();
      } else if (e.key === 'Enter' && !e.target.closest?.('button, a, summary')) {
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
    isRequestBookModalOpen,
    selectPrevBook,
    selectNextBook,
    selectedBook,
  ]);

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden font-sans text-[#231b15] dark:text-[#f1f5f9] transition-colors duration-500 select-none">
      {/* 1. Nền màu tối ưu GPU */}
      <AmbientAtmosphere isDarkMode={isDarkMode} />

      {/* 2. Header & Thanh danh mục */}
      <div>
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          isDarkMode={isDarkMode}
          onToggleDarkMode={handleToggleDarkMode}
          onOpenFeedback={handleOpenFeedback}
          onOpenDonate={handleOpenDonate}
          onOpenAuth={handleOpenAuth}
        />
        <CategoryTabs
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onOpenRequestBook={handleOpenRequestBook}
        />
      </div>

      {/* 3. Không gian Kệ sách 3D, Chi tiết sách, Audiobook & Nhạc nền */}
      <MainWorkspace
        books={filteredBooks}
        selectedBook={selectedBook}
        onSelectBook={setSelectedBook}
        onOpenReader={handleOpenReader}
        onPrev={selectPrevBook}
        onNext={selectNextBook}
        isDarkMode={isDarkMode}
        activeCategory={activeCategory}
        onOpenRequestBook={handleOpenRequestBook}
        desktopControls={(
          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <div className="w-44 xl:w-56">
              <BookSearch value={searchQuery} onChange={setSearchQuery} placeholder="Tìm sách hoặc tác giả..." />
            </div>
            <FeedbackButton onOpenFeedback={handleOpenFeedback} />
            <ThemeToggle isDarkMode={isDarkMode} onToggleDarkMode={handleToggleDarkMode} />
          </div>
        )}
      />

      {/* 4. Footer */}
      <Footer />

      {/* 5. Modals & Toast */}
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

      <RequestBookModal
        isOpen={isRequestBookModalOpen}
        onClose={handleCloseRequestBook}
        onSubmitBook={handleBookSubmitted}
      />

      <Toast
        message={toastMessage}
        isVisible={isToastVisible}
        onClose={handleCloseToast}
      />
    </div>
  );
}
