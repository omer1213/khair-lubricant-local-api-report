import { QRCode } from './../services/invoice.service';
// import { Component, signal, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router, ActivatedRoute } from '@angular/router';
// import { AuthService, User } from '../services/auth.service';
// import { InvoiceService, InvoiceResponse } from '../services/invoice.service';

// @Component({
//   selector: 'app-dashboard',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './dashboard.component.html',
//   styleUrl: './dashboard.component.css'
// })
// export class DashboardComponent implements OnInit {
//   invoiceData: InvoiceResponse | null = null;
//   isPrintMode: boolean = false;
//    printUserId: string = '';
//   printInvoiceId: string = '';

//   constructor(
//     private authService: AuthService,
//     private router: Router,
//     private route: ActivatedRoute,
//     private invoiceService: InvoiceService
//   ) {}

//   ngOnInit() {
//     // Check if this is a print URL access
//     this.printUserId = this.route.snapshot.paramMap.get('userid') || '';
//     this.printInvoiceId = this.route.snapshot.paramMap.get('invoiceid') || '';
    
//     console.log('Dashboard ngOnInit - printUserId:', this.printUserId);
//     console.log('Dashboard ngOnInit - printInvoiceId:', this.printInvoiceId);
//     console.log('Dashboard ngOnInit - isPrintMode will be:', !!this.printInvoiceId);
    
//     if (this.printInvoiceId) {
//       // This is print URL access - auth guard has already validated access
//       this.isPrintMode = true;
//       console.log('Print mode activated for Invoice ID:', this.printInvoiceId);
      
//       // Auto-print with the URL invoice ID
//       this.printContentWithId(this.printInvoiceId);
//     }
    
//     // Regular dashboard initialization code can go here if needed
//   }

//   get user() {
//     return this.authService.getCurrentUser();
//   }

//   printContent() {
//     const invoiceId = '50985';
//     this.printContentWithId(invoiceId);
//   }

//   printContentWithId(invoiceId: string) {
//     console.log('=== Starting print process ===');
//     console.log('Invoice ID:', invoiceId);
//     console.log('Token available:', !!localStorage.getItem('khair_token'));
//     console.log('User ID available:', !!localStorage.getItem('khair_user_id'));
    
//     this.invoiceService.getInvoiceDetails(invoiceId).subscribe({
//       next: (response) => {
//         console.log('Invoice API response received:', response);
//         this.invoiceData = response;
        
//         // Check if we have valid data
//         if (!response || !response.invoice) {
//           console.error('Invalid invoice data received');
//           alert('Invalid invoice data received. Cannot print.');
//           return;
//         }
        
//         console.log('Invoice data set, preparing to print...');
//         setTimeout(() => {
//           console.log('Triggering window.print()');
//           window.print();
          
//           // Close window if it was opened from print URL
//           if (this.isPrintMode) {
//             console.log('Print mode detected, will close window in 2 seconds');
//             setTimeout(() => {
//               console.log('Closing window...');
//               window.close();
//             }, 2000);
//           }
//         }, 500); // Increased delay to ensure DOM updates
//       },
//       error: (error) => {
//         console.error('=== Invoice API Error ===');
//         console.error('Error details:', error);
//         console.error('Status:', error.status);
//         console.error('Message:', error.message);
        
//         if (error.status === 401) {
//           alert('Authentication failed. Please login again.');
//           this.router.navigate(['/login']);
//         } else if (error.status === 404) {
//           alert('Invoice not found.');
//         } else {
//           alert('Failed to load invoice. Please try again.');
//         }
//       }
//     });
//   }

//   navigateToItems() {
//     console.log('Dashboard - Navigating to items...');
//     console.log('Dashboard - Token in localStorage:', !!localStorage.getItem('khair_token'));
//     console.log('Dashboard - User in localStorage:', !!localStorage.getItem('khair_user'));
//     this.router.navigate(['/items']);
//   }

//   logout() {
//     this.authService.logoutUser();
//   }

