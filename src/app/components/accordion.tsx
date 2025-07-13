"use client"; 
import React, { useState } from 'react';
import { DownArrow, } from '../assets/icons';
import { FaChevronUp } from 'react-icons/fa';
const faqs = [
  {
    question: "Are the Jupeb textbooks available for all subjects (001/002/003/004)?",
    answer: "We accept returns within 30 days of purchase with the original receipt."
  },
  {
    question: "How can I join the active WhatsApp Community?",
    answer: "You can track your order through the tracking link sent to your email."
  },
  {
    question: "How can I access study materials on your platform?",
    answer: "Yes, we ship worldwide with additional shipping charges."
  },
  {
    question: "Is there a cost associated with using your platform?",
    answer: "Yes, we ship worldwide with additional shipping charges."
  }
];

const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-[89%]  sm:w-[80%] lg:w-[60%] mx-auto my-8">
      {faqs.map((faq, index) => (
        <div key={index} className="border rounded-[8px] border-gray-300 my-[15px]">
          <button
            onClick={() => toggleAccordion(index)}
            className="w-full text-left py-4 px-2 font-semibold text-lg focus:outline-none flex justify-between items-center"
          >
            {faq.question}
            <span className='pr-[30px]'>{openIndex === index ? <FaChevronUp /> : <DownArrow/> }</span>
          </button>
          {openIndex === index && (
            <div className="px-4 pb-4 text-gray-700">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQAccordion;
