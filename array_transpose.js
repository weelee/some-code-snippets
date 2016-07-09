function transpose (arr)
{
  return arr[0].map (function (_, col) { 
    return arr.map (function (row) { 
      return row[col]; 
    }); 
  });
}
