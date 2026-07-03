// src/services/leadNotifier.ts

import { Lead } from "./types";

const ADMIN_WHATSAPP = "91XXXXXXXXXX"; // your number (no +)

export const notifyNewLead = async (lead: Lead) => {
  const message =
`🔥 New Lead — Ashray

Name: ${lead.name}
Phone: ${lead.phone}
Email: ${lead.email || "-"}
Property: ${lead.propertyTitle || "General Enquiry"}
Plot: ${lead.plotNumber || "-"}
Locality: ${lead.locality || "-"}
Source: ${lead.source}
Status: ${lead.status}`;

  try {
    await fetch("/api/whatsapp/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: ADMIN_WHATSAPP,
        message,
      }),
    });
  } catch (e) {
    console.error("Lead notification failed", e);
  }
};