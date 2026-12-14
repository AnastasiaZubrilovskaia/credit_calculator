import ApplicationForm from '../components/ApplicationForm/ApplicationForm';
import CardBenefits from '../components/CardBenefits/CardBenefits';
import CardTabs from '../components/CardTabs/CardTabs';
import HowToGet from '../components/HowToGet/HowToGet';
import LoanHero from '../components/LoanHero/LoanHero';

function LoanPage() {
  return (
    <>
      <LoanHero />
      <CardTabs />
      <CardBenefits />
      <HowToGet />
      <ApplicationForm />
    </>
  );
}

export default LoanPage;