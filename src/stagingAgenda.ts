// Temporary visual fixtures for the staging site only.
export function withExamples(events: any[], from: Date, to: Date) {
  if (location.hostname !== 'sintjutfrl.staging.ef-it.nl') return events;
  const examples = [
    ['2026-12-27T14:00', 'Biljartmiddag OTK', 'Eetcafé Us Age'],
    ['2026-12-29T19:30', 'Klaverjasavond DWP', 'Sportkantine'],
    ['2026-12-30T15:00', 'Dorpsfilms', 'It Middelpunt'],
    ['2027-01-03T11:00', 'Nieuwjaarswandeling', 'Start bij de molen']
  ].map(([date, title, location]) => {
    const start = new Date(date + ':00+01:00');
    return {
      title: 'Test · ' + title, location, resource_name: 'Voorbeeld',
      public_description: 'Fictieve activiteit om de Dorpsagenda te testen.',
      starts_at: start.toISOString(), ends_at: new Date(+start + 7200000).toISOString()
    };
  }).filter(item => new Date(item.starts_at) < to && new Date(item.ends_at) > from);
  return [...events, ...examples].sort((a,b) => Date.parse(a.starts_at) - Date.parse(b.starts_at));
}
