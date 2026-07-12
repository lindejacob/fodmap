export function findDist(string: string, word1: string, word2: string) {
  // copy string and remove punctuation
  let str = string.replace(/\./gi, '');
  // split str into array of words
  const words = str.split(' ');
  // get first location of word1, word2
  const iWord1 = words.findIndex(word => word === word1);
  const iWord2 = words.findIndex(word => word === word2);
  if (iWord1 === -1 || iWord2 === -1) { return null; }
  
  return Math.abs(iWord2 - iWord1);
}