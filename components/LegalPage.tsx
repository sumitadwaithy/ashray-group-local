import React from 'react';
import { motion } from 'framer-motion';
import { useParams } from "react-router-dom";
import { useData } from "../contexts/DataContext";
import { LegalPageType } from "../types";

interface LegalPageProps {
  title: string;
  children?: React.ReactNode;
}

export default function LegalPage({ title, children }: LegalPageProps) {
  const { type } = useParams<{ type: LegalPageType }>();
  const { getLegalPage } = useData();

  const page = type ? getLegalPage(type) : undefined;

  const content = page?.content ?? "";

  const LEGAL_TITLES: Record<LegalPageType, string> = {
  privacy: "Privacy Policy",
  terms: "Terms & Conditions",
  refund: "Refund Policy",
  cookies: "Cookie Policy",
  disclaimer: "Disclaimer",
  about: "About Us"
};

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-20 px-4 sm:px-8"
    >
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 text-center">
  <h1 className="text-4xl md:text-5xl font-serif font-bold text-ashray-navy mb-6">
    {type ? LEGAL_TITLES[type] : title}
  </h1>

  {page?.featuredImage && (
    <img
      src={page.featuredImage}
      className="w-full max-h-[420px] object-cover rounded-xl mb-6"
      alt={page.title}
    />
  )}

  <div className="w-20 h-1 bg-ashray-red mx-auto"></div>
</header>

        <div
          className="bg-white rounded-2xl shadow-xl shadow-ashray-navy/5 p-8 md:p-12 border border-gray-100 legal-content"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </motion.div>
  );
}