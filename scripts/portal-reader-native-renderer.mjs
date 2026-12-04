/**
 * Readable review companion for the static production patch.
 *
 * The shipped runtime is `assets/index-rPZ7sbNX.js`; this module is intentionally
 * not imported by the portal and performs no fetch, DOM mutation, upload, or
 * document rendering. It describes the exact native React reader model and
 * proof attributes consumed by that compiled renderer.
 */

export const PORTAL_CATALOG_READER_VERSION = "portal-catalog-full-viewport-v26";
export const PORTAL_CATALOG_PRESENTATION_MODE = "full_viewport";

export function createPortalCatalogReaderModel(catalogDocument) {
  const feed = catalogDocument?.portalFeed;
  const source = typeof catalogDocument?.source === "string" ? catalogDocument.source : "";
  if (!feed || feed.presentationMode !== PORTAL_CATALOG_PRESENTATION_MODE || !source) return null;
  if (feed.readerVersion !== PORTAL_CATALOG_READER_VERSION) return null;

  return {
    dialog: {
      className: "gbv-catalog-reader-dialog",
      title: `${catalogDocument.label || "Catálogo"}`,
      closeLabel: "Fechar leitor do catálogo",
      returnLabel: "Voltar a Plantas",
      closeAction: "return-to-plans",
      escapeAction: "return-to-plans",
    },
    frame: {
      className: "gbv-catalog-reader-frame",
      source,
      title: catalogDocument.label || "Catálogo",
      loadOnly: true,
    },
    proof: {
      "data-projection-draft-id": feed.projectionDraftId,
      "data-projection-manifest-sha256": feed.manifestSha256,
      "data-projection-asset-id": feed.sourceAssetId,
      "data-projection-source-sha256": feed.sourceSha256,
      "data-presentation-mode": feed.presentationMode,
      "data-reader-version": feed.readerVersion,
    },
  };
}
