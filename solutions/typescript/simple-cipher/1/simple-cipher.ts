export class SimpleCipher {
  key: string

  constructor(key?: string) {
    this.key = key ?? this.generateKey()
  }

  private generateKey(): string {
  return Array.from({ length: 100 }, () =>
    String.fromCharCode(Math.floor(Math.random() * 26) + 97)
  ).join("");
}

private shiftChar(char: string, shift: number): string {
  const charCode = char.charCodeAt(0);
  const base = 'a'.charCodeAt(0);
  const newCharCode = ((charCode - base + shift) % 26) + base;
  return String.fromCharCode(newCharCode);
}

private shiftCharLeft(char: string, shift: number): string { //decode
  const charCode = char.charCodeAt(0);
  const base = 'a'.charCodeAt(0);
  const position = char.charCodeAt(0) - base;
  const newPosition = (((position - shift) % 26) + 26) % 26;
  return String.fromCharCode(newPosition + base);
}


  encode(strToEncode: string): string {
    const key = this.key;
    let i = 0;
    let encodedString = '';
    while(i < strToEncode.length){
      encodedString += this.shiftChar(strToEncode[i], key.charCodeAt(i % key.length) - 97);
     // console.log(strToEncode[i], key[i % key.length], i, key.length)
      i++
    }
    return encodedString
  }

  decode(strToDecode: string) {
    const key = this.key;
    let i = 0;
    let decodedString = '';
    while(i < strToDecode.length){
      decodedString += this.shiftCharLeft(strToDecode[i], key.charCodeAt(i % key.length) - 97);
     // console.log(strToDecode[i], key[i % key.length], i, key.length)
      i++
    }
    return decodedString
  }
}
