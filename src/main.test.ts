import { sumPositiveNumbers } from './main';

describe('sumPositiveNumbers', () => {
  // 原有测试用例
  test('包含负数和0', () => {
    expect(sumPositiveNumbers([-3, -1, 0, 2, 5])).toBe(7);
  });

  test('空数组', () => {
    expect(sumPositiveNumbers([])).toBe(0);
  });

  test('null数组', () => {
    expect(sumPositiveNumbers(null)).toBe(0);
  });

  test('undefined数组', () => {
    expect(sumPositiveNumbers(undefined)).toBe(0);
  });

  test('只有0', () => {
    expect(sumPositiveNumbers([0, 0, 0])).toBe(0);
  });

  test('只有负数', () => {
    expect(sumPositiveNumbers([-1, -2, -3])).toBe(0);
  });

  test('只有正数', () => {
    expect(sumPositiveNumbers([1, 2, 3])).toBe(6);
  });

  test('单个正数', () => {
    expect(sumPositiveNumbers([5])).toBe(5);
  });

  test('单个0', () => {
    expect(sumPositiveNumbers([0])).toBe(0);
  });

  test('单个负数', () => {
    expect(sumPositiveNumbers([-5])).toBe(0);
  });

  test('混合边界值', () => {
    expect(sumPositiveNumbers([-10, 0, 10, 20])).toBe(30);
  });

  // 新增：验证0不被加入
  test('0在开头', () => {
    expect(sumPositiveNumbers([0, 1, 2, 3])).toBe(6);
  });

  test('0在中间', () => {
    expect(sumPositiveNumbers([1, 0, 2, 0, 3])).toBe(6);
  });

  test('0在末尾', () => {
    expect(sumPositiveNumbers([1, 2, 3, 0])).toBe(6);
  });

  test('交替0和正数', () => {
    expect(sumPositiveNumbers([0, 5, 0, 10, 0, 15])).toBe(30);
  });

  // 新增：最小正数测试
  test('最小正数', () => {
    expect(sumPositiveNumbers([1])).toBe(1);
  });

  test('包含1', () => {
    expect(sumPositiveNumbers([-5, -1, 0, 1, 5])).toBe(6);
  });

  test('全是1', () => {
    expect(sumPositiveNumbers([1, 1, 1, 1])).toBe(4);
  });

  // 新增：复杂混合场景
  test('大量元素', () => {
    expect(sumPositiveNumbers([-100, -50, 0, 0, 1, 2, 3, 4, 5])).toBe(15);
  });

  test('随机混合', () => {
    expect(sumPositiveNumbers([-999, 0, 1, -1, 2, 0, 3, -2, 4])).toBe(10);
  });

  test('多个0和1个正数', () => {
    expect(sumPositiveNumbers([0, 0, 0, 0, 5, 0, 0])).toBe(5);
  });

  // 新增：大数值测试
  test('大正数', () => {
    expect(sumPositiveNumbers([1000, 2000, 3000])).toBe(6000);
  });

  test('非常大的正数', () => {
    expect(sumPositiveNumbers([100000, 200000, 300000])).toBe(600000);
  });

  // 新增：小数测试（TypeScript 支持浮点数）
  test('小数正数', () => {
    expect(sumPositiveNumbers([1.5, 2.5, 3.5])).toBe(7.5);
  });

  test('混合整数和小数', () => {
    expect(sumPositiveNumbers([-1, 0, 1.5, 2, 3.5])).toBe(7);
  });
});
