import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

const useAppStore = create(
  devtools(
    (set, get) => ({
      // UI State
      isLoading: false,
      loadingMessage: '',
      notifications: [],
      
      // Data State
      farmers: [],
      animals: [],
      antibiotics: [],
      drugUsage: [],
      dashboardStats: null,
      
      // Filters and Search
      searchQuery: '',
      selectedFarmer: null,
      selectedAnimal: null,
      dateRange: { start: null, end: null },
      
      // UI Actions
      setLoading: (loading, message = '') => set({ isLoading: loading, loadingMessage: message }),
      
      addNotification: (notification) => set((state) => ({
        notifications: [...state.notifications, {
          id: Date.now(),
          timestamp: new Date(),
          ...notification,
        }],
      })),
      
      removeNotification: (id) => set((state) => ({
        notifications: state.notifications.filter(n => n.id !== id),
      })),
      
      clearNotifications: () => set({ notifications: [] }),
      
      // Data Actions
      setFarmers: (farmers) => set({ farmers }),
      addFarmer: (farmer) => set((state) => ({
        farmers: [...state.farmers, farmer],
      })),
      updateFarmer: (id, updates) => set((state) => ({
        farmers: state.farmers.map(f => f.id === id ? { ...f, ...updates } : f),
      })),
      removeFarmer: (id) => set((state) => ({
        farmers: state.farmers.filter(f => f.id !== id),
      })),
      
      setAnimals: (animals) => set({ animals }),
      addAnimal: (animal) => set((state) => ({
        animals: [...state.animals, animal],
      })),
      updateAnimal: (id, updates) => set((state) => ({
        animals: state.animals.map(a => a.id === id ? { ...a, ...updates } : a),
      })),
      removeAnimal: (id) => set((state) => ({
        animals: state.animals.filter(a => a.id !== id),
      })),
      
      setAntibiotics: (antibiotics) => set({ antibiotics }),
      addAntibiotic: (antibiotic) => set((state) => ({
        antibiotics: [...state.antibiotics, antibiotic],
      })),
      updateAntibiotic: (id, updates) => set((state) => ({
        antibiotics: state.antibiotics.map(a => a.id === id ? { ...a, ...updates } : a),
      })),
      removeAntibiotic: (id) => set((state) => ({
        antibiotics: state.antibiotics.filter(a => a.id !== id),
      })),
      
      setDrugUsage: (drugUsage) => set({ drugUsage }),
      addDrugUsage: (usage) => set((state) => ({
        drugUsage: [...state.drugUsage, usage],
      })),
      updateDrugUsage: (id, updates) => set((state) => ({
        drugUsage: state.drugUsage.map(d => d.id === id ? { ...d, ...updates } : d),
      })),
      removeDrugUsage: (id) => set((state) => ({
        drugUsage: state.drugUsage.filter(d => d.id !== id),
      })),
      
      setDashboardStats: (stats) => set({ dashboardStats: stats }),
      
      // Filter Actions
      setSearchQuery: (query) => set({ searchQuery: query }),
      setSelectedFarmer: (farmer) => set({ selectedFarmer: farmer }),
      setSelectedAnimal: (animal) => set({ selectedAnimal: animal }),
      setDateRange: (range) => set({ dateRange: range }),
      
      // Utility Actions
      resetFilters: () => set({
        searchQuery: '',
        selectedFarmer: null,
        selectedAnimal: null,
        dateRange: { start: null, end: null },
      }),
      
      // Computed Getters
      getFilteredAnimals: () => {
        const { animals, searchQuery, selectedFarmer } = get();
        return animals.filter(animal => {
          const matchesSearch = !searchQuery || 
            animal.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
            animal.farmer_name?.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesFarmer = !selectedFarmer || animal.farmer_id === selectedFarmer.id;
          return matchesSearch && matchesFarmer;
        });
      },
      
      getFilteredDrugUsage: () => {
        const { drugUsage, searchQuery, selectedAnimal, dateRange } = get();
        return drugUsage.filter(usage => {
          const matchesSearch = !searchQuery || 
            usage.animal_type?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            usage.antibiotic_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            usage.farmer_name?.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesAnimal = !selectedAnimal || usage.animal_id === selectedAnimal.id;
          const matchesDateRange = !dateRange.start || !dateRange.end ||
            (new Date(usage.date_given) >= dateRange.start && new Date(usage.date_given) <= dateRange.end);
          return matchesSearch && matchesAnimal && matchesDateRange;
        });
      },
      
      getAnimalsUnderWithdrawal: () => {
        const { animals } = get();
        return animals.filter(animal => {
          // This would need to be calculated based on drug usage
          // For now, return empty array - will be implemented with API
          return false;
        });
      },
      
      getUpcomingWithdrawals: () => {
        const { drugUsage } = get();
        const today = new Date();
        return drugUsage
          .filter(usage => new Date(usage.safe_date) > today)
          .sort((a, b) => new Date(a.safe_date) - new Date(b.safe_date))
          .slice(0, 5);
      },
    }),
    {
      name: 'farmguard-store',
    }
  )
);

export default useAppStore;
