// src/shared/GlobalLoader.tsx
import { useSelector } from 'react-redux';

export default function GlobalLoader() {
  const loading = useSelector((state: any) => state.loader.loading);
  if (!loading) return null;
  return (
    <div className="fixed inset-0  bg-opacity-0 flex items-center justify-center z-50">
      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-600"></div>
    </div>
  );
}
