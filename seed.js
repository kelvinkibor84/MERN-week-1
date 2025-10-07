const { connectDB, mongoose } = require('./db');
const User = require('./models/user');  // ✅ no curly braces, capitalized variable
const Task = require('./models/Task');  // ✅ same here

async function main() {
  await connectDB();

  // clear existing data
  await User.deleteMany({});
  await Task.deleteMany({});

  // insert sample users
  await User.insertMany([
    { name: "Alice", email: "alice@example.com", role: "admin" },
    { name: "Bob", email: "bob@example.com" },
    { name: "Charlie", email: "charlie@example.com" }
  ]);

  // insert sample tasks
  await Task.insertMany([
    { title: "Task 1", status: "todo", owner: "alice@example.com" },
    { title: "Task 2", status: "in-progress", owner: "bob@example.com" },
    { title: "Task 3", status: "done", owner: "charlie@example.com" },
    { title: "Task 4", status: "todo", owner: "alice@example.com" }
  ]);

  console.log("✅ Data populated successfully");
  await mongoose.disconnect();
}

main().catch(err => console.error("❌ Error seeding data:", err));
