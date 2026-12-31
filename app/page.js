import styles from './page.module.css';

const navigationGroups = [
  {
    label: 'Operations',
    items: [
      { label: 'Dashboard', href: '/', icon: 'icon-grid.svg', active: true },
      { label: 'Orders', href: '/orders', icon: 'icon-package-outline.svg' },
      { label: 'Needs decision', href: '/decisions', icon: 'icon-alert.svg' },
      { label: 'Handover', href: '/handover', icon: 'icon-wallet.svg' },
      { label: 'Fleet', href: '/fleet', icon: 'icon-bike.svg' },
    ],
  },
  {
    label: 'Management · Owner only',
    items: [
      { label: 'Roster', href: '/roster', icon: 'icon-calendar.svg' },
      { label: 'Riders', href: '/riders', icon: 'icon-users.svg' },
      { label: 'Pricing', href: '/pricing', icon: 'icon-sliders.svg' },
      { label: 'Bonuses', href: '/bonuses', icon: 'icon-award.svg' },
    ],
  },
];

const metrics = [
  { label: 'Orders today', value: '38' },
  { label: 'Riders on shift', value: '4 of 5' },
  { label: 'On-time rate', value: '94%' },
  { label: 'Cash to confirm', value: 'GH₵ 420' },
];

const attentionItems = [
  { label: 'Failed dropoffs waiting for a decision', count: '2', variant: 'danger' },
  { label: 'Orders with no rider found', count: '0', variant: 'muted' },
  { label: 'Bikes that need service', count: '1', variant: 'outline' },
];

const orders = [
  {
    id: '#GH-2041',
    route: 'Market Circle → Effia',
    rider: 'Kojo A.',
    status: 'On the way',
    variant: 'dark',
  },
  {
    id: '#GH-2043',
    route: 'Anaji → Airport Ridge',
    rider: 'Auto-assigning',
    status: 'Finding rider',
    variant: 'outline',
  },
  {
    id: '#GH-2039',
    route: 'Beach Road → Ridge',
    rider: 'Esi M.',
    status: 'Failed dropoff',
    variant: 'danger',
  },
  {
    id: '#GH-2038',
    route: 'Anaji → Takoradi Market',
    rider: 'Yaw O.',
    status: 'Delivered',
    variant: 'muted',
  },
];

