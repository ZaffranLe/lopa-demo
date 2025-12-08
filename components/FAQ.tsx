import React from 'react';

const faqs = [
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship to over 100 countries worldwide. Shipping costs and delivery times vary depending on the destination.",
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day return policy for all standard items. Custom-made rings, such as those designed in our configurator, are eligible for resizing but cannot be returned for a full refund unless defective.",
  },
  {
    question: "How do I know my ring size?",
    answer: "We recommend using our online Ring Size Guide or visiting a local jeweler for the most accurate measurement. You can also order a free ring sizer from our website.",
  },
  {
    question: "Are your materials ethically sourced?",
    answer: "Absolutely. We are committed to sustainability. All our gold and silver is recycled, and our gemstones are ethically sourced from conflict-free zones.",
  },
  {
    question: "How long does it take to valid a custom ring?",
    answer: "Custom rings typically take 2-3 weeks to handcraft and inspect before shipping. Rush orders are available for an additional fee.",
  },
];

export default function FAQ() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl divide-y divide-gray-900/10">
          <h2 className="text-2xl font-bold leading-10 tracking-tight text-gray-900 font-serif">Frequently asked questions</h2>
          <dl className="mt-10 space-y-6 divide-y divide-gray-900/10">
            {faqs.map((faq) => (
              <div key={faq.question} className="pt-6">
                <dt>
                  <h3 className="flex w-full items-start justify-between text-left text-gray-900">
                    <span className="text-base font-semibold leading-7">{faq.question}</span>
                  </h3>
                </dt>
                <dd className="mt-2 pr-12">
                  <p className="text-base leading-7 text-gray-600">{faq.answer}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
