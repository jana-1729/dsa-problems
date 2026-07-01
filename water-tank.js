function trap(height) {
  let n = height.length;

  let leftMax = [];
  let rightMax = [];

  // left side tallest
  leftMax[0] = height[0];

  for (let i = 1; i < n; i++) {
    if (leftMax[i - 1] > height[i]) {
      leftMax[i] = leftMax[i - 1];
    } else {
      leftMax[i] = height[i];
    }
  }

  // right side tallest
  rightMax[n - 1] = height[n - 1];

  for (let i = n - 2; i >= 0; i--) {
    if (rightMax[i + 1] > height[i]) {
      rightMax[i] = rightMax[i + 1];
    } else {
      rightMax[i] = height[i];
    }
  }

  let totalWater = 0;

  // Calculate
  for (let i = 0; i < n; i++) {
    let waterLevel;

    if (leftMax[i] < rightMax[i]) {
      waterLevel = leftMax[i];
    } else {
      waterLevel = rightMax[i];
    }

    totalWater = totalWater + (waterLevel - height[i]);
  }

  return totalWater;
}

let blocks = [0, 4, 0, 0, 0, 6, 0, 6, 4, 0];

console.log("Water Stored:", trap(blocks));
