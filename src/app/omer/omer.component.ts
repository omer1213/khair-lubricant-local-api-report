import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { InvoiceService, InvoiceResponse, InvoiceItem } from '../services/invoice.service';

@Component({
  selector: 'app-omer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './omer.component.html',
  styleUrls: ['./omer.component.css']
})
export class OmerComponent implements OnInit {
  invoiceData: InvoiceResponse | null = null;
  isPrintMode = false;
  printUserId = '';
  printInvoiceId = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private invoiceService: InvoiceService
  ) {}

  ngOnInit(): void {
    this.printUserId = this.route.snapshot.paramMap.get('userid') || '';
    this.printInvoiceId = this.route.snapshot.paramMap.get('invoiceid') || '';

    if (this.printInvoiceId) {
      this.isPrintMode = true;
      if (!this.validatePrintAccess()) {
        this.router.navigate(['/login']);
        return;
      }
    }

    // If invoice id provided, load it
    if (this.printInvoiceId) {
      this.loadInvoice(this.printInvoiceId);
    } else {
      // No invoice id: still show the design and trigger print after render
      setTimeout(() => this.autoPrintFallback(), 300);
    }
  }

  validatePrintAccess(): boolean {
    const storedUserId = localStorage.getItem('khair_user_id');
    const token = localStorage.getItem('khair_token');

    if (!token || !storedUserId) return false;
    if (this.printUserId && this.printUserId !== storedUserId) return false;
    return true;
  }

  loadInvoice(invoiceId: string) {
    try {
      const obs = this.invoiceService.getInvoiceDetails(invoiceId);
      obs.subscribe({
        next: (resp) => {
          this.invoiceData = resp;
          setTimeout(() => this.autoPrintFallback(), 200);
        },
        error: (err) => {
          console.error('Failed to load invoice for print:', err);
          // still attempt to print the design
          setTimeout(() => this.autoPrintFallback(), 400);
        }
      });
    } catch (e) {
      console.error('Error calling getInvoiceDetails:', e);
      setTimeout(() => this.autoPrintFallback(), 400);
    }
  }

  private autoPrintFallback() {
    try {
      window.print();
      if (this.isPrintMode) {
        setTimeout(() => window.close(), 2000);
      }
    } catch (e) {
      console.error('Auto print failed:', e);
    }
  }

  // Provide exactly 9 display rows (fill with empties)
  getDisplayItems(): InvoiceItem[] {
    const items = this.invoiceData?.invoiced || [];
    const display = items.slice(0, 9);
    while (display.length < 9) {
      display.push({
        item_code: '',
        item_name: '',
        item_unit: '',
        invoiced_qty: '',
        invoiced_rate: '',
        invoiced_pricewithoutdiscounttax: '',
        invoiced_totaldiscount: '',
        invoiced_totalsaletax: '',
        invoiced_totalvat: '',
        invoiced_netprice: '',
        item_id: ''
      });
    }
    return display;
  }
}
