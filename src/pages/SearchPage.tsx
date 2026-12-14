import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AssumedBadge, AvailabilityBadge } from "../components/Badges";
import {
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  FilterIcon,
  InfoIcon,
  PlusIcon,
  SearchIcon,
} from "../components/Icons";
import { Breadcrumbs } from "../components/Breadcrumbs";
import {
  availabilityLabels,
  categories,
  families,
  partCategories,
  products,
  searchParts,
  type SearchResult,
} from "../data/catalog";
import { usePageTitle } from "../hooks/usePageTitle";
import { useAppState } from "../state/AppState";
import { formatPrice } from "../utils/format";

const PAGE_SIZE = 24;

export function SearchPage() {
  usePageTitle("Part search");
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const family = params.get("family") ?? "";
  const instrument = params.get("instrument") ?? "";
  const partCategory = params.get("partCategory") ?? "";
  const availability = params.get("availability") ?? "";
  const sort = params.get("sort") ?? "relevance";

  const [input, setInput] = useState(query);
  const [visible, setVisible] = useState(PAGE_SIZE);

  const paramString = params.toString();

  useEffect(() => setInput(query), [query]);
  useEffect(() => setVisible(PAGE_SIZE), [paramString]);

  const filters = { query, category, family, instrument, availability, partCategory };
  const results = useMemo(() => searchParts(filters), [query, category, family, instrument, availability, partCategory]);

  const sortedResults = useMemo(() => {
    const copy = [...results];
    if (sort === "part-number") {
      copy.sort((a, b) => a.part.partNumber.localeCompare(b.part.partNumber));
    } else if (sort === "name") {
      copy.sort((a, b) => a.part.name.localeCompare(b.part.name));
    } else if (sort === "price-low") {
      copy.sort((a, b) => a.part.price - b.part.price);
    } else if (sort === "price-high") {
      copy.sort((a, b) => b.part.price - a.part.price);
    }
    return copy;
  }, [results, sort]);

  const familyOptions = families.filter((item) => !category || item.categoryId === category);
  const instrumentOptions = products.filter(
    (product) =>
      (!family || product.familyId === family) &&
      (!category || families.find((item) => item.id === product.familyId)?.categoryId === category),
  );

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key === "category") {
      next.delete("family");
      next.delete("instrument");
    }
    if (key === "family") {
      next.delete("instrument");
    }
    setParams(next);
  }

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    updateParam("q", input.trim());
  }

  function clearFilters() {
    const next = new URLSearchParams();
    if (query) next.set("q", query);
    setParams(next);
  }

  function resetSearch() {
    setInput("");
    setParams(new URLSearchParams());
  }

  const hasFilters = Boolean(category || family || instrument || partCategory || availability);
  const activeChips = [
    category && {
      key: "category",
      label: categories.find((item) => item.id === category)?.name ?? category,
    },
    family && {
      key: "family",
      label: families.find((item) => item.id === family)?.shortName ?? family,
    },
    instrument && {
      key: "instrument",
      label: products.find((item) => item.id === instrument)?.shortName ?? instrument,
    },
    partCategory && { key: "partCategory", label: partCategory },
    availability && {
      key: "availability",
      label: availabilityLabels[availability as keyof typeof availabilityLabels] ?? availability,
    },
  ].filter((chip): chip is { key: string; label: string } => Boolean(chip));

  return (
    <div className="page search-page">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: "首页", to: "/" },
            { label: "Waters 重建档案", to: "/catalog" },
            { label: "零件搜索" },
          ]}
        />

        <div className="search-heading">
          <div>
            <span className="eyebrow">Part search &amp; filters</span>
            <h1>Find a spare part across the catalogue</h1>
            <p>
              Search by part number, part name, assembly, or instrument. Combine filters to narrow the
              reconstructed catalogue.
            </p>
          </div>
          <div className="search-heading-count">
            <strong>{results.length}</strong>
            <span>parts match</span>
          </div>
        </div>

        <form className="page-search-form" onSubmit={submitSearch} role="search">
          <SearchIcon />
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Part number, description, assembly, or instrument"
            aria-label="Search parts"
          />
          {input && (
            <button
              type="button"
              className="clear-search"
              onClick={() => {
                setInput("");
                updateParam("q", "");
              }}
              aria-label="Clear search"
            >
              <CloseIcon />
            </button>
          )}
          <button type="submit" className="button button-primary">
            Search
          </button>
        </form>

        <div className="search-layout">
          <aside className="filter-panel" aria-label="Filters">
            <div className="filter-head">
              <span>
                <FilterIcon /> Filters
              </span>
              {hasFilters && (
                <button type="button" className="text-button" onClick={clearFilters}>
                  Clear all
                </button>
              )}
            </div>

            <label className="filter-field">
              <span>System category</span>
              <select value={category} onChange={(event) => updateParam("category", event.target.value)}>
                <option value="">All categories</option>
                {categories.map((item) => (
                  <option value={item.id} key={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-field">
              <span>Instrument family</span>
              <select value={family} onChange={(event) => updateParam("family", event.target.value)}>
                <option value="">All families</option>
                {familyOptions.map((item) => (
                  <option value={item.id} key={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-field">
              <span>Specific instrument</span>
              <select
                value={instrument}
                onChange={(event) => updateParam("instrument", event.target.value)}
              >
                <option value="">All instruments</option>
                {instrumentOptions.map((item) => (
                  <option value={item.id} key={item.id}>
                    {item.shortName}
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-field">
              <span>Component type</span>
              <select
                value={partCategory}
                onChange={(event) => updateParam("partCategory", event.target.value)}
              >
                <option value="">All component types</option>
                {partCategories.map((item) => (
                  <option value={item} key={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-field">
              <span>Availability</span>
              <select
                value={availability}
                onChange={(event) => updateParam("availability", event.target.value)}
              >
                <option value="">Any availability</option>
                {Object.entries(availabilityLabels).map(([value, label]) => (
                  <option value={value} key={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>

            <div className="filter-note">
              <InfoIcon />
              <p>
                Availability and pricing are demonstration placeholders. Parts marked{" "}
                <AssumedBadge /> use placeholder part numbers or inferred fit.
              </p>
            </div>
          </aside>

          <section className="results-panel">
            <div className="results-toolbar">
              <div className="active-chips">
                {activeChips.map((chip) => (
                  <button
                    type="button"
                    key={chip.key}
                    onClick={() => updateParam(chip.key, "")}
                    className="filter-chip"
                  >
                    {chip.label} <CloseIcon />
                  </button>
                ))}
                {!hasFilters && !query && <span className="results-hint">Showing all parts</span>}
                {query && <span className="results-hint">Results for “{query}”</span>}
              </div>
              <label className="sort-field">
                <span>Sort</span>
                <select value={sort} onChange={(event) => updateParam("sort", event.target.value)}>
                  <option value="relevance">Relevance</option>
                  <option value="part-number">Part number</option>
                  <option value="name">Part name</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                </select>
              </label>
            </div>

            {sortedResults.length === 0 ? (
              <div className="search-empty">
                <span className="empty-icon">
                  <SearchIcon />
                </span>
                <h2>No parts match this search</h2>
                <p>
                  Try a shorter term, a part number such as <code>201000281</code>, or clear the
                  filters to browse the full catalogue.
                </p>
                <button type="button" className="button button-primary" onClick={resetSearch}>
                  Clear search and filters
                </button>
              </div>
            ) : (
              <>
                <div className="search-results">
                  {sortedResults.slice(0, visible).map((result) => (
                    <SearchResultCard key={result.part.partNumber} result={result} />
                  ))}
                </div>
                <div className="results-footer">
                  <span>
                    Showing {Math.min(visible, sortedResults.length)} of {sortedResults.length} matching
                    parts
                  </span>
                  {visible < sortedResults.length && (
                    <button type="button" className="button button-secondary" onClick={() => setVisible((value) => value + PAGE_SIZE)}>
                      Show more
                    </button>
                  )}
                </div>
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function SearchResultCard({ result }: { result: SearchResult }) {
  const { addToCart, openCart } = useAppState();
  const { part, locations } = result;
  const [added, setAdded] = useState(false);

  function add() {
    addToCart(part.partNumber);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <article className="search-result-card">
      <div className="result-top">
        <div>
          <span className="part-number">P/N {part.partNumber}</span>
          <span className="result-category">{part.category}</span>
        </div>
        <div className="result-badges">
          {part.assumed && <AssumedBadge />}
          <AvailabilityBadge availability={part.availability} />
        </div>
      </div>
      <Link className="result-title" to={`/part/${encodeURIComponent(part.partNumber)}`}>
        {part.name}
        <ArrowRightIcon />
      </Link>
      <p className="result-description">{part.description}</p>
      <div className="result-fits">
        <span>Fits:</span>
        {locations.slice(0, 3).map((location) => (
          <Link
            key={`${location.product.id}-${location.assembly.id}`}
            to={`/product/${location.product.id}/assembly/${location.assembly.id}`}
          >
            {location.product.shortName}
            <small>{location.assembly.name}</small>
          </Link>
        ))}
        {locations.length > 3 && <span className="result-more">+{locations.length - 3} more</span>}
      </div>
      <div className="result-bottom">
        <div className="result-price">
          <strong>{formatPrice(part.price)}</strong>
          <span>indicative</span>
        </div>
        <div className="result-actions">
          <button type="button" className={`quick-add ${added ? "is-added" : ""}`} onClick={add}>
            {added ? <CheckIcon /> : <PlusIcon />}
            {added ? "Added" : "Add"}
          </button>
          <button type="button" className="text-button" onClick={openCart}>
            View list
          </button>
          <Link className="button button-secondary button-small" to={`/part/${encodeURIComponent(part.partNumber)}`}>
            Part details
          </Link>
        </div>
      </div>
    </article>
  );
}
