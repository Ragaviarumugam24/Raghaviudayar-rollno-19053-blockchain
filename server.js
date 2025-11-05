const express = require('express');
const bodyParser = require('body-parser');
const Blockchain = require('./blockchain');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use(express.static('public'));

const nodeIdentifier = Math.random().toString(36).substring(2, 15);
const blockchain = new Blockchain();

app.get('/chain', (req, res) => {
  res.json({ chain: blockchain.chain, length: blockchain.chain.length });
});

app.post('/transactions/new', (req, res) => {
  const { sender, recipient, amount } = req.body;
  if (!sender || !recipient || !amount) {
    return res.status(400).json({ message: 'Missing values' });
  }
  const index = blockchain.newTransaction(sender, recipient, amount);
  res.json({ message: `Transaction will be added to Block ${index}` });
});

app.get('/mine', (req, res) => {
  const lastBlock = blockchain.lastBlock();
  const lastProof = lastBlock.proof;
  const proof = blockchain.proofOfWork(lastProof);

  blockchain.newTransaction('0', nodeIdentifier, 1);
  const block = blockchain.newBlock(proof);

  res.json({
    message: 'New Block Forged',
    index: block.index,
    transactions: block.transactions,
    proof: block.proof,
    previous_hash: block.previous_hash,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Blockchain node running on port ${PORT}`));
