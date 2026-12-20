import { useParams, Link } from "react-router-dom";
import { useState } from "react";

import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  Search,
  TrendingUp,
  Layers3,
  Activity,
  Info,
} from "lucide-react";

import {
  categories,
  categorySnapshot,
} from "../data/categoryData";

import SectionHeading from "../components/common/SectionHeading";

function CategoryDetails() {
  const { categoryId } = useParams();
  const [search, setSearch] = useState("");

  const category = categories.find(
    (item) => item.id === categoryId
  );

  if (!category) {
    return (
      <div className="page">

        <h1>Category Not Found</h1>

        <Link to="/categories">
          Back to Categories
        </Link>

      </div>
    );
  }

  const filteredItems = category.subcategories.filter(
    (item) =>
      item.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="page category-details-page">

      {/* BREADCRUMB */}

      <div className="category-breadcrumb">

        <Link to="/">Dashboard</Link>

        <ChevronRight size={15} />

        <Link to="/categories">Categories</Link>

        <ChevronRight size={15} />

        <strong>{category.name}</strong>

      </div>

      {/* PAGE HEADER */}

      <div className="page-header category-page-header">

        <div>

          <span className="eyebrow">
            ECONOMIC INTELLIGENCE
          </span>

          <h1>{category.name}</h1>

          <p>{category.description}</p>

        </div>

        <Link
          to="/categories"
          className="secondary-button"
        >
          <ArrowLeft size={16} />
          All Categories
        </Link>

      </div>

      {/* CATEGORY OVERVIEW */}

      <section className="category-overview-grid">

        {/* OFFICIAL PRICE INDICATOR */}

        <div className="category-overview-card featured">

          <div className="overview-card-top">

            <div className="overview-icon">
              <TrendingUp size={21} />
            </div>

            <span className="overview-label">
              CATEGORY INDICATOR
            </span>

          </div>

          <h2>{category.value}</h2>

          <p>{category.indicator}</p>

          <div className="overview-card-footer">

            <span className="status-dot" />

            {categorySnapshot.period} · {category.status}

          </div>

        </div>

        {/* CATEGORY COVERAGE */}

        <div className="category-overview-card">

          <div className="overview-card-top">

            <div className="overview-icon">
              <Layers3 size={21} />
            </div>

            <span className="overview-label">
              CATEGORY COVERAGE
            </span>

          </div>

          <h2>
            {String(category.subcategories.length).padStart(2, "0")}
          </h2>

          <p>Available subcategories</p>

          <div className="overview-card-footer muted">
            Explore individual segments
          </div>

        </div>

        {/* ANALYSIS STATUS */}

        <div className="category-overview-card">

          <div className="overview-card-top">

            <div className="overview-icon">
              <Activity size={21} />
            </div>

            <span className="overview-label">
              ANALYSIS STATUS
            </span>

          </div>

          <h2>Available</h2>

          <p>Subcategory analytics</p>

          <div className="overview-card-footer muted">
            Explore detailed economic indicators
          </div>

        </div>

      </section>

      {/* DATA TRANSPARENCY */}

      <div className="info-callout">

        <Info
          size={20}
          style={{ flexShrink: 0 }}
        />

        <div>

          <strong>About this price indicator</strong>

          <p>{category.scope}</p>

          <p>
            Source: {categorySnapshot.source} ·{" "}
            {categorySnapshot.period} ·{" "}
            {categorySnapshot.status}
          </p>

          <a
            href={categorySnapshot.url}
            target="_blank"
            rel="noopener noreferrer"
            className="source-link"
          >
            View official MoSPI data
            <ArrowUpRight size={14} />
          </a>

        </div>

      </div>

      {/* SUBCATEGORY PANEL */}

      <section className="panel category-subcategory-panel">

        <SectionHeading
          title="Explore Subcategories"
          description={`Explore individual products, economic indicators and price trends within ${category.name}.`}
        />

        {/* SEARCH */}

        <div className="category-search-wrapper">

          <div className="search-box category-search">

            <Search size={18} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search subcategories..."
              aria-label="Search subcategories"
            />

          </div>

          <span className="subcategory-count">
            {filteredItems.length} of{" "}
            {category.subcategories.length} segments
          </span>

        </div>

        {/* SUBCATEGORY GRID */}

        <div className="subcategory-grid">

          {filteredItems.map((item) => {

            const slug = item
              .toLowerCase()
              .replace(/\s+/g, "-")
              .replace(/&/g, "and");

            return (
              <Link
                key={item}
                to={`/categories/${category.id}/${encodeURIComponent(
                  slug
                )}`}
                className="subcategory-card"
              >

                <div className="subcategory-number">

                  {String(
                    category.subcategories.indexOf(item) + 1
                  ).padStart(2, "0")}

                </div>

                <div className="subcategory-info">

                  <strong>{item}</strong>

                  <span>
                    Explore price trends and analysis
                  </span>

                </div>

                <div className="subcategory-arrow">
                  <ArrowUpRight size={19} />
                </div>

              </Link>
            );
          })}

        </div>

        {/* EMPTY SEARCH STATE */}

        {filteredItems.length === 0 && (
          <div className="empty-state">
            No matching subcategories found.
          </div>
        )}

      </section>

    </div>
  );
}

export default CategoryDetails;