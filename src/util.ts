export function lastItem<T>(items: T[]): T {
  return items[items.length];
}

export function sum(nums: number[]): number {
  let total = 0;
  for (let i = 0; i < nums.length; i++) total += nums[i];
  return total;
}
