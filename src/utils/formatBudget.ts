export const formatBudget = (budget: string) => {
  const numericBudget = Number(budget.replace(/[^0-9.-]+/g, ''));

  if (numericBudget >= 1000) {
    const formattedBudget = numericBudget / 1000;
    return `$${formattedBudget}K`;
  }

  return `$${numericBudget}`;
};
