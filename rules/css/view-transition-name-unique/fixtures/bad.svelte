<ul>
  {#each posts as p (p.id)}
    <li style="view-transition-name: card">{p.title}</li>
  {/each}
</ul>
