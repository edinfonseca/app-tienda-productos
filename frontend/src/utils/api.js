async function api(path, opts = {}) {
  const response = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

export {api}