import {useEffect, useRef, useState} from 'react';
import {Button, SelectPublicProductDialog, type PublicProduct} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/pattern-dialog.css';
import '../../styles/pattern-catalog.css';

const products: readonly PublicProduct[] = [
  {id: 1, vendorKey: 'sepid', vendorName: 'کاغذ سپید', categoryName: 'کاغذ چاپ', name: 'کاغذ چاپ آ۴', code: 'P-A4', unitName: 'بسته', priceLabel: '۲۸۰٬۰۰۰ تومان'},
  {id: 2, vendorKey: 'sepid', vendorName: 'کاغذ سپید', categoryName: 'کاغذ چاپ', name: 'کاغذ چاپ آ۳', code: 'P-A3', unitName: 'بسته', priceLabel: '۵۴۰٬۰۰۰ تومان'},
  {id: 3, vendorKey: 'karan', vendorName: 'ملزومات کاران', categoryName: 'بسته‌بندی', name: 'پاکت پستی', code: 'E-20', unitName: 'عدد', canViewPrice: false},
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
    <div lang="fa" dir="rtl" data-example="select-public-product-dialog">
      <Button size="lg" aria-haspopup="dialog" data-dialog-trigger="select-public-product-dialog"
        onClick={event => { opener.current = event.currentTarget; setOpen(true); }}>
        انتخاب محصول از فهرست عمومی
      </Button>
      <p role="status" style={{color: 'var(--ui-text-muted)'}}>
        {selected ? `محصول انتخاب‌شده: ${selected.name} از ${selected.vendorName}.` : 'هنوز محصولی انتخاب نشده است.'}
      </p>
      {open && <SelectPublicProductDialog products={products} title="انتخاب محصول از فهرست عمومی"
        onDismiss={() => setOpen(false)}
        onSelect={product => { setSelected(product); setOpen(false); }}
      />}
    </div>
  );
}
