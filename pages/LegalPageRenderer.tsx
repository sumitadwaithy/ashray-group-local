import React from "react";
import { useParams } from "react-router-dom";
import LegalPage from "../components/LegalPage";

export default function LegalDynamic() {
  const { type } = useParams<{ type: string }>();

  const titles: Record<string, string> = {
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
    refund: "Refund Policy",
    cookies: "Cookie Policy",
    disclaimer: "Disclaimer",
    about: "About Us"
  };

  return (
    <LegalPage
      title={titles[type || ""] || "Legal"}
    />
  );
}