import { useState } from 'react';
import { LoanForm } from '@/features/loan-form';
import { CardBenefits } from '../sections/card-benefits/CardBenefits';
import { CardTabs, type TabId } from '../sections/card-tabs/CardTabs';
import { CashbackList } from '../sections/cashback-list/CashbackList';
import { FaqList } from '../sections/faq-list/FaqList';
import { HowToGet } from '../sections/how-to-get/HowToGet';
import { LoanHero } from '../sections/loan-hero/LoanHero';
import { RatesTable } from '../sections/rates-table/RatesTable';

export default function LoanPage() {
  const [activeTab, setActiveTab] = useState<TabId>('about');
  return (
      <>
        <LoanHero />
        <CardTabs activeTab={activeTab} onChange={setActiveTab} />
        <div id="about" role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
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