import { useState, SyntheticEvent } from "react";
import {
  Alert, Box, Button, Checkbox, FormControl, InputLabel, ListItemText,
  MenuItem, Select, SelectChangeEvent, Stack, TextField, Typography,
} from '@mui/material';

import { Diagnosis, Entry, EntryWithoutId, HealthCheckRating } from "../../types";

type EntryType = Entry["type"];

const entryTypes: { value: EntryType; label: string }[] = [
  { value: "HealthCheck", label: "Health check" },
  { value: "OccupationalHealthcare", label: "Occupational healthcare" },
  { value: "Hospital", label: "Hospital" },
];

const ratingOptions = Object.entries(HealthCheckRating).map(([label, value]) => ({
  label, value,
}));

interface Props {
  diagnoses: Diagnosis[];
  error?: string;
  onSubmit: (entry: EntryWithoutId) => void;
  onCancel: () => void;
}

// shows the date picker label above the field even when it is empty
const dateLabel = { inputLabel: { shrink: true } };

const AddEntryForm = ({ diagnoses, error, onSubmit, onCancel }: Props) => {
  const [type, setType] = useState<EntryType>("HealthCheck");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);
  const [healthCheckRating, setHealthCheckRating] = useState<HealthCheckRating>(HealthCheckRating.Healthy);
  const [employerName, setEmployerName] = useState("");
  const [sickLeaveStart, setSickLeaveStart] = useState("");
  const [sickLeaveEnd, setSickLeaveEnd] = useState("");
  const [dischargeDate, setDischargeDate] = useState("");
  const [dischargeCriteria, setDischargeCriteria] = useState("");

  const onTypeChange = (event: SelectChangeEvent<string>) => {
    const found = entryTypes.find((t) => t.value === event.target.value);
    if (found) {
      setType(found.value);
    }
  };

  const onRatingChange = (event: SelectChangeEvent<string>) => {
    const found = ratingOptions.find((o) => o.value.toString() === event.target.value);
    if (found) {
      setHealthCheckRating(found.value);
    }
  };

  const onDiagnosisCodesChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    // with autofill the value can be a comma separated string
    setDiagnosisCodes(typeof value === "string" ? value.split(",") : value);
  };

  const buildEntry = (): EntryWithoutId => {
    const base = {
      date,
      description,
      specialist,
      diagnosisCodes: diagnosisCodes.length > 0 ? diagnosisCodes : undefined,
    };

    switch (type) {
      case "HealthCheck":
        return { ...base, type, healthCheckRating };
      case "OccupationalHealthcare":
        return {
          ...base,
          type,
          employerName,
          // the sick leave is optional, so it is sent only when both dates are given
          sickLeave: sickLeaveStart && sickLeaveEnd
            ? { startDate: sickLeaveStart, endDate: sickLeaveEnd }
            : undefined,
        };
      case "Hospital":
        return { ...base, type, discharge: { date: dischargeDate, criteria: dischargeCriteria } };
    }
  };

  const addEntry = (event: SyntheticEvent) => {
    event.preventDefault();
    onSubmit(buildEntry());
  };

  return (
    <Box sx={{ border: "1px dashed grey", padding: 2, marginBottom: 2 }}>
      <Typography variant="h6">New entry</Typography>
      {error && <Alert severity="error" sx={{ marginY: 1 }}>{error}</Alert>}
      <form onSubmit={addEntry}>
        <Stack spacing={2} sx={{ marginTop: 1 }}>
          <FormControl fullWidth>
            <InputLabel id="entry-type-label">Entry type</InputLabel>
            <Select labelId="entry-type-label" label="Entry type" value={type} onChange={onTypeChange}>
              {entryTypes.map((t) => (
                <MenuItem key={t.value} value={t.value}>{t.label}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField label="Date" type="date" slotProps={dateLabel} value={date}
            onChange={({ target }) => setDate(target.value)} />
          <TextField label="Description" value={description}
            onChange={({ target }) => setDescription(target.value)} />
          <TextField label="Specialist" value={specialist}
            onChange={({ target }) => setSpecialist(target.value)} />
          <FormControl fullWidth>
            <InputLabel id="diagnosis-codes-label">Diagnosis codes</InputLabel>
            <Select
              labelId="diagnosis-codes-label"
              label="Diagnosis codes"
              multiple
              value={diagnosisCodes}
              onChange={onDiagnosisCodesChange}
              renderValue={(selected) => selected.join(", ")}
            >
              {diagnoses.map((d) => (
                <MenuItem key={d.code} value={d.code}>
                  <Checkbox checked={diagnosisCodes.includes(d.code)} />
                  <ListItemText primary={`${d.code} ${d.name}`} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {type === "HealthCheck" && (
            <FormControl fullWidth>
              <InputLabel id="rating-label">Health check rating</InputLabel>
              <Select labelId="rating-label" label="Health check rating"
                value={healthCheckRating.toString()} onChange={onRatingChange}>
                {ratingOptions.map((o) => (
                  <MenuItem key={o.value} value={o.value.toString()}>{o.value} {o.label}</MenuItem>
                ))}
              </Select>
            </FormControl>
          )}

          {type === "OccupationalHealthcare" && (
            <>
              <TextField label="Employer name" value={employerName}
                onChange={({ target }) => setEmployerName(target.value)} />
              <TextField label="Sick leave start" type="date" slotProps={dateLabel} value={sickLeaveStart}
                onChange={({ target }) => setSickLeaveStart(target.value)} />
              <TextField label="Sick leave end" type="date" slotProps={dateLabel} value={sickLeaveEnd}
                onChange={({ target }) => setSickLeaveEnd(target.value)} />
            </>
          )}

          {type === "Hospital" && (
            <>
              <TextField label="Discharge day" type="date" slotProps={dateLabel} value={dischargeDate}
                onChange={({ target }) => setDischargeDate(target.value)} />
              <TextField label="Discharge criteria" value={dischargeCriteria}
                onChange={({ target }) => setDischargeCriteria(target.value)} />
            </>
          )}

          <Stack direction="row" justifyContent="space-between">
            <Button color="secondary" variant="contained" type="button" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" variant="contained">
              Add
            </Button>
          </Stack>
        </Stack>
      </form>
    </Box>
  );
};

export default AddEntryForm;
