import React from 'react';
import { KeyRound } from 'lucide-react';

interface Props {
  className?: string;
}

export const PasswordWarningAlert: React.FC<Props> = ({ className = '' }) => {
  return (
    <div className={`p-4 rounded-2xl border border-amber-500/30 bg-amber-950/40 text-amber-200 shadow-md backdrop-blur-md flex items-start space-x-3.5 ${className}`}>
      <div className="p-2 bg-amber-500/20 border border-amber-500/30 rounded-xl text-amber-300 shrink-0 mt-0.5">
        <KeyRound className="w-5 h-5 text-amber-400" />
      </div>
      <div className="text-xs sm:text-sm leading-relaxed">
        <p className="font-bold text-amber-300 flex items-center space-x-1.5">
          <span>Important Patient Notice Regarding Password</span>
        </p>
        <p className="mt-1 text-slate-300">
          Once you forget your password, you will have to contact the clinic administration or Dr. Pradeep's desk to reset it. Please keep it safe.
        </p>
      </div>
    </div>
  );
};
