import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PageLoader } from '@/shared/ui';
import { routePaths } from './navigation';

const LoanPage = lazy(() => import('@/pages/loan'));

export function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path={routePaths.loan} element={<LoanPage />} />
        <Route path="*" element={<Navigate to={routePaths.loan} replace />} />
      </Routes>
    </Suspense>
  );
}
