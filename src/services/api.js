export async function getJson(path) {
  const response = await fetch(`/api/${path}`);
  if (!response.ok) throw new Error(`API error ${response.status}`);
  return response.json();
}

export const getHealth = () => getJson("health/");
