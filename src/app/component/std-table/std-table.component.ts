import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Istd } from 'src/app/modals/std';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-std-table',
  templateUrl: './std-table.component.html',
  styleUrls: ['./std-table.component.scss']
})
export class StdTableComponent implements OnInit {

  @Input() getdata! : Array<Istd>
  @Output() emitremoveid : EventEmitter<string> = new EventEmitter<string>()
  @Output() emiteditstd : EventEmitter<Istd> = new EventEmitter<Istd>()
  constructor(
    private _matdilog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackbufun(index : number, item : Istd){
    return item.stdId
  }
  
  onRemove(id : string){
    this._matdilog.open(GetconfirmComponent, {
      width : '500px',
      disableClose:true,
      data : `Are you sure do you want to remove this student whos id is ${id}`
    }).afterClosed().subscribe({
      next:res => {
        if(res === true){
          this.emitremoveid.emit(id)
        }
      }
    })
  }

  onEdit(std :Istd){
    this.emiteditstd.emit(std)
  }
}
