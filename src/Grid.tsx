import "ag-grid-enterprise";
import { useRef } from "react";
import { AgGridReact } from "ag-grid-react";
import { ColDef, GridOptions, ValueGetterParams } from "ag-grid-community";
import { ModuleRegistry } from "@ag-grid-community/core";
import { ExcelExportModule } from "@ag-grid-enterprise/excel-export";
import { CsvExportModule } from "@ag-grid-community/csv-export";
import { ClientSideRowModelModule } from "@ag-grid-community/client-side-row-model";
import { MenuModule } from "@ag-grid-enterprise/menu";
import { generateFlatData, colorOptions } from "./utils/flat-data";

import { ColorSelectRenderer } from "@bamboorose/br-components-2.0";
import { DropdownCellRenderer } from "./renderers/DropdownCellRenderer";
import { ColorVariantRenderer } from "./renderers/ColorVariantCellRenderer";
import { ImageCellRenderer } from "./renderers/ImageCellRenderer";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import "./App.css";

ModuleRegistry.registerModules([
  ClientSideRowModelModule,
  MenuModule,
  CsvExportModule,
  ExcelExportModule,
]);

const mainMenuItems = [
  "autoSizeThis",
  "autoSizeAll",
  "expandAll",
  "contractAll",
  "separator",
  "pinSubMenu",
  "resetColumns",
];

