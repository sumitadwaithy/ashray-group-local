import { getBackendUrl } from '../utils/backendUrl';
const API = getBackendUrl();

// 🔥 FETCH ALL PROPERTIES
export const fetchProperties = async () => {
  try {
    // Changed /local/ to /api/
    const res = await fetch(`${API}/api/property/all`);

    if (!res.ok) throw new Error("Fetch failed");

    return await res.json();
  } catch (err) {
    console.error("❌ FETCH ERROR:", err);
    return [];
  }
};

// 🔥 UPSERT PROPERTY (CRITICAL FIX)
export const savePropertyToAPI = async (property: any) => {
  try {
    // Changed /local/ to /api/
    const res = await fetch(`${API}/api/property/upsert`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(property),
    });

    if (!res.ok) throw new Error("Save failed");

    return await res.json();

  } catch (err) {
    console.error("❌ SAVE ERROR:", err);
    return null; 
  }
};

// 🔥 DELETE PROPERTY
export const deletePropertyFromAPI = async (id: string) => {
  try {
    // Changed /local/ to /api/
    const res = await fetch(`${API}/api/property/delete/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("Delete failed");

    return await res.json();

  } catch (err) {
    console.error("❌ DELETE ERROR:", err);
    return null;
  }
};