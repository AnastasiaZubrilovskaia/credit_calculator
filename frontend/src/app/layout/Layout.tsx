import { Outlet } from 'react-router-dom';
import { footerLinks, headerLinks, routePaths } from '@/app/routing/navigation';
import { Footer, Header } from '@/widgets';

export function Layout() {
  return (
    <div className="app">
      <Header links={headerLinks} loanPath={routePaths.loan} />
      <main className="app__content">
        <Outlet />
      </main>
      <Footer links={footerLinks} loanPath={routePaths.loan} />
    </div>
  );
}
