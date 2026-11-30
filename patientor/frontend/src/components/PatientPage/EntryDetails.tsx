import { Card, CardContent, Typography, List, ListItem } from '@mui/material';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import WorkIcon from '@mui/icons-material/Work';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';

import { Diagnosis, Entry } from "../../types";
import HealthRatingBar from "../HealthRatingBar";
import { assertNever } from "../../utils";

interface Props {
  entry: Entry;
  diagnoses: Diagnosis[];
}

// the details that only some types of entries have
const TypeSpecificDetails = ({ entry }: { entry: Entry }) => {
  switch (entry.type) {
    case "Hospital":
      return (
        <Typography>
          discharged {entry.discharge.date}: {entry.discharge.criteria}
        </Typography>
      );
    case "OccupationalHealthcare":
      return (
        <>
          <Typography>employer: {entry.employerName}</Typography>
          {entry.sickLeave && (
            <Typography>
              sick leave {entry.sickLeave.startDate} – {entry.sickLeave.endDate}
            </Typography>
          )}
        </>
      );
    case "HealthCheck":
      return <HealthRatingBar showText={true} rating={entry.healthCheckRating} />;
    default:
      return assertNever(entry);
  }
};

const TypeIcon = ({ entry }: { entry: Entry }) => {
  switch (entry.type) {
    case "Hospital":
      return <LocalHospitalIcon />;
    case "OccupationalHealthcare":
      return <WorkIcon />;
    case "HealthCheck":
      return <MedicalServicesIcon />;
    default:
      return assertNever(entry);
  }
};

const EntryDetails = ({ entry, diagnoses }: Props) => {
  const diagnosisName = (code: string) =>
    diagnoses.find((d) => d.code === code)?.name;

  return (
    <Card variant="outlined" sx={{ marginBottom: 2 }}>
      <CardContent>
        <Typography>
          {entry.date} <TypeIcon entry={entry} />
        </Typography>
        <Typography sx={{ fontStyle: "italic" }}>{entry.description}</Typography>
        {entry.diagnosisCodes && (
          <List dense>
            {entry.diagnosisCodes.map((code) => (
              <ListItem key={code}>
                {code} {diagnosisName(code)}
              </ListItem>
            ))}
          </List>
        )}
        <TypeSpecificDetails entry={entry} />
        <Typography>diagnose by {entry.specialist}</Typography>
      </CardContent>
    </Card>
  );
};

export default EntryDetails;