export function Grid() {
  const gridRef = useRef<AgGridReact>(null);
  const rowData = generateFlatData(500);

  const oddColorColumns: ColDef<any>[] = [
    {
      headerName: "colorways (5)",
      columnGroupShow: "closed",
      minWidth: 200,
    },
  ];
  const evenColorColumns: ColDef<any>[] = [
    {
      headerName: "colorways (5)",
      columnGroupShow: "closed",
      minWidth: 200,
    },
  ];
  for (let i = 0; i < 100; i++) {
    const colDef: ColDef<any> = {
      field: `colorData_${i + 1}`,
      editable: false,
      cellRenderer: ColorSelectRenderer,
      cellRendererParams: {
        searchPlaceholder: "Search color and artwork",
        items: colorOptions,
        isMenuRow: false,
        isEmpty: false,
      },
      minWidth: 200,
      columnGroupShow: "open",
    };
    if ((i + 1) % 2 === 0) {
      evenColorColumns.push(colDef);
    } else {
      oddColorColumns.push(colDef);
    }
  }

  const colDefs: any[] = [
    // ...existing code...
    { field: "id", rowDrag: true },
    {
      field: "image",
      filter: false,
      floatingFilter: false,
      editable: false,
      cellRenderer: "ImageCellRenderer",
    },
    {
      field: "color_variant_count",
      valueGetter: (p: any) => p.data?.color_variant_count,
      cellRenderer: "ColorVariantRenderer",
    },
    { field: "dropdown", cellRenderer: "DropdownCellRenderer", editable: true },
    { field: "name", filter: "agTextColumnFilter", sortable: true },
    {
      field: "style_no",
      valueGetter: (p: any) => p.data?.style_no,
      filter: "agTextColumnFilter",
      sortable: true,
    },
    {
      field: "description",
      filter: "agTextColumnFilter",
      sortable: true,
      wrapText: true,
      valueGetter: (params: ValueGetterParams) => {
        const rowHeight = params.api
          .getRenderedNodes()
          .find((node) => node.id === params.node?.id)?.rowHeight;
        const charsPerRow = 28;
        const MAX_CHARS = charsPerRow * Math.floor((rowHeight || 0) / 70);
        const description = params.data.description || "";
        return description.length > MAX_CHARS
          ? description.substring(0, MAX_CHARS) + "..."
          : description;
      },
    },
    { field: "category", filter: "agSetColumnFilter", sortable: true },
    { field: "year", filter: "agNumberColumnFilter", sortable: true },
    { field: "season", filter: "agSetColumnFilter", sortable: true },
    { field: "division", filter: "agTextColumnFilter", sortable: true },
    { field: "collections", filter: "agTextColumnFilter", sortable: true },
    {
      headerName: "Color Group A",
      marryChildren: false,
      minWidth: 500,
      children: [
        {
          headerName: "collapsed view of Color Group A",
          columnGroupShow: "closed",
          minWidth: 500,
          children: [
            {
              headerName: "colorways (10)",
              minWidth: 500,
            },
          ],
        },
        {
          headerName: "Odd Colors A",
          children: [
            {
              headerName: "colorways (5)",
              columnGroupShow: "closed",
              minWidth: 200,
            },
            ...oddColorColumns.slice(0, 5),
          ],
          columnGroupShow: "open",
          minWidth: 500,
        },
        {
          headerName: "Even Colors A",
          children: [
            {
              headerName: "colorways (5)",
              columnGroupShow: "closed",
              minWidth: 200,
            },
            ...evenColorColumns.slice(0, 5),
          ],
          columnGroupShow: "open",
          minWidth: 500,
        },
      ],
    },
    {
      headerName: "Color Group B",
      marryChildren: false,
      minWidth: 500,
      children: [
        {
          headerName: "collapsed view of Color Group B",
          columnGroupShow: "closed",
          minWidth: 500,
          children: [
            {
              headerName: "colorways (10)",
              minWidth: 500,
            },
          ],
        },
        {
          headerName: "Odd Colors B",
          children: [
            {
              headerName: "colorways (5)",
              columnGroupShow: "closed",
              minWidth: 200,
            },
            ...oddColorColumns.slice(5, 10),
          ],
          columnGroupShow: "open",
          openByDefault: false,
          minWidth: 500,
        },
        {
          headerName: "Even Colors B",
          children: [
            {
              headerName: "colorways (5)",
              columnGroupShow: "closed",
              minWidth: 200,
            },
            ...evenColorColumns.slice(5, 10),
          ],
          columnGroupShow: "open",
          openByDefault: false,
          minWidth: 500,
        },
      ],
    },
    {
      headerName: "Color Group C",
      marryChildren: false,
      minWidth: 500,
      children: [
        {
          headerName: "collapsed view of Color Group C",
          columnGroupShow: "closed",
          minWidth: 500,
          children: [
            {
              headerName: "colorways (10)",
              minWidth: 500,
            },
          ],
        },
        {
          headerName: "Odd Colors C",
          children: [
            {
              headerName: "colorways (5)",
              columnGroupShow: "closed",
              minWidth: 200,
            },
            ...oddColorColumns.slice(10, 15),
          ],
          columnGroupShow: "open",
          minWidth: 500,
        },
        {
          headerName: "Even Colors C",
          children: [
            {
              headerName: "colorways (5)",
              columnGroupShow: "closed",
              minWidth: 200,
            },
            ...evenColorColumns.slice(10, 15),
          ],
          columnGroupShow: "open",
          minWidth: 500,
        },
      ],
    },
  ];

  const defaultColDef: ColDef = {
    flex: 1,
    filter: true,
    floatingFilter: true,
    resizable: true,
    sortable: true,
    minWidth: 100,
    mainMenuItems,
  };

  const gridOptions: GridOptions<any> = {
    defaultColDef,
    rowDragManaged: true,
    rowDragMultiRow: true,
    rowSelection: "multiple",
    groupDisplayType: "multipleColumns",
    // pivotPanelShow: "always",
    // groupDefaultExpanded: 1,
    // animateRows: true,
    // domLayout: "autoHeight",
    // enableRangeSelection: true,
    // enableCharts: true,
    getRowId: (data) => data.data.style_no!,
    components: {
      ImageCellRenderer,
      ColorVariantRenderer,
      DropdownCellRenderer,
      ColorSelectRenderer,
    },
  };

  function getRowHeight(params: any) {
    const rowData = params.data;
    if (!rowData) return 50; // fallback

    let maxAttributeCount = 0;
    for (let i = 1; i <= 450; i++) {
      const colorCell = rowData[`colorData_${i}`];
      if (
        colorCell?.attributeList &&
        colorCell.attributeList.length > maxAttributeCount
      ) {
        maxAttributeCount = colorCell.attributeList.length;
      }
    }

    return Math.random() < 0.5 ? 90 : 250;

    // if (maxAttributeCount <= 1) return 50;
    // if (maxAttributeCount === 2) return 100;
    return 150;
  }

  return (
    <>
      <button onClick={() => gridRef.current?.api?.exportDataAsExcel()}>
        Export as Excel
      </button>
      <button onClick={() => gridRef.current?.api?.exportDataAsCsv()}>
        Export as CSV
      </button>
      <div
        className="ag-theme-alpine"
        style={{ width: "98vw", height: "90vh" }}
        id="myGrid"
      >
        <AgGridReact
          ref={gridRef}
          gridOptions={gridOptions}
          rowData={rowData}
          columnDefs={colDefs}
          defaultColDef={defaultColDef}
          rowHeight={130}
          getRowHeight={getRowHeight}
        />
      </div>
    </>
  );
}
