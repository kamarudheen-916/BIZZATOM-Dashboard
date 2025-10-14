import { useState, useEffect } from 'react';
import { categoryService } from '@/api/category.service';
import type { Category } from '@/types/category.types';

interface UseCategoriesReturn {
  categories: Category[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useCategories = (includeDeleted: boolean = false): UseCategoriesReturn => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = includeDeleted
        ? await categoryService.fetchAllCategories()
        : await categoryService.fetchCategories();
      setCategories(data);
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to fetch categories';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [includeDeleted]);

  return {
    categories,
    loading,
    error,
    refetch: fetchCategories,
  };
};
