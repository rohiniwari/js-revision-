function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runSequential(tasks, delay) {
  let results = [];

  for (let i = 0; i < tasks.length; i++) {
    try {
      let result = await tasks[i]();
      results.push(result);

      if (i !== tasks.length - 1) {
        await wait(delay);
      }
    } catch (error) {
      throw error;
    }
  }

  return results;
}

module.exports = runSequential;
