import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-relogio',
  templateUrl: './relogio.component.html',
  styleUrls: ['./relogio.component.scss']
})
export class RelogioComponent implements OnInit {
  hours: string = '00';
  minutes: string = '00';
  seconds: string = '00';

  private intervalId: any;

  ngOnInit(): void {
    this.updateTime(); // evita iniciar zerado
    this.intervalId = setInterval(() => {
      this.updateTime();
    }, 1000);
  }

  private updateTime(): void {
    const date = new Date();

    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    this.hours = this.fixTime(hours);
    this.minutes = this.fixTime(minutes);
    this.seconds = this.fixTime(seconds);
  }

  private fixTime(time: number): string {
    return time < 10 ? '0' + time : time.toString();
  }


  constructor() { }
}
