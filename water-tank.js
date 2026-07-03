const buildings = [
  { name: "T", buildTime: 5, income: 1500 },
  { name: "P", buildTime: 4, income: 1000 },
  { name: "C", buildTime: 10, income: 2000 },
];

function createCount() {
  return { T: 0, P: 0, C: 0 };
}

function addBuilding(count, building) {
  return {
    ...count,
    [building]: count[building] + 1,
  };
}

function getKey(count) {
  return `${count.T}-${count.P}-${count.C}`;
}

function allSolutions(totalTime) {
  const reference = {};

  function solve(timeLeft) {
    if (timeLeft < 4) {
      return [
        {
          profit: 0,
          combo: createCount(),
        },
      ];
    }

    if (reference[timeLeft]) {
      return reference[timeLeft];
    }

    let results = [
      {
        profit: 0,
        combo: createCount(),
      },
    ];

    for (const building of buildings) {
      if (timeLeft < building.buildTime) continue;

      const nextResults = solve(timeLeft - building.buildTime);

      for (const item of nextResults) {
        const profit =
          (timeLeft - building.buildTime) * building.income +
          item.profit;

        results.push({
          profit,
          combo: addBuilding(item.combo, building.name),
        });
      }
    }

    // Remove duplicate combinations while keeping the best profit
    const map = new Map();

    for (const item of results) {
      const key = getKey(item.combo);

      if (!map.has(key) || item.profit > map.get(key).profit) {
        map.set(key, item);
      }
    }

    reference[timeLeft] = [...map.values()];
    return reference[timeLeft];
  }

  return solve(totalTime);
}

function printResult(totalTime) {
  const results = allSolutions(totalTime);

  results.sort((a, b) => b.profit - a.profit);

  const maxProfit = results.length ? results[0].profit : 0;

  console.log("----------------------------");
  console.log(`Time: ${totalTime}`);
  console.log(`Max Earnings: ${maxProfit}`);
  console.log(`Total combinations: ${results.length}`);

  results.forEach((item, index) => {
    console.log(
      `Option ${index + 1} -> Profit: ${item.profit}, T: ${item.combo.T}, P: ${item.combo.P}, C: ${item.combo.C}`
    );
  });

  console.log("----------------------------\n");
}

printResult(7);
printResult(8);
printResult(13);
printResult(49);
