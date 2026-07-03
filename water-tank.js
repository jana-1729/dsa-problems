const buildings = [
  { name: "T", buildTime: 5, income: 1500 },
  { name: "P", buildTime: 4, income: 1000 },
  { name: "C", buildTime: 10, income: 2000 },
];

function createCount() {
  return { T: 0, P: 0, C: 0 };
}

function addBuilding(count, building) {
  const result = {
    T: count.T,
    P: count.P,
    C: count.C,
  };

  result[building]++;
  return result;
}

function getKey(count) {
  return `${count.T}-${count.P}-${count.C}`;
}

function maxProfit(totalTime) {
  const reference = {};

  function solve(timeLeft) {
    if (timeLeft < 4) {
      return {
        profit: 0,
        combos: [createCount()],
      };
    }

    if (reference[timeLeft]) {
      return reference[timeLeft];
    }

    let bestProfit = 0;
    let bestCombos = [createCount()];

    for (const building of buildings) {
      if (timeLeft < building.buildTime) continue;

      const next = solve(timeLeft - building.buildTime);

      const profit =
        (timeLeft - building.buildTime) * building.income +
        next.profit;

      if (profit <= 0) continue;

      const currentCombos = [];

      for (const combo of next.combos) {
        currentCombos.push(addBuilding(combo, building.name));
      }

      if (profit > bestProfit) {
        bestProfit = profit;
        bestCombos = currentCombos;
      } else if (profit === bestProfit) {
        bestCombos.push(...currentCombos);
      }
    }

    const seen = {};
    const unique = [];

    for (const combo of bestCombos) {
      const key = getKey(combo);

      if (!seen[key]) {
        seen[key] = true;
        unique.push(combo);
      }
    }

    reference[timeLeft] = {
      profit: bestProfit,
      combos: unique,
    };

    return reference[timeLeft];
  }

  return solve(totalTime);
}

function printResult(totalTime) {
  const result = maxProfit(totalTime);

  console.log(`Time: ${totalTime}`);
  console.log(`Max Earnings: ${result.profit}`);

  result.combos.forEach((combo, index) => {
    console.log(
      `Option ${index + 1} -> T: ${combo.T}, P: ${combo.P}, C: ${combo.C}`
    );
  });

  console.log("----------------------------");
}

printResult(7);
printResult(8);
printResult(13);
printResult(49);
