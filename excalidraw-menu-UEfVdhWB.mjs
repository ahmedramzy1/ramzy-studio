import { C as e, D as t, Dt as n, E as r, Et as i, T as a, an as o, er as s, et as c, g as l, kn as ee, l as u, nt as d, t as f, w as p } from "./events-CGJyQgGO.mjs";
import { Tt as m, _ as h, _t as g, c as _, f as te, gt as ne, o as re, ot as v, r as y, t as b, vt as ie } from "./use-alt-text-control-BQO9G6nu.mjs";
import { d as ae, t as x } from "./useTranslation-Egl4mJFn.mjs";
import { X as S, n as C, t as w } from "./excalidraw-utils-BOlRvSWI.mjs";
import { Suspense as T, lazy as E, useCallback as D, useEffect as oe, useRef as O, useState as k } from "react";
import { Fragment as A, jsx as j, jsxs as M } from "react/jsx-runtime";
//#region src/features/editor/components/excalidraw/excalidraw-menu.tsx
var N = n(), P = E(() => import("./excalidraw-utils-BOlRvSWI.mjs").then((e) => e.r).then((e) => ({ default: e.Excalidraw })));
function F({ editor: n }) {
	let { t: E } = x(), F = re(n), [I, { open: L, close: R }] = d(!1), [z, B] = k(null);
	C({
		excalidrawAPI: z,
		adapter: w
	});
	let [V, H] = k(null), U = ae(), W = O(!1), G = O(!1), [K, q] = k(!1), [se, J] = k(!1), Y = O(!0), X = O(""), Z = i({
		editor: n,
		selector: (e) => {
			if (!e.editor) return null;
			let t = e.editor.getAttributes("excalidraw");
			return {
				isExcalidraw: e.editor.isActive("excalidraw"),
				isAlignLeft: e.editor.isActive("excalidraw", { align: "left" }),
				isAlignCenter: e.editor.isActive("excalidraw", { align: "center" }),
				isAlignRight: e.editor.isActive("excalidraw", { align: "right" }),
				src: t?.src || null,
				attachmentId: t?.attachmentId || null,
				alt: t?.alt || ""
			};
		}
	}), ce = D(({ state: e }) => e ? n.isActive("excalidraw") && n.getAttributes("excalidraw")?.src : !1, [n]), le = D(() => {
		if (!(0, N.isEditorReady)(n)) return;
		let { selection: e } = n.state, t = o((e) => e.type.name === "excalidraw")(e);
		if (t) {
			let e = n.view.nodeDOM(t?.pos).getBoundingClientRect();
			return {
				getBoundingClientRect: () => e,
				getClientRects: () => [e]
			};
		}
		let r = ee(n.view, e.from, e.to);
		return {
			getBoundingClientRect: () => r,
			getClientRects: () => [r]
		};
	}, [n]), ue = D(() => {
		n.chain().focus(void 0, { scrollIntoView: !1 }).setExcalidrawAlign("left").run();
	}, [n]), de = D(() => {
		n.chain().focus(void 0, { scrollIntoView: !1 }).setExcalidrawAlign("center").run();
	}, [n]), fe = D(() => {
		n.chain().focus(void 0, { scrollIntoView: !1 }).setExcalidrawAlign("right").run();
	}, [n]), pe = D(() => {
		if (!Z?.src) return;
		let e = l(Z.src), t = document.createElement("a");
		t.href = e, t.download = "", t.click();
	}, [Z?.src]), me = D(() => {
		n.commands.deleteSelection();
	}, [n]), { button: he, panel: ge, isEditing: _e } = b({
		editor: n,
		nodeName: "excalidraw",
		currentAlt: Z?.alt || ""
	}), ve = D(async () => {
		if (Z?.src) {
			J(!0);
			try {
				let e = l(Z.src), t = await fetch(e, {
					credentials: "include",
					cache: "no-store"
				}), { loadFromBlob: n } = await import("./excalidraw-utils-BOlRvSWI.mjs").then((e) => e.r);
				H(await n(await t.blob(), null, null));
			} catch (e) {
				console.error(e);
			} finally {
				J(!1), W.current = !1, Y.current = !0, L();
			}
		}
	}, [Z?.src, L]), Q = D(async () => {
		if (!(!z || G.current)) {
			G.current = !0, q(!0);
			try {
				let { exportToSvg: t } = await import("./excalidraw-utils-BOlRvSWI.mjs").then((e) => e.r), r = await t({
					elements: z?.getSceneElements(),
					appState: {
						exportEmbedScene: !0,
						exportWithDarkMode: !1
					},
					files: z?.getFiles()
				}), i = new XMLSerializer().serializeToString(r);
				i = i.replace(/https:\/\/unpkg\.com\/@excalidraw\/excalidraw@undefined/g, "https://unpkg.com/@excalidraw/excalidraw@latest");
				let a = await e(i, "diagram.excalidraw.svg"), o = n.storage?.pageId, s = Z?.attachmentId, c = null;
				c = s ? await u(a, o, s) : await u(a, o), n.commands.updateAttributes("excalidraw", {
					src: `/api/files/${c.id}/${c.fileName}?t=${new Date(c.updatedAt).getTime()}`,
					title: c.fileName,
					size: c.fileSize,
					attachmentId: c.id
				}), W.current = !1;
			} finally {
				G.current = !1, q(!1);
			}
		}
	}, [
		n,
		z,
		Z?.attachmentId
	]), ye = D(async () => {
		try {
			await Q(), R();
		} catch {}
	}, [Q, R]), $ = D(() => {
		if (!W.current) {
			R();
			return;
		}
		f.openConfirmModal({
			title: E("Unsaved changes"),
			children: /* @__PURE__ */ j(a, {
				size: "sm",
				children: E("You have unsaved changes that will be lost.")
			}),
			centered: !0,
			labels: {
				confirm: E("Discard"),
				cancel: E("Cancel")
			},
			confirmProps: { color: "red" },
			onConfirm: () => {
				W.current = !1, R();
			}
		});
	}, [R, E]);
	return oe(() => {
		if (!I) return;
		let e = setInterval(() => {
			W.current && !G.current && Q().catch(() => {});
		}, 6e4);
		return () => clearInterval(e);
	}, [I, Q]), /* @__PURE__ */ M(A, { children: [/* @__PURE__ */ j(te, {
		editor: n,
		pluginKey: "excalidraw-menu",
		updateDelay: 0,
		getReferencedVirtualElement: le,
		options: {
			placement: F ? "bottom" : "top",
			offset: 8,
			flip: !1
		},
		shouldShow: ce,
		children: _e ? ge : /* @__PURE__ */ M("div", {
			className: _.toolbar,
			children: [
				/* @__PURE__ */ j(h, {
					position: "top",
					label: E("Align left"),
					withinPortal: !1,
					children: /* @__PURE__ */ j(t, {
						onClick: ue,
						size: "lg",
						"aria-label": E("Align left"),
						variant: "subtle",
						className: c({ [_.active]: Z?.isAlignLeft }),
						children: /* @__PURE__ */ j(g, { size: 18 })
					})
				}),
				/* @__PURE__ */ j(h, {
					position: "top",
					label: E("Align center"),
					withinPortal: !1,
					children: /* @__PURE__ */ j(t, {
						onClick: de,
						size: "lg",
						"aria-label": E("Align center"),
						variant: "subtle",
						className: c({ [_.active]: Z?.isAlignCenter }),
						children: /* @__PURE__ */ j(ie, { size: 18 })
					})
				}),
				/* @__PURE__ */ j(h, {
					position: "top",
					label: E("Align right"),
					withinPortal: !1,
					children: /* @__PURE__ */ j(t, {
						onClick: fe,
						size: "lg",
						"aria-label": E("Align right"),
						variant: "subtle",
						className: c({ [_.active]: Z?.isAlignRight }),
						children: /* @__PURE__ */ j(ne, { size: 18 })
					})
				}),
				/* @__PURE__ */ j("div", { className: _.divider }),
				he,
				/* @__PURE__ */ j("div", { className: _.divider }),
				/* @__PURE__ */ j(h, {
					position: "top",
					label: E("Edit"),
					withinPortal: !1,
					children: /* @__PURE__ */ j(t, {
						onClick: ve,
						size: "lg",
						"aria-label": E("Edit"),
						variant: "subtle",
						loading: se,
						children: /* @__PURE__ */ j(s, { size: 18 })
					})
				}),
				/* @__PURE__ */ j(h, {
					position: "top",
					label: E("Download"),
					withinPortal: !1,
					children: /* @__PURE__ */ j(t, {
						onClick: pe,
						size: "lg",
						"aria-label": E("Download"),
						variant: "subtle",
						children: /* @__PURE__ */ j(m, { size: 18 })
					})
				}),
				!F && /* @__PURE__ */ j(h, {
					position: "top",
					label: E("Delete"),
					withinPortal: !1,
					children: /* @__PURE__ */ j(t, {
						onClick: me,
						size: "lg",
						"aria-label": E("Delete"),
						variant: "subtle",
						children: /* @__PURE__ */ j(v, { size: 18 })
					})
				}),
				F && /* @__PURE__ */ M(A, { children: [/* @__PURE__ */ j("div", { className: _.divider }), /* @__PURE__ */ j(y, { editor: n })] })
			]
		})
	}), /* @__PURE__ */ M(S, {
		style: {
			backgroundColor: "rgba(0, 0, 0, 0.5)",
			padding: 0,
			zIndex: 200
		},
		isOpen: I,
		onRequestClose: $,
		disableCloseOnBgClick: !0,
		contentProps: { style: {
			padding: 0,
			width: "90vw"
		} },
		children: [/* @__PURE__ */ M(r, {
			justify: "flex-end",
			wrap: "nowrap",
			bg: "var(--mantine-color-body)",
			p: "xs",
			children: [/* @__PURE__ */ j(p, {
				onClick: ye,
				size: "compact-sm",
				loading: K,
				children: E("Save & Exit")
			}), /* @__PURE__ */ j(p, {
				onClick: $,
				color: "red",
				size: "compact-sm",
				children: E("Exit")
			})]
		}), /* @__PURE__ */ j("div", {
			style: { height: "90vh" },
			children: /* @__PURE__ */ j(T, {
				fallback: null,
				children: /* @__PURE__ */ j(P, {
					excalidrawAPI: (e) => B(e),
					onChange: (e, t, n) => {
						let r = `${e.length}:${e.reduce((e, t) => e + (t.version || 0), 0)}:${Object.keys(n).length}`;
						if (Y.current) {
							X.current = r, Y.current = !1;
							return;
						}
						r !== X.current && (X.current = r, W.current = !0);
					},
					initialData: {
						...V,
						scrollToContent: !0
					},
					theme: U
				})
			})
		})]
	})] });
}
//#endregion
export { F as ExcalidrawMenu, F as default };
