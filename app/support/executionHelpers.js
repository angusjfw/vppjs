export const eachSync = (arr, next, final) => {
  let i = -1;
  const loop = (end, skip) => {
    i += skip ? 2 : 1;
    if (end || i >= arr.length) { final(end); }
    else { next(arr[i], i, loop); }
  };
  loop();
};

export default eachSync;
