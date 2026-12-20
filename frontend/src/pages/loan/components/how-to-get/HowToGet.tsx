import { Separator } from '@/shared/ui';
import './HowToGet.scss';

const steps = [
  'Fill out an online application - you do not need to visit the bank',
  'Find out the bank’s decision immediately after filling out the application',
  'The bank will deliver the card free of charge, wherever convenient, to your city',
];

export function HowToGet() {
  return (
    <section className="how-to-get" id="how-to-get">
      <h2 className="how-to-get__title">How to get a card</h2>
      <ol className="how-to-get__list">
        {steps.map((text, index) => (
          <li className="how-to-get__item" key={text}>
            <div className="how-to-get__head">
              <span className="how-to-get__number">{index + 1}</span>
              <Separator className="how-to-get__line" />
            </div>
            <p className="how-to-get__text">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}