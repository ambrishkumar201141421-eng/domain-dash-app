<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Campus task notifications are fanned out by a database trigger on task insert (not app code), so the backend stays the source of truth.
- Theme is a class on <html> set by an inline head script from localStorage, mirrored to profiles.theme_pref, so there is no flash and it follows the user across devices.
- Profile pictures live in the private `avatars` bucket under `<user_id>/`; `profiles.avatar_url` stores the bucket path and every avatar renders through `UserAvatar`. Private avatar and event-art images use authenticated downloads and document-local blob URLs, not signed bearer links, so storage checks apply on every download.
- All homepage sections share the `tasks` table, split by `category` (Hustle = Campus Help, Playground = Sports, Lounge = Hangouts, Gigs = Student Hustles), so there is one task, reputation and moderation system.
- Request-based posts (every category except Hustle) go through `request_to_join` / `respond_to_request` / `withdraw_request` RPCs on `chats`; `can_message_chat` keeps messaging locked until a request is Accepted, and `is_chat_member` blocks withdrawn applicants from reading old messages, so chat gating lives in the database, not the UI.
- Ended events are archived (not deleted) and restrictive policies block new participants/interests on non-live events, so past matches and messages survive.
- Approved student email domains are `public.is_college_domain()` (regex for .edu/.ac.xx plus an explicit extra list); `current_domain()` and `ensure_profile` derive campus from the confirmed auth email, direct profile inserts are disabled, and `EXTRA_COLLEGE_DOMAINS` in src/lib/campus.ts mirrors the extra list for form hints.
- Task completion is possible only through `complete_task`; the task update policy rejects direct Completed states and timestamps, while `accept_applicant` generates handover PINs with pgcrypto.
- `has_role` exposes only the caller's roles unless the caller is an admin, and `review_flag` requires an active admin so suspended staff cannot moderate accounts.

- The public landing page uses scoped semantic tokens, so marketing branding does not recolor authenticated screens. Keep public landing content outside the authentication gate and preserve the existing feed URL until an address change is approved.