//   // Calculate total quantity from all items
//   getTotalQty(): string {
//     if (!this.invoiceData?.invoiced) return '0';
//     const total = this.invoiceData.invoiced.reduce((sum, item) => {
//       return sum + parseFloat(item.invoiced_qty || '0');
//     }, 0);
//     return total.toFixed(2);
//   }

//   // Calculate total amount (without VAT)
//   getTotalAmount(): string {
//     if (!this.invoiceData?.invoiced) return '0.00';
//     const total = this.invoiceData.invoiced.reduce((sum, item) => {
//       return sum + parseFloat(item.invoiced_pricewithoutdiscounttax || '0');
//     }, 0);
//     return total.toFixed(2);
//   }

//   // Calculate total discount
//   getTotalDiscount(): string {
//     if (!this.invoiceData?.invoiced) return '0.00';
//     const total = this.invoiceData.invoiced.reduce((sum, item) => {
//       return sum + parseFloat(item.invoiced_totaldiscount || '0');
//     }, 0);
//     return total.toFixed(2);
//   }

//   // Calculate total VAT amount
//   getTotalVat(): string {
//     if (!this.invoiceData?.invoiced) return '0.00';
//     const total = this.invoiceData.invoiced.reduce((sum, item) => {
//       return sum + parseFloat(item.invoiced_totalvat || '0');
//     }, 0);
//     return total.toFixed(2);
//   }

//   // Calculate net total amount (with VAT)
//   getNetAmount(): string {
//     if (!this.invoiceData?.invoiced) return '0.00';
//     const total = this.invoiceData.invoiced.reduce((sum, item) => {
//       return sum + parseFloat(item.invoiced_netprice || '0');
//     }, 0);
//     return total.toFixed(2);
//   }

//   // Get exactly 9 rows for display (filled + empty)
//   getDisplayItems(): any[] {
//     const items = this.invoiceData?.invoiced || [];
//     const displayItems = items.slice(0, 9); // Take only first 9 items
    
//     // Fill remaining slots with empty objects to make exactly 9 rows
//     while (displayItems.length < 9) {
//       displayItems.push({
//         item_code: '',
//         item_name: '',
//         item_unit: '',
//         invoiced_qty: '',
//         invoiced_rate: '',
//         invoiced_pricewithoutdiscounttax: '',
//         invoiced_totaldiscount: '',
//         invoiced_totalsaletax: '',
//         invoiced_totalvat: '',
//         invoiced_netprice: '',
//         item_id: '',
//         // isEmpty: true
//       });
//     }
    
//     return displayItems;
//   }

//   // Convert number to words for amount display
//   numberToWords(num: number): string {
//     if (num === 0) return 'zero';
    
//     const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
//     const teens = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
//     const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
//     const thousands = ['', 'thousand', 'million', 'billion'];

//     function convertHundreds(n: number): string {
//       let result = '';
      
//       if (n >= 100) {
//         result += ones[Math.floor(n / 100)] + ' hundred ';
//         n %= 100;
//       }
      
//       if (n >= 20) {
//         result += tens[Math.floor(n / 10)];
//         if (n % 10 > 0) result += ' ' + ones[n % 10];
//       } else if (n >= 10) {
//         result += teens[n - 10];
//       } else if (n > 0) {
//         result += ones[n];
//       }
      
//       return result.trim();
//     }

//     let result = '';
//     let thousandIndex = 0;
    
//     while (num > 0) {
//       const chunk = num % 1000;
//       if (chunk > 0) {
//         const chunkWords = convertHundreds(chunk);
//         if (thousandIndex > 0) {
//           result = chunkWords + ' ' + thousands[thousandIndex] + ' ' + result;
//         } else {
//           result = chunkWords + ' ' + result;
//         }
//       }
//       num = Math.floor(num / 1000);
//       thousandIndex++;
//     }
    
//     return result.trim() + ' only';
//   }

//   // Get net amount in words
//   getNetAmountInWords(): string {
//     if (!this.invoiceData?.invoiced) return 'Zero Only';
//     const netAmount = parseFloat(this.getNetAmount());
    
//     if (netAmount === 0) return 'Zero Only';
    
//     const wholePart = Math.floor(netAmount);
//     const decimalPart = Math.round((netAmount - wholePart) * 100);
    
