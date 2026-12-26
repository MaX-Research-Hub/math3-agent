"""The edition with its own look (mhb/edition.py) and the formulas of its EPUB (mhb/epubmath.py)."""

import os
import re
from types import SimpleNamespace

import pytest

from mhb import collection, edition, epubmath

HERE = os.path.dirname(os.path.abspath(__file__))
YAML = os.path.join(HERE, "..", "interattivo", "stampa", "edizione.yaml")


def test_numbers_get_the_comma_in_text_and_in_math():
    assert edition.print_numbers("Costa 2.5 euro, cioè $x = 2.5$.") == "Costa 2,5 euro, cioè $x = 2{,}5$."
    assert edition.print_numbers("$4{,}000$ e $24{,}000$") == "$4000$ e $24\\,000$"
    assert edition.print_numbers("Come 25.000 e 3.040.500, non 2.375.") == "Come 25.000 e 3.040.500, non 2,375."


def test_the_numbers_of_sections_and_theorems_keep_the_point():
    t = "Sezioni 4.7, 5.1-5.3 e 10.6, Sezioni da 6.1 a 6.3 e da 8.4 a 8.6, il Teorema 8.4 e la 4.5.2 costano 2.5 euro."
    assert edition.print_numbers(t) == t.replace("2.5", "2,5")


def test_coordinates_with_a_decimal_get_a_semicolon():
    assert edition.print_numbers("$(2.5, 3)$, (0, 6.4), $(2, 3)$") == "$(2{,}5;\\, 3)$, (0; 6,4), $(2, 3)$"


def test_numbers_stay_in_code_attributes_citations_and_addresses():
    for s in ("`v1.2`", "``` ``a.1.2 ```", "Lean 4.36.0", "Go 1.26", "Teorema III.9.9",
              "::: figure fig:a {fig=s14-a width=0.6}", "[@wu2020, 1.2]", "<https://a.org/1.2>"):
        assert edition.print_numbers(s) == s


def test_a_short_formula_is_text():
    nb = "\u00a0"
    assert epubmath.html_of("y = 2x") == f'<span class="mi">y</span>{nb}={nb}2<span class="mi">x</span>'
    assert epubmath.html_of("-3") == "−3"
    assert epubmath.html_of("(1, 3)") == f"(1,{nb}3)"
    assert epubmath.html_of(r"\tfrac{3}{2}") == '<span class="fr"><sup>3</sup>/<sub>2</sub></span>'
    assert epubmath.html_of("2{,}5") == "2,5"


def test_functions_stand_apart_from_their_argument():
    def text(t):
        return re.sub("<[^>]*>", "", epubmath.html_of(t)).replace("\u00a0", " ")
    assert text(r"\sin^2 x + \cos^2 x = 1") == "sin2 x + cos2 x = 1"
    assert text(r"2\pi\sin(\arcsin x)") == "2π sin(arcsin x)"


def test_other_formulas_need_a_picture():
    for t in (r"\frac{y_2 - y_1}{x_2 - x_1}", r"\sqrt{2}", "x_1^2", r"\begin{cases}a\end{cases}"):
        assert epubmath.html_of(t) is None


def test_the_formulas_of_the_epub_have_the_repairs_of_the_pdf(tmp_path):
    with pytest.raises(RuntimeError):     # `false` in place of XeTeX: only the source of the formulas counts here
        epubmath.write(r"$\mathsf{Vect}_\mathbb{Q} \to \frac{1}{2}$", str(tmp_path), "", lambda f: ["false"])
    assert r"\mathsf{Vect}_{\mathbb{Q}}" in (tmp_path / "formule.tex").read_text()


def test_the_italian_edition_knows_its_figures():
    e = edition.load(YAML)
    assert "fn-plot" in e.live("S14")
    assert e.url("S14", "1", "fn-plot").endswith("funzioni-lineari/cap01.html#fig-fn-plot")
    assert e.url("S14", "", "x").endswith("inizio.html#fig-x")
    assert e.date("2026-12-01") == "Edizione del 1º dicembre 2026"


def test_a_figure_that_only_the_site_has_follows_its_statement():
    e = edition.load(YAML)
    f = SimpleNamespace(body="::: example ex:wav-tone (La)\nUn suono.\n:::\n\nPoi.")
    edition._add_figures(e, "S19", f, "7", e.book("S19")["dopo"])
    lines = f.body.split("\n")
    assert lines[2] == ":::" and lines[-1] == "Poi."
    assert lines[4].startswith("[Ascolta il la") and lines[4].endswith("trigonometria/cap07.html#w-wav-suono){.extra}")


def test_the_comments_of_the_programs_are_translated():
    body = "a // b\n\n```go\nx := 1 // b\ny := 2 // c\n```\n"
    assert edition.comments(body, {"b": "B"}) == "a // b\n\n```go\nx := 1 // B\ny := 2 // c\n```\n"


def test_the_chapters_of_a_collection_from_several_volumes_get_new_numbers():
    new = {("N1", 17): 1, ("N4", 1): 2}
    t = "Nel Capitolo 17, nei Capitoli 7 e 17 e nel Capitolo 2 di F1."
    assert collection.chapters(t, "N1", new) == "Nel Capitolo 1, nei Capitoli 7 e 17 di N1 e nel Capitolo 2 di F1."
    assert collection.chapters(t, "N1", {}) == t
