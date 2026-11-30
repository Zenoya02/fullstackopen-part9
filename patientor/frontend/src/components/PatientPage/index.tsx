import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Button, Typography } from '@mui/material';
import MaleIcon from '@mui/icons-material/Male';
import FemaleIcon from '@mui/icons-material/Female';
import TransgenderIcon from '@mui/icons-material/Transgender';

import { Diagnosis, EntryWithoutId, Gender, Patient } from "../../types";
import patientService from "../../services/patients";
import { getErrorMessage } from "../../utils";
import EntryDetails from "./EntryDetails";
import AddEntryForm from "./AddEntryForm";

interface Props {
  diagnoses: Diagnosis[];
}

const GenderIcon = ({ gender }: { gender: Gender }) => {
  switch (gender) {
    case Gender.Male:
      return <MaleIcon />;
    case Gender.Female:
      return <FemaleIcon />;
    default:
      return <TransgenderIcon />;
  }
};

const PatientPage = ({ diagnoses }: Props) => {
  const id = useParams().id;
  const [patient, setPatient] = useState<Patient>();
  const [formOpen, setFormOpen] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    if (!id) {
      return;
    }
    const fetchPatient = async () => {
      const patient = await patientService.getById(id);
      setPatient(patient);
    };
    void fetchPatient();
  }, [id]);

  if (!patient) {
    return <div>loading patient...</div>;
  }

  const submitNewEntry = async (entry: EntryWithoutId) => {
    try {
      const addedEntry = await patientService.addEntry(patient.id, entry);
      setPatient({ ...patient, entries: patient.entries.concat(addedEntry) });
      setFormOpen(false);
      setError(undefined);
    } catch (e: unknown) {
      setError(getErrorMessage(e));
    }
  };

  const closeForm = () => {
    setFormOpen(false);
    setError(undefined);
  };

  return (
    <div>
      <Typography variant="h4" component="h2" sx={{ marginY: 2 }}>
        {patient.name} <GenderIcon gender={patient.gender} />
      </Typography>
      <Typography>ssn: {patient.ssn}</Typography>
      <Typography>occupation: {patient.occupation}</Typography>
      <Typography>date of birth: {patient.dateOfBirth}</Typography>

      <Typography variant="h5" component="h3" sx={{ marginTop: 3, marginBottom: 1 }}>
        entries
      </Typography>

      {formOpen ? (
        <AddEntryForm
          diagnoses={diagnoses}
          error={error}
          onSubmit={submitNewEntry}
          onCancel={closeForm}
        />
      ) : (
        <Button variant="contained" sx={{ marginBottom: 2 }} onClick={() => setFormOpen(true)}>
          Add New Entry
        </Button>
      )}

      {patient.entries.length === 0 && <Typography>no entries</Typography>}
      {patient.entries.map((entry) => (
        <EntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />
      ))}
    </div>
  );
};

export default PatientPage;
