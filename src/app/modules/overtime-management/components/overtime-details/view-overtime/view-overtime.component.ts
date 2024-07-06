import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, OnDestroy, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { OvertimeDetailsComponent } from '../overtime-details.component';
import { Chart, ChartTypeRegistry, Legend } from 'chart.js';
import { Subscription } from 'rxjs';
import { WorkTime } from 'src/app/modules/employee-work-management/interfaces/overtime/work-time-type.interface';
import { AgGridComponent } from 'src/app/shared/components/ag-grid/ag-grid.component';
import { ColDef, GridReadyEvent, ICellRendererParams } from 'ag-grid-community';
import { TranslateService } from '@ngx-translate/core';
import { ColorCell } from 'src/app/shared/components/color-cell/color-cell.component';
import { CurrencyPipe } from '@angular/common';
import { HeaderTotalOTCell } from '../../../shared/cell-renderer/header-total-ot.cell';

@Component({
  selector: 'app-overtime-confirm',
  templateUrl: './view-overtime.component.html',
  styleUrls: ['../overtime-details.component.scss'],
  providers: [CurrencyPipe],
})
/**
 * this component is responsible for viewing overtime details
 */
export class ViewOvertimeComponent extends AgGridComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('chart', { static: true }) chartCtx: ElementRef<HTMLCanvasElement>;
  labels = [];
  chart: Chart<keyof ChartTypeRegistry, any[], number>;
  isZero: boolean = false;
  backUrl = 'layout/' + availableRoutes.overtimeManagement;
  workTimeTypes: { hours: number; work_time_type: WorkTime }[];
  accessTranslation = availableRoutes.overtimeManagement + '.' + availableRoutes.overtimeList;
  noRowsTemplate: any;
  sub$: Subscription;
  override showPaginate = false;

  private columnDefs: ColDef[] = [
    {
      field: 'work_time_type.color',
      flex: 0.35,
      cellRenderer: ColorCell,
    },
    {
      field: 'work_time_type.title',
      headerName: 'work-time-type-title',
      flex: 1,
      cellRenderer: (params: ICellRendererParams) => {
        return `<div>${
          !params.node?.rowPinned ? params.value : this.transChild.instant(this.accessTranslation + '.total')
        }</div>`;
      },
    },
    {
      field: 'work_time_type.extra_percentage',
      headerName: 'work-time-type-extra-percentage',
      flex: 0.5,
      cellRenderer: (params: ICellRendererParams) => {
        return `<div>${!params.node?.rowPinned ? parseFloat(`1.${params.value}`) : ''}</div>`;
      },
    },
    {
      field: 'baseHourlyWage',
      headerName: 'base-salary',
      flex: 0.75,
      cellRenderer: (params: ICellRendererParams) => {
        return `<div>${
          !params.node?.rowPinned
            ? this.currencyPipe.transform(+params?.data?.baseHourlyWage, 'JPY', 'symbol', '1.0-0')
            : ''
        }</div>`;
      },
    },
    {
      field: 'hours',
      headerName: 'hours',
      flex: 0.5,
    },
    {
      field: 'total',
      headerName: 'total',
      flex: 1,
      cellRenderer: (params: ICellRendererParams) => {
        return `<div>${
          !params.node?.rowPinned
            ? this.currencyPipe.transform(params.data?.total, 'JPY', 'symbol', '1.0-0')
            : this.currencyPipe.transform(this.parent.data?.hoursTotal?.total, 'JPY', 'symbol', '1.0-0')
        }</div>`;
      },
    },
    {
      pinned: 'right',
      headerComponent: HeaderTotalOTCell,
      width: 100,
    },
  ];

  constructor(
    // the following code inject the father component and its shared methods and properties
    public parent: OvertimeDetailsComponent,
    private router: Router,
    private transChild: TranslateService,
    private currencyPipe: CurrencyPipe,
    private elementRef: ElementRef
  ) {
    super(transChild);
    this.gridOptions = {
      ...this.defaultGridOptions,
      pagination: false,
      paginationPageSize: null,
      defaultColDef: {
        ...this.defaultOption,
        headerValueGetter: this.localizeHeader.bind(this),
      },
      columnDefs: this.columnDefs,
      context: { translate: this.accessTranslation, componentParent: this },
    };
  }

  gridReady(event: GridReadyEvent) {
    this.initAgGrid();
    this.gridOptions.api?.setPinnedBottomRowData([
      { hours: this.parent.data?.hoursTotal?.hours, total: this.parent.data?.hoursTotal?.total },
    ]);
  }

  updatePage(e: number) {
    this.catchPagination(e);
    this.initAgGrid();
  }

  updateFilter(e: { formValue: any }) {
    this.catchFilterData(e?.formValue);
    this.initAgGrid();
  }

  initAgGrid() {}

  override ngOnInit(): void {
    super.ngOnInit();
    this.checkForValue();
    // the following code store language change subscription in sub$ property to unsubscribe it when the component destroy
    this.sub$ = this.transChild.onLangChange.subscribe(l => {
      this.chart.destroy();
      this.drawChart();
    });
  }

  checkForValue() {
    setTimeout(() => {
      if (this.parent.data) {
        // Value is available, proceed with your logic.
        this.drawChart();
      } else {
        // Value is not yet available, check again.
        this.checkForValue();
      }
    }, 100); // Check every 100 milliseconds.
  }

  back() {
    this.router.navigate([this.backUrl]);
  }

  ngAfterViewInit(): void {
    // the following code is responsible for scrolling to the top of the page on every reload
    try {
      const element = document.getElementById('main');
      element.scrollTo(0, 0);
    } catch (err) {}
  }

  /**
   * this component is responsible for drawing the chart in the view page
   */
  drawChart() {
    this.gridOptions.api?.setRowData(this.parent.data?.dynamic);
    this.gridOptions.api?.setPinnedBottomRowData([
      { hours: this.parent.data?.hoursTotal?.hours, total: this.parent.data?.hoursTotal?.total },
    ]);
    // the following code calculates the hours and the extra percentage and gets the colors to assign it to the chart
    const extraPercentage = this.parent.data?.dynamic.map(el => el.work_time_type.extra_percentage / 100 + 1);
    const hours = this.parent.data?.dynamic.map(el => el.hours);
    const colors = this.parent.data.dynamic.map(el => el.work_time_type.color);
    const _self = this;
    // the following code is a chart.js plugin to center the text in the middle of the chart
    const doughnutLabel = {
      id: 'doughnutLabel',
      beforeDraw(chart: { getDatasetMeta?: any; ctx?: any }, args: any, options: any) {
        const { ctx } = chart;
        const xCoord = chart.getDatasetMeta(0).data[0].x;
        const yCoord = chart.getDatasetMeta(0).data[0].y;
        const label = `${_self.parent?.data?.totalOvertimeHours} ${_self.transChild.instant('shared.hours')}`;

        ctx.save();
        ctx.font = '14px Noto Sans JP';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        // Split the label into multiple lines based on maxWidth
        // const maxWidth = 100; // Set your desired maxWidth
        // const words = label.split(' ');
        // let line = '';
        // let lines = [];

        // for (let i = 0; i < words.length; i++) {
        //   const testLine = line + words[i] + ' ';
        //   const { width } = ctx.measureText(testLine);
        //   if (width > maxWidth) {
        //     lines.push(line.trim());
        //     line = words[i] + ' ';
        //   } else {
        //     line = testLine;
        //   }
        // }
        // lines.push(line.trim());
        // // Draw each line of wrapped text
        // for (let i = 0; i < lines.length; i++) {
        //   ctx.fillText(lines[i], xCoord, yCoord + i * 20); // Adjust the vertical spacing (20) as needed
        // }
        ctx.fillText(label, xCoord, yCoord);
        ctx.restore();
      },
    };
    let isZero = 0;
    hours.forEach(hour => {
      if (hour == 0) {
        isZero++;
      }
    });
    if (isZero == hours.length) {
      this.isZero = true;
      return;
    }

    // the following code is responsible for define the chart
    this.chart = new Chart(this.chartCtx.nativeElement, {
      type: 'doughnut',
      plugins: [Legend, doughnutLabel],
      data: {
        labels: [...extraPercentage],
        datasets: [
          {
            data: [...hours],
            backgroundColor: [...colors],
          },
        ],
      },
      options: {
        responsive: true,
        aspectRatio: 1,
        cutout: 85,
        plugins: {
          legend: {
            display: false,
          },
        },
      } as any,
    });
    const labels = this.chart.data.labels;
    labels.forEach((label: any, index: string | number) => {
      const color = this.chart.data.datasets[0].backgroundColor[index];
      this.labels.push({ name: label, color });
    });
  }

  override ngOnDestroy(): void {
    super.ngOnDestroy();
    // the following code unsubscribe the stored sub$
    this.sub$.unsubscribe();
  }

  /**
   * this method is responsible for resizing the chart on every screen width change
   */
  @HostListener('window:resize', ['$event'])
  onResize() {
    if (this.chart) {
      this.chart.resize(400, 250);
    }
  }
  numberWithCommas(str) {
    // Check if string contains decimal point
    if (str) {
      if (typeof str !== 'string') {
        return str.toLocaleString();
      }

      const hasDecimal = str.includes('.');

      // Split the string into integer and decimal parts
      const [integerPart, decimalPart] = str.split('.');

      // Convert integer part to BigInt
      let integerBigInt = BigInt(integerPart);

      // Convert decimal part to BigInt if exists
      let decimalBigInt = decimalPart ? BigInt(decimalPart) : BigInt(0);

      // Combine integer and decimal parts
      let result = integerBigInt.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

      // Add decimal part if exists
      if (hasDecimal) {
        result += '.' + decimalBigInt;
      }
      return result;
    }
  }
}
