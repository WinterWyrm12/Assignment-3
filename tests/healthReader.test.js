const path = require('path');
const { metricsCounter } = require('../healthReader.js');

describe('healthReader.js', () => {
  const validPath = path.join(__dirname, '../data/health-metrics.json');
  const invalidPath = path.join(__dirname, '../data/missing-health.json');

  test('total entries', async () => {
    const total = await metricsCounter(validPath);
    expect(typeof total).toBe('number');
    expect(total).toBeGreaterThan(0);
  });

  test('missing files', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    await metricsCounter(invalidPath);
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('File not found'));
    consoleSpy.mockRestore();
  });

  test('file verification', async () => {
    const total = await metricsCounter(invalidPath);
    expect(total).toBeUndefined();
  });
});
