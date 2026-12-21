export const Posts = ({ posts }) => (
  <ul>
    {posts.map((p) => (
      <li key={p.id} style={{ viewTransitionName: 'card' }}>{p.title}</li>
    ))}
  </ul>
)
