const crypto = require('crypto');

class Blockchain {
  constructor() {
    this.chain = [];
    this.currentTransactions = [];
    this.newBlock(100, '1'); // Genesis block
  }

  newBlock(proof, previousHash = null) {
    const block = {
      index: this.chain.length + 1,
      timestamp: Date.now(),
      transactions: this.currentTransactions,
      proof,
      previous_hash: previousHash || this.hash(this.lastBlock())
    };
    this.currentTransactions = [];
    this.chain.push(block);
    return block;
  }

  newTransaction(sender, recipient, amount) {
    this.currentTransactions.push({ sender, recipient, amount });
    return this.lastBlock().index + 1;
  }

  lastBlock() {
    return this.chain[this.chain.length - 1];
  }

  hash(block) {
    const blockString = JSON.stringify(block);
    return crypto.createHash('sha256').update(blockString).digest('hex');
  }

  proofOfWork(lastProof) {
    let proof = 0;
    while (!this.validProof(lastProof, proof)) {
      proof++;
    }
    return proof;
  }

  validProof(lastProof, proof) {
    const guess = `${lastProof}${proof}`;
    const guessHash = crypto.createHash('sha256').update(guess).digest('hex');
    return guessHash.startsWith('0000');
  }
}

module.exports = Blockchain;
