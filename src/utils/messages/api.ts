const api = {
  success: {
    added: (label: string) => `${label} added successfully`,
    updated: (label: string) => `${label} updated successfully`,
    deleted: (label: string) => `${label} deleted successfully`,
    addedCart: (label: string) => `${label} added to cart successfully`,
  },
  failure: {
    default: "Something went wrong",
  },
};

export default api;
