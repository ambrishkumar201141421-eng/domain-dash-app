"""Check the applied selected-fix migration's policy/count predicates in SQLite.
Run: python3 src/lib/selected-access-rules.check.py <applied migration path>
Live policy/function/trigger definitions must also be checked with the Cloud read tool.
No student records are changed by these regression checks.
"""
import re
import sqlite3
import sys
from pathlib import Path

sql = Path(sys.argv[1]).read_text()

def policy(name):
    match = re.search(r'ALTER POLICY ' + name + r'.*?USING \((.*?)\);', sql, re.S)
    assert match, name
    expression = match[1].split(' WITH CHECK ')[0]
    # PostgreSQL scalar subqueries call the trusted identity/status/role helpers.
    expression = expression.replace("(select public.has_role((select auth.uid()), 'admin'::public.app_role))", 'admin')
    expression = expression.replace('(select public.is_active_user())', 'active')
    expression = expression.replace('(select auth.uid()::text)', 'caller')
    return expression.replace('(select auth.uid())', 'caller')

with sqlite3.connect(':memory:') as db:
    notification = policy('notifications_select_own')
    for name, caller, active, expected in [
        ('active owner receives notifications', 'owner', 1, True),
        ('restricted owner cannot read notifications', 'owner', 0, False),
        ('unrelated active student denied', 'other', 1, False),
        ('anonymous caller denied', None, 0, False),
    ]:
        result = db.execute(f"SELECT {notification} FROM (SELECT 'owner' AS user_id, ? AS caller, ? AS active)", (caller, active)).fetchone()[0]
        assert (result == 1) == expected, name
        print('PASS:', name)
    moderation = policy('moderation_flags_select_own')
    for name, active, role, expected in [
        ('active administrator reads review details', 1, 1, True),
        ('ordinary owner cannot read review details', 1, 0, False),
        ('restricted administrator denied', 0, 1, False),
    ]:
        # has_role already rejects inactive accounts; this is its established contract.
        result = db.execute(f'SELECT {moderation} FROM (SELECT ? AS admin)', (active and role,)).fetchone()[0]
        assert (result == 1) == expected, name
        print('PASS:', name)
    artwork = policy('event_art_owner_read')
    for name, active, caller, role, bucket, expected in [
        ('active artwork owner allowed', 1, 'owner', 0, 'event-art', True),
        ('restricted artwork owner denied', 0, 'owner', 0, 'event-art', False),
        ('active administrator allowed', 1, 'other', 1, 'event-art', True),
        ('restricted administrator denied', 0, 'other', 0, 'event-art', False),
        ('unrelated student denied', 1, 'other', 0, 'event-art', False),
        ('other bucket unaffected', 1, 'owner', 1, 'avatars', False),
    ]:
        result = db.execute(f"SELECT {artwork} FROM (SELECT ? AS bucket_id, ? AS active, 'owner' AS owner_id, ? AS caller, ? AS admin)", (bucket, active, caller, active and role)).fetchone()[0]
        assert (result == 1) == expected, name
        print('PASS:', name)
    db.execute('CREATE TABLE tasks (id INTEGER, poster_id TEXT, status TEXT, expires_at INTEGER)')
    db.executemany('INSERT INTO tasks VALUES (?, ?, ?, ?)', [(1,'owner','Open',None),(2,'owner','Accepted',200),(3,'owner','Open',200),(4,'owner','Expired',90),(5,'other','Open',None)])
    count = re.search(r'SELECT count\(\*\) INTO active_count FROM public.tasks\s+WHERE (.*?);', sql, re.S)
    guard = re.search(r'IF (new.status .*?) THEN\s+RETURN new;', sql, re.S)
    threshold = re.search(r'IF active_count >= (\d+) THEN', sql)
    assert count and guard and threshold
    def translate(expression):
        return expression.replace('new.poster_id', ':poster').replace('new.id', ':id').replace('new.status', ':status').replace('new.expires_at', ':expiry').replace('now()', ':now')
    for name, row_id, status, expiry, expected in [
        ('fourth active insert rejected', 6, 'Open', None, False),
        ('reopening expired listing over limit rejected', 4, 'Open', 200, False),
        ('extending expired open listing over limit rejected', 6, 'Open', 200, False),
        ('editing existing active listing does not count itself twice', 1, 'Open', 200, True),
        ('cancellation remains allowed', 1, 'Cancelled', None, True),
        ('expired listing does not consume a slot', 6, 'Open', 90, True),
    ]:
        params = dict(poster='owner', id=row_id, status=status, expiry=expiry, now=100)
        skip = db.execute('SELECT ' + translate(guard[1]), params).fetchone()[0] == 1
        total = db.execute('SELECT count(*) FROM tasks WHERE ' + translate(count[1]), params).fetchone()[0]
        allowed = skip or total < int(threshold[1])
        assert allowed == expected, name
        print('PASS:', name)
    db.execute("UPDATE tasks SET status='Cancelled' WHERE id=3")
    params = dict(poster='owner',id=4,status='Open',expiry=200,now=100)
    total = db.execute('SELECT count(*) FROM tasks WHERE ' + translate(count[1]),params).fetchone()[0]
    assert total < int(threshold[1]), 'reopening below limit allowed'
    print('PASS: reopening below limit allowed')
assert 'BEFORE INSERT OR UPDATE OF status, expires_at, poster_id' in sql
assert 'pg_advisory_xact_lock(hashtextextended(new.poster_id::text, 0))' in sql
print('PASS: insert/reopen/expiry paths use the same serialized limit guard')
