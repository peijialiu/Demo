/**
 * 计算数组中所有正数（大于0）的和
 * 空数组或 null/undefined 返回 0
 */
export function sumPositiveNumbers(nums: number[] | null | undefined): number {
  if (!nums) {
    return 0;
  }

  let sum = 0;
  for (const n of nums) {
    // 只加正数，0和负数被排除
    if (n > 0) {
      sum += n;
    }
  }
  return sum;
}

/**
 * 测试 API 连接
 */
function testAPIs(): void {
  console.log('🔍 测试 API 连接...');
  console.log('✅ API 测试功能（待实现）');
}

/**
 * 测试认证方法
 */
function testAuthMethods(): void {
  console.log('🔐 测试认证方法...');
  console.log('✅ 认证测试功能（待实现）');
}

/**
 * 主函数
 */
function main(): void {
  const args = process.argv.slice(2);

  // 检查是否运行特定测试
  if (args.length > 0) {
    switch (args[0]) {
      case 'test-api':
        testAPIs();
        return;
      case 'test-auth':
        testAuthMethods();
        return;
    }
  }

  // 原有的功能
  const nums = [-3, -1, 0, 2, 5];
  const result = sumPositiveNumbers(nums);
  console.log('SumPositiveNumbers result:', result);

  // 提示用户可以运行的测试
  console.log('\n💡 提示:');
  console.log('   • npm run test-api   - 测试 API 连接');
  console.log('   • npm run test-auth  - 测试多种认证方式');
  console.log('   • npm test           - 运行单元测试');
}

// 如果直接运行此文件，执行主函数
if (require.main === module) {
  main();
}
