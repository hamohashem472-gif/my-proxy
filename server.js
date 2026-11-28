
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// عرض ملفات الموقع
app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`MyProxy running at http://localhost:${PORT}`);
});
