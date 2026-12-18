"""Regression-check selected live policies and grants without changing records."""
import json
import re
import sqlite3
import subprocess


def query(sql):
    return json.loads(subprocess.check_output(['lovable', 'supabase', 'query', sql], text=True))


policies = query("""
SELECT policyname, qual FROM pg_policies WHERE schemaname='public'
AND policyname IN ('chats_select_participants', 'events_select_visible')
""")
assert len(policies) == 2

with sqlite3.connect(':memory:') as db:
    for policy in policies:
        expression = policy['qual'].replace('auth.uid()', 'caller')
        expression = expression.replace('is_active_user()', 'active')
        expression = expression.replace('current_domain()', 'domain')
        expression = expression.replace("has_role(caller, 'admin'::app_role)", 'admin')
        expression = expression.replace('now()', '100')
        expression = re.sub(r'::(?:text|event_status)', '', expression)
        if policy['policyname'] == 'chats_select_participants':
            cases = [
                ('withdrawn applicant denied', 'applicant', 1, 'Withdrawn', False),
                ('organiser retains withdrawn record', 'poster', 1, 'Withdrawn', True),
                ('pending applicant allowed', 'applicant', 1, 'Pending', True),
                ('accepted applicant allowed', 'applicant', 1, 'Accepted', True),
                ('declined applicant allowed', 'applicant', 1, 'Declined', True),
                ('unrelated student denied', 'other', 1, 'Accepted', False),
                ('restricted organiser denied', 'poster', 0, 'Accepted', False),
                ('restricted applicant denied', 'applicant', 0, 'Pending', False),
                ('anonymous caller denied', None, 0, 'Pending', False),
            ]
            for name, caller, active, status, expected in cases:
                value = db.execute(f"SELECT {expression} FROM (SELECT ? AS caller, ? AS active, ? AS status, 'poster' AS poster_id, 'applicant' AS applicant_id)", (caller, active, status)).fetchone()[0]
                assert (value == 1) == expected, name
                print('PASS:', name)
        else:
            cases = [
                ('active campus student allowed', 1, 0, 'published', None, None, 'campus', True),
                ('restricted campus student denied', 0, 0, 'published', None, None, 'campus', False),
                ('restricted administrator denied', 0, 1, 'published', None, None, 'campus', False),
                ('active administrator retains drafts', 1, 1, 'draft', None, None, 'other', True),
                ('other campus denied', 1, 0, 'published', None, None, 'other', False),
                ('all-campus event allowed', 1, 0, 'published', None, None, None, True),
                ('scheduled event denied', 1, 0, 'published', 101, None, 'campus', False),
                ('expired event denied', 1, 0, 'published', None, 99, 'campus', False),
                ('archived event denied', 1, 0, 'archived', None, None, 'campus', False),
                ('anonymous event read denied', 0, 0, 'published', None, None, None, False),
            ]
            for name, active, admin, status, publish, expires, campus, expected in cases:
                value = db.execute(f"SELECT {expression} FROM (SELECT ? AS active, ? AS admin, ? AS status, ? AS publish_at, ? AS expires_at, ? AS campus_domain, 'campus' AS domain)", (active, admin, status, publish, expires, campus)).fetchone()[0]
                assert (value == 1) == expected, name
                print('PASS:', name)

columns = query("""
SELECT column_name, has_column_privilege('authenticated','public.tasks',column_name,'SELECT') AS student_read,
has_column_privilege('anon','public.tasks',column_name,'SELECT') AS anonymous_read
FROM information_schema.columns WHERE table_schema='public' AND table_name='tasks'
""")
assert columns
for column in columns:
    assert column['student_read'] == (column['column_name'] != 'handshake_pin'), column['column_name']
    assert not column['anonymous_read'], column['column_name']
print('PASS: direct handover-code reads denied; all ordinary task columns remain readable')

functions = query("""
SELECT proname, pg_get_functiondef(oid) AS definition FROM pg_proc
WHERE pronamespace='public'::regnamespace AND proname IN ('get_handshake_pin','complete_task','is_chat_member')
""")
assert len(functions) == 3
for function in functions:
    text = function['definition']
    assert 'is_active_user()' in text
    if function['proname'] == 'get_handshake_pin':
        assert 'poster_id=auth.uid()' in text
    elif function['proname'] == 'complete_task':
        assert 'helper_id IS DISTINCT FROM auth.uid()' in text
        assert 'handshake_pin IS DISTINCT FROM p_pin' in text
    else:
        assert "c.status <> 'Withdrawn'" in text
print('PASS: existing protected code retrieval, completion, and message access remain enforced')