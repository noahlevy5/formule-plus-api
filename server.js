const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3030;

app.get("/", (req, res) => {
  res.json({
    ok: true,
    name: "Formule Plus API",
    message: "API catalogue active"
  });
});

app.get("/catalog", (req, res) => {
  res.json({
    items: [
      {
        id: "formule-test-001",
        name: "Formule Test Buffet",
        description: "Formule de test servie par l’API Formule Plus",
        price: {
          amount: "29.00",
          currency: "EUR"
        },
        visible: true,
        productType: "physical"
      }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`Formule Plus API running on port ${PORT}`);
});