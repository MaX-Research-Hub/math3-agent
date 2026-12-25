-- The EPUB of an edition (mhb/edition.py), after mhb.lua: the formulas become the HTML of mhb/epubmath.py, in the
-- file $MHB_EPUB_MATH, and the places of the concepts in the other volumes, which are in the margin of the PDF, go.
local f = assert(io.open(os.getenv("MHB_EPUB_MATH"), "r"))
local map = pandoc.json.decode(f:read("a"), false)
f:close()

function Math(el)
  local tex = el.text:gsub("%s+", " "):gsub("^ ", ""):gsub(" $", "")
  local h = map[(el.mathtype == "DisplayMath" and "D" or "I") .. tex]
  if not h then
    io.stderr:write("[WARNING] formula with no HTML: " .. tex .. "\n")
    return nil
  end
  local out = pandoc.Inlines({})
  for _, b in ipairs(pandoc.read("<p>" .. h .. "</p>", "html").blocks) do out:extend(b.content) end
  return out
end

function Span(el)
  if el.classes:includes("homeref") then return {} end
end

-- a table of many columns is smaller, for the width of a phone (web/edition.css)
function Table(el)
  if #el.colspecs >= 5 then
    el.classes:insert(#el.colspecs >= 8 and "many" or "some")
    return el
  end
end
