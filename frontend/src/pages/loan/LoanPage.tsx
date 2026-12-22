import { useState } from 'react';
import { LoanForm } from '@/features/loan-form';
import { Tabs } from '@/shared/ui';
import {
  CardBenefits,
  CashbackList,
  FaqList,
  HowToGet,
  LoanHero,
  RatesTable,
} from './components';
import './LoanPage.scss';

type TabId = 'about' | 'rates' | 'cashback' | 'faq';

const tabs: { id: TabId; label: string }[] = [
  { id: 'about', label: 'About card' },
  { id: 'rates', label: 'Rates and conditions' },
  { id: 'cashback', label: 'Cashback' },
  { id: 'faq', label: 'FAQ' },
];

export function LoanPage() {
  const [activeTab, setActiveTab] = useState<TabId>('about');
  return (
    <>
      <LoanHero />
      <Tabs
        className="card-tabs"
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
        ariaLabel="Card information"
        panelId="loan-tab-panel"
      />
      <div
        id="loan-tab-panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        tabIndex={0}
      >
        {activeTab === 'about' && <CardBenefits />}
        {activeTab === 'rates' && <RatesTable />}
        {activeTab === 'cashback' && <CashbackList />}
        {activeTab === 'faq' && <FaqList />}
      </div>
      <HowToGet />
      <LoanForm />
    </>
  );
}