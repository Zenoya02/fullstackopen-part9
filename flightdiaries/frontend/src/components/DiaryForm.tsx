import { useState, type SyntheticEvent } from 'react';
import { Visibility, Weather, type NewDiaryEntry } from '../types';

interface DiaryFormProps {
  onSubmit: (entry: NewDiaryEntry) => Promise<boolean>;
}

const DiaryForm = ({ onSubmit }: DiaryFormProps) => {
  const [date, setDate] = useState('');
  const [visibility, setVisibility] = useState<Visibility>(Visibility.Great);
  const [weather, setWeather] = useState<Weather>(Weather.Sunny);
  const [comment, setComment] = useState('');

  const addEntry = async (event: SyntheticEvent) => {
    event.preventDefault();
    const added = await onSubmit({ date, visibility, weather, comment });
    // the form is cleared only when the entry was saved
    if (added) {
      setDate('');
      setComment('');
    }
  };

  return (
    <div>
      <h2>Add new entry</h2>
      <form onSubmit={addEntry}>
        <div>
          <label>
            date{' '}
            <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          </label>
        </div>
        <div>
          visibility{' '}
          {Object.values(Visibility).map((v) => (
            <label key={v}>
              <input
                type="radio"
                name="visibility"
                checked={visibility === v}
                onChange={() => setVisibility(v)}
              />
              {v}{' '}
            </label>
          ))}
        </div>
        <div>
          weather{' '}
          {Object.values(Weather).map((w) => (
            <label key={w}>
              <input
                type="radio"
                name="weather"
                checked={weather === w}
                onChange={() => setWeather(w)}
              />
              {w}{' '}
            </label>
          ))}
        </div>
        <div>
          <label>
            comment{' '}
            <input value={comment} onChange={(event) => setComment(event.target.value)} />
          </label>
        </div>
        <button type="submit">add</button>
      </form>
    </div>
  );
};

export default DiaryForm;