//     let result = this.numberToWordsFormat(wholePart);
    
//     if (decimalPart > 0) {
//       const decimalStr = decimalPart.toString().padStart(2, '0');
//       const firstDigit = decimalStr[0];
//       const secondDigit = decimalStr[1];
//       result += ' Point ' + this.digitToWord(parseInt(firstDigit)) + ' ' + this.digitToWord(parseInt(secondDigit));
//     }
    
//     result += ' Only';
    
//     return result;
//   }

//   // Convert number to words with proper formatting (commas and 'and')
//   private numberToWordsFormat(num: number): string {
//     if (num === 0) return 'Zero';
    
//     const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
//     const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
//     const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
//     const scales = ['', 'Thousand', 'Million', 'Billion'];

//     const convertLessThanHundred = (n: number): string => {
//       if (n >= 20) {
//         let result = tens[Math.floor(n / 10)];
//         if (n % 10 > 0) result += '-' + ones[n % 10];
//         return result;
//       } else if (n >= 10) {
//         return teens[n - 10];
//       } else if (n > 0) {
//         return ones[n];
//       }
//       return '';
//     };

//     const convertHundreds = (n: number): string[] => {
//       const parts: string[] = [];
      
//       if (n >= 100) {
//         parts.push(ones[Math.floor(n / 100)] + ' Hundred');
//         n %= 100;
//       }
      
//       if (n > 0) {
//         parts.push(convertLessThanHundred(n));
//       }
      
//       return parts;
//     };

//     const parts: string[] = [];
//     let scaleIndex = 0;
    
//     while (num > 0) {
//       const group = num % 1000;
//       if (group > 0) {
//         const groupParts = convertHundreds(group);
        
//         // Add scale to the last part of this group
//         if (scaleIndex > 0 && groupParts.length > 0) {
//           groupParts[groupParts.length - 1] += ' ' + scales[scaleIndex];
//         }
        
//         // Add all parts in reverse order (since we're building from right to left)
//         for (let i = groupParts.length - 1; i >= 0; i--) {
//           parts.unshift(groupParts[i]);
//         }
//       }
//       num = Math.floor(num / 1000);
//       scaleIndex++;
//     }
    
//     // Join with commas and replace last comma with " And "
//     let result = '';
//     for (let i = 0; i < parts.length; i++) {
//       if (i === 0) {
//         result = parts[i];
//       } else if (i === parts.length - 1) {
//         result = result + ' And ' + parts[i];
//       } else {
//         result = result + ', ' + parts[i];
//       }
//     }
    
//     return result;
//   }

//   // Helper function to convert single digits to words (capitalized)
//   private digitToWord(digit: number): string {
//     const words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
//     return words[digit] || 'Zero';
//   }



// }


// import { Component, signal, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router, ActivatedRoute } from '@angular/router';
// import { AuthService, User } from '../services/auth.service';
// import { InvoiceService, InvoiceResponse } from '../services/invoice.service';
// import * as QRCodeLib from 'qrcode';

// @Component({
//   selector: 'app-dashboard',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './dashboard.component.html',
//   styleUrl: './dashboard.component.css'
// })
// export class DashboardComponent implements OnInit {
//   invoiceData: InvoiceResponse | null = null;
//   isPrintMode: boolean = false;
//   printUserId: string = '';
//   printInvoiceId: string = '';
// invoice_submittedzatca: number = 1;
//   constructor(
//     private authService: AuthService,
//     private router: Router,
//     private route: ActivatedRoute,
//     private invoiceService: InvoiceService
//   ) {}

//   ngOnInit() {
//     // Check if this is a print URL access
//     this.printUserId = this.route.snapshot.paramMap.get('userid') || '';
//     this.printInvoiceId = this.route.snapshot.paramMap.get('invoiceid') || '';
    
//     console.log('Dashboard ngOnInit - printUserId:', this.printUserId);
//     console.log('Dashboard ngOnInit - printInvoiceId:', this.printInvoiceId);
//     console.log('Dashboard ngOnInit - isPrintMode will be:', !!this.printInvoiceId);
    
