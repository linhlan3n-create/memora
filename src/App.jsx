import { useState } from 'react'
import { useAccount, useConnect, useDisconnect, useSwitchChain, useChainId } from 'wagmi'
import { injected } from '@wagmi/connectors'

export default function App() {
  const { address, isConnected } = useAccount()
  const { connect } = useConnect()
  const { disconnect } = useDisconnect()
  const chainId = useChainId()
  const { switchChain } = useSwitchChain()

  const [name, setName] = useState('')
  const [symbol, setSymbol] = useState('')
  const [plan, setPlan] = useState(null)
  const [tradeAmount, setTradeAmount] = useState('0.1')
  const [tradePlan, setTradePlan] = useState(null)

  const isCorrectChain = chainId === 91342

  const previewCreate = () => {
    if (!isConnected || !isCorrectChain) return
    setPlan({
      type: 'Create Launch',
      name,
      symbol,
      fee: '1.5%',
      estimatedGas: '~0.002 ETH',
      status: 'PREVIEW – waiting for confirmation',
    })
  }

  const confirmCreate = () => {
    if (!plan) return
    alert('Sending create launch transaction...\n(Plug real SDK call here)')
    setPlan(null)
  }

  const previewTrade = (side) => {
    if (!isConnected || !isCorrectChain) return
    setTradePlan({
      side,
      amount: tradeAmount,
      expectedOut: side === 'Buy' ? '~1250 tokens' : '~0.095 ETH',
      fee: '1.5% owner fee',
      status: 'PREVIEW – waiting for confirmation',
    })
  }

  const confirmTrade = () => {
    if (!tradePlan) return
    alert(`Executing ${tradePlan.side}...\n(Plug real SDK quote + swap here)`)
    setTradePlan(null)
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>memora</h1>
          <div style={styles.badge}>Powered by Ammora</div>
        </div>
        <div style={styles.wallet}>
          {isConnected ? (
            <>
              <span>{address.slice(0, 6)}...{address.slice(-4)}</span>
              {!isCorrectChain && (
                <button onClick={() => switchChain({ chainId: 91342 })} style={styles.btn}>
                  Switch to GIWA Sepolia
                </button>
              )}
              <button onClick={() => disconnect()} style={styles.btn}>Disconnect</button>
            </>
          ) : (
            <button onClick={() => connect({ connector: injected() })} style={styles.btnPrimary}>
              Connect Wallet
            </button>
          )}
        </div>
      </header>

      <main style={styles.main}>
        <section style={styles.card}>
          <h2>Create Token</h2>
          <p style={styles.sub}>GIWA Sepolia · Chain ID 91342 · Owner fee 1.5%</p>
          <input placeholder="Token Name" value={name} onChange={e => setName(e.target.value)} style={styles.input} />
          <input placeholder="Symbol" value={symbol} onChange={e => setSymbol(e.target.value)} style={styles.input} />
          <button onClick={previewCreate} style={styles.btnPrimary} disabled={!name || !symbol || !isConnected || !isCorrectChain}>
            Preview Launch
          </button>

          {plan && (
            <div style={styles.preview}>
              <h3>Transaction Plan</h3>
              <pre>{JSON.stringify(plan, null, 2)}</pre>
              <button onClick={confirmCreate} style={styles.btnConfirm}>Confirm & Sign</button>
              <button onClick={() => setPlan(null)} style={styles.btn}>Cancel</button>
            </div>
          )}
        </section>

        <section style={styles.card}>
          <h2>Trade & Graduation</h2>
          <div style={styles.tokenCard}>
            <strong>Sample Token (MEMORA)</strong>
            <div>Graduation progress: 67%</div>
            <div style={styles.progress}><div style={{ width: '67%', ...styles.progressBar }} /></div>
            <div style={{ margin: '1rem 0' }}>
              <input
                type="number"
                value={tradeAmount}
                onChange={e => setTradeAmount(e.target.value)}
                style={styles.input}
                placeholder="Amount ETH"
              />
              <button onClick={() => previewTrade('Buy')} style={styles.btn}>Preview Buy</button>
              <button onClick={() => previewTrade('Sell')} style={styles.btn}>Preview Sell</button>
            </div>
          </div>

          {tradePlan && (
            <div style={styles.preview}>
              <h3>Trade Plan</h3>
              <pre>{JSON.stringify(tradePlan, null, 2)}</pre>
              <button onClick={confirmTrade} style={styles.btnConfirm}>Confirm & Sign</button>
              <button onClick={() => setTradePlan(null)} style={styles.btn}>Cancel</button>
            </div>
          )}
        </section>
      </main>

      <footer style={styles.footer}>
        memora · Built with Ammora SDK 0.4.4 · GIWA Sepolia Testnet
      </footer>
    </div>
  )
}

const styles = {
  container: { fontFamily: 'system-ui, sans-serif', background: '#0a0a0a', color: '#fff', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 2rem', borderBottom: '1px solid #222' },
  title: { margin: 0, fontSize: '2rem' },
  badge: { background: 'linear-gradient(90deg, #00ffaa, #7b61ff)', color: '#000', padding: '0.25rem 0.7rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700, marginTop: 4, display: 'inline-block' },
  wallet: { display: 'flex', gap: '0.5rem', alignItems: 'center' },
  main: { maxWidth: 900, margin: '2rem auto', padding: '0 1rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  card: { background: '#111', border: '1px solid #222', borderRadius: 12, padding: '1.5rem' },
  sub: { color: '#888', marginTop: 0 },
  input: { width: '100%', padding: '0.75rem', margin: '0.5rem 0', background: '#1a1a1a', border: '1px solid #333', borderRadius: 8, color: '#fff', boxSizing: 'border-box' },
  btn: { padding: '0.5rem 1rem', background: '#222', border: '1px solid #333', color: '#fff', borderRadius: 8, cursor: 'pointer', marginRight: 8 },
  btnPrimary: { padding: '0.75rem 1.5rem', background: '#7b61ff', border: 'none', color: '#fff', borderRadius: 8, cursor: 'pointer', fontWeight: 600 },
  btnConfirm: { padding: '0.75rem 1.5rem', background: '#00ffaa', color: '#000', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700, marginRight: 8 },
  preview: { background: '#0d0d0d', padding: '1rem', borderRadius: 8, marginTop: '1rem', border: '1px solid #333' },
  tokenCard: { background: '#1a1a1a', padding: '1rem', borderRadius: 8 },
  progress: { height: 10, background: '#333', borderRadius: 5, margin: '0.5rem 0', overflow: 'hidden' },
  progressBar: { height: '100%', background: 'linear-gradient(90deg, #00ffaa, #7b61ff)' },
  footer: { textAlign: 'center', padding: '2rem', color: '#666', fontSize: '0.9rem' },
}
