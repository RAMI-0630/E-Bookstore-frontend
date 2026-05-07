export async function login(authDetail) {
  const response = await fetch(`${import.meta.env.VITE_HOST}/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(authDetail),
  });
  if (!response.ok) {
    const message = await response.json();
    throw new Error({ message: message, status: response.status });
  }
  const data = await response.json();
  if (data.accessToken) {
    sessionStorage.setItem("token", JSON.stringify(data.accessToken));
    sessionStorage.setItem("bsid", JSON.stringify(data.user.id));
  }
  return data;
}

export async function register(authDetail) {
  const response = await fetch(`${import.meta.env.VITE_HOST}/register`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(authDetail),
  });
  if (!response.ok) {
    throw new Error({ message: response.statusText, status: response.status });
  }
  const data = await response.json();
  if (data.accessToken) {
    sessionStorage.setItem("token", JSON.stringify(data.accessToken));
    sessionStorage.setItem("bsid", JSON.stringify(data.user.id));
  }
  return data;
}

export function logout() {
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("bsid");
}
