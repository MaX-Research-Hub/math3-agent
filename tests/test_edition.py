"""The edition with its own look (mhb/edition.py) and the formulas of its EPUB (mhb/epubmath.py)."""

import os

from mhb import edition, epubmath

HERE = os.path.dirname(os.path.abspath(__file__))
YAML = os.path.join(HERE, "..", "interattivo", "stampa", "edizione.yaml")


def test_numbers_get_the_comma_in_text_and_in_math():
    assert edition.print_numbers("Costa 2.5 euro, cioè $x = 2.5$.") == "Costa 2,5 euro, cioè $x = 2{,}5$."
    assert edition.print_numbers("$4{,}000$ e $24{,}000$") == "$4000$ e $24\\,000$"


def test_coordinates_with_a_decimal_get_a_semicolon():
    assert edition.print_numbers("$(2.5, 3)$, (0, 6.4), $(2, 3)$") == "$(2{,}5;\\, 3)$, (0; 6,4), $(2, 3)$"


def test_numbers_stay_in_code_attributes_citations_and_addresses():
    for s in ("`v1.2`", "::: figure fig:a {fig=s14-a width=0.6}", "[@wu2020, 1.2]", "<https://a.org/1.2>"):
        assert edition.print_numbers(s) == s


def test_a_short_formula_is_text():
    nb = "\u00a0"
    assert epubmath.html_of("y = 2x") == f'<span class="mi">y</span>{nb}={nb}2<span class="mi">x</span>'
    assert epubmath.html_of("-3") == "−3"
    assert epubmath.html_of("(1, 3)") == f"(1,{nb}3)"
    assert epubmath.html_of(r"\tfrac{3}{2}") == '<span class="fr"><sup>3</sup>/<sub>2</sub></span>'
    assert epubmath.html_of("2{,}5") == "2,5"


def test_other_formulas_need_a_picture():
    for t in (r"\frac{y_2 - y_1}{x_2 - x_1}", r"\sqrt{2}", "x_1^2", r"\begin{cases}a\end{cases}"):
        assert epubmath.html_of(t) is None


def test_the_italian_edition_knows_its_figures():
    e = edition.load(YAML)
    assert "fn-plot" in e.live("S14")
    assert e.url("S14", "1", "fn-plot").endswith("funzioni-lineari/cap01.html#fig-fn-plot")
    assert e.url("S14", "", "x").endswith("inizio.html#fig-x")
    assert e.date("2026-12-01") == "Edizione del 1º dicembre 2026"
