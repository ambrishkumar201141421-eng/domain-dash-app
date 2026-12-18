"""Regression-check the live directory policies without changing student data."""
import json
import sqlite3
import subprocess

query = """
SELECT tablename, policyname, qual FROM pg_policies
WHERE schemaname = 'public'
AND policyname IN ('profiles_select_same_campus', 'participants_select_campus')
"""
policies = json.loads(subprocess.check_output(
    ['lovable', 'supabase', 'query', query], text=True,
))
assert len(policies) == 2, 'Both live directory policies must exist'

cases = [
    ('active same-campus student', 'other', 'caller', 1, 'campus', 'campus', True),
    ('restricted same-campus student', 'other', 'caller', 0, 'campus', 'campus', False),
    ('active different-campus student', 'other', 'caller', 1, 'other-campus', 'campus', False),
    ('restricted owner', 'caller', 'caller', 0, 'campus', 'campus', True),
    ('anonymous visitor', 'other', None, 0, 'campus', None, False),
]
with sqlite3.connect(':memory:') as db:
    for policy in policies:
        owner_column = 'id' if policy['tablename'] == 'profiles' else 'user_id'
        expression = policy['qual'].replace('auth.uid()', 'caller')
        expression = expression.replace('is_active_user()', 'active')
        expression = expression.replace('current_domain()', 'caller_domain')
        for name, owner, caller, active, domain, caller_domain, expected in cases:
            result = db.execute(
                f'SELECT ({expression}) FROM (SELECT ? AS {owner_column}, '
                '? AS caller, ? AS active, ? AS college_domain, ? AS caller_domain)',
                (owner, caller, active, domain, caller_domain),
            ).fetchone()[0]
            assert (result == 1) == expected, f"{policy['tablename']}: {name}"
            print(f"PASS: {policy['tablename']} — {name}")