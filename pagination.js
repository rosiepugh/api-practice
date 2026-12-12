async function fetchAllPages(baseUrl) {
  let page = 1, results = [];
  while (true) {
    const res = await fetch(`${baseUrl}?page=${page}`);
    const data = await res.json();
    if (!data.length) break;
    results.push(...data);
    page++;
  }
  return results;
}
