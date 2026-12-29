import {useEffect, useRef, useState} from 'react';
import {Button, SelectPublicProductDialog, type PublicProduct} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/pattern-dialog.css';
import '../../styles/pattern-catalog.css';

const products: readonly PublicProduct[] = [
  {id: 1, vendorKey: 'sepid', vendorName: 'Sepid Paper', categoryName: 'Printer paper', name: 'A4 printer paper', code: 'P-A4', unitName: 'Closed', priceLabel: '280,000 tomans'},
  {id: 2, vendorKey: 'sepid', vendorName: 'Sepid Paper', categoryName: 'Printer paper', name: 'A3 printer paper', code: 'P-A3', unitName: 'Closed', priceLabel: '540,000 tomans'},
  {id: 3, vendorKey: 'karan', vendorName: 'Karan Supplies', categoryName: 'Packing', name: 'Mailing envelope', code: 'E-20', unitName: 'item', canViewPrice: false},
];

export function SelectPublicProductDialogDemo() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<PublicProduct>();
  const opener = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) {
      // Restore focus after the modal has been removed, not while the opener is inert.
      opener.current?.focus();
      opener.current = null;
    }
  }, [open]);

  return (
    <div lang="en" dir="ltr" data-example="select-public-product-dialog">
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="select-public-product-dialog"
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>
        Choose a product from the public catalog
      </Button>
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>
        {selected ? `Selected product: ${selected.name} from ${selected.vendorName}.` : 'No product selected yet.'}
      </p>
      {open && <SelectPublicProductDialog locale="en" products={products} title="Choose a product from the public catalog"
        onDismiss={() => setOpen(false)}
        onSelect={product => { setSelected(product); setOpen(false); }}
      />}
    </div>
  );
}
