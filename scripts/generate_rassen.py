import json
import re
import unicodedata
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit
from urllib.request import urlopen


RAAD_URL = "https://www.houdenvanhonden.nl/hondenrassen/alle-rassen/"
CORPUS_URL = "https://raw.githubusercontent.com/dariusk/corpora/master/data/animals/dogs.json"
CROSSBREEDS = ["Labradoodle", "Goldendoodle", "Cockapoo", "Cavapoo", "Pomsky"]
NON_BREED_LINKS = {"alle rassen", "hondenrassen", "rasgroepen", "meer informatie", "lees meer"}


class RaadBreedParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.anchor = None
        self.anchors = []
        self.block_tag = None
        self.block_text = []
        self.blocks = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "a":
            self.anchor = {"href": attributes.get("href", ""), "text": []}
        elif tag in {"p", "li", "h2", "h3"} and self.block_tag is None:
            self.block_tag = tag
            self.block_text = []

    def handle_data(self, data):
        if self.anchor is not None:
            self.anchor["text"].append(data)
        if self.block_tag is not None:
            self.block_text.append(data)

    def handle_endtag(self, tag):
        if tag == "a" and self.anchor is not None:
            self.anchors.append((self.anchor["href"], " ".join(self.anchor["text"])))
            self.anchor = None
        if tag == self.block_tag and self.block_tag is not None:
            self.blocks.append(" ".join(self.block_text))
            self.block_tag = None
            self.block_text = []


def get_text(url):
    with urlopen(url, timeout=30) as response:
        return response.read().decode("utf-8", "replace")


def key(name):
    normalized = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode().lower()
    normalized = re.sub(r"[^a-z0-9]+", " ", normalized).strip()
    return re.sub(r" dog$", "", normalized)


def evenly_spaced(values, count):
    if count <= 0:
        return []
    if len(values) < count:
        raise ValueError("Er zijn niet genoeg aanvullende rasnamen.")
    if count == 1:
        return [values[len(values) // 2]]
    return [values[round(index * (len(values) - 1) / (count - 1))] for index in range(count)]


def clean_name(value):
    return re.sub(r"\s+", " ", value).strip(" \t\r\n•–—")


def valid_breed_name(name):
    normalized = name.casefold()
    return (
        3 <= len(name) <= 60
        and normalized not in NON_BREED_LINKS
        and not re.search(r"[.!?;:]$", name)
        and "\n" not in name
    )


def raad_breeds():
    parser = RaadBreedParser()
    parser.feed(get_text(RAAD_URL))
    names = []
    base_path = urlsplit(RAAD_URL).path.rstrip("/")
    for href, label in parser.anchors:
        path = urlsplit(urljoin(RAAD_URL, href)).path.rstrip("/")
        name = clean_name(label)
        if path.startswith("/hondenrassen/") and path != base_path and valid_breed_name(name):
            names.append(name)
    if len(names) < 300:
        names.extend(clean_name(block) for block in parser.blocks if valid_breed_name(clean_name(block)))
    unique = {}
    for name in names:
        unique.setdefault(key(name), name)
    result = sorted(unique.values(), key=key)
    if len(result) < 300:
        raise ValueError(f"De Raad van Beheer-lijst leverde maar {len(result)} rasnamen op.")
    return result


def main():
    official = raad_breeds()
    seen = {key(name) for name in official}

    with urlopen(CORPUS_URL, timeout=30) as response:
        corpus = json.load(response)["dogs"]
    pool = []
    for name in corpus:
        breed_key = key(name)
        if breed_key and breed_key not in seen and name not in CROSSBREEDS:
            seen.add(breed_key)
            pool.append(name)

    additional = evenly_spaced(sorted(pool, key=key), 440 - len(official) - len(CROSSBREEDS))
    breeds = ([{"naam": name, "categorie": "FCI"} for name in official]
              + [{"naam": name, "categorie": "Aanvullend"} for name in additional]
              + [{"naam": name, "categorie": "Kruising"} for name in CROSSBREEDS])
    breeds.sort(key=lambda breed: key(breed["naam"]))

    unique = {key(breed["naam"]) for breed in breeds}
    if len(breeds) != 440 or len(unique) != 440:
        raise ValueError(f"Verwacht 440 unieke rassen, kreeg {len(breeds)} items en {len(unique)} unieke namen.")

    output = {
        "bron": [
            "Raad van Beheer, alle FCI-rassen: https://www.houdenvanhonden.nl/hondenrassen/alle-rassen/",
            "Supplementaire namen: https://github.com/dariusk/corpora/blob/master/data/animals/dogs.json",
        ],
        "opmerking": "De Nederlandstalige FCI-lijst is aangevuld tot 440 opties; aanvullingen zijn een praktische selectie, geen volledige stamboomregistratie.",
        "rassen": breeds,
    }
    with open("rassen.json", "w", encoding="utf-8") as target:
        json.dump(output, target, ensure_ascii=False, indent=2)
        target.write("\n")
    print(f"Gegenereerd: {len(breeds)} unieke namen ({len(official)} FCI, {len(additional)} aanvullend, {len(CROSSBREEDS)} kruisingen).")


if __name__ == "__main__":
    main()