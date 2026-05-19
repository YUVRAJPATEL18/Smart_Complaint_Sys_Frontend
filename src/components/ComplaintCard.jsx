import React from 'react';
import { MapPin, Clock, Tag, AlertCircle } from 'lucide-react';

const ComplaintCard = ({ complaint, onStatusUpdate }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'In Progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Resolved': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Low': return 'bg-emerald-100 text-emerald-800';
      case 'Medium': return 'bg-amber-100 text-amber-800';
      case 'High': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-slate-800 line-clamp-1">{complaint.title}</h3>
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(complaint.status)}`}>
            {complaint.status}
          </span>
        </div>
        
        <p className="text-slate-600 text-sm mb-4 line-clamp-2 min-h-[40px]">
          {complaint.description}
        </p>

        <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-4 text-sm">
          <div className="flex items-center text-slate-500">
            <Tag size={14} className="mr-1.5 text-blue-500" />
            <span className="truncate">{complaint.category}</span>
          </div>
          <div className="flex items-center text-slate-500">
            <MapPin size={14} className="mr-1.5 text-amber-500" />
            <span className="truncate">{complaint.location}</span>
          </div>
          <div className="flex items-center text-slate-500">
            <AlertCircle size={14} className="mr-1.5 text-red-500" />
            <span className={`px-2 py-0.5 rounded text-xs font-medium ${getPriorityColor(complaint.priority)}`}>
              {complaint.priority} Priority
            </span>
          </div>
          <div className="flex items-center text-slate-500">
            <Clock size={14} className="mr-1.5 text-emerald-500" />
            <span className="truncate">{new Date(complaint.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        {onStatusUpdate && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <label className="block text-xs font-medium text-slate-500 mb-1">Update Status</label>
            <select 
              value={complaint.status}
              onChange={(e) => onStatusUpdate(complaint._id, e.target.value)}
              className="w-full text-sm rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 p-2 border outline-none"
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplaintCard;