//     if (this.printInvoiceId) {
//       // This is print URL access - auth guard has already validated access
//       this.isPrintMode = true;
//       console.log('Print mode activated for Invoice ID:', this.printInvoiceId);
      
//       // Auto-print with the URL invoice ID
//       this.printContentWithId(this.printInvoiceId);
//     }
    
//     // Regular dashboard initialization code can go here if needed
//   }

//   get user() {
//     return this.authService.getCurrentUser();
//   }

//   printContent() {
//     const invoiceId = '50985';
//     this.printContentWithId(invoiceId);
//   }

//   printContentWithId(invoiceId: string) {
//     console.log('=== Starting print process ===');
//     console.log('Invoice ID:', invoiceId);
//     console.log('Token available:', !!localStorage.getItem('khair_token'));
//     console.log('User ID available:', !!localStorage.getItem('khair_user_id'));
    
//     this.invoiceService.getInvoiceDetails(invoiceId).subscribe({
//       next: (response) => {
//         console.log('Invoice API response received:', response);
//         this.invoiceData = response;
        
//         // Check if we have valid data
//         if (!response || !response.invoice) {
//           console.error('Invalid invoice data received');
//           alert('Invalid invoice data received. Cannot print.');
//           return;
//         }
        
//         console.log('Invoice data set, preparing to print...');
//         // Use autoPrintFallback instead of direct window.print
//         setTimeout(() => this.autoPrintFallback(), 200);
//       },
//       error: (error) => {
//         console.error('=== Invoice API Error ===');
//         console.error('Error details:', error);
//         console.error('Status:', error.status);
//         console.error('Message:', error.message);
        
//         if (error.status === 401) {
//           alert('Authentication failed. Please login again.');
//           this.router.navigate(['/login']);
//         } else if (error.status === 404) {
//           alert('Invoice not found.');
//         } else {
//           alert('Failed to load invoice. Please try again.');
//         }
        
//         // Still attempt to print the design even on error
//         setTimeout(() => this.autoPrintFallback(), 400);
//       }
//     });
//   }

//   // Auto print fallback method from OmerComponent
//   private autoPrintFallback() {
//     try {
//       console.log('Triggering window.print() via autoPrintFallback');
//       window.print();
      
//       // Close window if it was opened from print URL
//       if (this.isPrintMode) {
//         console.log('Print mode detected, will close window in 2 seconds');
//         setTimeout(() => {
//           console.log('Closing window...');
//           window.close();
//         }, 2000);
//       }
//     } catch (e) {
//       console.error('Auto print failed:', e);
//     }
//   }

//   navigateToItems() {
//     console.log('Dashboard - Navigating to items...');
//     console.log('Dashboard - Token in localStorage:', !!localStorage.getItem('khair_token'));
//     console.log('Dashboard - User in localStorage:', !!localStorage.getItem('khair_user'));
//     this.router.navigate(['/items']);
//   }

//   logout() {
//     this.authService.logoutUser();
//   }

//   // Calculate total quantity from all items
//   getTotalQty(): string {
//     if (!this.invoiceData?.invoiced) return '0';
//     const total = this.invoiceData.invoiced.reduce((sum, item) => {
//       return sum + parseFloat(item.invoiced_qty || '0');
//     }, 0);
//     return total.toFixed(2);
//   }

//   // Calculate total amount (without VAT)
//   getTotalAmount(): string {
//     if (!this.invoiceData?.invoiced) return '0.00';
//     const total = this.invoiceData.invoiced.reduce((sum, item) => {
//       return sum + parseFloat(item.invoiced_pricewithoutdiscounttax || '0');
//     }, 0);
//     return total.toFixed(2);
//   }

//   // Calculate total discount
//   getTotalDiscount(): string {
//     if (!this.invoiceData?.invoiced) return '0.00';
//     const total = this.invoiceData.invoiced.reduce((sum, item) => {
//       return sum + parseFloat(item.invoiced_totaldiscount || '0');
//     }, 0);
//     return total.toFixed(2);
//   }

