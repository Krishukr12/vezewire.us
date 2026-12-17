const retryableStatus = new Set([502, 504]);

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function postEnquiry(createBody: () => FormData) {
  let lastMessage =
    "We couldn't send this just now. Please try again, or email sales@vezewire.com.";

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        body: createBody(),
      });
      if (response.ok) return;

      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (data?.error) lastMessage = data.error;
      if (!retryableStatus.has(response.status) || attempt === 3) {
        throw new Error(lastMessage);
      }
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
      lastMessage =
        "We couldn't reach the server. Please try again, or email sales@vezewire.com.";
      if (attempt === 3) throw new Error(lastMessage);
    }
    await sleep(600 * attempt);
  }

  throw new Error(lastMessage);
}
