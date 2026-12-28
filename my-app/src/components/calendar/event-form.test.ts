import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createEventForm,
  emptyEventForm,
  eventToFormData,
  toEventPayload,
  validateEventForm,
  withUpdatedStart,
  type EventFormData,
} from "./event-form";
import type { CalendarEvent } from "../../lib/calendar";

const validForm: EventFormData = {
  title: "Evento",
  start: "2026-10-05T09:00",
  end: "2026-10-05T10:00",
  allDay: false,
  color: "blue",
  description: "",
};

test("validateEventForm richiede titolo e inizio", () => {
  const errors = validateEventForm(emptyEventForm);
  assert.equal(errors.title, "Il titolo è obbligatorio");
  assert.equal(errors.start, "La data di inizio è obbligatoria");
  assert.equal(errors.end, undefined);
});

test("validateEventForm controlla che la fine segua l'inizio", () => {
  const errors = validateEventForm({
    ...validForm,
    end: "2026-10-05T08:00",
  });
  assert.equal(
    errors.end,
    "L'orario di fine deve essere successivo a quello di inizio",
  );
});

test("validateEventForm ignora la fine per eventi tutto il giorno", () => {
  const errors = validateEventForm({
    ...validForm,
    allDay: true,
    end: "2026-10-05T08:00",
  });
  assert.deepEqual(errors, {});
});

test("withUpdatedStart riallinea la fine quando necessario", () => {
  const next = withUpdatedStart(validForm, "2026-10-05T11:00");
  assert.equal(next.start, "2026-10-05T11:00");
  assert.equal(next.end, "2026-10-05T12:00");

  const kept = withUpdatedStart(validForm, "2026-10-05T08:00");
  assert.equal(kept.end, "2026-10-05T10:00");

  const allDay = withUpdatedStart(
    { ...validForm, allDay: true },
    "2026-10-05T11:00",
  );
  assert.equal(allDay.end, "2026-10-05T10:00");
});

test("toEventPayload normalizza i campi del form", () => {
  assert.deepEqual(
    toEventPayload({
      ...validForm,
      title: "  Evento  ",
      description: "  Nota  ",
    }),
    {
      title: "Evento",
      start: "2026-10-05T09:00",
      end: "2026-10-05T10:00",
      allDay: false,
      color: "blue",
      description: "Nota",
    },
  );

  assert.deepEqual(
    toEventPayload({
      ...validForm,
      allDay: true,
      description: "",
    }),
    {
      title: "Evento",
      start: "2026-10-05T09:00",
      end: undefined,
      allDay: true,
      color: "blue",
      description: undefined,
    },
  );
});

test("createEventForm e eventToFormData convertono in modo coerente", () => {
  const form = createEventForm(new Date(2026, 9, 5, 9, 30));
  assert.equal(form.start, "2026-10-05T09:30");

  const event: CalendarEvent = {
    id: "event-1",
    title: "Evento",
    start: "2026-10-05T09:00",
    end: "2026-10-05T10:00",
    allDay: false,
    color: "green",
    description: "Nota",
  };
  assert.deepEqual(eventToFormData(event), {
    title: "Evento",
    start: "2026-10-05T09:00",
    end: "2026-10-05T10:00",
    allDay: false,
    color: "green",
    description: "Nota",
  });
});