//   // Calculate total VAT amount
//   getTotalVat(): string {
//     if (!this.invoiceData?.invoiced) return '0.00';
//     const total = this.invoiceData.invoiced.reduce((sum, item) => {
//       return sum + parseFloat(item.invoiced_totalvat || '0');
//     }, 0);
//     return total.toFixed(2);
//   }

//   // Calculate net total amount (with VAT)
//   getNetAmount(): string {
//     if (!this.invoiceData?.invoiced) return '0.00';
//     const total = this.invoiceData.invoiced.reduce((sum, item) => {
//       return sum + parseFloat(item.invoiced_netprice || '0');
//     }, 0);
//     return total.toFixed(2);
//   }

//   // Get exactly 9 rows for display (filled + empty)
//   getDisplayItems(): any[] {
//     const items = this.invoiceData?.invoiced || [];
//     const displayItems = items.slice(0, 9); // Take only first 9 items
    
//     // Fill remaining slots with empty objects to make exactly 9 rows
//     while (displayItems.length < 9) {
//       displayItems.push({
//         item_code: '',
//         item_name: '',
//         item_unit: '',
//         invoiced_qty: '',
//         invoiced_rate: '',
//         invoiced_pricewithoutdiscounttax: '',
//         invoiced_totaldiscount: '',
//         invoiced_totalsaletax: '',
//         invoiced_totalvat: '',
//         invoiced_netprice: '',
//         item_id: '',
//         // isEmpty: true
//       });
//     }
    
//     return displayItems;
//   }

//   // Convert number to words for amount display
//   numberToWords(num: number): string {
//     if (num === 0) return 'zero';
    
//     const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
//     const teens = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
//     const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
//     const thousands = ['', 'thousand', 'million', 'billion'];

//     function convertHundreds(n: number): string {
//       let result = '';
      
//       if (n >= 100) {
//         result += ones[Math.floor(n / 100)] + ' hundred ';
//         n %= 100;
//       }
      
//       if (n >= 20) {
//         result += tens[Math.floor(n / 10)];
//         if (n % 10 > 0) result += ' ' + ones[n % 10];
//       } else if (n >= 10) {
//         result += teens[n - 10];
//       } else if (n > 0) {
//         result += ones[n];
//       }
      
//       return result.trim();
//     }

//     let result = '';
//     let thousandIndex = 0;
    
//     while (num > 0) {
//       const chunk = num % 1000;
//       if (chunk > 0) {
//         const chunkWords = convertHundreds(chunk);
//         if (thousandIndex > 0) {
//           result = chunkWords + ' ' + thousands[thousandIndex] + ' ' + result;
//         } else {
//           result = chunkWords + ' ' + result;
//         }
//       }
//       num = Math.floor(num / 1000);
//       thousandIndex++;
//     }
    
//     return result.trim() + ' only';
//   }

//   // Get net amount in words
//   getNetAmountInWords(): string {
//     if (!this.invoiceData?.invoiced) return 'Zero Only';
//     const netAmount = parseFloat(this.getNetAmount());
    
//     if (netAmount === 0) return 'Zero Only';
    
//     const wholePart = Math.floor(netAmount);
//     const decimalPart = Math.round((netAmount - wholePart) * 100);
    
//     let result = this.numberToWordsFormat(wholePart);
    
//     if (decimalPart > 0) {
//       const decimalStr = decimalPart.toString().padStart(2, '0');
//       const firstDigit = decimalStr[0];
//       const secondDigit = decimalStr[1];
//       result += ' Point ' + this.digitToWord(parseInt(firstDigit)) + ' ' + this.digitToWord(parseInt(secondDigit));
//     }
    
//     result += ' Only';
    
//     return result;
//   }

//   // Convert number to words with proper formatting (commas and 'and')
//   private numberToWordsFormat(num: number): string {
//     if (num === 0) return 'Zero';
    
//     const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
//     const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
//     const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
//     const scales = ['', 'Thousand', 'Million', 'Billion'];

//     const convertLessThanHundred = (n: number): string => {
//       if (n >= 20) {
//         let result = tens[Math.floor(n / 10)];
//         if (n % 10 > 0) result += '-' + ones[n % 10];
//         return result;
//       } else if (n >= 10) {
//         return teens[n - 10];
//       } else if (n > 0) {
//         return ones[n];
//       }
//       return '';
//     };

