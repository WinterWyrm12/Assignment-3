const fs = require('fs').promises;

// read data asycnchronously
// counts total number of health entries
// handles errors
// uses try/catch blocks
async function metricsCounter(path){
    try {
        const data = await fs.readFile(path, 'utf8');
        const healthData = JSON.parse(data);
        const total = (healthData.metrics || healthData).length;
        return total;
    } catch (error) {
    	if (error.code === 'ENOENT') { 
            console.log('File not found - check the file path');
        } else if (error.name === 'SyntaxError') { 
            console.log('Invalid JSON - check the file format'); 
        } else { 
            console.log('Unknown error:', error.message); 
        } 
    }

}

metricsCounter('C:/College Things/Rize_Application Development/Week 3/Assignment-3/data/health-metrics.json');

module.exports = { metricsCounter };