from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse
import re

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]


class SiteHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, _format, *_args):
        pass


def advance(page):
    page.locator('[data-action="onboarding-next"]').click()


def choose_age(page, years, months):
    page.locator('[data-action="birth-mode"][data-mode="estimate"]').click()
    page.locator('#draft-estimated-years').select_option(str(years))
    page.locator('#draft-estimated-months').select_option(str(months))


def choose_breed(page, breed, size=None):
    if breed == 'Gemengd ras':
        page.locator('[data-action="pick-breed"][data-breed="Gemengd ras"]').click()
    else:
        search = page.locator('#breed-search')
        search.fill(breed)
        page.locator(f'[data-action="pick-breed"][data-breed="{breed}"]').click()
        selected = page.locator('#breed-results [role="option"]').first
        assert selected.get_attribute('data-breed') == breed
        assert selected.get_attribute('aria-selected') == 'true'
        assert selected.locator('small').last.inner_text() == 'Gekozen'
    if size:
        page.locator(f'[data-action="set-size"][data-size="{size}"]').click()
    advance(page)


def choose_tricks(page, *trick_ids):
    for trick_id in trick_ids:
        checkbox = page.locator(f'[data-action="select-trick"][value="{trick_id}"]')
        assert not checkbox.is_disabled(), f'{trick_id} is unexpectedly blocked'
        checkbox.check()
    advance(page)


def add_dog(page, name, gender, years, months, breed, size, trick_ids):
    advance(page)  # welcome
    page.locator('#draft-name').fill(name)
    advance(page)
    page.locator(f'[data-action="set-gender"][data-gender="{gender}"]').click()
    advance(page)
    choose_age(page, years, months)
    advance(page)  # age
    choose_breed(page, breed, size)
    choose_tricks(page, *trick_ids)


