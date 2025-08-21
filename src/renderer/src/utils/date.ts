interface TimeOptions {
  seconds?: boolean;
  minutes?: boolean;
  hours?: boolean;
}

export const getTime = (date: Date, options: TimeOptions) => {
  const defaultOptions: TimeOptions = { seconds: true, minutes: true, hours: true };
  const finalOptions = { ...defaultOptions, ...options };
  return date.toLocaleString('ES-AR', {
    ...(finalOptions.minutes && { minute: '2-digit' }),
    ...(finalOptions.hours && { hour: '2-digit' }),
    ...(finalOptions.seconds && { second: '2-digit' }),
    hourCycle: 'h24',
  });
};
