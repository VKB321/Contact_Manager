export function parseCSV(str) {
  const headers = str.slice(0, str.indexOf('\n')).trim().split(',');
  const rows = str.slice(str.indexOf('\n') + 1).trim().split('\n');
  const newArr = rows.map((row) => {
    const Value = row.split(',');
    const eachObj = headers.reduce((obj, header, i) => {
      obj[header] = Value[i];
      return obj;
    }, {});
    return eachObj;
  });
  return newArr;
}
