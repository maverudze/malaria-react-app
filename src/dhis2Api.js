const BASE_URL = import.meta.env.VITE_DHIS2_BASE_URL;
const USERNAME = import.meta.env.VITE_DHIS2_USERNAME;
const PASSWORD = import.meta.env.VITE_DHIS2_PASSWORD;
const PROGRAM_ID = import.meta.env.VITE_PROGRAM_ID;
const PROGRAM_STAGE_ID = import.meta.env.VITE_PROGRAM_STAGE_ID;
const DEFAULT_ORG_UNIT_ID = import.meta.env.VITE_DEFAULT_ORG_UNIT_ID;

const authHeader = "Basic " + btoa(`${USERNAME}:${PASSWORD}`);

async function dhis2Fetch(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: authHeader,
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`DHIS2 API error (${response.status}): ${errorText}`);
  }

  return response.json();
}


export async function getProgramStageDataElements() {
  return dhis2Fetch(
    `/api/programs/${PROGRAM_ID}.json?fields=organisationUnits[id,name],programStages[id,name,programStageDataElements[dataElement[id,name,valueType]]]`
  );
}


export async function getOrganisationUnits() {
  return dhis2Fetch(
    "/api/organisationUnits.json?fields=organisationUnits[id,name]&paging=false"
  );
}


export async function createEvent(dataValues, eventDate, orgUnitId) {
  const payload = {
    program: PROGRAM_ID,
    programStage: PROGRAM_STAGE_ID,
    orgUnit: orgUnitId,
    eventDate,
    status: "COMPLETED",
    dataValues,
  };

  return dhis2Fetch("/api/events", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
