# Roadmap

## Homepage visual alignment

- [x] Match homepage palette, cards and navigation to the welcome page without changing other screens
- [x] Verify light/dark appearance, phone/tablet/desktop layouts and existing homepage controls

## Clean minimal landing redesign

- [x] Simplify landing typography, colors and product presentation
- [x] Update sections and navigation while preserving authentication and legal links
- [x] Verify mobile, tablet, desktop, themes and navigation

## Premium landing page

- [x] Add public landing page with scoped branding and illustrative product previews
- [x] Connect existing login, signup, exploration and theme controls
- [x] Test navigation and layouts across phone, tablet and desktop
- [x] Write review-ready Privacy Policy, Terms, Guidelines and Contact pages
- [x] Connect footer and verify public pages, themes and phone layouts
- [ ] Official support/legal contact emails — waits on the user
- [ ] Legal approval, retention and deletion process — waits on owner review
- [x] Keep the public landing page at /welcome and the student feed at /

## Full responsive layout

- [x] Replace the mobile-only shared frame with adaptive navigation and wide desktop containers
- [x] Add responsive grids and flowing filters to the home feed, cards and events
- [x] Adapt posting, post details, chats, profile, archived Garba and moderation pages
- [x] Keep auth forms and dialogs usable from 320px through large monitors
- [x] Run tests and browser checks at phone, tablet, laptop and desktop sizes

## Auth flow repairs

- [x] Reject the known mistyped college email domain without changing accounts
- [x] Align sign-up and reset password rules; show safe inline errors
- [x] Remove reset-link timing race and recover from failed password updates
- [x] Run regression tests and browser auth-flow checks

## Selected security fixes

- [x] Restrict notification reads to active owners and moderation details to active administrators
- [x] Enforce the three-active-task limit when reopening or extending listings
- [x] Revoke private event-art downloads from restricted owners
- [x] Test and mark only the four requested findings fixed

- [x] Revoke withdrawn applicants' chat-detail access while preserving organiser access
- [x] Enforce active-account access for campus event reads
- [x] Hide handover codes from direct task reads and verify ordinary task reads remain available
- [x] Restrict classmates' profile and event registration reads to active campus accounts; preserve own-record access
- [x] Verify live directory access predicates for active, restricted, cross-campus and anonymous callers
- [x] Keep the excluded handover-code attempt-limit finding separate from actual fixes
- [x] Active-account protection on task chat and event conversation reads
- [x] Active-account protection on handover-code retrieval and task completion
- [x] Student profile edits cannot change ratings or rating counts
- [x] Validate post details and hide internal save errors
- [x] Regression tests and temporary inactive-account access checks

## Homepage sections update

- [x] Backend: Student Hustles category, post details, request/accept/withdraw rules, chat lock until accepted, request notifications
- [x] Garba Night ended: archived, new joins/requests blocked, existing matches & chats reachable from Chats
- [x] Posting form for all four sections with section-specific fields
- [x] Homepage: Campus Help, Find Your People carousel, Sports, Hangouts, Student Hustles, Events & Fests
- [x] Post page: interest requests, accept/decline, withdraw, report listing
- [x] Chat page locked until accepted; chats list shows requests and event connections
- [x] Tests: backend permission checks (rolled back), UI walkthrough on mobile and desktop
- [ ] College-year filter for Sports — waits on the user deciding whether to add a college year to profiles
