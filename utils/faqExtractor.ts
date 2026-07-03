export interface FAQItem {
  question: string;
  answer: string;
  importance: number;
}

/**
 * Detect if heading looks like a question
 */
const looksLikeQuestion = (text: string) => {
  const qWords = [
    "what",
    "why",
    "how",
    "when",
    "where",
    "which",
    "who",
    "can",
    "should",
    "is",
    "are"
  ];

  const lower = text.toLowerCase();

  if (text.includes("?")) return true;

  return qWords.some(w => lower.startsWith(w + " "));
};

/**
 * Summarise paragraph → first 1-2 sentences
 */
const summarise = (text: string) => {
  if (!text) return "";

  const sentences = text.split(".");
  return sentences.slice(0, 2).join(".").trim() + ".";
};

export const extractFAQ = (html: string): FAQItem[] => {
  if (!html) return [];

  const temp = document.createElement("div");
  temp.innerHTML = html;

  const faqs: FAQItem[] = [];

  const headings = temp.querySelectorAll("h2, h3");

  headings.forEach((h, i) => {
    if (faqs.length >= 8) return;

    const question = h.textContent?.trim();
    if (!question) return;

    let next = h.nextElementSibling;
    let answer = "";

    while (next && !answer) {
      if (next.tagName === "P" || next.tagName === "UL") {
        answer = next.textContent?.trim() || "";
        break;
      }
      next = next.nextElementSibling;
    }

    if (!answer) return;

    const score =
      (looksLikeQuestion(question) ? 3 : 0) +
      Math.min(question.length / 40, 2) +
      Math.min(answer.length / 120, 2);

    faqs.push({
      question,
      answer: summarise(answer),
      importance: score
    });
  });

  return faqs
    .sort((a, b) => b.importance - a.importance)
    .slice(0, 6);
};