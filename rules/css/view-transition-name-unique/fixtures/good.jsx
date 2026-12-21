export const Posts = ({ posts, open }) => (
  <main>
    <h1 style={{ viewTransitionName: 'page-title' }}>Posts</h1>
    {posts.map((p) => (
      <li key={p.id} style={{ viewTransitionName: `card-${p.id}` }}>
        <img alt="" src={p.src} style={{ viewTransitionName: 'none' }} />
        <b style={{ viewTransitionName: name(p) }}>{p.title}</b>
      </li>
    ))}
  </main>
)
