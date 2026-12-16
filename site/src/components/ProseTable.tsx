import type { ComponentPropsWithoutRef } from 'react'

// MDX tables render through this so a table wider than a phone scrolls inside its
// own box instead of widening the page. The table keeps width: 100% of the wrapper,
// so on a wide screen it looks as it did.
export function ProseTable(props: ComponentPropsWithoutRef<'table'>) {
  return (
    <div className="prose-table-scroll">
      <table {...props} />
    </div>
  )
}