const fleetStats = [
  { value: '5', label: 'Ready' },
  { value: '4', label: 'In use' },
  { value: '2', label: 'Charging' },
  { value: '1', label: 'Service' },
];

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarTop}>
        <a className={styles.brand} href="/" aria-label="Dashly Admin dashboard">
          <span className={styles.brandMark}>
            <img src="/images/admin/icon-package.svg" width="20" height="20" alt="" />
          </span>
          <span className={styles.brandText}>
            <strong>Dashly</strong>
            <span>Admin</span>
          </span>
        </a>

        <nav className={styles.navigation} aria-label="Admin navigation">
          {navigationGroups.map((group) => (
            <div className={styles.navigationGroup} key={group.label}>
              <p className={styles.groupLabel}>{group.label}</p>
              {group.items.map((item) => (
                <a
                  className={`${styles.navigationLink} ${item.active ? styles.activeLink : ''}`}
                  href={item.href}
                  aria-current={item.active ? 'page' : undefined}
                  key={item.label}
                >
                  <img
                    src={`/images/admin/${item.icon}`}
                    width="20"
                    height="20"
                    alt=""
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          ))}
        </nav>
      </div>

      <div className={styles.account}>
        <span className={styles.avatar}>
          <img src="/images/admin/icon-user.svg" width="18" height="18" alt="" />
        </span>
        <span className={styles.accountText}>
          <strong>Kwame A.</strong>
          <span>Owner</span>
        </span>
      </div>
    </aside>
  );
}

function RiderMap() {
  return (
    <div className={styles.map} role="img" aria-label="Map showing four riders out on delivery">
      <div className={styles.mapArt} aria-hidden="true">
        <img className={`${styles.road} ${styles.roadHorizontal} ${styles.roadTop}`} src="/images/admin/map-road-horizontal.svg" width="600" height="12" alt="" />
        <img className={`${styles.road} ${styles.roadHorizontal} ${styles.roadBottom}`} src="/images/admin/map-road-horizontal.svg" width="600" height="12" alt="" />
        <img className={`${styles.road} ${styles.roadVertical} ${styles.roadLeft}`} src="/images/admin/map-road-vertical.svg" width="12" height="220" alt="" />
        <img className={`${styles.road} ${styles.roadVertical} ${styles.roadCenter}`} src="/images/admin/map-road-vertical.svg" width="12" height="220" alt="" />
        <img className={`${styles.road} ${styles.roadVertical} ${styles.roadRight}`} src="/images/admin/map-road-vertical.svg" width="12" height="220" alt="" />
        <img className={`${styles.riderDot} ${styles.riderOne}`} src="/images/admin/map-rider-dot.svg" width="16" height="16" alt="" />
        <img className={`${styles.riderDot} ${styles.riderTwo}`} src="/images/admin/map-rider-dot.svg" width="16" height="16" alt="" />
        <img className={`${styles.riderDot} ${styles.riderThree}`} src="/images/admin/map-rider-dot.svg" width="16" height="16" alt="" />
        <img className={`${styles.riderDot} ${styles.riderAlert}`} src="/images/admin/map-rider-alert.svg" width="16" height="16" alt="" />
        <img className={`${styles.riderDot} ${styles.riderFour}`} src="/images/admin/map-rider-dot.svg" width="16" height="16" alt="" />
      </div>
    </div>
  );
}

function StatusBadge({ variant, children }) {
  return <span className={`${styles.statusBadge} ${styles[`badge-${variant}`]}`}>{children}</span>;
}

export default function AdminDashboard() {
  return (
    <div className={styles.dashboardPage}>
      <Sidebar />

      <main className={styles.main}>
        <header className={styles.topBar}>
          <div>
            <h1 className={styles.pageTitle}>Dashboard</h1>
            <p className={styles.pageSubtitle}>Wed 9 Dec · Sekondi-Takoradi</p>
          </div>
          <span className={styles.ownerBadge}>Owner</span>
        </header>

        <div className={styles.content}>
          <section className={styles.metricGrid} aria-label="Today's performance">
            {metrics.map((metric) => (
              <article className={styles.card} key={metric.label}>
                <h2 className={styles.metricLabel}>{metric.label}</h2>
                <p className={styles.metricValue}>{metric.value}</p>
              </article>
            ))}
          </section>

          <section className={styles.dashboardRow} aria-label="Live operations">
            <article className={`${styles.card} ${styles.panel}`}>
              <div className={styles.cardHeader}>
                <h2 className={styles.cardTitle}>Live map</h2>
                <span className={styles.neutralBadge}>4 riders out</span>
              </div>
              <RiderMap />
            </article>

            <article className={`${styles.card} ${styles.panel} ${styles.attentionPanel}`}>
              <h2 className={styles.cardTitle}>Needs attention</h2>
              <ul className={styles.attentionList}>
                {attentionItems.map((item) => (
                  <li className={styles.attentionItem} key={item.label}>
                    <span>{item.label}</span>
                    <StatusBadge variant={item.variant}>{item.count}</StatusBadge>
                  </li>
                ))}
              </ul>
            </article>
          </section>

          <section className={styles.dashboardRow} aria-label="Orders and fleet">
            <article className={`${styles.card} ${styles.panel} ${styles.ordersPanel}`}>
              <h2 className={styles.cardTitle}>Recent orders</h2>
              <div className={styles.tableScroller}>
                <table className={styles.ordersTable}>
                  <caption className={styles.visuallyHidden}>Recent Dashly delivery orders</caption>
                  <thead>
                    <tr>
                      <th scope="col">Order</th>
                      <th scope="col">Route</th>
                      <th scope="col">Rider</th>
                      <th scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <th scope="row">{order.id}</th>
                        <td>{order.route}</td>
                        <td>{order.rider}</td>
                        <td><StatusBadge variant={order.variant}>{order.status}</StatusBadge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article className={`${styles.card} ${styles.panel} ${styles.fleetPanel}`}>
              <h2 className={styles.cardTitle}>Fleet today</h2>
              <div className={styles.fleetGrid}>
                {fleetStats.map((stat) => (
                  <div className={styles.fleetStat} key={stat.label}>
                    <p>{stat.value}</p>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </article>
          </section>
        </div>
      </main>
    </div>
  );
}
