export const eachSync = (arr, next, final) => {
  let i = -1;
  let skipNext = false;
  const loop = (end, skip, shouldSkipNext) => {
    i += skipNext || skip ? 2 : 1;
    skipNext = shouldSkipNext;
    if (end || i >= arr.length) { final(end); }
    else { next(arr[i], i, loop); }
  };
  loop();
};

export default eachSync;
