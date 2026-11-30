import { useEffect, useState } from 'react';
import DiaryForm from './components/DiaryForm';
import DiaryList from './components/DiaryList';
import diaryService from './services/diaries';
import type { NewDiaryEntry, NonSensitiveDiaryEntry } from './types';
import { getErrorMessage } from './utils';

const App = () => {
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    diaryService.getAll().then((data) => setDiaries(data));
  }, []);

  const notifyError = (message: string) => {
    setError(message);
    setTimeout(() => setError(null), 5000);
  };

  const addDiary = async (entry: NewDiaryEntry): Promise<boolean> => {
    try {
      const added = await diaryService.create(entry);
      setDiaries(diaries.concat(added));
      return true;
    } catch (e: unknown) {
      notifyError(getErrorMessage(e));
      return false;
    }
  };

  return (
    <div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <DiaryForm onSubmit={addDiary} />
      <DiaryList diaries={diaries} />
    </div>
  );
};

export default App;
