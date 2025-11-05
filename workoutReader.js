const fs = require('fs');
const csv = require('csv-parser');
const { totalmem } = require('os');

//read file
async function readWorkouts(path){
    return new Promise((resolve, reject) => {
        const results = [];

        fs.createReadStream(path)
        .pipe(csv())
        .on('data', (row) => {
            results.push(row);
        })
        .on('end', () => {
            resolve(results);
        })
        .on('error', (error) => {
            reject(error);
        });
    });
}


async function workoutCalculator(path) {
    try {
        const workouts = await readWorkouts(path);

        let totalWorkouts = workouts.length;
        let totalMinutes = 0;
        for (let i=0; i<workouts.length; i++){
            const time = workouts[i];
            totalMinutes += parseFloat(time.duration);
        }
        return { totalWorkouts, totalMinutes };

    } catch(error) {
        if (error.code === 'ENOENT') {
            console.log('CSV file not found, check file path');
        } else {
            console.log('error processing CSV file:', error.message);
        }
        return null;
    }
}

workoutCalculator("./data/workouts.csv");

module.exports = { workoutCalculator };