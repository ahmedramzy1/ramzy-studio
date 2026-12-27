import { useComputedColorScheme } from "@mantine/core";
import { NodeViewProps, NodeViewWrapper } from "@tiptap/react";
import { BlockDragHandle } from "@/features/editor/components/common/block-drag-handle";
import { Group, Loader, Text } from "@mantine/core";
import { useEffect, useMemo, useRef, useState } from "react";
import { getFileUrl } from "@/lib/config.ts";
import { isInternalFileUrl } from "@docmost/editor-ext";
import classes from "./audio-view.module.css";
import { useTranslation } from "react-i18next";
import RamzyAudioPlayer from "./ramzy-audio-player";
import {
  enrichExistingAudio,
  ingestAudioFile,
} from "@/features/editor/components/media/media-ingest.ts";
import { isAudioFile } from "@/features/editor/components/media/media-file-utils.ts";

export default function AudioView(props: NodeViewProps) {
  const mode = useComputedColorScheme("light");
  const { t } = useTranslation();
  const { editor, node, updateAttributes } = props;
  const {
    src,
    placeholder,
    title: storedTitle,
    artist,
    album,
    description,
    artwork,
  } = node.attrs;
  const [replacing, setReplacing] = useState(false);
  const [dropActive, setDropActive] = useState(false);
  const [activated, setActivated] = useState(
    () => typeof IntersectionObserver === "undefined",
  );
  const activationRef = useRef<HTMLDivElement>(null);
  const dragDepth = useRef(0);
  const backfillAttempted = useRef("");

  const safeSrc = useMemo(() => {
    if (!src) return null;
    if (String(src).startsWith("data:audio/")) return src;
    if (!isInternalFileUrl(src)) return null;
    return getFileUrl(src);
  }, [src]);

  const previewSrc = useMemo(() => {
    editor.storage.shared.audioPreviews =
      editor.storage.shared.audioPreviews || {};

    if (placeholder?.id) {
      return editor.storage.shared.audioPreviews[placeholder.id];
    }

    return null;
  }, [placeholder, editor]);

  const title = storedTitle || placeholder?.name || t("Audio");
  const safeArtwork = artwork
    ? String(artwork).startsWith("data:image/")
      ? artwork
      : isInternalFileUrl(artwork)
        ? getFileUrl(artwork)
        : undefined
    : undefined;

  useEffect(() => {
    if (!safeSrc || activated || !activationRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setActivated(true);
        observer.disconnect();
      },
      {
        // Start the protected waveform/player work before the block reaches
        // the viewport without mounting every audio player in a long document.
        rootMargin: "600px 0px",
      },
    );

    observer.observe(activationRef.current);
    return () => observer.disconnect();
  }, [activated, safeSrc]);

  useEffect(() => {
    if (
      !activated ||
      !editor.isEditable ||
      !safeSrc ||
      String(src).startsWith("data:") ||
      placeholder
    ) return;
    if (artwork || artist || album) return;
    if (backfillAttempted.current === src) return;
    // @ts-ignore
    const pageId = editor.storage?.pageId as string | undefined;
    if (!pageId) return;
    backfillAttempted.current = src;

    const fileName = decodeURIComponent(String(src).split("/").pop() || "audio.mp3");
    void enrichExistingAudio(safeSrc, pageId, fileName).then((enrichment) => {
      if (editor.isDestroyed) return;
      const next: Record<string, any> = {};
      if (enrichment.title) next.title = enrichment.title;
      if (enrichment.artist) next.artist = enrichment.artist;
      if (enrichment.album) next.album = enrichment.album;
      if (enrichment.description) next.description = enrichment.description;
      if (enrichment.artwork) next.artwork = enrichment.artwork;
      if (enrichment.artworkAttachmentId) {
        next.artworkAttachmentId = enrichment.artworkAttachmentId;
      }
      if (enrichment.artworkSource) next.artworkSource = enrichment.artworkSource;
      if (enrichment.durationSeconds) next.durationSeconds = enrichment.durationSeconds;
      if (Object.keys(next).length) updateAttributes(next);
    });
  }, [activated, album, artist, artwork, editor, placeholder, safeSrc, src, updateAttributes]);

  const replaceFromDrop = async (file: File) => {
    if (!editor.isEditable || replacing || !isAudioFile(file)) return;
    // @ts-ignore
    const pageId = editor.storage?.pageId as string | undefined;
    if (!pageId) return;

    setReplacing(true);
    try {
      const item = await ingestAudioFile(file, pageId);
      updateAttributes({
        src: item.src,
        attachmentId: item.attachmentId,
        title: item.title,
        artist: item.artist || "",
        album: item.album || "",
        description: item.description || "",
        artwork: item.artwork || "",
        artworkAttachmentId: item.artworkAttachmentId,
        artworkSource: item.artworkSource || "",
        durationSeconds: item.durationSeconds,
        placeholder: null,
      });
    } finally {
      setReplacing(false);
      setDropActive(false);
      dragDepth.current = 0;
    }
  };

  return (
    <NodeViewWrapper
      style={{ position: "relative" }}
      onDragEnter={(event) => {
        if (!editor.isEditable || !event.dataTransfer?.types.includes("Files")) return;
        event.preventDefault();
        dragDepth.current += 1;
        setDropActive(true);
      }}
      onDragOver={(event) => {
        if (!editor.isEditable || !event.dataTransfer?.types.includes("Files")) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
      }}
      onDragLeave={() => {
        dragDepth.current = Math.max(0, dragDepth.current - 1);
        if (dragDepth.current === 0) setDropActive(false);
      }}
      onDrop={(event) => {
        if (!editor.isEditable || !event.dataTransfer?.files.length) return;
        const file = Array.from(event.dataTransfer.files).find(isAudioFile);
        if (!file) return;
        event.preventDefault();
        event.stopPropagation();
        void replaceFromDrop(file);
      }}
    >
      {editor.isEditable && <BlockDragHandle label="Drag audio block" />}
      <div
        ref={activationRef}
        className={`${classes.audioWrapper} ${!safeSrc && placeholder ? classes.skeleton : ""}`}
        style={{
          outline: dropActive ? "2px solid var(--ion-border-focus, #3B5BFF)" : undefined,
          outlineOffset: dropActive ? 4 : undefined,
          borderRadius: dropActive ? "var(--ramzy-radius-bordered, 8px)" : undefined,
        }}
      >
        {safeSrc && !activated && (
          <Group
            justify="center"
            wrap="nowrap"
            gap="xs"
            px="md"
            style={{ width: "100%", minHeight: 96 }}
          >
            <Loader size={18} />
            <Text size="sm" c="dimmed">Preparing audio…</Text>
          </Group>
        )}
        {safeSrc && activated && (
          <div style={{ position: "relative", width: "100%" }}>
            <RamzyAudioPlayer
              mode={mode}
              src={safeSrc}
              title={title}
              artist={artist || undefined}
              description={description || album || undefined}
              artwork={safeArtwork}
            />
            {replacing && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  background: "color-mix(in srgb, var(--mantine-color-body) 85%, transparent)",
                  backdropFilter: "blur(2px)",
                }}
              >
                <Loader size={22} />
                <Text size="sm">Replacing & processing…</Text>
              </div>
            )}
          </div>
        )}
        {!safeSrc && previewSrc && (
          <Group pos="relative" w="100%">
            <RamzyAudioPlayer
              mode={mode}
              src={previewSrc}
              title={title}
            />
            <Loader size={20} pos="absolute" top={6} right={6} />
          </Group>
        )}
        {!safeSrc && !previewSrc && placeholder && (
          <Group justify="center" wrap="nowrap" gap="xs" maw="100%" px="md" h={54}>
            <Loader size={20} style={{ flexShrink: 0 }} />
            <Text component="span" size="sm" truncate="end">
              {placeholder?.name
                ? t("Uploading {{name}}", { name: placeholder.name })
                : t("Uploading file")}
            </Text>
          </Group>
        )}
        {!safeSrc && !previewSrc && !placeholder && (
          <div style={{ width: "100%", minHeight: 96 }} />
        )}
      </div>
    </NodeViewWrapper>
  );
}
