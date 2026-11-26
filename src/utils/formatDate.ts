export function formatDate(date: string) {
    const parts = date.split('-');
    const formatted = [parts[2], parts[1], parts[0]];
   return formatted.join('.');
}