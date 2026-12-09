import { Component, signal } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowUp, faBarcode, faCartShopping, faIndustry, faMoneyBill1Wave, faPhone, faUsers, faUsersGear, faUserTie } from '@fortawesome/free-solid-svg-icons';

/**
 * Cadify product page.
 */
@Component({
    imports: [FontAwesomeModule],
    selector: 'cadify-page',
    templateUrl: './cadify.page.html'
})
export class CadifyPage {
    protected readonly faMoneyBillWave = signal(faMoneyBill1Wave).asReadonly();

    protected readonly faArrowUp = signal(faArrowUp).asReadonly();

    protected readonly faPhone = signal(faPhone).asReadonly();

    protected readonly faCartShopping = signal(faCartShopping).asReadonly();

    protected readonly faUserTie = signal(faUserTie).asReadonly();

    protected readonly faUsersGear = signal(faUsersGear).asReadonly();

    protected readonly faBarcode = signal(faBarcode).asReadonly();

    protected readonly faUsers = signal(faUsers).asReadonly();

    protected readonly faIndustry = signal(faIndustry).asReadonly();
}
