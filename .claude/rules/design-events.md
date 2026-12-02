---
description: Event list and event registration step 1 screens, with deviations from the mockups
paths:
  - 'src/app/(organizer)/eventos/**'
  - 'src/components/EventRow.tsx'
  - 'src/components/EventSteps.tsx'
  - 'src/components/EventStatusBadge.tsx'
  - 'src/components/ComboboxField.tsx'
  - 'src/components/TextareaField.tsx'
  - 'src/services/event/forms/**'
---

# Design: events

## List

- **BAP-373** `/eventos` follows mockup 05 inside `BackofficeLayout`, with a "Novo evento +" button in the header and the tabs also on mobile.
- **BAP-374** The tabs have no counts (no endpoint counts by status).
- **BAP-375** The row has no sectors, lots or sold counters (the data does not exist yet): where the mockup has the sales bar, a draft shows "Vendas abrem em <date> · <time>" in DM Mono.
- **BAP-376** The note about published events only has its side bar in shadow grey, not lemon-lime, because lemon-lime is only for real time (BAP-051).
- **BAP-377** The dot of the "Publicado" `EventStatusBadge` is platinum for the same reason (BAP-051).
- **BAP-404** `EventRow` only becomes the horizontal row from `xl` (1280 px): between `md` and `xl` the sidebar leaves the row too narrow for the sales text and the action beside the name, so it stays the stacked card.
- **BAP-393** The header eyebrow shows only the organization name from `organizationStore`, with no event count; "Novo evento +" is the only coral action, beside the title from `md` and full width below it on mobile.
- **BAP-394** The tabs Todos, Publicados and Rascunhos filter on the server by `event_status` (Todos sends no filter), and the tab panel is `role="tabpanel"` labelled by the active tab.
- **BAP-395** Only a draft row has an action ("Continuar edição" to `/eventos/{event_key}`); a published row has none until the event panel exists.
- **BAP-396** The list pages by 30 with an outline "Carregar mais" shown only when the last page came full, deduplicates by `event_key` and discards stale answers with a request counter; on a tab change the old items stay with `aria-busy`, `inert` and reduced opacity.
- **BAP-397** Empty states: Todos shows the card "Nenhum evento por aqui ainda." with a dark small "Novo evento" action, Publicados shows "Nenhum evento publicado." and Rascunhos "Nenhum rascunho."; a load error is the API-message toast plus an `EmptyState` with "Tentar de novo".

## Registration step 1

