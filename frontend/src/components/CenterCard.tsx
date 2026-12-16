import React from 'react';
import { MapPin, Phone, Globe, ExternalLink, Clock, Building2, Navigation } from 'lucide-react';
import type { CenterInfo } from '../types';

interface Props {
  center: CenterInfo;
}

export const CenterCard: React.FC<Props> = ({ center }) => {
  const isPrimary = center.tag.includes('PRIMARY');
  const isWeekly = center.tag.includes('TWICE');

  const getTagColor = () => {
    if (isPrimary) return 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50 shadow-sm shadow-emerald-500/20';
    if (isWeekly) return 'bg-cyan-500/20 text-cyan-300 border-cyan-400/50';
    return 'bg-amber-500/20 text-amber-300 border-amber-400/50';
  };

  return (
    <div
      className={`rounded-3xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 backdrop-blur-xl ${
        isPrimary
          ? 'bg-gradient-to-b from-forest-850/90 via-forest-900/90 to-forest-950/95 border-emerald-500/40 shadow-xl shadow-emerald-950/40 ring-1 ring-emerald-500/25'
          : 'bg-forest-900/75 border-emerald-500/20 hover:border-emerald-400/40 shadow-lg shadow-forest-950/50'
      }`}
    >
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${getTagColor()}`}>
            {center.tag}
          </span>
          <div className="p-2.5 rounded-2xl bg-forest-950/80 border border-emerald-500/20 text-emerald-400">
            <Building2 className="w-5 h-5" />
          </div>
        </div>

        {/* Center Name & Timing */}
        <h3 className="text-xl font-extrabold text-white group-hover:text-emerald-300 transition tracking-tight">
          {center.name}
        </h3>
        {center.timingNote && (
          <div className="flex items-center space-x-1.5 text-xs text-emerald-300 font-medium mt-2 bg-emerald-950/60 border border-emerald-800/40 px-3 py-1 rounded-xl w-fit">
            <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>{center.timingNote}</span>
          </div>
        )}

        {/* Address */}
        <div className="flex items-start space-x-2.5 text-sm text-slate-300 mt-4 leading-relaxed">
          <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <p>{center.address}</p>
        </div>

        {/* Phone numbers */}
        {center.phoneNumbers && center.phoneNumbers.length > 0 && (
          <div className="mt-4 pt-4 border-t border-emerald-900/40">
            <p className="text-[11px] font-bold text-emerald-300/70 uppercase tracking-wider mb-2 font-mono">
              Direct Contact &amp; Appointments
            </p>
            <div className="flex flex-wrap gap-2">
              {center.phoneNumbers.map((phone, i) => (
                <a
                  key={i}
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center space-x-2 text-xs font-bold text-white bg-forest-950/90 hover:bg-emerald-600 hover:text-slate-950 active:scale-95 px-3.5 py-2.5 rounded-xl border border-emerald-500/30 transition min-h-[44px]"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{phone}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Email if available */}
        {center.email && (
          <p className="text-xs text-slate-400 mt-3">
            <span className="font-medium text-emerald-300">Email:</span>{' '}
            <a href={`mailto:${center.email}`} className="text-emerald-400 hover:underline">
              {center.email}
            </a>
          </p>
        )}
      </div>

      {/* Action links */}
      <div className="mt-6 pt-4 border-t border-emerald-900/40 flex flex-wrap gap-2.5">
        {center.websiteUrl && (
          <a
            href={center.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[140px] text-center inline-flex justify-center items-center space-x-1.5 text-xs font-bold bg-forest-950 hover:bg-emerald-500 hover:text-slate-950 active:scale-95 text-emerald-200 px-4 py-3 rounded-xl border border-emerald-500/30 transition shadow-sm min-h-[44px]"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Center Profile</span>
            <ExternalLink className="w-3 h-3 opacity-60" />
          </a>
        )}

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(center.googleMapsQuery || center.name)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-1.5 text-xs font-bold bg-emerald-600/20 hover:bg-emerald-600/40 active:scale-95 text-emerald-300 px-4 py-3 rounded-xl border border-emerald-500/30 transition min-h-[44px]"
          title="Open in Google Maps"
        >
          <Navigation className="w-3.5 h-3.5 text-emerald-400" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
};
