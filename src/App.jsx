import { useEffect, useState } from 'react';
import { HashRouter, Routes, Route, NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { C, chains, selectChain } from './lib.js';
import { Networks, Home, Block, Tx, Validators, Staking, Governance, Account, Ibc, ChainInfo, Contributors } from './pages.jsx';
import { Home as HomeIcon, BarChart3, Globe, Network, Info, Coins, Landmark, Users } from 'lucide-react';
import { KeplrButton } from './keplr.jsx';
import Social from './Social.jsx';

function Shell() {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const seg = pathname.split('/').filter(Boolean);
  const unknown = seg[0] && !chains.some(c => c.id === seg[0]);
  const to = path => '/' + C.id + path;
  selectChain(seg[0]); // the first URL segment picks the chain, e.g. #/luxa/validators
  const [q, setQ] = useState('');
  const [logoOk, setLogoOk] = useState(true);
  const [theme, setTheme] = useState(() => (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => {
    document.title = C.name + ' Explorer · ' + C.chainId;
    setLogoOk(Boolean(C.logo));
  }, [C.id]);

  const go = e => {
    e.preventDefault();
    const t = q.trim();
    if (/^\d+$/.test(t)) nav(`/${C.id}/block/${t}`);
    else if (/^[0-9a-fA-F]{64}$/.test(t)) nav(`/${C.id}/tx/${t.toUpperCase()}`);
    else if (t.startsWith(C.prefix + '1')) nav(`/${C.id}/account/${t}`);
    else alert(`Enter a block height, a tx hash or a ${C.prefix}1… address`);
  };

  return (
    <>
      <header>
        <Link className="brand" to={'/' + C.id}>
          {C.logo && logoOk && <img src={C.logo} alt="" width="30" height="30" onError={() => setLogoOk(false)} />}
          {C.name} <span>Explorer</span>
        </Link>
        <nav>
          <NavLink to={'/' + C.id} end><HomeIcon size={16} /> Home</NavLink>
          <NavLink to="/" end><Globe size={16} /> Networks</NavLink>
          <NavLink to={`/${C.id}/validators`}><BarChart3 size={16} /> Validators</NavLink>
          <NavLink to={to('/staking')}><Coins size={16} /> Staking</NavLink>
          <NavLink to={to('/governance')}><Landmark size={16} /> Governance</NavLink>
          <NavLink to={`/${C.id}/ibc`}><Network size={16} /> IBC</NavLink>
          <NavLink to={to('/info')}><Info size={16} /> Info</NavLink>
          <NavLink to={to('/contributors')}><Users size={16} /> Contributors</NavLink>
        </nav>
        <KeplrButton />
        <button id="theme" aria-label="Switch theme" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>◐</button>
      </header>
      <section className={'hero' + (seg.length > 1 ? ' mini' : '')}>
        {seg.length === 0 ? (<>
          <h1>Explore <span>Cosmos</span> networks</h1>
          <p>Pick a network to browse blocks, transactions and validators.</p>
        </>) : (<>
          <h1>Explore the <span>{C.name}</span> blockchain</h1>
          <p>Search any block, transaction or wallet. No account needed.</p>
        </>)}
        {seg.length > 0 && !unknown && (
          <form onSubmit={go}>
            <input value={q} onChange={e => setQ(e.target.value)} placeholder={`Block number, transaction hash or ${C.prefix}1… address`} autoComplete="off" />
            <button>Search</button>
          </form>)}
      </section>
      <main>
        {unknown ? <p>Network not found. <Link to="/">See all networks</Link></p> : (
          <Routes>
            <Route path="/" element={<Networks chains={chains} onSelectChain={chain => selectChain(chain.id)} />} />
            <Route path="/:chain" element={<Home />} />
            <Route path="/:chain/block/:h" element={<Block />} />
            <Route path="/:chain/tx/:hash" element={<Tx />} />
            <Route path="/:chain/validators" element={<Validators />} />
            <Route path="/:chain/staking" element={<Staking />} />
            <Route path="/:chain/governance" element={<Governance />} />
            <Route path="/:chain/account/:addr" element={<Account />} />
            <Route path="/:chain/ibc" element={<Ibc />} />
            <Route path="/:chain/info" element={<ChainInfo />} />
            <Route path="/:chain/contributors" element={<Contributors />} />
            <Route path="*" element={<p>Page not found.</p>} />
          </Routes>)}
      </main>
      <footer>
        <div>Open source · Apache-2.0 · <a href="https://github.com/luxaecosystem/luxa-explorer">Source code</a> · <a href="https://luxaecosystem.xyz">luxaecosystem.xyz</a> · Built by the LUXA community</div>
        <div>Never share your seed phrase. LUXA will never ask for it.</div>
        <Social />
      </footer>
    </>
  );
}

export default function App() { return <HashRouter><Shell /></HashRouter>; }