- **BAP-378** `/eventos/novo` and `/eventos/[eventKey]` follow mockup 06 and render the same `EventDataView` (props only, BAP-288/289); both `page.tsx` are thin and render `EventDataContainer`, which holds the single state typed as `EventDataState` in `components/event-data.types.ts` and the handlers; the layouts only carry the metadata ("Novo evento" and "Editar evento").
- **BAP-379** The header eyebrow is "Eventos / Novo evento", or "Eventos / Editar evento · Rascunho salvo às HH:MM" in DM Mono (the GET `updated_at`, and the time of the save after a PUT, whose answer has no `created_at`/`updated_at`); the title is the saved name or "Novo evento" ("Editar evento" while the event loads); the "Rascunho" `EventStatusBadge` sits at the top right only when editing, because a draft that was not saved yet has no status.
- **BAP-380** There is no "Salvar rascunho" button in the header: the only action is the coral "Salvar rascunho" in the footer, next to "Os campos ficam salvos no rascunho. Nada aparece no catálogo antes da publicação." (mockup 06 has "Salvar e seguir para setores" there, which only exists with step 2).
- **BAP-381** `EventSteps` shows the four steps with step 1 current and no link on steps 2 to 4, since those screens do not exist yet.
- **BAP-382** The desktop grid is `xl:grid-cols-[minmax(0,1fr)_var(--column-cover)]` with the form card on the left and `CoverCard` on the right; below `xl` (the sidebar leaves the form column too narrow) the cover comes after the form card.
- **BAP-405** The title holds at most three lines (`line-clamp-3`), because an event name of 120 characters would push the form out of the first screen; the full name stays in the field and in the accessibility tree.
- **BAP-383** The form follows the order of `saveEventForm.fields`: name, description (`TextareaField`, 600), date, time and gates opening (optional, hint "Opcional"), venue, state and city, address, then "Abertura das vendas" with its explanation and the opening date and time.
- **BAP-384** Mockup 06 has a single "Cidade" field with "Porto Alegre · RS"; the screen has "Estado" (`Select` with the 27 states, option = name) next to "Cidade" (`ComboboxField`), because the API receives only `city_key`.
- **BAP-385** Changing the state clears the city and loads its first 20 cities; typing in the city searches by prefix after 300 ms (`page_size` 20); an answer that is not the latest search is discarded by a request counter (the gateway call takes no `AbortSignal`) and so is any answer after the route is left; the city is disabled while there is no state.
- **BAP-386** Typing in the city after one was chosen clears the choice (`city_key` empty) until another is selected; the blur of the city (touched) validates it like any other field.
- **BAP-387** The cover is a URL, not an upload (mockup 06 has "Trocar imagem" with file name and size): `CoverCard` shows a 4:5 `<img>` preview when the URL is valid, a dashed placeholder "A prévia aparece aqui" otherwise, and when the image fails to load goes back to the placeholder with the hint "Não foi possível carregar a imagem."; the "URL da capa" field belongs to the same `<form>`.
- **BAP-388** The cover `<img>` of `CoverCard` and the thumbnail of `EventRow` are plain elements (`@next/next/no-img-element` is turned off for both files in `eslint.config.mjs`), because the URL is arbitrary and `next/image` would need every host configured; both use `referrerPolicy="no-referrer"` and the `EventRow` one also `loading="lazy"` and `decoding="async"`.
- **BAP-389** Fields use `autoComplete="off"` (the data is the event's, not the user's), except the cover URL (`url`); dates and times are `numeric` with `inputMode="numeric"`, placeholders "DD/MM/AAAA" and "HH:MM".
- **BAP-390** The edit page loads the event (`role="status"` "Carregando" while it does), fills the form with `getSaveEventFormData`, selects the state and the city (item `{ value: city_key, label: name }`); a 404 `EVT00003` on the GET or on the PUT is a toast with the API message and `router.replace('/eventos')`.
- **BAP-391** Creating answers "Rascunho criado." and `router.replace('/eventos/{event_key}')`; saving answers "Rascunho salvo." and updates the title and the saved time; any other gateway error is only a toast and never marks a field (BAP-265).
- **BAP-392** Motion reuses the existing utilities only (field error fade-in, `motion-press`, `motion-menu-panel` in the city list, `motion-color`); the cover preview swap and the steps are not animated.
- **BAP-398** `ComboboxField` (on `@base-ui/react`) takes items `{ value, label }` and filters on the server (`filter={null}`: the items shown are exactly the ones passed in); its popup is `Combobox.Portal keepMounted` with `motion-menu-panel`, and a `role="status"` region that is always mounted announces "Carregando" or the empty message, so the announcement is read when the text changes.
- **BAP-399** The rule "A abertura das vendas deve estar no futuro." also applies when editing, as in the `event-service`, so a saved draft whose opening already passed must have it changed before saving.
- **BAP-400** The current step of `EventSteps` is coral, as in mockup 06, and its `sr-only` text adds "(atual)" on both the desktop and the mobile block (BAP-003).
- **BAP-401** A GET of the event that fails with anything but 404 is the API-message toast plus an `EmptyState` "Não foi possível carregar o evento." with "Tentar de novo" (BAP-397); a failure loading the states is the toast plus the hint "Não foi possível carregar os estados." and a "Tentar de novo" button beside the `Select`; the "Tentar de novo" of the event also reloads the states when they failed.
- **BAP-402** The cover preview URL goes through `new URL()` (http or https and a host with a dot) and is debounced by 400 ms in `CoverCard`, so typing does not fire one image request per key; the field value stays immediate.
- **BAP-403** `TextareaField` announces its limit with an `sr-only` "Limite de N caracteres." referenced by `aria-describedby` (the visual counter stays `aria-hidden`), and the "Continuar edição" button of `EventRow` adds the event name in an `sr-only` span.
