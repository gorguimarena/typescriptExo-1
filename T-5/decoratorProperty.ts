//Les decorateurs sont des fn special qui prend en param le nom 

function log(target: any, key: string) {
  console.log(`Property decoré : ${key}`);
}


