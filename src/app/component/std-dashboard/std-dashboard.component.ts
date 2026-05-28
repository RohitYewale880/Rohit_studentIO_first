import { Component, OnInit } from '@angular/core';
import { StdArr } from 'src/app/consts/std';
import { Istd } from 'src/app/modals/std';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-std-dashboard',
  templateUrl: './std-dashboard.component.html',
  styleUrls: ['./std-dashboard.component.scss']
})
export class StdDashboardComponent implements OnInit {

  stdarr !: Array<Istd>
  editstudentobj!:Istd
  constructor(
    private snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    if(localStorage.getItem('stdArr')){
      this.stdarr = JSON.parse(localStorage.getItem('stdArr') || '[]')
    }else{
      this.stdarr = []
    }
    // this.stdarr = StdArr
  }

  AddStd(std : Istd){
    this.stdarr.push(std)
    this.snakbar.opemsnakbar(`The student with id ${std.stdId} is Added successfully!!!`)
    localStorage.setItem('stdArr', JSON.stringify(this.stdarr))
  }

  onRemove(id :string){
    let getindex = this.stdarr.findIndex((ele) => ele.stdId === id)
    let std = this.stdarr.splice(getindex, 1)
    this.snakbar.opemsnakbar(`The student with id ${std[0].stdId} is Removed successfully!!!`)
    localStorage.setItem('stdArr', JSON.stringify(this.stdarr))
  }

  geteditobj(std : Istd){
    this.editstudentobj = std
  }

  updatestd(std : Istd){
    let getindex = this.stdarr.findIndex((ele) => ele.stdId === std.stdId)
    this.stdarr[getindex] = std
    this.snakbar.opemsnakbar(`The student with id ${std.stdId} is Updated successfully!!!`)
    localStorage.setItem('stdArr', JSON.stringify(this.stdarr))
  }
}
