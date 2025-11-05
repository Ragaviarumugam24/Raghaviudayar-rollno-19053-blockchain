async function loadChain() {
  try {
    const res = await fetch('/chain');
    const data = await res.json();
    document.getElementById('chainData').innerHTML = 
      `<b>Blockchain Loaded (${data.length} blocks)</b><br><pre>${JSON.stringify(data.chain, null, 2)}</pre>`;
  } catch (err) {
    document.getElementById('chainData').innerText = '❌ Error loading blockchain data: ' + err;
  }
}

async function addTransaction() {
  const sender = document.getElementById('sender').value;
  const recipient = document.getElementById('recipient').value;
  const amount = document.getElementById('amount').value;
  const res = await fetch('/transactions/new', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sender, recipient, amount })
  });
  const data = await res.json();
  alert(data.message);
}

async function mine() {
  const res = await fetch('/mine');
  const data = await res.json();
  alert('Block mined: ' + JSON.stringify(data, null, 2));
  loadChain();
}
