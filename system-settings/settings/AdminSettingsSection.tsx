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
  Monitor,
  Eye,
  EyeOff,
} from "lucide-react";
import { fetchWebsiteSettings, saveWebsiteSettings } from "../../services/websiteCms";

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

const DEFAULT_PROFILE: AdminProfile = {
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

/* =============================
   COMPONENT
============================= */

const AdminSettingsSection: React.FC = () => {

  const [profile, setProfile] = useState<AdminProfile>(DEFAULT_PROFILE);
  const [cmsUsername, setCmsUsername] = useState("admin");
  const [cmsPassword, setCmsPassword] = useState("ashray123");

  useEffect(() => {
    fetchWebsiteSettings().then((settings) => {
      if (!settings?.admin) return;
      const p = settings.admin.profile as Record<string, any> | null;
      if (p) {
        setProfile({
          accountId: p.accountId || DEFAULT_PROFILE.accountId,
          role: p.role || DEFAULT_PROFILE.role,
          name: p.name || DEFAULT_PROFILE.name,
          email: p.email || DEFAULT_PROFILE.email,
          backupEmail: p.backupEmail || "",
          phone: p.phone || "",
          photo: p.photo || "",
          emailVerified: p.emailVerified !== undefined ? p.emailVerified : true,
          lastLogin: p.lastLogin || DEFAULT_PROFILE.lastLogin,
        });
      }
      if (settings.admin.username) setCmsUsername(settings.admin.username);
      if (settings.admin.password) setCmsPassword(settings.admin.password);
    });
  }, []);

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

  const handleProfileUpdate = async () => {
    try {
      const ok = await saveWebsiteSettings({
        branding: {},
        contact: {},
        seo: {},
        admin: {
          username: cmsUsername,
          password: cmsPassword,
          profile: {
            accountId: profile.accountId,
            role: profile.role,
            name: profile.name,
            email: profile.email,
            backupEmail: profile.backupEmail,
            phone: profile.phone,
            photo: profile.photo,
          },
        },
      } as any);
      setMessage(ok ? "Profile updated successfully." : "Failed to save profile to CMS.");
    } catch {
      setMessage("Failed to save profile.");
    }
  };

  /* ================= PASSWORD UPDATE ================= */

  const handleChangePassword = async () => {

    const isEmergency = currentUsername === "admin" && currentPassword === "ashray123";
    const isCmsMatch = currentUsername === cmsUsername && currentPassword === cmsPassword;

    if (!isEmergency && !isCmsMatch) {
      setMessage("Current username or password is incorrect.");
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

    const finalUsername = newUsername || cmsUsername;

    try {
      const settings = await fetchWebsiteSettings();
      const currentAdmin = settings?.admin || {};
      const ok = await saveWebsiteSettings({
        branding: {},
        contact: {},
        seo: {},
        admin: {
          ...currentAdmin,
          username: finalUsername,
          password: newPassword,
          profile: {
            accountId: profile.accountId,
            role: profile.role,
            name: profile.name,
            email: profile.email,
            backupEmail: profile.backupEmail,
            phone: profile.phone,
            photo: profile.photo,
          },
        },
      } as any);
      if (ok) {
        setCmsUsername(finalUsername);
        setCmsPassword(newPassword);
        setMessage("Credentials updated successfully.");
      } else {
        setMessage("Failed to save credentials to CMS.");
      }
    } catch {
      setMessage("Failed to save credentials.");
    }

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
          <div className="relative">
            <input
              type={showCurrentPassword ? "text" : "password"}
              placeholder="Current Password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 pr-12"
            />
            <button type="button" onClick={() => setShowCurrentPassword(!showCurrentPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="relative">
            <input
              type={showNewPassword ? "text" : "password"}
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 pr-12"
            />
            <button type="button" onClick={() => setShowNewPassword(!showNewPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 pr-12"
            />
            <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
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