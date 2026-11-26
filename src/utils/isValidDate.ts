export const isValidDate = (date: string): boolean => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
}
const [year, month, day] = date.split('-').map(Number);
const parsedDate = new Date(year, month - 1, day);

if(parsedDate.getFullYear() !== year ||
parsedDate.getMonth() !== month - 1 ||
parsedDate.getDate() !== day) {
    return false
}
return true;
}