import assert from "node:assert/strict";
import { test } from "node:test";
import {
  addEvent,
  deleteEvent,
  getCalendarStorageKey,
  isCalendarEvent,
  toDateTimeInputValue,
  updateEvent,
  type CalendarEvent,
} from "./calendar";

const baseEvent: CalendarEvent = {
  id: "event-1",
  title: "Riunione",
  start: "2026-10-05T09:00",
  end: "2026-10-05T10:00",
  allDay: false,
  color: "blue",
  description: "Nota",
};

test("isCalendarEvent accetta un evento valido", () => {
  assert.equal(isCalendarEvent(baseEvent), true);
  assert.equal(
    isCalendarEvent({ ...baseEvent, end: undefined, description: undefined }),
    true,
  );
});

test("isCalendarEvent rifiuta eventi non validi", () => {
  assert.equal(isCalendarEvent(null), false);
  assert.equal(isCalendarEvent({ ...baseEvent, color: "sconosciuto" }), false);
  assert.equal(isCalendarEvent({ ...baseEvent, start: 123 }), false);
  assert.equal(isCalendarEvent({ ...baseEvent, allDay: "si" }), false);
  assert.equal(isCalendarEvent({ ...baseEvent, end: 42 }), false);
});

test("getCalendarStorageKey isola i dati per utente", () => {
  assert.match(
    getCalendarStorageKey("user-a"),
    /^taskflow\.calendar\.v1\.user-a$/,
  );
  assert.notEqual(
    getCalendarStorageKey("user-a"),
    getCalendarStorageKey("user-b"),
  );
});

test("toDateTimeInputValue usa l'ora locale", () => {
  const date = new Date(2026, 9, 5, 9, 7);
  assert.equal(toDateTimeInputValue(date), "2026-10-05T09:07");
});

test("addEvent, updateEvent e deleteEvent non mutano l'array originale", () => {
  const events: CalendarEvent[] = [];
  const added = addEvent(events, {
    title: "Nuovo",
    start: "2026-10-05T09:00",
    color: "green",
  });

  assert.equal(events.length, 0);
  assert.equal(added.length, 1);
  assert.equal(added[0]?.title, "Nuovo");

  const updated = updateEvent(added, added[0].id, { title: "Aggiornato" });
  assert.equal(added[0].title, "Nuovo");
  assert.equal(updated[0].title, "Aggiornato");
  assert.equal(updated[0].id, added[0].id);

  const removed = deleteEvent(updated, updated[0].id);
  assert.equal(removed.length, 0);
  assert.equal(updated.length, 1);
});
