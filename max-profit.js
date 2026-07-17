const buildings = [
    { name: "T", buildTime: 5, income: 1500 },
    { name: "P", buildTime: 4, income: 1000 },
    { name: "C", buildTime: 10, income: 2000 },
  ];
  
  function maxProfit(totalTime) {
    const reference = {};
  
    function solve(remainingTime) {
      if (remainingTime < 4) {
        return {
          profit: 0,
          plans: [
            {
              T: 0,
              P: 0,
              C: 0,
            },
          ],
        };
      }
  
      if (reference[remainingTime]) {
        return reference[remainingTime];
      }
  
      let bestProfit = -1;
      let bestPlans = [];
  
      for (const building of buildings) {
        if (remainingTime < building.buildTime) continue;
  
        const next = solve(remainingTime - building.buildTime);
  
        const currentProfit =
          (remainingTime - building.buildTime) * building.income +
          next.profit;
  
        if (currentProfit > bestProfit) {
          bestProfit = currentProfit;
          bestPlans = [];
        }
  
        if (currentProfit === bestProfit) {
          for (const plan of next.plans) {
            const newPlan = {
              T: plan.T,
              P: plan.P,
              C: plan.C,
            };
  
            newPlan[building.name]++;
  
            bestPlans.push(newPlan);
          }
        }
      }
  
      const unique = new Map();
  
      for (const plan of bestPlans) {
        const key = `${plan.T}-${plan.P}-${plan.C}`;
        unique.set(key, plan);
      }
  
      reference[remainingTime] = {
        profit: bestProfit,
        plans: [...unique.values()],
      };
  
      return reference[remainingTime];
    }
  
    const result = solve(totalTime);
  
    result.plans.sort((a, b) => {
      if (b.T !== a.T) return b.T - a.T;
      if (b.P !== a.P) return b.P - a.P;
      return b.C - a.C;
    });
  
    return result;
  }
  
  const result = maxProfit(49);
  
  console.log("Max Earnings:", result.profit);
  console.log("Valid combinations:");
  
  result.plans.forEach((plan) => {
    console.log(`T: ${plan.T}, P: ${plan.P}, C: ${plan.C}`);
  });
