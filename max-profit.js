const buildings = [
  { name: "T", buildTime: 5, income: 1500 },
  { name: "P", buildTime: 4, income: 1000 },
  { name: "C", buildTime: 10, income: 2000 },
];

function maxProfit(totalTime) {
  const reference = {};

  function solve(remainingTime) {
    // If there is no enough time
    if (remainingTime < 4) {
      return {
        profit: 0,
        buildings: {
          T: 0,
          P: 0,
          C: 0,
        },
      };
    }

    if (reference[remainingTime]) {
      return reference[remainingTime];
    }

    let maxProfitValue = 0;
    let bestBuildings = {
      T: 0,
      P: 0,
      C: 0,
    };

    // each building
    for (let i = 0; i < buildings.length; i++) {
      const currentBuilding = buildings[i];

      if (remainingTime >= currentBuilding.buildTime) {
        const nextResult = solve(remainingTime - currentBuilding.buildTime);

        const currentProfit =
          (remainingTime - currentBuilding.buildTime) * currentBuilding.income +
          nextResult.profit;

        if (currentProfit > maxProfitValue) {
          maxProfitValue = currentProfit;

          bestBuildings = {
            T: nextResult.buildings.T,
            P: nextResult.buildings.P,
            C: nextResult.buildings.C,
          };

          bestBuildings[currentBuilding.name]++;
        }
      }
    }

    reference[remainingTime] = {
      profit: maxProfitValue,
      buildings: bestBuildings,
    };

    return reference[remainingTime];
  }

  return solve(totalTime);
}

console.log(maxProfit(7));
console.log(maxProfit(8));
console.log(maxProfit(13));
