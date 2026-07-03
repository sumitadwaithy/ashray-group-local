import React from "react";
import { Lock } from "lucide-react";

const ComingSoon: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
      <div className="text-center space-y-8 max-w-xl px-6">
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-blue-600/20 rounded-3xl flex items-center justify-center">
            <Lock className="w-12 h-12 text-blue-500" />
          </div>
        </div>

        <h1 className="text-4xl font-black tracking-tight">
          Coming Soon
        </h1>

        <p className="text-slate-400 leading-relaxed">
          Our system is currently undergoing maintenance.
          Please check back shortly.
        </p>
      </div>
    </div>
  );
};

export default ComingSoon;