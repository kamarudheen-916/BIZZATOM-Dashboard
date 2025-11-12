import { useState, useEffect } from "react";
import { http } from "@/api/client";

interface Lead {
  id: string;
  customer_name: string;
  mobile: string;
  city: string;
  status: string;
  [key: string]: any;
}
interface ImportResponse {
  message: string;
  totalRows: number;
  successCount: number;
  errorCount: number;
  importBatch: string;
  errors?: Array<{
    row: number;
    error: string;
  }>;
}

export const useLeads = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 0,
  });
  const [filters, setFilters] = useState({
    status: "",
    city: "",
    district: "",
  });

  const fetchLeads = async (page = 1) => {
    setLoading(true);
    try {
      const query = new URLSearchParams({
        page: String(page),
        limit: "10",
        ...(filters.status && { status: filters.status }),
        ...(filters.city && { city: filters.city }),
        ...(filters.district && { district: filters.district }),
      });

      const response = await http.get(`/v1/leads?${query}`);
      setLeads(response.data.data);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error("Failed to fetch leads:", error);
    } finally {
      setLoading(false);
    }
  };

  const importLeads = async (
    file: File,
    autoAssign: boolean
  ): Promise<ImportResponse> => {
    if (!file) {
      throw new Error("File is required");
    }

    // ✅ CORRECT: Create FormData with file and body fields
    const formData = new FormData();
    formData.append("file", file); // ✅ File field
    formData.append("auto_assign", String(autoAssign)); // ✅ Body fields

    try {
      // ✅ CRITICAL: DO NOT set Content-Type header
      // Let axios automatically set it with the correct boundary
      const response = await http.post<ImportResponse>(
        "/v1/leads/import",
        formData
        // ❌ REMOVED: headers: { 'Content-Type': 'multipart/form-data' }
      );

      // ✅ Refresh leads after successful import
      await fetchLeads(1);

      return response.data;
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Failed to import leads";
      console.error("Import error:", error);
      throw new Error(errorMessage);
    }
  };

  const assignLead = async (leadId: string, telecallerId: string) => {
    await http.post(`/v1/leads/${leadId}/assign`, {
      assigned_to: telecallerId,
    });
    await fetchLeads();
  };

  const updateStatus = async (leadId: string, statusData: any) => {
    await http.patch(`/v1/leads/${leadId}/status`, statusData);
    await fetchLeads();
  };

  useEffect(() => {
    fetchLeads();
  }, [filters]);

  return {
    leads,
    loading,
    pagination,
    filters,
    setFilters,
    importLeads,
    assignLead,
    updateStatus,
    refetch: () => fetchLeads(),
  };
};
