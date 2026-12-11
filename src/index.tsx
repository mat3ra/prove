import ThemeProvider from "@mat3ra/cove/dist/theme/provider";
import React, { StrictMode } from "react";
import { type Root, createRoot } from "react-dom/client";

import { ResultsView } from "./ResultsView";
import type { PropertiesProveExtraConfig, PropertyData } from "./types";

type ResultsInput = PropertyData[];

// A container gets one root: a second renderResults call into it re-renders, as ReactDOM.render did.
const rootsByContainer = new WeakMap<HTMLElement, Root>();

const getRoot = (container: HTMLElement): Root => {
    const root = rootsByContainer.get(container) ?? createRoot(container);
    rootsByContainer.set(container, root);
    return root;
};

const renderResults = (
    results: ResultsInput,
    newDomElement?: HTMLElement,
    extraConfig?: PropertiesProveExtraConfig,
) => {
    const domElement = newDomElement || document.getElementById("root");
    if (!domElement) {
        console.warn("No root element found for rendering results");
        return;
    }

    getRoot(domElement).render(
        <StrictMode>
            <ThemeProvider>
                <ResultsView results={results} extraConfig={extraConfig} />
            </ThemeProvider>
        </StrictMode>,
    );
};

Object.assign(window, { renderResults });
export { renderResults };
