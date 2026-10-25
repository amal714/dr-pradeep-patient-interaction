import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
  className?: string;
}

export const PasswordWarningAlert: React.FC<Props> = ({ className = '' }) => {
  return (
    <div className={`p-4 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 shadow-sm flex items-start space-x-3 ${className}`}>
      <div className="p-1 bg-amber-100 rounded-lg text-amber-700 shrink-0 mt-0.5">
        <AlertTriangle className="w-5 h-5" />
      </div>
      <div className="text-sm leading-relaxed">
        <p className="font-semibold text-amber-950">Important Password Notice</p>
        <p className="mt-0.5 text-amber-800">
          Once you forget the password, you will have to contact admin to reset it, so please keep it carefully.
        </p>
      </div>
    </div>
  );
};
