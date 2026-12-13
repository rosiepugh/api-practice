async function fetchParallel(ids) {
  return Promise.all(ids.map((id) => fetch(`/api/items/${id}`).then((r) => r.json())));
}
async function fetchSequential(ids) {
  const out = [];
  for (const id of ids) {
    out.push(await fetch(`/api/items/${id}`).then((r) => r.json()));
  }
  return out;
}
