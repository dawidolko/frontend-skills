# Worked example: a product page with a button

The task: "Show a product from the database with a button that puts it into the basket." In the first version everything runs in the browser.

## Bad

```tsx app/products/[id]/page.tsx
'use client'
import { redirect } from 'next/navigation'
import { addToBasket } from '@/lib/basket'

export default async function Page({ params }: { params: { id: string } }) {
  const product = await fetch(`https://api.example.com/products/${params.id}?key=${process.env.NEXT_PUBLIC_API_SECRET}`).then((r) => r.json())
  const add = async () => {
    try {
      await addToBasket(params.id)
      redirect('/basket')
    } catch {
      alert('Something went wrong')
    }
  }
  return (
    <>
      <img src={product.image} />
      <button onClick={add}>Add</button>
    </>
  )
}
```

The audit reports `a11y/img-alt`, `security/no-secrets-in-client-env`, `next/async-params`, `next/no-async-client-component`, `next/public-env-secret`, `next/redirect-outside-try`, `js/fetch-check-ok`, `js/no-native-dialogs`, `next/use-client-at-leaves`, `next/use-next-image`, `perf/img-dimensions`, `html/button-type`.

## Good

```tsx app/products/[id]/page.tsx
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { AddToBasket } from './add-to-basket'
import { getProduct } from '@/lib/products'

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProduct(id)
  if (!product) notFound()
  return (
    <>
      <h1>{product.name}</h1>
      <Image src={product.image} alt={product.imageText} width={640} height={480} />
      <AddToBasket id={id} name={product.name} />
    </>
  )
}
```

## Why

- An `async` component runs only on the server. With `'use client'` on top of it React stops with an error.
- `NEXT_PUBLIC_` puts the value into the script that everybody downloads. `getProduct` reads the key on the server.
- `redirect()` works by throwing, so the `catch` took it for a failure.
- Only the button needs the browser. `AddToBasket` is a small client component of its own, and the page sends no other script.
- `params` is a promise since Next.js 15.

## Checklist

- [ ] `npx next build` passes, and its list shows no jump in the script size of the route.
- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `next/`.
- [ ] `'use client'` stands in the smallest file that needs a hook or an event.
- [ ] Each server action checks who is asking and what was sent.
- [ ] The address of a product that does not exist answers with 404.
