import { useEffect } from "react";

export function usePageTitle(title: string, site = "色谱质谱通用平台") {
  useEffect(() => {
    document.title = site ? `${title} | ${site}` : title;
  }, [title, site]);
}
