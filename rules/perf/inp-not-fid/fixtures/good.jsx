import { onCLS, onINP, onLCP } from 'web-vitals/attribution'
// onFID is gone since version 5
onCLS(send)
onINP(send)
onLCP(send)
