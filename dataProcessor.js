require('dotenv').config();
const path = require('path');

const { metricsCounter } = require('./healthReader');
const { workoutCalculator } = require('./workoutReader');

async function processFiles() {
  try {
    console.log(`Processing data for: ${process.env.USER_NAME}!`);
    const healthPath = path.join(__dirname, 'data', 'health-metrics.json');
    const workoutPath = path.join(__dirname, 'data', 'workouts.csv');
    const totalHealth = await metricsCounter(healthPath);
    const { totalWorkouts, totalMinutes } = await workoutCalculator(workoutPath);

    console.log('\n=== SUMMARY ===');
    console.log(`Total workouts: ${totalWorkouts}`);
    console.log(`Total health entries: ${totalHealth}`);
    console.log(`Total workout minutes: ${totalMinutes}`);

    //compare
    const goal = parseInt(process.env.WEEKLY_GOAL);

    if (totalMinutes >= goal) {
      console.log(`🎉 Congratulations ${process.env.USER_NAME}, you met your weekly goal!`);
    } else {
      const remaining = goal - totalMinutes;
      console.log(`Keep going ${process.env.USER_NAME}, you’re ${remaining} minutes away from your ${goal}-minute goal.`);
    }

  } catch (error) {
    console.error('Error processing data:', error.message);
  }
}

// Run it
processFiles();
