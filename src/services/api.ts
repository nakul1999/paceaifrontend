const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

async function handleResponse(res: Response, message: string) {
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`${message}: ${res.status} ${errorText}`);
  }

  return res.json();
}

export async function getWeather(city = "Dublin,IE") {
  const res = await fetch(
    `${API_BASE_URL}/weather?city=${encodeURIComponent(city)}`
  );

  return handleResponse(res, "Failed to fetch weather");
}

export async function getActivities(userId: string, perPage = 40) {
  const res = await fetch(
    `${API_BASE_URL}/activities?user_id=${encodeURIComponent(
      userId
    )}&per_page=${perPage}`
  );

  return handleResponse(res, "Failed to fetch activities");
}

export async function getACWR(userId: string, perPage = 40) {
  const res = await fetch(
    `${API_BASE_URL}/acwr?user_id=${encodeURIComponent(
      userId
    )}&per_page=${perPage}`
  );

  return handleResponse(res, "Failed to fetch ACWR");
}

export async function getTodayRecommendation(
  userId: string,
  city = "Dublin,IE",
  perPage = 40
) {
  const res = await fetch(
    `${API_BASE_URL}/recommendation/today?user_id=${encodeURIComponent(
      userId
    )}&city=${encodeURIComponent(city)}&per_page=${perPage}`
  );

  return handleResponse(res, "Failed to fetch recommendation");
}

export async function chatWithPaceAI(message: string, userId: string) {
  const res = await fetch(`${API_BASE_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      user_id: userId,
    }),
  });

  return handleResponse(res, "Failed to chat with PaceAI");
}