//     const convertHundreds = (n: number): string[] => {
//       const parts: string[] = [];
      
//       if (n >= 100) {
//         parts.push(ones[Math.floor(n / 100)] + ' Hundred');
//         n %= 100;
//       }
      
//       if (n > 0) {
//         parts.push(convertLessThanHundred(n));
//       }
      
//       return parts;
//     };

//     const parts: string[] = [];
//     let scaleIndex = 0;
    
//     while (num > 0) {
//       const group = num % 1000;
//       if (group > 0) {
//         const groupParts = convertHundreds(group);
        
//         // Add scale to the last part of this group
//         if (scaleIndex > 0 && groupParts.length > 0) {
//           groupParts[groupParts.length - 1] += ' ' + scales[scaleIndex];
//         }
        
//         // Add all parts in reverse order (since we're building from right to left)
//         for (let i = groupParts.length - 1; i >= 0; i--) {
//           parts.unshift(groupParts[i]);
//         }
//       }
//       num = Math.floor(num / 1000);
//       scaleIndex++;
//     }
    
//     // Join with commas and replace last comma with " And "
//     let result = '';
//     for (let i = 0; i < parts.length; i++) {
//       if (i === 0) {
//         result = parts[i];
//       } else if (i === parts.length - 1) {
//         result = result + ' And ' + parts[i];
//       } else {
//         result = result + ', ' + parts[i];
//       }
//     }
    
//     return result;
//   }

//   // Helper function to convert single digits to words (capitalized)
//   private digitToWord(digit: number): string {
//     const words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
//     return words[digit] || 'Zero';
//   }
// }


// code fro the qr code from the claude

