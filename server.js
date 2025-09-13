const app = require("./app");
const connectDB = require("./configs/connectDB");

const PORT = process.env.PORT || 3000;

connectDB();

app.listen(PORT, () => console.log(`Server running on: http://localhost:${PORT}`));
