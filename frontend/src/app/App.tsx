import { Footer } from '@/widgets/footer';
import { Header } from '@/widgets/header';
import { AppRouter, footerLinks, headerLinks, routePaths } from './routing';

export function App() {
  return (
    <div className="app">
      <Header links={headerLinks} loanPath={routePaths.loan} />
      <main className="app__content">
        <AppRouter />
      </main>
      <Footer links={footerLinks} loanPath={routePaths.loan} />
    </div>
  );
}
