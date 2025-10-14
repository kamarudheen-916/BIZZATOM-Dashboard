import { useState, useCallback } from 'react';
import type { PaginationMeta } from '@/types/user.types'; 

interface UsePaginationReturn {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
  goToPage: (page: number) => void;
  nextPage: () => void;
  previousPage: () => void;
  setPageSize: (size: number) => void;
  setMeta: (meta: PaginationMeta) => void;
  canGoNext: boolean;
  canGoPrevious: boolean;
}

export const usePagination = (initialPageSize: number = 10): UsePaginationReturn => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);

  const setMeta = useCallback((meta: PaginationMeta) => {
    setCurrentPage(meta.page);
    setTotalPages(meta.totalPages);
    setTotalItems(meta.total);
  }, []);

  const goToPage = useCallback((page: number) => {
    console.log('next page:', page)
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  }, [totalPages]);

  const nextPage = useCallback(() => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  }, [currentPage, totalPages]);

  const previousPage = useCallback(() => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  }, [currentPage]);

  const canGoNext = currentPage < totalPages;
  const canGoPrevious = currentPage > 1;

  return {
    currentPage,
    pageSize,
    totalPages,
    totalItems,
    goToPage,
    nextPage,
    previousPage,
    setPageSize,
    setMeta,
    canGoNext,
    canGoPrevious,
  };
};
