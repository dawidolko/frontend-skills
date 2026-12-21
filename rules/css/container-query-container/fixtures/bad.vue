<template><div class="slot"><article class="card">…</article></div></template>
<style scoped>
.slot { container: cards / inline-size; }
@container card (min-width: 30rem) { .card { display: grid; } }
</style>
