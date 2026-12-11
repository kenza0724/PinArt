function getCookie(name: string): string | null {
  const prefix = `${name}=`;

  const cookie = document.cookie.split("; ").find((item) => item.startsWith(prefix));


  return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : null;
}

export async function ensureCsrfCookie(): Promise<void> {
  const response = await fetch("/api/auth/csrf/", {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to initialize CSRF protection");
  }
}

export async function apiRequest<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);

  const isFormData = options.body instanceof FormData

  if (options.body && !isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const method = (options.method ?? "GET").toUpperCase();

  if (!["GET", "HEAD", "OPTIONS", "TRACE"].includes(method)) {
    await ensureCsrfCookie();
    
    const csrfToken = getCookie("csrftoken");

    if (csrfToken) {
      headers.set("X-CSRFToken", csrfToken);
    }
  }
  const response = await fetch(url, {
    ...options,
    headers,
    credentials: "include",
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || "Request failed");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}