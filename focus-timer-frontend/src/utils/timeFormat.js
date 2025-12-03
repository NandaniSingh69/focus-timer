export const formatTime = (minutes, seconds) => {
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

export const secondsToMinutes = (totalSeconds) => {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return { minutes: mins, seconds: secs };
};

export const minutesToSeconds = (minutes) => {
  return minutes * 60;
};
