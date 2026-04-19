import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  eneteredInitialInvestment = signal('0');
  eneteredAnnualInvestment = signal('0');
  eneteredExpectedReturn = signal('5');
  enteredDuration = signal('10');

  constructor(private investmentService: InvestmentService){}

  onSubmit(){
    this.investmentService.CalculateInvestmentResults({
          initialInvestment: +this.eneteredInitialInvestment(), 
          annualInvestment: +this.eneteredAnnualInvestment(),
          expectedReturn: +this.eneteredExpectedReturn(),
          duration: +this.enteredDuration()
    });
    this.eneteredAnnualInvestment.set('0');
    this.eneteredExpectedReturn.set('5');
    this.eneteredInitialInvestment.set('0');
    this.enteredDuration.set('10');
  }
}