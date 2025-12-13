import React, { useState } from 'react';
import {
  Upload,
  Search,
  Filter,
  Download,
  Phone,
  MapPin,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { LeadImportModal } from '@/modals/leads/LeadImportModal';
import { LeadFilterModal } from '@/modals/leads/LeadFilterModal';
import { LeadDetailsModal } from '@/modals/leads/LeadDetailsModal';
import { LeadsTable } from '@/components/leads/LeadsTable';
import { useLeads } from '@/hooks/useLeads';

export const LeadsPage: React.FC = () => {
  const { leads, loading, pagination, filters, setFilters, importLeads, assignLead, updateStatus } =
    useLeads();
  const [showImportModal, setShowImportModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleImport = async (file: File, autoAssign: boolean) => {
    await importLeads(file, autoAssign);
    setShowImportModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Lead Management</h1>
        <p className="text-gray-600 mt-1">Import, assign, and track customer leads</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Leads</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                {pagination?.total || 0}
              </p>
            </div>
            <Phone className="w-8 h-8 text-blue-600 opacity-20" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Called</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                {leads?.filter((l) => l.status === 'called').length || 0}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-600 opacity-20" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Interested</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                {leads?.filter((l) => l.status === 'interested').length || 0}
              </p>
            </div>
            <Clock className="w-8 h-8 text-orange-600 opacity-20" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Converted</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                {leads?.filter((l) => l.status === 'converted').length || 0}
              </p>
            </div>
            <MapPin className="w-8 h-8 text-purple-600 opacity-20" />
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center gap-3 bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <button
          onClick={() => setShowImportModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
        >
          <Upload className="w-4 h-4" />
          Import Leads
        </button>

        <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent flex-1 outline-none text-sm"
          />
        </div>

        <button
          onClick={() => setShowFilterModal(true)}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
        >
          <Filter className="w-4 h-4" />
          Filter
        </button>

        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Leads Table */}
      <LeadsTable
        leads={leads}
        loading={loading}
        onViewDetails={setSelectedLead}
      />

      {/* Modals */}
      {showImportModal && (
        <LeadImportModal
          onClose={() => setShowImportModal(false)}
          onImport={handleImport}
        />
      )}

      {showFilterModal && (
        <LeadFilterModal
          onClose={() => setShowFilterModal(false)}
          onApply={(newFilters) =>
            setFilters({
              status: newFilters.status || '',
              city: newFilters.city || '',
              district: newFilters.district || '',
            })
          }
        />
      )}

      {selectedLead && (
        <LeadDetailsModal
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onStatusChange={updateStatus}
        />
      )}
    </div>
  );
};
