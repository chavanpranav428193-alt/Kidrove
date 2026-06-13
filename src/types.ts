export interface WorkshopCard {
  id: string;
  label: string;
  value: string;
  subValue?: string;
  icon: string;
  color: "cyan" | "purple" | "orange" | "blue" | "emerald";
}

export interface LearningOutcome {
  id: string;
  title: string;
  description: string;
}

export interface WhyPoint {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface EnquiryForm {
  name: string;
  email: string;
  phone: string;
}
