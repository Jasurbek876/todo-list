// Run with: node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const { addTask, deleteTask, toggleTask, searchTasks } = require("./app.js");

test("adds a task", () => {
  const result = addTask([], "Study");
  assert.equal(result.tasks.length, 1);
  assert.equal(result.tasks[0].title, "Study");
});
test("rejects empty input", () => {
  const result = addTask([], "   ");
  assert.equal(result.tasks.length, 0);
  assert.ok(result.error);
});
test("trims task whitespace", () => {
  const result = addTask([], "  Read book  ");
  assert.equal(result.tasks[0].title, "Read book");
});
test("deletes a task", () => {
  const tasks = [{ id: 1, title: "Study", completed: false }];
  assert.deepEqual(deleteTask(tasks, 1), []);
});
test("toggles completion status", () => {
  const tasks = [{ id: 1, title: "Study", completed: false }];
  assert.equal(toggleTask(tasks, 1)[0].completed, true);
});
test("searches without case sensitivity", () => {
  const tasks = [{ id: 1, title: "Read Book", completed: false }, { id: 2, title: "Run", completed: false }];
  assert.equal(searchTasks(tasks, "book").length, 1);
});
