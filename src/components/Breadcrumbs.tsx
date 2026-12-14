import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ChevronRightIcon } from "./Icons";

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, index) => {
        const last = index === items.length - 1;
        return (
          <Fragment key={`${item.label}-${index}`}>
            {item.to && !last ? (
              <Link to={item.to}>{item.label}</Link>
            ) : (
              <span aria-current={last ? "page" : undefined}>{item.label}</span>
            )}
            {!last && <ChevronRightIcon className="breadcrumb-sep" />}
          </Fragment>
        );
      })}
    </nav>
  );
}
