import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from 'src/app/modals/std';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit, OnChanges{

  isineditmode : boolean = false
  @ViewChild('stdform') stdform! : NgForm
  @Output() emitnewobj : EventEmitter<Istd> = new EventEmitter<Istd>()
  @Output() emitupdateobj : EventEmitter<Istd> = new EventEmitter<Istd>()
  @Input() getedotpbj! : Istd
  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getedotpbj'].currentValue){
      this.isineditmode = true
      this.stdform.form.patchValue(this.getedotpbj)
    }
  }

  ngOnInit(): void {
  }

  Addstd(){
    if(this.stdform.valid){
      let newobj :Istd ={
        ...this.stdform.value, stdId : Date.now().toString()
      }
      console.log(newobj);
      this.emitnewobj.emit(newobj)
      this.stdform.reset()
    }
  }

  updatestd(){
    if(this.stdform.valid){
      let update_obj :Istd = {
        ...this.stdform.value, stdId : this.getedotpbj.stdId
      }

      this.emitupdateobj.emit(update_obj)
      this.stdform.reset()
      this.isineditmode = false
    }
  }
}