def main():
    server = ThreadingHTTPServer(('127.0.0.1', 0), SiteHandler)
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base_url = f'http://127.0.0.1:{server.server_port}'
    outside_requests = []
    page_errors = []
    dialogs = []

    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(headless=True)
            context = browser.new_context(viewport={'width': 390, 'height': 844})
            page = context.new_page()
            page.on('request', lambda request: outside_requests.append(request.url)
                    if urlparse(request.url).netloc not in {f'127.0.0.1:{server.server_port}', ''} else None)
            page.on('pageerror', lambda error: page_errors.append(str(error)))
            page.on('dialog', lambda dialog: (dialogs.append(dialog.message), dialog.accept()))

            page.goto(base_url, wait_until='networkidle')
            assert page.title().startswith('hondentrucs.nl')
            assert page.locator('#hero-title').inner_text() == 'Leer je hond trucs, stap voor stap.'
            assert page.locator('a[href="./training.html"]').count() > 0
            assert page.locator('[data-dog-cta-label]').all_inner_texts() == ['Stel je hond voor', 'Stel je hond voor']
            hero_image = page.locator('.landing-hero-image')
            assert hero_image.evaluate('(image) => image.complete && image.naturalWidth > 0')
            lazy_images = page.locator('img[loading="lazy"]')
            assert lazy_images.count() == 3
            for index in range(lazy_images.count()):
                image = lazy_images.nth(index)
                image.scroll_into_view_if_needed()
                page.wait_for_function('(image) => image.complete && image.naturalWidth > 0', arg=image.element_handle())
            image_ratios = page.locator('.landing-main img').evaluate_all(
                '(images) => images.map((image) => ({display: image.getBoundingClientRect().width / image.getBoundingClientRect().height, source: image.naturalWidth / image.naturalHeight}))'
            )
            assert all(abs(image['display'] - image['source']) < 0.1 for image in image_ratios), image_ratios
            assert not outside_requests, f'Unexpected external requests on homepage: {outside_requests}'

            page.goto(f'{base_url}/training.html', wait_until='networkidle')
            assert page.locator('.step-meta').inner_text().startswith('Stap 1 van 6')

            # Mila: four-month-old mixed small dog; test chains, puppy blocks and persistence.
            advance(page)
            page.locator('#draft-name').fill('Mila QA')
            advance(page)
            page.locator('[data-action="set-gender"][data-gender="female"]').click()
            advance(page)
            choose_age(page, 0, 4)
            advance(page)
            choose_breed(page, 'Gemengd ras', 'small')
            expected_tricks = [
                'Naam en aandacht', 'Zit', 'Af', 'Blijf', 'Hier', 'Neus tegen hand', 'Poot geven',
                'Draai', 'Tussen je benen', 'High five', 'Slalom door je benen', 'Poten op een verhoging',
                'Ga naar je mat', 'Doelschijfje aanraken', 'Speelgoed vasthouden', 'Los', 'Buigen',
                'Achteruit lopen', 'Kiekeboe (kin op je hand)', 'Deur dicht doen', 'Apporteren',
                'Opruimen in de mand', 'Rol om', 'Door een hoepel', 'Op je rug zitten',
            ]
            picker_tricks = page.locator('label.trick-choice:has([data-action="select-trick"]) strong').all_inner_texts()
            assert picker_tricks == [f'{number:02} · {name}' for number, name in enumerate(expected_tricks, 1)]
            assert page.locator('.trick-level').all_inner_texts() == ['Niveau 1', 'Niveau 2', 'Niveau 3']
            hoop = page.locator('[data-action="select-trick"][value="door-een-hoepel"]')
            back = page.locator('[data-action="select-trick"][value="op-je-rug-zitten"]')
            assert not hoop.is_disabled() and back.is_disabled()
            hoop.check()
            assert page.get_by_role('heading', name='Welke voorkennis heeft Mila QA al?').count() == 1
            auto_known = page.locator('#prerequisite-knowledge [data-action="onboarding-known"][data-id="neus-tegen-hand"]')
            assert auto_known.count() == 1
            auto_known.check()
            choose_tricks(page, 'deur-dicht-doen', 'door-een-hoepel', 'speelgoed-vasthouden')
            assert page.get_by_text('Mila QA', exact=False).count() > 0

            page.goto(base_url, wait_until='networkidle')
            assert page.locator('[data-dog-cta-label]').all_inner_texts() == ['Verder met Mila QA', 'Verder met Mila QA']
            page.locator('[data-dog-cta]').first.click()
            assert page.locator('.page h1').inner_text() == 'Hoi Mila QA en baasje.'
            page.locator('.topbar .brand').click()
            assert page.locator('#hero-title').inner_text() == 'Leer je hond trucs, stap voor stap.'
            page.locator('[data-dog-cta]').first.click()
            assert page.locator('.page h1').inner_text() == 'Hoi Mila QA en baasje.'
            add_dog_button = page.locator('.topbar [data-action="add-dog"]')
            assert add_dog_button.inner_text() == 'Hond +'
            assert add_dog_button.is_visible()
            assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
            add_dog_button.click()
            assert page.locator('.step-meta').inner_text().startswith('Stap 1 van 6')
            page.locator('[data-action="cancel-onboarding"]').click()
            assert page.locator('#dog-switcher option').all_text_contents() == ['Mila QA']
            assert page.locator('.page h1').inner_text() == 'Hoi Mila QA en baasje.'

            page.locator('.bottom-nav [data-view="plan"]').click()
            assert page.locator('[data-action="mark-known"][data-id="neus-tegen-hand"]').is_checked()
            known_row = page.locator('.plan-row[data-trick-id="neus-tegen-hand"]')
            assert 'completed' in known_row.get_attribute('class')
            assert page.evaluate("getComputedStyle(document.querySelector('.plan-row[data-trick-id=\\\"neus-tegen-hand\\\"] [data-action=\\\"mark-known\\\"]')).accentColor") == 'rgb(64, 80, 61)'
            plan_text = page.locator('.plan-list').inner_text()
            learning_order = ['Neus tegen hand', 'Doelschijfje aanraken', 'Speelgoed vasthouden', 'Deur dicht doen']
            learning_positions = [plan_text.index(name) for name in learning_order]
            assert learning_positions == sorted(learning_positions), 'Tricks are not shown in chronological learning order'
            expected_plan_numbers = {
                'neus-tegen-hand': '06', 'doelschijfje-aanraken': '14', 'speelgoed-vasthouden': '15',
                'deur-dicht-doen': '20', 'door-een-hoepel': '24',
            }
            for trick_id, number in expected_plan_numbers.items():
                row = page.locator(f'.plan-row[data-trick-id="{trick_id}"]')
                assert row.locator('.plan-number').inner_text() == number
            page.locator('.bottom-nav [data-view="dashboard"]').click()
            assert page.locator('.next-card h2').inner_text() == 'Doelschijfje aanraken'
            page.locator('[data-action="open-next"]').click()
            assert page.locator('.page h1').inner_text() == 'Doelschijfje aanraken'
            gelukt_button = page.locator('[data-action="complete-trick"][data-id="doelschijfje-aanraken"]')
            assert 'Gelukt' in gelukt_button.inner_text()
            gelukt_button.click()
            assert page.locator('.page h1').inner_text() == 'Speelgoed vasthouden'
            page.locator('.bottom-nav [data-view="dashboard"]').click()
            assert 'dichtstbijzijnde illustratietype' in page.locator('.page').inner_text()
            page.locator('.bottom-nav [data-view="plan"]').click()

            page.locator('[data-action="open-trick"][data-id="door-een-hoepel"]').click()
            hoop_text = page.locator('.page').inner_text()
            assert 'TRUC 24 · NIVEAU 3' in hoop_text
            assert 'hoepel-lift is geblokkeerd' in hoop_text
            assert 'hooguit polshoogte' not in page.locator('.detail-list').inner_text()
            page.locator('[data-action="back-to-plan"]').click()
            page.locator('[data-action="open-trick"][data-id="neus-tegen-hand"]').first.click()
            assert page.locator('[data-action="complete-trick"][data-id="neus-tegen-hand"]').get_attribute('aria-pressed') == 'true'
            page.locator('[data-action="clicker-toggle"]').uncheck()
            page.locator('[data-action="clicker"]').click()
            assert page.locator('.clicker-count').inner_text() == '1'
            page.reload(wait_until='networkidle')
            assert page.locator('.clicker-count').inner_text() == '1'
            assert not page.locator('[data-action="clicker-toggle"]').is_checked()
            page.locator('.bottom-nav [data-view="plan"]').click()
            assert page.locator('[data-action="mark-known"][data-id="neus-tegen-hand"]').is_checked()

            # The six training reminders render in order.
            page.locator('.bottom-nav [data-view="guide"]').click()
            assert page.locator('.plan-list .plan-row').count() == 6

            # Labradoodle is labeled as a cross and never presented as a precise illustration.
            page.locator('.bottom-nav [data-view="profile"]').click()
            page.locator('#profile-breed').select_option('Labradoodle')
            page.locator('[data-action="save-profile"]').click()
            assert 'dichtstbijzijnde illustratietype' in page.locator('.profile-summary').inner_text()
            page.locator('#profile-breed').select_option('Gemengd ras')
            page.locator('[data-action="save-profile"]').click()

            # Aussie: three-year-old male, breed colors, male grammar and hidden full-on step.
            page.locator('.page [data-action="add-dog"]').click()
            add_dog(page, 'Aussie QA', 'male', 3, 0, 'Australian Shepherd', 'medium', ('op-je-rug-zitten', 'rol-om'))
            page.locator('.bottom-nav [data-view="plan"]').click()
            page.locator('[data-action="open-trick"][data-id="op-je-rug-zitten"]').click()
            rug_text = page.locator('.page').inner_text()
            assert 'alleen beschikbaar voor een volwassen kleine hond' in rug_text
            assert 'Alleen na akkoord van de dierenarts' not in page.locator('.detail-list').inner_text()
            page.locator('[data-action="back-to-plan"]').click()
            page.locator('[data-action="open-trick"][data-id="rol-om"]').click()
            assert re.search(r'\b(hij|hem|zijn)\b', page.locator('.page').inner_text(), re.I)
            page.locator('.bottom-nav [data-view="profile"]').click()
            coat_text = page.locator('.coat-swatches').inner_text()
            for coat in ('Red-Tri', 'Black-Tri', 'Blue-Merle', 'Red-Merle'):
                assert coat in coat_text

            # Duke: very large senior, windhound illustration and advice on four tricks.
            page.locator('.page [data-action="add-dog"]').click()
            add_dog(page, 'Duke QA', 'male', 6, 0, 'Duitse Dog, blauw', 'veryLarge', (
                'door-een-hoepel', 'poten-op-een-verhoging', 'rol-om', 'op-je-rug-zitten',
            ))
            assert 'Senioradvies' in page.locator('.page').inner_text()
            page.locator('.bottom-nav [data-view="profile"]').click()
            assert 'Windhond' in page.locator('.avatar text').text_content()
            page.locator('.bottom-nav [data-view="plan"]').click()
            for trick_id in ('door-een-hoepel', 'poten-op-een-verhoging', 'rol-om', 'op-je-rug-zitten'):
                page.locator(f'[data-action="open-trick"][data-id="{trick_id}"]').first.click()
                assert 'Senioradvies' in page.locator('.page').inner_text(), trick_id
                page.locator('[data-action="back-to-plan"]').click()

            # A consenting adult small dog alone gets the source's full-on exception.
            page.locator('.bottom-nav [data-view="profile"]').click()
            page.locator('.page [data-action="add-dog"]').click()
            add_dog(page, 'Tess QA', 'female', 4, 0, 'Chihuahua, korthaar', 'small', ('op-je-rug-zitten',))
            page.locator('.bottom-nav [data-view="plan"]').click()
            page.locator('[data-action="open-trick"][data-id="op-je-rug-zitten"]').click()
            assert 'Alleen na akkoord van de dierenarts' not in page.locator('.detail-list').inner_text()
            page.locator('[data-action="vet-approval"]').check()
            assert 'Alleen na akkoord van de dierenarts' in page.locator('.detail-list').inner_text()
            page.locator('[data-action="back-to-plan"]').click()
            page.locator('.plan-row[data-trick-id="neus-tegen-hand"] > div > [data-action="open-trick"]').click()
            page.locator('[data-action="complete-trick"][data-id="neus-tegen-hand"]').click()
            assert page.locator('.page h1').inner_text() == 'Poten op een verhoging'
            assert not dialogs
            page.locator('[data-action="complete-trick"][data-id="poten-op-een-verhoging"]').click()
            assert page.locator('.page h1').inner_text() == 'Op je rug zitten'
            assert not dialogs
            page.locator('[data-action="complete-trick"][data-id="op-je-rug-zitten"]').click()
            assert page.locator('.page h1').inner_text() == 'Het leerplan van Tess QA'
            assert dialogs == ['Van harte gefeliciteerd, jullie hebben het leerplan voltooid!']

            # Invalid and future dates are rejected before profile creation.
            page.locator('.bottom-nav [data-view="profile"]').click()
            page.locator('.page [data-action="add-dog"]').click()
            advance(page)
            page.locator('#draft-name').fill('Date QA')
            advance(page)
            page.locator('[data-action="set-gender"][data-gender="male"]').click()
            advance(page)
            page.locator('#draft-day').select_option('31')
            page.locator('#draft-month').select_option('2')
            page.locator('#draft-year').select_option('2025')
            advance(page)
            assert 'Controleer de datum' in page.locator('#step-error').inner_text()
            tomorrow = page.evaluate('''() => { const date = new Date(); date.setDate(date.getDate() + 1); return {day: String(date.getDate()), month: String(date.getMonth() + 1), year: String(date.getFullYear())}; }''')
            page.locator('#draft-day').select_option(tomorrow['day'])
            page.locator('#draft-month').select_option(tomorrow['month'])
            page.locator('#draft-year').select_option(tomorrow['year'])
            advance(page)
            assert 'Controleer de datum' in page.locator('#step-error').inner_text()
            page.locator('[data-action="cancel-onboarding"]').click()

            # Confirm every profile and test record is removed from this ephemeral context.
            page.locator('.bottom-nav [data-view="profile"]').click()
            page.locator('[data-action="clear-data"]').click()
            assert page.evaluate('Object.keys(localStorage).length') == 0
            assert page.locator('.step-meta').inner_text().startswith('Stap 1 van 6')
            assert not outside_requests, f'Unexpected external requests: {outside_requests}'
            assert not page_errors, f'Browser errors: {page_errors}'

            context.close()
            browser.close()
    finally:
        server.shutdown()
        thread.join(timeout=3)

    print('Browser QA geslaagd: Mila, Aussie, Duke, dierenartsakkoord, datumvalidatie, localStorage-wissen en geen externe requests.')


if __name__ == '__main__':
    main()