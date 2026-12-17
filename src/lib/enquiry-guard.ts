const windowMs = 10 * 60 * 1000;
const maxNewEnquiries = 6;
const sentTtlMs = 30 * 60 * 1000;

const recentByIp = new Map<string, Map<string, number>>();
const sentIds = new Map<string, number>();

function prune(now: number) {
  for (const [ip, bucket] of recentByIp) {
    for (const [id, at] of bucket) {
      if (now - at > windowMs) bucket.delete(id);
    }
    if (bucket.size === 0) recentByIp.delete(ip);
  }
  for (const [id, at] of sentIds) {
    if (now - at > sentTtlMs) sentIds.delete(id);
  }
}

export function wasEnquirySent(submissionId: string) {
  prune(Date.now());
  return sentIds.has(submissionId);
}

export function rememberEnquiry(submissionId: string) {
  sentIds.set(submissionId, Date.now());
}

export function allowEnquiry(ip: string, submissionId: string) {
  const now = Date.now();
  prune(now);
  const bucket = recentByIp.get(ip) ?? new Map<string, number>();
  if (bucket.has(submissionId)) {
    recentByIp.set(ip, bucket);
    return true;
  }
  if (bucket.size >= maxNewEnquiries) return false;
  bucket.set(submissionId, now);
  recentByIp.set(ip, bucket);
  return true;
}
