import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentInput } from '../investment-input.model';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  // @Output() calculate = new EventEmitter<InvestmentInput>();
  calculate = output<InvestmentInput>();

  // eneteredInitialInvestment = '0';
  // eneteredAnnualInvestment = '0';
  // eneteredExpectedReturn = '5';
  // enteredDuration = '10';
  
  eneteredInitialInvestment = signal('0');
  eneteredAnnualInvestment = signal('0');
  eneteredExpectedReturn = signal('5');
  enteredDuration = signal('10');

  // onSubmit(){
  //   this.calculate.emit({
  //     initialInvestment: +this.eneteredInitialInvestment, 
  //     annualInvestment: +this.eneteredAnnualInvestment,
  //     expectedReturn: +this.eneteredExpectedReturn,
  //     duration: +this.enteredDuration
  //   });
  // }
  onSubmit(){
    this.calculate.emit({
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