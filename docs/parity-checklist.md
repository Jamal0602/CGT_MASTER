# Route parity checklist

Track existing `cubiz.space` routes as they are migrated to their standalone apps. Do not remove or redirect an old route until its content, behavior, permissions, and incoming links have a verified destination.

- [ ] `/` → `apps/hub` (`cubiz.space`): verify portal content, sector links, and Campus OS starter.
- [ ] `/auth` → `apps/auth` (`auth.cubiz.space`): verify sign-in, callbacks, session behavior, and recovery links.
- [ ] `/billme` → `apps/billme` (`billme.cubiz.space`): verify billing and inventory journeys.
- [ ] `/mpa` → `apps/mpa` (`mpa.cubiz.space`): verify project tracking and startup guidance.
- [ ] `/workshops` → CGT Education/Outreach destination: preserve workshop discovery and enrollment links.
- [ ] `/space-hover` → `apps/space-hover` (`spacehover.cubiz.space`): verify only approved public overview content is migrated.

For each route:

- [ ] Inventory current page states, forms, integrations, access control, and linked assets.
- [ ] Preserve page titles, metadata, accessibility, and relevant analytics.
- [ ] Add and verify redirects/canonical links; search the repo and public navigation for stale URLs.
- [ ] Test desktop/mobile flows and external authentication/payment callbacks.
- [ ] Verify the destination in production before retiring the legacy route.
