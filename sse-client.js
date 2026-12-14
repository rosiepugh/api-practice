function connectSSE(url, onMessage) {
  const es = new EventSource(url);
  es.onmessage = (e) => onMessage(JSON.parse(e.data));
  es.onerror = () => { es.close(); setTimeout(() => connectSSE(url, onMessage), 3000); };
  return es;
}