import { Component, signal, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService, User } from '../services/auth.service';
import { InvoiceService, InvoiceResponse } from '../services/invoice.service';
import * as QRCodeLib from 'qrcode';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit, AfterViewInit {
  // Add this line - ViewChild to reference the canvas element
  @ViewChild('qrCanvas', { static: false }) qrCanvas!: ElementRef<HTMLCanvasElement>;
  
  invoiceData: InvoiceResponse | null = null;
  isPrintMode: boolean = false;
  printUserId: string = '';
  printInvoiceId: string = '';
  invoice_submittedzatca: number = 1;
  
  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private invoiceService: InvoiceService
  ) {}

  ngOnInit() {
    // Check if this is a print URL access
    this.printUserId = this.route.snapshot.paramMap.get('userid') || '';
    this.printInvoiceId = this.route.snapshot.paramMap.get('invoiceid') || '';
    
    console.log('Dashboard ngOnInit - printUserId:', this.printUserId);
    console.log('Dashboard ngOnInit - printInvoiceId:', this.printInvoiceId);
    console.log('Dashboard ngOnInit - isPrintMode will be:', !!this.printInvoiceId);
    
    if (this.printInvoiceId) {
      // This is print URL access - auth guard has already validated access
      this.isPrintMode = true;
      console.log('Print mode activated for Invoice ID:', this.printInvoiceId);
      
      // Auto-print with the URL invoice ID
      this.printContentWithId(this.printInvoiceId);
    }
    
    // Regular dashboard initialization code can go here if needed
  }

  // Add this new lifecycle hook
  ngAfterViewInit() {
    // Generate QR code after view is initialized and data is available
    if (this.invoiceData?.qrcode_data) {
      this.generateQRCode();
    }
  }

  get user() {
    return this.authService.getCurrentUser();
  }

  printContent() {
    const invoiceId = '50985';
    this.printContentWithId(invoiceId);
  }

  printContentWithId(invoiceId: string) {
    console.log('=== Starting print process ===');
    console.log('Invoice ID:', invoiceId);
    console.log('Token available:', !!localStorage.getItem('khair_token'));
    console.log('User ID available:', !!localStorage.getItem('khair_user_id'));
    
    this.invoiceService.getInvoiceDetails(invoiceId).subscribe({
      next: (response) => {
        console.log('Invoice API response received:', response);
        this.invoiceData = response;
        
        // Check if we have valid data
        if (!response || !response.invoice) {
          console.error('Invalid invoice data received');
          alert('Invalid invoice data received. Cannot print.');
          return;
        }
        
        console.log('Invoice data set, preparing to print...');
        
        // Generate QR code after data is loaded
        setTimeout(() => {
          this.generateQRCode();
          // Then print
          this.autoPrintFallback();
        }, 300);
      },
      error: (error) => {
        console.error('=== Invoice API Error ===');
        console.error('Error details:', error);
        console.error('Status:', error.status);
        console.error('Message:', error.message);
        
        if (error.status === 401) {
          alert('Authentication failed. Please login again.');
          this.router.navigate(['/login']);
        } else if (error.status === 404) {
          alert('Invoice not found.');
        } else {
          alert('Failed to load invoice. Please try again.');
        }
        
        // Still attempt to print the design even on error
        setTimeout(() => this.autoPrintFallback(), 400);
      }
    });
  }

  // Add this new method for QR code generation
  async generateQRCode() {
    // Check if we have the canvas element and QR data
    if (!this.qrCanvas || !this.qrCanvas.nativeElement) {
      console.warn('Canvas element not found - QR code will not be generated');
      return;
    }

    if (!this.invoiceData?.qrcode_data) {
      console.warn('No QR code data available');
      return;
    }

    try {
      await QRCodeLib.toCanvas(
        this.qrCanvas.nativeElement,
        this.invoiceData.qrcode_data,
        {
          width: 80,
          margin: 1,
          color: {
            dark: '#000000',
            light: '#ffffff'
          }
        }
      );
      console.log('QR Code generated successfully!');
    } catch (error) {
      console.error('Error generating QR code:', error);
    }
  }

  // Auto print fallback method from OmerComponent
  private autoPrintFallback() {
    try {
      console.log('Triggering window.print() via autoPrintFallback');
      window.print();
      
      // Close window if it was opened from print URL
      if (this.isPrintMode) {
        console.log('Print mode detected, will close window in 2 seconds');
        setTimeout(() => {
          console.log('Closing window...');
          window.close();
        }, 2000);
      }
    } catch (e) {
      console.error('Auto print failed:', e);
    }
  }

  navigateToItems() {
    console.log('Dashboard - Navigating to items...');
    console.log('Dashboard - Token in localStorage:', !!localStorage.getItem('khair_token'));
    console.log('Dashboard - User in localStorage:', !!localStorage.getItem('khair_user'));
    this.router.navigate(['/items']);
  }

  logout() {
    this.authService.logoutUser();
  }

  // ... rest of your existing methods (getTotalQty, getTotalAmount, etc.)
  // Keep all your existing methods exactly as they are
  
  getTotalQty(): string {
    if (!this.invoiceData?.invoiced) return '0';
    const total = this.invoiceData.invoiced.reduce((sum, item) => {
      return sum + parseFloat(item.invoiced_qty || '0');
    }, 0);
    return total.toFixed(2);
  }

  getTotalAmount(): string {
    if (!this.invoiceData?.invoiced) return '0.00';
    const total = this.invoiceData.invoiced.reduce((sum, item) => {
      return sum + parseFloat(item.invoiced_pricewithoutdiscounttax || '0');
    }, 0);
    return total.toFixed(2);
  }

  getTotalDiscount(): string {
    if (!this.invoiceData?.invoiced) return '0.00';
    const total = this.invoiceData.invoiced.reduce((sum, item) => {
      return sum + parseFloat(item.invoiced_totaldiscount || '0');
    }, 0);
    return total.toFixed(2);
  }

  getTotalVat(): string {
    if (!this.invoiceData?.invoiced) return '0.00';
    const total = this.invoiceData.invoiced.reduce((sum, item) => {
      return sum + parseFloat(item.invoiced_totalvat || '0');
    }, 0);
    return total.toFixed(2);
  }

  getNetAmount(): string {
    if (!this.invoiceData?.invoiced) return '0.00';
    const total = this.invoiceData.invoiced.reduce((sum, item) => {
      return sum + parseFloat(item.invoiced_netprice || '0');
    }, 0);
    return total.toFixed(2);
  }

  getDisplayItems(): any[] {
    const items = this.invoiceData?.invoiced || [];
    const displayItems = items.slice(0, 9);
    
    while (displayItems.length < 9) {
      displayItems.push({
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
        item_id: '',
      });
    }
    
    return displayItems;
  }

  numberToWords(num: number): string {
    if (num === 0) return 'zero';
    
    const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    const teens = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
    const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
    const thousands = ['', 'thousand', 'million', 'billion'];

    function convertHundreds(n: number): string {
      let result = '';
      
      if (n >= 100) {
        result += ones[Math.floor(n / 100)] + ' hundred ';
        n %= 100;
      }
      
      if (n >= 20) {
        result += tens[Math.floor(n / 10)];
        if (n % 10 > 0) result += ' ' + ones[n % 10];
      } else if (n >= 10) {
        result += teens[n - 10];
      } else if (n > 0) {
        result += ones[n];
      }
      
      return result.trim();
    }

    let result = '';
    let thousandIndex = 0;
    
    while (num > 0) {
      const chunk = num % 1000;
      if (chunk > 0) {
        const chunkWords = convertHundreds(chunk);
        if (thousandIndex > 0) {
          result = chunkWords + ' ' + thousands[thousandIndex] + ' ' + result;
        } else {
          result = chunkWords + ' ' + result;
        }
      }
      num = Math.floor(num / 1000);
      thousandIndex++;
    }
    
    return result.trim() + ' only';
  }

  getNetAmountInWords(): string {
    if (!this.invoiceData?.invoiced) return 'Zero Only';
    const netAmount = parseFloat(this.getNetAmount());
    
    if (netAmount === 0) return 'Zero Only';
    
    const wholePart = Math.floor(netAmount);
    const decimalPart = Math.round((netAmount - wholePart) * 100);
    
    let result = this.numberToWordsFormat(wholePart);
    
    if (decimalPart > 0) {
      const decimalStr = decimalPart.toString().padStart(2, '0');
      const firstDigit = decimalStr[0];
      const secondDigit = decimalStr[1];
      result += ' Point ' + this.digitToWord(parseInt(firstDigit)) + ' ' + this.digitToWord(parseInt(secondDigit));
    }
    
    result += ' Only';
    
    return result;
  }

  private numberToWordsFormat(num: number): string {
    if (num === 0) return 'Zero';
    
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const scales = ['', 'Thousand', 'Million', 'Billion'];

    const convertLessThanHundred = (n: number): string => {
      if (n >= 20) {
        let result = tens[Math.floor(n / 10)];
        if (n % 10 > 0) result += '-' + ones[n % 10];
        return result;
      } else if (n >= 10) {
        return teens[n - 10];
      } else if (n > 0) {
        return ones[n];
      }
      return '';
    };

    const convertHundreds = (n: number): string[] => {
      const parts: string[] = [];
      
      if (n >= 100) {
        parts.push(ones[Math.floor(n / 100)] + ' Hundred');
        n %= 100;
      }
      
      if (n > 0) {
        parts.push(convertLessThanHundred(n));
      }
      
      return parts;
    };

    const parts: string[] = [];
    let scaleIndex = 0;
    
    while (num > 0) {
      const group = num % 1000;
      if (group > 0) {
        const groupParts = convertHundreds(group);
        
        if (scaleIndex > 0 && groupParts.length > 0) {
          groupParts[groupParts.length - 1] += ' ' + scales[scaleIndex];
        }
        
        for (let i = groupParts.length - 1; i >= 0; i--) {
          parts.unshift(groupParts[i]);
        }
      }
      num = Math.floor(num / 1000);
      scaleIndex++;
    }
    
    let result = '';
    for (let i = 0; i < parts.length; i++) {
      if (i === 0) {
        result = parts[i];
      } else if (i === parts.length - 1) {
        result = result + ' And ' + parts[i];
      } else {
        result = result + ', ' + parts[i];
      }
    }
    
    return result;
  }

  private digitToWord(digit: number): string {
    const words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    return words[digit] || 'Zero';
  }
}