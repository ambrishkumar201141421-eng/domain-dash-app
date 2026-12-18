import asyncio, json, re
from pathlib import Path
from playwright.async_api import async_playwright, expect
from lovable_playwright_defaults import signed_in_context

async def main():
    config = Path('/dev-server/.env').read_text()
    def setting(name):
        match = re.search(r'^' + name + r'=["\']?([^"\'\n]+)', config, re.M)
        assert match is not None
        return match.group(1)
    session = json.loads(Path('/root/.cache/lovable-auth/session.json').read_text())
    headers = {'apikey': setting('VITE_SUPABASE_PUBLISHABLE_KEY'), 'Authorization': 'Bearer ' + session['session']['access_token']}
    base = setting('VITE_SUPABASE_URL') + '/rest/v1'
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await signed_in_context(browser, viewport={'width':1280,'height':1800})
        page = await context.new_page()
        try:
            await page.goto('http://localhost:8080/', wait_until='domcontentloaded')
            await expect(page.get_by_role('heading', name='Campus check failed', exact=True)).to_be_visible()
            print('PASS: test account without active campus access cannot enter protected pages')
            async def rpc(name, data):
                return await context.request.post(base+'/rpc/'+name, headers=headers, data=data)
            active = await rpc('is_active_user', {})
            assert active.status == 200 and await active.json() is False
            for table in ['chats','messages','connection_messages']:
                r = await context.request.get(base+'/'+table+'?select=id', headers=headers)
                assert r.status == 200 and await r.json() == []
                print('PASS: inactive account receives no '+table)
            for name, args in [('get_handshake_pin',{'p_task_id':-1}), ('complete_task',{'p_task_id':-1,'p_pin':1234})]:
                r=await rpc(name,args)
                body=await r.json()
                assert r.status >= 400 and body.get('message')=='Your account is restricted'
                print('PASS: inactive account denied '+name)
            for name, args in [('is_chat_member',{'p_chat_id':-1}), ('is_connection_member',{'p_interest_id':-1})]:
                r=await rpc(name,args)
                assert r.status==200 and await r.json() is False
                print('PASS: inactive account rejected by '+name)
            for field,value in [('rating',5),('ratings_count',999)]:
                r=await context.request.patch(base+'/profiles?id=eq.'+session['user_id'], headers=headers, data={field:value})
                assert r.status==403
                print('PASS: direct '+field+' edits denied')
        except Exception:
            print(await page.locator('body').aria_snapshot())
            raise
        finally:
            await browser.close()

asyncio.run(main())
