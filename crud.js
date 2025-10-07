const { connectDB, mongoose } = require('./db'); //importing connectDB and mongoose from db.js file
const User = require('./models/user'); //importing User model
const Task = require('./models/Task'); //importing Task model

async function main() {
    await connectDB(); //connecting to database


   // CREATE - inserting sample users
    const john = await User.create({ name: "John wachira", email: "juhnexample.com" });
    console.log("User created:", john);

   // READ
  const users = await User.find().select("name email");  
 console.log("All users:", users);

    //UPDATE
  await User.updateOne({ email: "alice@example.com" }, { role: "admin" });
 console.log("updated Alice role")

    //DELETE
  await User.deleteOne({ email: "bob@example.com" });
  console.log("deleted Bob")  
  
 // Aggregation 
    const bystatus = await Task.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);
    console.log("Tasks by status:", bystatus);

    await mongoose.disconnect(); //disconnecting from database
    

}

main()
  