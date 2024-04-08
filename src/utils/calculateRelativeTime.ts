//import moment from 'moment-timezone';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.tz.setDefault('America/Toronto');

export const calculateRelativeTime = (createdAt: string) => {
  console.log('Created At String');
  console.log(createdAt);
  const currentTorontoTime = dayjs().tz('America/Toronto');
  console.log('TO Time');
  console.log(currentTorontoTime);

  const createdAtDate = dayjs(createdAt);
  console.log('Created At');
  console.log(createdAtDate);
  const toCreatedAtDate = dayjs(createdAt).tz('America/Toronto');
  console.log('TO Created At');
  console.log(toCreatedAtDate);

  const timeDifference = dayjs(
    currentTorontoTime.format('YYYY-MM-DD HH:mm:ss')
  ).diff(createdAtDate, 'milliseconds');
  console.log('Time Diff');
  console.log(timeDifference);

  const seconds = Math.floor(timeDifference / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (years > 0) {
    return years === 1 ? '1 year' : `${years} years`;
  } else if (months > 0) {
    return months === 1 ? '1 month' : `${months} months`;
  } else if (weeks > 0) {
    return weeks === 1 ? '1 week' : `${weeks} weeks`;
  } else if (days > 0) {
    return days === 1 ? '1 day' : `${days} days`;
  } else if (hours > 0) {
    return hours === 1 ? '1 hour' : `${hours} hours`;
  } else if (minutes > 0) {
    return minutes === 1 ? '1 minute' : `${minutes} minutes`;
  } else {
    return 'Just now';
  }
};
