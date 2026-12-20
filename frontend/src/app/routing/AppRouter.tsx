import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PageLoader } from '@/shared/ui';
import { Layout } from '@/app/layout';
import { routePaths } from './navigation';

const LoanPage = lazy(() =>
  import('@/pages').then((module) => ({ default: module.LoanPage })),
);

export function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path={routePaths.loan} element={<LoanPage />} />
          <Route path="*" element={<Navigate to={routePaths.loan} replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
