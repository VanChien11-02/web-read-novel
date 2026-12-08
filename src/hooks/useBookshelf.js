import { useState, useMemo, useEffect, useCallback } from 'react';
import { INITIAL_BOOKS } from '../data/mockBooks';

const STORAGE_KEY = 'retro_bookshelf_user_books';

export default function useBookshelf() {
  // Đọc danh sách sách người dùng thêm từ localStorage
  const [userBooks, setUserBooks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Hợp nhất toàn bộ sách
  const allBooks = useMemo(() => {
    return [...INITIAL_BOOKS, ...userBooks];
  }, [userBooks]);

  const [activeCategory, setActiveCategory] = useState('nguyen-nhat-anh');
  const [searchQuery, setSearchQuery] = useState('');

  // Cuốn sách active mặc định ban đầu là "Cho tôi xin một vé đi tuổi thơ"
  const [selectedBook, setSelectedBook] = useState(() => {
    return (
      INITIAL_BOOKS.find((b) => b.id === 'cho-toi-xin-mot-ve-di-tuoi-tho') ||
      INITIAL_BOOKS[0]
    );
  });

  // Lọc sách theo danh mục và tìm kiếm thời gian thực
  const filteredBooks = useMemo(() => {
    return allBooks.filter((book) => {
      const matchCategory =
        activeCategory === 'all' ? true : book.category === activeCategory;

      const query = searchQuery.trim().toLowerCase();
      const matchSearch =
        !query ||
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query);

      return matchCategory && matchSearch;
    });
  }, [allBooks, activeCategory, searchQuery]);

  // Cuốn sách đang hiển thị trong danh sách đã lọc (null nếu danh sách rỗng)
  const activeBook = useMemo(() => {
    if (filteredBooks.length === 0) return null;
    const found = filteredBooks.find((b) => b.id === selectedBook?.id);
    return found || filteredBooks[0];
  }, [filteredBooks, selectedBook]);

  // Đồng bộ selectedBook khi filteredBooks thay đổi
  useEffect(() => {
    if (filteredBooks.length > 0) {
      const exists = filteredBooks.some((b) => b.id === selectedBook?.id);
      if (!exists) {
        setSelectedBook(filteredBooks[0]);
      }
    }
  }, [filteredBooks, selectedBook]);

  const selectPrevBook = useCallback(() => {
    if (filteredBooks.length <= 1) return;
    const currentIndex = filteredBooks.findIndex((b) => b.id === activeBook?.id);
    const prevIndex =
      currentIndex > 0 ? currentIndex - 1 : filteredBooks.length - 1;
    setSelectedBook(filteredBooks[prevIndex]);
  }, [filteredBooks, activeBook]);

  const selectNextBook = useCallback(() => {
    if (filteredBooks.length <= 1) return;
    const currentIndex = filteredBooks.findIndex((b) => b.id === activeBook?.id);
    const nextIndex =
      currentIndex < filteredBooks.length - 1 ? currentIndex + 1 : 0;
    setSelectedBook(filteredBooks[nextIndex]);
  }, [filteredBooks, activeBook]);

  const addNewBook = useCallback((newBook) => {
    setUserBooks((prev) => {
      const updated = [newBook, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (err) {
        console.error('Không thể lưu vào localStorage', err);
      }
      return updated;
    });

    setActiveCategory('sach-cua-ban');
    setSelectedBook(newBook);
  }, []);

  return {
    allBooks,
    filteredBooks,
    selectedBook: activeBook,
    activeCategory,
    searchQuery,
    setSelectedBook,
    setActiveCategory,
    setSearchQuery,
    selectPrevBook,
    selectNextBook,
    addNewBook,
  };
}
