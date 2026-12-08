export function formatPostDate(unix_timestamp: number): string {
    return new Date(unix_timestamp).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
    })
}
