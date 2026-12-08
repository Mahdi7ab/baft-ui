import {useState} from 'react';
import {BaftDataGrid, Button, defaultQuery, type BaftGridQuery, type DataGridColumn} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/data-grid.css';

type Shipment = {id: number; city: string; status: string};

const sampleRows: readonly Shipment[] = [
  {id: 1, city: 'Tehran', status: 'Ready to ship'},
  {id: 2, city: 'Rasht', status: 'In transit'},
  {id: 3, city: 'Shiraz', status: 'Delivered'},
];
const emptyRows: readonly Shipment[] = [];
const columns: readonly DataGridColumn<Shipment>[] = [
  {field: 'city', header: 'Destination city', width: 118},
  {field: 'status', header: 'Status', width: 90, filterable: false},
];
const rowKey = (row: Shipment) => row.id;

export default function DataGridExample() {
  const [sourceEmpty, setSourceEmpty] = useState(false);
  const [query, setQuery] = useState<BaftGridQuery>(() => defaultQuery());
  const rows = sourceEmpty ? emptyRows : sampleRows;
  const emptyText = rows.length === 0
    ? 'The source has no shipments yet. Restore the sample data.'
    : 'No shipments match this filter. Change or clear the filter.';

  function toggleSource() {
    setSourceEmpty(empty => !empty);
    setQuery(defaultQuery());
  }

  return (
    <div lang="en" dir="ltr" style={{minInlineSize: 0}}>
      <p>In the destination city filter, enter “Rasht” for one result or “Tabriz” for no results.</p>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 'var(--ui-space-2)'}}>
        <Button variant="secondary" onClick={toggleSource}>
          {sourceEmpty ? 'Restore sample data' : 'Show empty source'}
        </Button>
        <Button variant="ghost" onClick={() => setQuery(defaultQuery())}>Clear filter</Button>
      </div>
      <p role="status">Source rows: {rows.length.toLocaleString('en')}</p>
      <BaftDataGrid
        language="en" label="Sample shipments"
        rows={rows}
        columns={columns}
        rowKey={rowKey}
        filterable
        query={query}
        onQueryChange={setQuery}
        emptyText={emptyText}
      />
    </div>
  );
}
