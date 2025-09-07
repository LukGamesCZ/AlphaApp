import { format, formatDistanceToNow, isToday, isYesterday, isThisWeek, isThisYear } from 'date-fns';
import { cs } from 'date-fns/locale';

export const formatDate = (dateString) => {
  try {
    const date = new Date(dateString);
    return format(date, 'dd. MM. yyyy', { locale: cs });
  } catch {
    return 'Neznámé datum';
  }
};

export const formatDateTime = (dateString) => {
  try {
    const date = new Date(dateString);
    return format(date, 'dd. MM. yyyy HH:mm', { locale: cs });
  } catch {
    return 'Neznámé datum';
  }
};

export const formatRelativeTime = (dateString) => {
  try {
    const date = new Date(dateString);
    return formatDistanceToNow(date, { addSuffix: true, locale: cs });
  } catch {
    return 'Neznámé datum';
  }
};

export const formatSmartDate = (dateString) => {
  try {
    const date = new Date(dateString);
    
    if (isToday(date)) {
      return `Dnes ${format(date, 'HH:mm', { locale: cs })}`;
    }
    
    if (isYesterday(date)) {
      return `Včera ${format(date, 'HH:mm', { locale: cs })}`;
    }
    
    if (isThisWeek(date)) {
      return format(date, 'EEEE HH:mm', { locale: cs });
    }
    
    if (isThisYear(date)) {
      return format(date, 'dd. MMMM HH:mm', { locale: cs });
    }
    
    return format(date, 'dd. MM. yyyy HH:mm', { locale: cs });
  } catch {
    return 'Neznámé datum';
  }
};
