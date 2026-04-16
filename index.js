const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api/#tag/Events";
const COHORT = "2602-emily";
const RESOURCE = "/events";
const API = BASE + COHORT + RESOURCE;

let events = [];
let selectedEvents;
let rsvp = [];
let guests = [];

async function getEvents() {
  try {
    const response = await fetch(API);
    const result = await response.json();
    events = result.data;
  } catch (error) {
    console.error(error);
  }
}

async function getEvent(id) {
  try {
    const response = await fetch(API + "/" + id);
    const result = await response.json();
    selectedEvent = result.data;
  } catch (error) {
    console.error(error);
  }
}

async function getRsvp(id) {
  try {
    const response = await fetch(API + "/" + id + "/rsvp");
    const result = await response.json();
    rsvp = result.data;
  } catch (error) {
    console.error(error);
  }
}

async function getGuests(id) {
  try {
    const response = await fetch(API + "/" + id + "/guests");
    const result = await response.json();
    guests = result.data;
  } catch (error) {
    console.error(error);
  }
}

function EventListItem(event) {
  const $li = document.createElement("li");
  $li.innerHTML = `<a href="#selected">${event.name}</a>`;
  $li.addEventListener("click", () => getEvent(event.id));
  return $li;
}
function EventList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("lineup");
  const $events = events.map(EventListItem);
  $ul.replaceChildren(...$events);
  return $ul;
}

function SelectedEvent() {
  if (!selectedEvent) {
    const $p = document.createElement("p");
    $p.textContent = "Select an event to learn more";
    return $p;
  }
  const $section = document.createElement("section");
  $section.innerHTML = `
    <h3>${selectedEvent.name} #${selectedEvent.id}</h3>
    <time datetime="${selectedEvent.date}">${selectedEvent.date}</time>
  `;
  return $section;
}

function selectedEvent() {
  if (!selectedEvent) {
    const $p = document.createElement("p");
    $p.textContent = "Select an event to learn more";
    return $p;
  }
}

const $party = document.createElement("section");
$party.innerHTML = `<h3>${selectedEvent.name} #${selectedEvent.id}</h3>
    <time datetime="${selectedEvent.date}">${selectedEvent.date}</time>
    <address>${SelectedEvent.location}</address>
    <p>${SelectedEvent.description}</p>
    <h4>RSVPs</h4> <GuestList></GuestList>`;
$event.querySelector("GuestList").replaceWith(GuestList());
return $party;

function GuestList() {
  const $ul = document.createElement("ul");
  const GuestsAtParty = guests.filter((guest) =>
    rsvps.find(
      (rsvp) => rsvp.guestId === guest.id && rsvp.eventId === selectedEvent.Id,
    ),
  );
  const $guests = GuestsAtParty.map((guest) => {
    const $guest = document.createElement("li");
    $guest.textContent = guest.name;
    return $guest;
  });
  $ul.replaceChildren(...$guests);
  return $ul;
}

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `<h1>Party Planner</h1><main><section><h2>Events</h2><EventList></EventList></section><section><h2>Selected Event</h2><SelectedEvent></SelectedEvent></section></main>`;
  $app.querySelector("EventList").replaceWith(EventList());
  $app.querySelector("SelectedEvent").replaceWith(SelectedEvent());
}
async function init() {
  await getEvents();
  render();
}
init();
