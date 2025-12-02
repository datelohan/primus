import { useCallback, useEffect, useMemo, useState } from 'react';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333';

const fallbackProducts = [
  {
    id: 1,
    name: 'Cimento estrutural',
    description: 'Saco 50kg para obras pesadas e fundações.',
    category: 'Estrutura',
    price: 52.9,
    stock: 24,
    imageUrl:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Tijolo térmico',
    description: 'Acabamento preciso e alta resistência térmica.',
    category: 'Alvenaria',
    price: 3.4,
    stock: 480,
    imageUrl:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Madeira tratada',
    description: 'Vigas e caibros certificados, prontos para telhado.',
    category: 'Cobertura',
    price: 89.9,
    stock: 64,
    imageUrl:
      'https://images.unsplash.com/photo-1523419400524-fc1e0abc9fcb?auto=format&fit=crop&w=800&q=80',
  },
];

const formatCurrency = (value) =>
  value?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) ?? '';

function App() {
  const [products, setProducts] = useState(fallbackProducts);
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const totalStock = useMemo(
    () => products.reduce((sum, item) => sum + (item.stock || 0), 0),
    [products]
  );

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const productRes = await fetch(`${API_URL}/products`);
      if (productRes.ok) {
        const data = await productRes.json();
        setProducts(data.length ? data : fallbackProducts);
      }

      const inventoryRes = await fetch(`${API_URL}/inventory`);
      if (inventoryRes.ok) {
        const inv = await inventoryRes.json();
        setInventory(inv);
      }
    } catch (err) {
      setError('Não foi possível conectar na API, exibindo dados de demonstração.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const heroStats = [
    { label: 'Itens em estoque', value: `${totalStock}+` },
    { label: 'Entregas por semana', value: '120+' },
    { label: 'Parceiros ativos', value: '35' },
  ];

  return (
    <div className="page">
      <header className="hero">
        <div className="hero__glow" />
        <div className="hero__content">
          <div className="badge">Primus • Materiais para Construção</div>
          <h1>
            Construa com estoque inteligente.
            <span className="accent"> A Primus garante ritmo de obra.</span>
          </h1>
          <p className="subhead">
            Landing page focada em vendas e um painel administrativo enxuto para controlar produtos,
            estoque e movimentações em tempo real.
          </p>
          <div className="actions">
            <a className="btn primary" href="#produtos">
              Ver produtos
            </a>
            <a className="btn ghost" href="#admin">
              Painel administrativo
            </a>
          </div>
          <div className="hero__stats">
            {heroStats.map((stat) => (
              <div key={stat.label} className="stat">
                <div className="stat__value">{stat.value}</div>
                <div className="stat__label">{stat.label}</div>
              </div>
            ))}
          </div>
          {error && <div className="alert">{error}</div>}
        </div>
        <div className="hero__panel">
          <div className="panel__header">
            <div>
              <p className="eyebrow">Painel Primus</p>
              <strong>Visão rápida de estoque</strong>
            </div>
            <span className="pill success">Online</span>
          </div>
          <div className="panel__list">
            {products.slice(0, 3).map((item) => (
              <div className="panel__item" key={item.id}>
                <div>
                  <p className="panel__title">{item.name}</p>
                  <p className="panel__subtitle">{item.category}</p>
                </div>
                <div className="panel__meta">
                  <span>{formatCurrency(item.price)}</span>
                  <span className="pill">{item.stock} un.</span>
                </div>
              </div>
            ))}
          </div>
          <div className="panel__footer">
            Conectado em MySQL • Fastify • React
          </div>
        </div>
      </header>

      <main>
        <section id="produtos" className="section">
          <div className="section__header">
            <div>
              <p className="eyebrow">Catálogo</p>
              <h2>Produtos prontos para envio</h2>
              <p className="subhead">
                {`Cards puxam da API em ${API_URL} quando disponível. Sem backend rodando? Você vê mocks fiéis ao design final.`}
              </p>
            </div>
            <button className="btn ghost small" disabled={loading} onClick={loadData}>
              {loading ? 'Atualizando...' : 'Atualizar dados'}
            </button>
          </div>

          <div className="grid">
            {products.map((product) => (
              <article key={product.id} className="card product">
                <div
                  className="product__thumb"
                  style={{ backgroundImage: `url(${product.imageUrl})` }}
                />
                <div className="card__content">
                  <div className="chip">{product.category}</div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="product__meta">
                    <div>
                      <span className="label">Preço</span>
                      <strong>{formatCurrency(product.price)}</strong>
                    </div>
                    <div>
                      <span className="label">Estoque</span>
                      <strong>{product.stock} un.</strong>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section muted">
          <div className="section__header">
            <div>
              <p className="eyebrow">Experiência Primus</p>
              <h2>Velocidade, transparência e atendimento técnico</h2>
              <p className="subhead">
                Agende coleta ou entrega, acompanhe movimentações de estoque e separe pedidos com
                poucos cliques.
              </p>
            </div>
          </div>
          <div className="grid features">
            <div className="card">
              <p className="chip">Fastify + MySQL</p>
              <h3>API pronta para crescer</h3>
              <p>
                Endpoints para produtos, autenticação com JWT e operações de estoque com transação de
                banco garantindo consistência.
              </p>
            </div>
            <div className="card">
              <p className="chip">React</p>
              <h3>Landing otimizada</h3>
              <p>
                Layout focado em conversão com destaque para ofertas, benefícios e call-to-actions
                para iniciar pedidos ou acessar o painel.
              </p>
            </div>
            <div className="card">
              <p className="chip">Admin</p>
              <h3>Controle de estoque</h3>
              <p>
                Visão de produtos, registro de entradas e saídas e resumo rápido para prever
                reposições sem complicação.
              </p>
            </div>
          </div>
        </section>

        <section id="admin" className="section">
          <div className="section__header">
            <div>
              <p className="eyebrow">Painel administrativo</p>
              <h2>Login seguro e controle de estoque</h2>
              <p className="subhead">
                Autenticação JWT simples (configure em `.env`) e endpoints protegidos para criação,
                edição e remoção de produtos. O estoque aqui é só controle interno, não vitrine de
                vendas.
              </p>
            </div>
          </div>
          <div className="grid admin">
            <div className="card">
              <p className="chip">Acesso</p>
              <h3>Admin login</h3>
              <ul className="list">
                <li>Email: <code>admin@primus.com</code></li>
                <li>Senha: <code>primus123</code></li>
                <li>Atualize no backend: `ADMIN_EMAIL`, `ADMIN_PASSWORD`.</li>
              </ul>
              <a className="btn primary full" href="http://localhost:3333/docs" target="_blank">
                Ver API (Fastify)
              </a>
            </div>
            <div className="card">
              <p className="chip">Estoque</p>
              <h3>Movimentações recentes</h3>
              <div className="movements">
                {(inventory.length ? inventory : products).slice(0, 5).map((item) => (
                  <div key={item.id} className="movement">
                    <div>
                      <p className="movement__title">{item.name || `Produto ${item.id}`}</p>
                      <p className="movement__note">
                        {item.type === 'out' ? 'Saída' : 'Entrada'} · {item.category || 'Estoque'}
                      </p>
                    </div>
                    <div className="movement__meta">
                      <strong>{item.stock ? `${item.stock} un.` : item.quantity || '--'}</strong>
                      <span className="pill subtle">
                        {item.createdAt
                          ? new Date(item.createdAt).toLocaleDateString('pt-BR')
                          : 'agora'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <p className="eyebrow">Primus</p>
          <strong>Materiais para construção com atendimento premium.</strong>
          <p className="subhead">Feito com Node.js, Fastify, MySQL e React.</p>
        </div>
        <div className="footer__actions">
          <a className="btn ghost" href="#produtos">
            Catálogo
          </a>
          <a className="btn primary" href="#admin">
            Abrir painel
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
