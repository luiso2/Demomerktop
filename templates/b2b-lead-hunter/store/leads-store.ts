import { create } from "zustand";
import { leads as initialLeads, Lead, LeadStatus, LeadSource } from "@/mock-data/leads";

export type { LeadStatus, LeadSource };
export type DateFilter = "all" | "today" | "yesterday" | "last_7_days" | "last_30_days" | "this_month";

interface LeadsState {
  leads: Lead[];
  selectedLead: Lead | null;
  searchQuery: string;
  statusFilter: LeadStatus | "all";
  sourceFilter: LeadSource | "all";
  ownerFilter: string;
  dateFilter: DateFilter;
  currentPage: number;
  itemsPerPage: number;

  // Actions
  setSearchQuery: (query: string) => void;
  setStatusFilter: (filter: LeadStatus | "all") => void;
  setSourceFilter: (filter: LeadSource | "all") => void;
  setOwnerFilter: (filter: string) => void;
  setDateFilter: (filter: DateFilter) => void;
  setCurrentPage: (page: number) => void;
  setItemsPerPage: (items: number) => void;
  clearFilters: () => void;

  // CRUD Actions
  setSelectedLead: (lead: Lead | null) => void;
  addLead: (lead: Omit<Lead, "id" | "leadId" | "createdAt" | "createdTimestamp">) => void;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
}

export const useLeadsStore = create<LeadsState>((set, get) => ({
  leads: initialLeads,
  selectedLead: null,
  searchQuery: "",
  statusFilter: "all",
  sourceFilter: "all",
  ownerFilter: "all",
  dateFilter: "this_month",
  currentPage: 1,
  itemsPerPage: 10,

  setSearchQuery: (query) => set({ searchQuery: query, currentPage: 1 }),
  setStatusFilter: (filter) => set({ statusFilter: filter, currentPage: 1 }),
  setSourceFilter: (filter) => set({ sourceFilter: filter, currentPage: 1 }),
  setOwnerFilter: (filter) => set({ ownerFilter: filter, currentPage: 1 }),
  setDateFilter: (filter) => set({ dateFilter: filter, currentPage: 1 }),
  setCurrentPage: (page) => set({ currentPage: page }),
  setItemsPerPage: (items) => set({ itemsPerPage: items, currentPage: 1 }),
  clearFilters: () =>
    set({
      searchQuery: "",
      statusFilter: "all",
      sourceFilter: "all",
      ownerFilter: "all",
      dateFilter: "this_month",
      currentPage: 1,
    }),

  // CRUD Actions
  setSelectedLead: (lead) => set({ selectedLead: lead }),

  addLead: (leadData) => {
    const { leads } = get();
    const newId = (Math.max(...leads.map(l => parseInt(l.id))) + 1).toString();
    const now = new Date();
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const newLead: Lead = {
      ...leadData,
      id: newId,
      leadId: `LD21${(300 + parseInt(newId)).toString().padStart(3, "0")}`,
      createdAt: `${months[now.getMonth()]} ${now.getDate().toString().padStart(2, "0")}, ${now.getFullYear()}`,
      createdTimestamp: now.getTime(),
    };

    set({ leads: [newLead, ...leads] });
  },

  updateLead: (id, updates) => {
    const { leads } = get();
    set({
      leads: leads.map(lead =>
        lead.id === id ? { ...lead, ...updates } : lead
      ),
    });
  },

  deleteLead: (id) => {
    const { leads } = get();
    set({ leads: leads.filter(lead => lead.id !== id) });
  },

  updateLeadStatus: (id, status) => {
    const { leads } = get();
    set({
      leads: leads.map(lead =>
        lead.id === id ? { ...lead, status } : lead
      ),
    });
  },
}));
