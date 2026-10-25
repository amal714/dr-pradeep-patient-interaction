import React from 'react';
import { MapPin, Phone, Globe, ExternalLink, Clock, Building2 } from 'lucide-react';
import type { CenterInfo } from '../types';

interface Props {
  center: CenterInfo;
}

export const CenterCard: React.FC<Props> = ({ center }) => {
  const isPrimary = center.tag.includes('PRIMARY');
  const isWeekly = center.tag.includes('TWICE');

  const getTagColor = () => {
    if (isPrimary) return 'bg-teal-100 text-teal-800 border-teal-300';
    if (isWeekly) return 'bg-sky-100 text-sky-800 border-sky-300';
    return 'bg-slate-100 text-slate-800 border-slate-300';
  };

  return (
    <div
      className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition transform hover:-translate-y-1 shadow-sm hover:shadow-md ${
        isPrimary
          ? 'bg-gradient-to-b from-teal-50/70 via-white to-white border-teal-200 ring-1 ring-teal-500/20'
          : 'bg-white border-slate-200'
      }`}
    >
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${getTagColor()}`}>
            {center.tag}
          </span>
          <div className="p-2 rounded-xl bg-slate-100 text-slate-600">
            <Building2 className="w-5 h-5 text-teal-600" />
          </div>
        </div>

        {/* Center Name & Timing */}
        <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-600 transition">
          {center.name}
        </h3>
        {center.timingNote && (
          <div className="flex items-center space-x-1.5 text-xs text-teal-700 font-medium mt-1.5 bg-teal-50/80 px-2.5 py-1 rounded-md w-fit">
            <Clock className="w-3.5 h-3.5" />
            <span>{center.timingNote}</span>
          </div>
        )}

        {/* Address */}
        <div className="flex items-start space-x-2.5 text-sm text-slate-600 mt-4">
          <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{center.address}</p>
        </div>

        {/* Phone numbers */}
        {center.phoneNumbers && center.phoneNumbers.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-100">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Contact & Appointments
            </p>
            <div className="flex flex-wrap gap-2">
              {center.phoneNumbers.map((phone, i) => (
                <a
                  key={i}
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center space-x-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-teal-50 hover:text-teal-700 px-3 py-1.5 rounded-lg border border-slate-200 transition"
                >
                  <Phone className="w-3.5 h-3.5 text-teal-600" />
                  <span>{phone}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Email if available */}
        {center.email && (
          <p className="text-xs text-slate-500 mt-3">
            <span className="font-medium text-slate-600">Email:</span>{' '}
            <a href={`mailto:${center.email}`} className="text-teal-600 hover:underline">
              {center.email}
            </a>
          </p>
        )}
      </div>

      {/* Action links */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
        {center.websiteUrl && (
          <a
            href={center.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[140px] text-center inline-flex justify-center items-center space-x-1.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 rounded-xl transition"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Hospital Profile</span>
            <ExternalLink className="w-3 h-3 opacity-70" />
          </a>
        )}
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            center.googleMapsQuery || center.name + ' ' + center.address
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center space-x-1 text-xs font-semibold text-slate-700 hover:text-teal-700 bg-slate-100 hover:bg-teal-50 px-3 py-2 rounded-xl transition"
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
};
