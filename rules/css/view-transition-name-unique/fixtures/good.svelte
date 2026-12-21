<h1 style="view-transition-name: page-title">Posts</h1>
{#each posts as p (p.id)}
  <li style="view-transition-name: card-{p.id}">{p.title}</li>
{/each}
