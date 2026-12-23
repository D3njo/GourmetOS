/** Cross-module callbacks wired from app.js */
export const bridge = {
  refreshPlan: async () => {},
  applySlotSelection: async () => {},
  renderWeekView: () => {},
  renderTodayView: () => {},
  renderExploreView: async () => {},
  renderPreferences: async () => {},
  renderShoppingList: () => {},
  openRecipeEditor: async () => {},
  openNewCustomRecipe: () => {},
  openAiChefModal: () => {},
  getActiveSlot: () => null,
  resetMenuManual: async () => {},
  showStatusToast: () => {}
};
