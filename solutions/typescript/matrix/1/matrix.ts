export class Matrix {
  matrixString: string
  matrixArray: number[][]

  constructor(matrixString: string) {
    this.matrixString = matrixString
    this.matrixArray = matrixString.split('\n').map(row => row.split(/\s+/).map(Number))
  }

  get rows(): number[][] {
    return this.matrixArray
  }

  get columns(): number[][] {
    console.log(this.matrixArray[0].map((_, c) => this.matrixArray))
     return this.matrixArray[0].map((_, c) => this.matrixArray.map(row => row[c]))
  }
}
