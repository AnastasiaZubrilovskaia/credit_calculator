import './CardTabs.scss';

export type TabId = 'about' | 'rates' | 'cashback' | 'faq';

const tabs: { id: TabId; label: string }[] = [
  { id: 'about', label: 'About card' },
  { id: 'rates', label: 'Rates and conditions' },
  { id: 'cashback', label: 'Cashback' },
  { id: 'faq', label: 'FAQ' },
];

interface CardTabsProps {
  activeTab: TabId;
  onChange: (tab: TabId) => void;
}

export function CardTabs({ activeTab, onChange }: CardTabsProps) {
  return (
    <div className="card-tabs">
      <div className="card-tabs__list" role="tablist" aria-label="Card information">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            className={`card-tabs__tab${activeTab === tab.id ? ' card-tabs__tab--active' : ''}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls="about"
            onClick={() => onChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}