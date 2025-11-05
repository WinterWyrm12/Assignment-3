const path = require('path');
const { workoutCalculator } = require('../workoutReader.js');

describe('workoutReader.js', () => {
  const validPath = path.join(__dirname, '../data/workouts.csv');
  const invalidPath = path.join(__dirname, '../data/missing-workouts.csv');

  test('verify csv structure', async () => {
    const data = await workoutCalculator(validPath);
    expect(data).toHaveProperty('totalWorkouts');
    expect(data).toHaveProperty('totalMinutes');
    expect(typeof data.totalWorkouts).toBe('number');
    expect(typeof data.totalMinutes).toBe('number');
  });

  test('missing CSV file', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    const result = await workoutCalculator(invalidPath);
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('CSV file not found'));
    expect(result).toBeNull();
    consoleSpy.mockRestore();
  });
});
