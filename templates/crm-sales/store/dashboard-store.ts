import { create } from "zustand";
import { deals as initialDeals, Deal } from "@/mock-data/deals";

interface DashboardState {
  deals: Deal[];
  searchQuery: string;
  stageFilter: string;
  ownerFilter: string;
  valueFilter: string;
  setSearchQuery: (query: string) => void;
  setStageFilter: (filter: string) => void;
  setOwnerFilter: (filter: string) => void;
  setValueFilter: (filter: string) => void;
  clearFilters: () => void;
  // CRUD Actions
  deleteDeal: (id: string) => void;
  duplicateDeal: (deal: Deal) => void;
  updateDealStage: (id: string, stage: Deal["stage"]) => void;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  deals: initialDeals,
  searchQuery: "",
  stageFilter: "all",
  ownerFilter: "all",
  valueFilter: "all",
  setSearchQuery: (query) => set({ searchQuery: query }),
  setStageFilter: (filter) => set({ stageFilter: filter }),
  setOwnerFilter: (filter) => set({ ownerFilter: filter }),
  setValueFilter: (filter) => set({ valueFilter: filter }),
  clearFilters: () =>
    set({
      searchQuery: "",
      stageFilter: "all",
      ownerFilter: "all",
      valueFilter: "all",
    }),
  // CRUD Actions
  deleteDeal: (id) => {
    const { deals } = get();
    set({ deals: deals.filter((deal) => deal.id !== id) });
  },
  duplicateDeal: (deal) => {
    const { deals } = get();
    const newId = (Math.max(...deals.map((d) => parseInt(d.id))) + 1).toString();
    const newDeal: Deal = {
      ...deal,
      id: newId,
      dealName: `${deal.dealName} (Copy)`,
    };
    set({ deals: [newDeal, ...deals] });
  },
  updateDealStage: (id, stage) => {
    const { deals } = get();
    set({
      deals: deals.map((deal) =>
        deal.id === id ? { ...deal, stage } : deal
      ),
    });
  },
}));
