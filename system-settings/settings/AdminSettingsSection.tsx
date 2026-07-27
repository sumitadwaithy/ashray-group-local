import React, { useState, useEffect } from "react";
import {
  User,
  Shield,
  Camera,
  CheckCircle,
  AlertCircle,
  Key,
  Bell,
  Power,
  Monitor
} from "lucide-react";

/* =============================
   STORAGE KEYS (MATCH ADMIN.TS)
============================= */

const ADMIN_PROFILE_KEY = "ashray_admin_profile";
const ADMIN_USERNAME_KEY = "ashray_admin_username";
const ADMIN_PASSWORD_KEY = "ashray_admin_password";

/* =============================
   TYPES
============================= */

interface AdminProfile {
  accountId: string;
  role: string;
  name: string;
  email: string;
  backupEmail: string;
  phone: string;
  photo: string;
  emailVerified: boolean;
  lastLogin: string;
}

/* =============================
   COMPONENT
============================= */

const AdminSettingsSection: React.FC = () => {

  /* ================= LOAD PROFILE ================= */

  const loadProfile = (): AdminProfile => {
    const stored = localStorage.getItem(ADMIN_PROFILE_KEY);

    if (stored) return JSON.parse(stored);

    const defaultProfile: AdminProfile = {
      accountId: "ADM-001",
      role: "Super Admin",
      name: "Super Admin",
      email: "admin@ashraygroup.com",
      backupEmail: "",
      phone: "",
      photo: "",
      emailVerified: true,
      lastLogin: new Date().toLocaleString()
    };

    localStorage.setItem(ADMIN_PROFILE_KEY, JSON.stringify(defaultProfile));
    return defaultProfile;
  };

  const [profile, setProfile] = useState<AdminProfile>(loadProfile);

  const [currentUsername, setCurrentUsername] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [maintenanceOverride, setMaintenanceOverride] = useState(true);
  const [systemAlertEmail, setSystemAlertEmail] = useState(profile.email);

  const [notifications, setNotifications] = useState({
    loginAlerts: true,
    systemChanges: true,
    securityAlerts: true
  });

  const [message, setMessage] = useState("");

  /* ================= SAVE PROFILE ================= */

  const handleProfileUpdate = () => {
    try {
      localStorage.setItem(ADMIN_PROFILE_KEY, JSON.stringify(profile));
      setMessage("Profile updated successfully.");
    } catch (e) {
      if (e instanceof DOMException && e.name === "QuotaExceededError") {
        setMessage("Avatar image is too large. Try a smaller image.");
      } else {
        setMessage("Failed to save profile.");
      }
    }
  };

  /* ================= PASSWORD UPDATE ================= */

  const handleChangePassword = () => {

    const storedUsername = localStorage.getItem(ADMIN_USERNAME_KEY) || "admin";
    const storedPassword = localStorage.getItem(ADMIN_PASSWORD_KEY) || "ashray123";

    if (currentUsername !== storedUsername) {
      setMessage("Current username is incorrect.");
      return;
    }

    if (currentPassword !== storedPassword) {
      setMessage("Current password is incorrect.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("New passwords do not match.");
      return;
    }

    if (newPassword.length < 4) {
      setMessage("Password must be at least 4 characters.");
      return;
    }

    if (newUsername) {
      localStorage.setItem(ADMIN_USERNAME_KEY, newUsername);
    }

    localStorage.setItem(ADMIN_PASSWORD_KEY, newPassword);

    setMessage("Credentials updated successfully.");

    setCurrentUsername("");
    setNewUsername("");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-10">

      {/* ================= IDENTITY ================= */}
      <div className="space-y-6">
        <h3 className="text-lg font-black flex items-center gap-2">
          <User className="w-5 h-5" /> Identity
        </h3>

        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center border">
            {profile.photo ? (
              <img src={profile.photo} className="w-full h-full object-cover" />
            ) : (
              <User className="w-10 h-10 text-slate-500" />
            )}
          </div>

          <label className="cursor-pointer text-blue-600 text-sm font-medium flex items-center gap-2">
            <Camera className="w-4 h-4" />
            Upload Avatar
            <input
              type="file"
              className="hidden"
              accept="image/*"
              onChange={(e) => {
                if (!e.target.files) return;
                const file = e.target.files[0];
                const img = new Image();
                img.onload = () => {
                  const MAX = 200;
                  const canvas = document.createElement("canvas");
                  canvas.width = MAX;
                  canvas.height = MAX;
                  const ctx = canvas.getContext("2d")!;
                  ctx.drawImage(img, 0, 0, MAX, MAX);
                  setProfile(prev => ({
                    ...prev,
                    photo: canvas.toDataURL("image/jpeg", 0.7)
                  }));
                };
                img.src = URL.createObjectURL(file);
              }}
            />
          </label>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            className="px-4 py-3 rounded-xl border border-slate-200"
            placeholder="Full Name"
          />

          <input
            type="tel"
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            className="px-4 py-3 rounded-xl border border-slate-200"
            placeholder="Phone"
          />

          <div className="relative">
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="px-4 py-3 rounded-xl border border-slate-200 w-full"
            />
            {profile.emailVerified ? (
              <CheckCircle className="absolute right-3 top-3 text-green-500 w-5 h-5" />
            ) : (
              <AlertCircle className="absolute right-3 top-3 text-red-500 w-5 h-5" />
            )}
          </div>

          <input
            type="email"
            value={profile.backupEmail}
            onChange={(e) => setProfile({ ...profile, backupEmail: e.target.value })}
            className="px-4 py-3 rounded-xl border border-slate-200"
            placeholder="Backup Email"
          />
        </div>

        <div className="text-sm text-slate-600 grid md:grid-cols-3 gap-4">
          <div><strong>Account ID:</strong> {profile.accountId}</div>
          <div><strong>Role:</strong> {profile.role}</div>
          <div><strong>Last Login:</strong> {profile.lastLogin}</div>
        </div>

        <button
          onClick={handleProfileUpdate}
          className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700"
        >
          Save Identity Changes
        </button>

        {message && (
          <p className="text-sm font-medium text-green-600">{message}</p>
        )}
      </div>

      {/* ================= SECURITY ================= */}
      <div className="space-y-4 border-t pt-6">
        <h3 className="text-lg font-black flex items-center gap-2">
          <Shield className="w-5 h-5" /> Security
        </h3>

        <input
          type="text"
          placeholder="Current Username"
          value={currentUsername}
          onChange={(e) => setCurrentUsername(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-200"
        />

        <input
          type="text"
          placeholder="New Username"
          value={newUsername}
          onChange={(e) => setNewUsername(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-200"
        />

        <div className="border-t border-slate-100 pt-4 space-y-4">
          <input
            type="password"
            placeholder="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200"
          />

          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200"
          />

          <input
            type="password"
            placeholder="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200"
          />
        </div>

        <button
          onClick={handleChangePassword}
          className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold hover:bg-black"
        >
          Update Credentials
        </button>
      </div>

    </div>
  );
};

export default AdminSettingsSection;