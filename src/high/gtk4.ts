// deno-lint-ignore-file no-explicit-any
import { adw } from "../low/adw.ts";
import {
  type ButtonProperties,
  type ButtonSignals,
  buttonSignals,
  type EntryProperties,
  type EntrySignals,
  entrySignals,
} from "../low/generated/gtk4.ts";
import { gio } from "../low/gio.ts";
import { glib } from "../low/glib.ts";
import { gobject } from "../low/gobject.ts";
import { gtk4 } from "../low/gtk4.ts";
import { createGValue, cstr, readCStr } from "../low/utils.ts";
import { CairoContext } from "./cairo.ts";
import { AppLaunchContext, File, type Menu, type SimpleAction } from "./gio.ts";
import { unixSignalAdd as glibUnixSignalAdd } from "./glib.ts";
import {
  G_TYPE_STRING,
  GObject,
  type PropertyValue,
  type SignalHandler,
} from "./gobject.ts";
import {
  type AdjustmentMethods,
  adjustmentMethods,
  type AlertDialogMethods,
  alertDialogMethods,
  type ApplicationMethods,
  applicationMethods,
  type ApplicationWindowMethods,
  applicationWindowMethods,
  type BoxMethods,
  boxMethods,
  type BuilderMethods,
  builderMethods,
  type ButtonMethods,
  buttonMethods,
  type CairoRendererMethods,
  cairoRendererMethods,
  type CheckButtonMethods,
  checkButtonMethods,
  type ColumnViewColumnMethods,
  columnViewColumnMethods,
  type ColumnViewMethods,
  columnViewMethods,
  type CssProviderMethods,
  cssProviderMethods,
  type DrawingAreaMethods,
  drawingAreaMethods,
  type DropDownMethods,
  dropDownMethods,
  type DropTargetMethods,
  dropTargetMethods,
  type EntryMethods,
  entryMethods,
  type EventControllerKeyMethods,
  eventControllerKeyMethods,
  type EventControllerMethods,
  eventControllerMethods,
  type EventControllerMotionMethods,
  eventControllerMotionMethods,
  type FileDialogMethods,
  fileDialogMethods,
  type FileFilterMethods,
  fileFilterMethods,
  type FrameMethods,
  frameMethods,
  type GestureClickMethods,
  gestureClickMethods,
  type GridMethods,
  gridMethods,
  type HeaderBarMethods,
  headerBarMethods,
  type IconThemeMethods,
  iconThemeMethods,
  type ImageMethods,
  imageMethods,
  type LabelMethods,
  labelMethods,
  type LevelBarMethods,
  levelBarMethods,
  type ListBoxMethods,
  listBoxMethods,
  type ListBoxRowMethods,
  listBoxRowMethods,
  type ListItemMethods,
  listItemMethods,
  type MenuButtonMethods,
  menuButtonMethods,
  type OverlayMethods,
  overlayMethods,
  type PictureMethods,
  pictureMethods,
  type PopoverMenuMethods,
  popoverMenuMethods,
  type PopoverMethods,
  popoverMethods,
  type ProgressBarMethods,
  progressBarMethods,
  type RendererMethods,
  rendererMethods,
  type RenderNodeMethods,
  renderNodeMethods,
  type RevealerMethods,
  revealerMethods,
  type ScaleMethods,
  scaleMethods,
  type ScrolledWindowMethods,
  scrolledWindowMethods,
  type SearchBarMethods,
  searchBarMethods,
  type SearchEntryMethods,
  searchEntryMethods,
  type SeparatorMethods,
  separatorMethods,
  type SignalListItemFactoryMethods,
  signalListItemFactoryMethods,
  type SingleSelectionMethods,
  singleSelectionMethods,
  type SizeGroupMethods,
  sizeGroupMethods,
  type SnapshotMethods,
  snapshotMethods,
  type SpinnerMethods,
  spinnerMethods,
  type StringListMethods,
  stringListMethods,
  type SwitchMethods,
  switchMethods,
  type TextBufferMethods,
  textBufferMethods,
  type TextTagMethods,
  textTagMethods,
  type TextureMethods,
  textureMethods,
  type TextViewMethods,
  textViewMethods,
  type ToggleButtonMethods,
  toggleButtonMethods,
  type TransformMethods,
  transformMethods,
  type TransformNodeMethods,
  transformNodeMethods,
  type WidgetMethods,
  widgetMethods,
  type WidgetPaintableMethods,
  widgetPaintableMethods,
  type WindowMethods,
  windowMethods,
} from "./generated/gtk4.ts";
import {
  applyGenerated,
  borrowed,
  type Counting,
  cstrOrNull,
  ErrorSlot,
  owned,
  Refcounted,
} from "./wrappers.ts";
export { G_TYPE_BOOLEAN, G_TYPE_STRING } from "./gobject.ts";

type WidgetMember<Members> =
  | Extract<keyof Members, string>
  | (string & Record<never, never>);

// ============================================================================
// GTK Enums and Constants
// ============================================================================

// GTK Orientation enum
export const Orientation = {
  HORIZONTAL: 0,
  VERTICAL: 1,
} as const;

export const Key = {
  f: 102,
  F: 70,
  l: 108,
  L: 76,
  n: 110,
  N: 78,
  p: 112,
  P: 80,
  r: 114,
  R: 82,
  v: 118,
  o: 111,
  t: 116,
  q: 113,
  Q: 81,
  w: 119,
  s: 115,
  S: 83,
  F5: 65474,
  F11: 65480,
  Escape: 65307,
  Return: 65293,
  KP_Enter: 65421,
  Up: 65362,
  Down: 65364,
  KP_Up: 65431,
  KP_Down: 65433,
} as const;

// GTK Align enum
export const Align = {
  FILL: 0,
  START: 1,
  END: 2,
  CENTER: 3,
  BASELINE: 4,
} as const;

// GTK SelectionMode enum
export const SelectionMode = {
  NONE: 0,
  SINGLE: 1,
  BROWSE: 2,
  MULTIPLE: 3,
} as const;

// GTK PolicyType enum
export const PolicyType = {
  ALWAYS: 0,
  AUTOMATIC: 1,
  NEVER: 2,
  EXTERNAL: 3,
} as const;

// GApplicationFlags (used by Application)
export const ApplicationFlags = {
  NONE: 0,
  IS_SERVICE: 1 << 0,
  IS_LAUNCHER: 1 << 1,
  HANDLES_OPEN: 1 << 2,
  HANDLES_COMMAND_LINE: 1 << 3,
  SEND_ENVIRONMENT: 1 << 4,
  NON_UNIQUE: 1 << 5,
  CAN_OVERRIDE_APP_ID: 1 << 6,
  ALLOW_REPLACEMENT: 1 << 7,
  REPLACE: 1 << 8,
} as const;

// GTK License types (for AboutDialog)
export const License = {
  UNKNOWN: 0,
  CUSTOM: 1,
  GPL_2_0: 2,
  GPL_3_0: 3,
  LGPL_2_1: 4,
  LGPL_3_0: 5,
  BSD: 6,
  MIT_X11: 7,
  ARTISTIC: 8,
  GPL_2_0_ONLY: 9,
  GPL_3_0_ONLY: 10,
  LGPL_2_1_ONLY: 11,
  LGPL_3_0_ONLY: 12,
  AGPL_3_0: 13,
  AGPL_3_0_ONLY: 14,
  BSD_3: 15,
  APACHE_2_0: 16,
  MPL_2_0: 17,
} as const;

// GTK Style Provider Priority
export const StyleProviderPriority = {
  FALLBACK: 1,
  THEME: 200,
  SETTINGS: 400,
  APPLICATION: 600,
  USER: 800,
} as const;

// GTK Application Inhibit flags
export const ApplicationInhibitFlags = {
  LOGOUT: 1,
  SWITCH: 2,
  SUSPEND: 4,
  IDLE: 8,
} as const;

// Drag action flags
export const DragAction = {
  COPY: 1,
  MOVE: 2,
  LINK: 4,
  ASK: 8,
} as const;

// GtkPackType (which end of a container a child sits at)
export const PackType = {
  START: 0,
  END: 1,
} as const;

// GtkRevealerTransitionType
export const RevealerTransitionType = {
  NONE: 0,
  CROSSFADE: 1,
  SLIDE_RIGHT: 2,
  SLIDE_LEFT: 3,
  SLIDE_UP: 4,
  SLIDE_DOWN: 5,
  SWING_RIGHT: 6,
  SWING_LEFT: 7,
  SWING_UP: 8,
  SWING_DOWN: 9,
} as const;

export const SizeGroupMode = {
  NONE: 0,
  HORIZONTAL: 1,
  VERTICAL: 2,
  BOTH: 3,
} as const;

// Modifier type flags (for keyboard shortcuts)
export const ModifierType = {
  SHIFT_MASK: 1,
  LOCK_MASK: 2,
  CONTROL_MASK: 4,
  ALT_MASK: 8,
} as const;

// GTK Widget wrapper
export class Widget extends GObject {
  setMarginTop(margin: number): void {
    gtk4.symbols.gtk_widget_set_margin_top(this.ptr, margin);
  }

  setMarginBottom(margin: number): void {
    gtk4.symbols.gtk_widget_set_margin_bottom(this.ptr, margin);
  }

  setMarginStart(margin: number): void {
    gtk4.symbols.gtk_widget_set_margin_start(this.ptr, margin);
  }

  setMarginEnd(margin: number): void {
    gtk4.symbols.gtk_widget_set_margin_end(this.ptr, margin);
  }

  setHalign(align: number): void {
    gtk4.symbols.gtk_widget_set_halign(this.ptr, align);
  }

  setValign(align: number): void {
    gtk4.symbols.gtk_widget_set_valign(this.ptr, align);
  }

  setHexpand(expand: boolean): void {
    gtk4.symbols.gtk_widget_set_hexpand(this.ptr, expand);
  }

  setVexpand(expand: boolean): void {
    gtk4.symbols.gtk_widget_set_vexpand(this.ptr, expand);
  }

  setVisible(visible: boolean): void {
    gtk4.symbols.gtk_widget_set_visible(this.ptr, visible);
  }

  show(): void {
    gtk4.symbols.gtk_widget_show(this.ptr);
  }

  hide(): void {
    gtk4.symbols.gtk_widget_hide(this.ptr);
  }

  getVisible(): boolean {
    return gtk4.symbols.gtk_widget_get_visible(this.ptr);
  }

  getFirstChild(): Widget | null {
    const ptr = gtk4.symbols.gtk_widget_get_first_child(this.ptr);
    if (!ptr) return null;
    return GObject.fromPtr(ptr) as Widget;
  }

  getLastChild(): Widget | null {
    const ptr = gtk4.symbols.gtk_widget_get_last_child(this.ptr);
    if (!ptr) return null;
    return GObject.fromPtr(ptr) as Widget;
  }

  getNextSibling(sibling: Widget): Widget | null {
    const ptr = gtk4.symbols.gtk_widget_get_next_sibling(sibling.ptr);
    if (!ptr) return null;
    return GObject.fromPtr(ptr) as Widget;
  }

  unparent(): void {
    gtk4.symbols.gtk_widget_unparent(this.ptr);
  }

  setSizeRequest(width: number, height: number): void {
    gtk4.symbols.gtk_widget_set_size_request(this.ptr, width, height);
  }

  setApplication(app: Application): void {
    this.setProperty("application", app);
  }

  setTitlebar(titlebar: Widget): void {
    this.setProperty("titlebar", titlebar);
  }

  setModel(model: GObject): void {
    this.setProperty("model", model);
  }

  setTransientForWidget(parent: Widget): void {
    this.setProperty("transient-for", parent);
  }

  queueDraw(): void {
    gtk4.symbols.gtk_widget_queue_draw(this.ptr);
  }

  grabFocus(): boolean {
    return gtk4.symbols.gtk_widget_grab_focus(this.ptr);
  }

  getDisplay(): Display {
    const ptr = gtk4.symbols.gtk_widget_get_display(this.ptr);
    return new (Display as any)(ptr);
  }

  getStyleContext(): StyleContext {
    const ptr = gtk4.symbols.gtk_widget_get_style_context(this.ptr);
    return new StyleContext(ptr);
  }

  addController(controller: EventController): void {
    gtk4.symbols.gtk_widget_add_controller(this.ptr, controller.ptr);
  }

  setTooltipText(text: string): void {
    const textCStr = cstr(text);
    gtk4.symbols.gtk_widget_set_tooltip_text(this.ptr, textCStr);
  }

  setCursor(cursor: Cursor | null): void {
    gtk4.symbols.gtk_widget_set_cursor(this.ptr, cursor ? cursor.ptr : null);
  }

  addCssClass(className: string): void {
    const classNameCStr = cstr(className);
    gtk4.symbols.gtk_widget_add_css_class(this.ptr, classNameCStr);
  }

  removeCssClass(className: string): void {
    const classNameCStr = cstr(className);
    gtk4.symbols.gtk_widget_remove_css_class(this.ptr, classNameCStr);
  }

  setSensitive(sensitive: boolean): void {
    gtk4.symbols.gtk_widget_set_sensitive(this.ptr, sensitive);
  }

  getSensitive(): boolean {
    return gtk4.symbols.gtk_widget_get_sensitive(this.ptr);
  }

  /** Whether this widget and all of its parents are sensitive. */
  isSensitive(): boolean {
    return gtk4.symbols.gtk_widget_is_sensitive(this.ptr);
  }

  /** Perform the widget's activation action, if it has one. */
  activate(): boolean {
    return gtk4.symbols.gtk_widget_activate(this.ptr);
  }

  /** Bounds in the coordinate space of a related widget, or null if unavailable. */
  computeBounds(
    relativeTo: Widget,
  ): { x: number; y: number; width: number; height: number } | null {
    // graphene_rect_t is two floats for the origin followed by two for the size.
    const bounds = new Float32Array(4);
    if (
      !gtk4.symbols.gtk_widget_compute_bounds(this.ptr, relativeTo.ptr, bounds)
    ) return null;
    const [x, y, width, height] = bounds;
    return { x, y, width, height };
  }

  isVisible(): boolean {
    return gtk4.symbols.gtk_widget_is_visible(this.ptr);
  }

  /** Set the widget's opacity, from 0 (invisible) to 1 (opaque). */
  setOpacity(opacity: number): void {
    gtk4.symbols.gtk_widget_set_opacity(this.ptr, opacity);
  }

  /** Whether the widget can receive pointer events. */
  setCanTarget(canTarget: boolean): void {
    gtk4.symbols.gtk_widget_set_can_target(this.ptr, canTarget);
  }

  /** Whether the widget can receive keyboard focus. */
  setFocusable(focusable: boolean): void {
    gtk4.symbols.gtk_widget_set_focusable(this.ptr, focusable);
  }

  /**
   * Save what the widget shows now as a PNG at `path`, `scale` times its size
   * in pixels (`{ scale: 2 }` for a HiDPI-sized image). The widget must be
   * shown and laid out. A window includes its title bar and rounded corners
   * but not its shadow.
   *
   * Renders on the CPU with GSK's Cairo renderer, so it works on any display
   * backend, Broadway and Xvfb included, and never reads the screen.
   */
  renderToPng(path: string, options: { scale?: number } = {}): void {
    const scale = options.scale ?? 1;
    if (!(scale > 0) || !Number.isFinite(scale)) {
      throw new RangeError(
        `renderToPng: scale must be a positive number, not ${scale}`,
      );
    }
    const width = this.getWidth();
    const height = this.getHeight();
    if (width <= 0 || height <= 0) {
      throw new Error(
        "renderToPng: the widget has no size yet; show it and let GTK lay it out first",
      );
    }
    const paintable = new WidgetPaintable(this);
    const snapshot = new Snapshot();
    const renderer = new CairoRenderer();
    let node: RenderNode | null = null;
    try {
      snapshot.scale(scale, scale);
      paintable.snapshot(snapshot, width, height);
      node = snapshot.toNode();
      if (!node) throw new Error("renderToPng: the widget drew nothing");
      try {
        renderer.realizeForDisplay(this.getDisplay());
      } catch (error) {
        // GTK before 4.14: the Cairo renderer needs no surface.
        if (!String(error).includes("needs version")) throw error;
        renderer.realize(null);
      }
      try {
        const texture = renderer.renderTexture(node);
        try {
          if (!texture.saveToPng(path)) {
            throw new Error(`renderToPng: couldn't write ${path}`);
          }
        } finally {
          texture.unref();
        }
      } finally {
        renderer.unrealize();
      }
    } finally {
      node?.unref();
      renderer.unref();
      snapshot.unref();
      paintable.unref();
    }
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Widget extends WidgetMethods {}
applyGenerated(Widget, widgetMethods, "GtkWidget");

export class ExpanderRow extends Widget {
  constructor() {
    const ptr = adw.symbols.adw_expander_row_new();
    super(ptr);
  }

  setTitle(title: string): void {
    const titleCStr = cstr(title);
    adw.symbols.adw_preferences_row_set_title(this.ptr, titleCStr);
  }

  addRow(child: Widget): void {
    adw.symbols.adw_expander_row_add_row(this.ptr, child.ptr);
  }

  setExpanded(expanded: boolean): void {
    adw.symbols.adw_expander_row_set_expanded(this.ptr, expanded);
  }

  getExpanded(): boolean {
    return adw.symbols.adw_expander_row_get_expanded(this.ptr);
  }
}

// AdwApplication extends GtkApplication extends GApplication extends GObject
// We use AdwApplication directly which gives us both GTK and Adwaita features
export class Application extends GObject {
  constructor(applicationId: string, flags: number) {
    const idCStr = cstr(applicationId);
    // Set prgname so GNOME can match it with the .desktop file
    glib.symbols.g_set_prgname(idCStr);
    const ptr = adw.symbols.adw_application_new(idCStr, flags);
    super(ptr);
  }

  static setName(name: string): void {
    glib.symbols.g_set_application_name(cstr(name));
  }

  run(args: string[]): number {
    if (args.length === 0) {
      return gio.symbols.g_application_run(this.ptr, 0, null);
    }
    // g_application_run expects argv to include the program name at index 0
    const argv = ["gtk-app", ...args];
    const cStrings = argv.map((a) => cstr(a));
    const argvPtrs = new BigUint64Array(argv.length + 1);
    for (let i = 0; i < cStrings.length; i++) {
      const ptr = Deno.UnsafePointer.of(cStrings[i]);
      argvPtrs[i] = ptr ? BigInt(Deno.UnsafePointer.value(ptr)) : 0n;
    }
    argvPtrs[argv.length] = 0n; // NULL terminator
    return gio.symbols.g_application_run(
      this.ptr,
      argv.length,
      Deno.UnsafePointer.of(argvPtrs),
    );
  }

  quit(): void {
    gio.symbols.g_application_quit(this.ptr);
  }

  register(): void {
    gio.symbols.g_application_register(this.ptr, null, null);
  }

  activate(): void {
    gio.symbols.g_application_activate(this.ptr);
  }

  getIsRemote(): boolean {
    return gio.symbols.g_application_get_is_remote(this.ptr);
  }

  inhibit(window: Widget | null, flags: number, reason: string): number {
    const reasonCStr = cstr(reason);
    const windowPtr = window ? window.ptr : null;
    return gtk4.symbols.gtk_application_inhibit(
      this.ptr,
      windowPtr,
      flags,
      reasonCStr,
    );
  }

  uninhibit(cookie: number): void {
    gtk4.symbols.gtk_application_uninhibit(this.ptr, cookie);
  }

  addAction(action: SimpleAction): void {
    gio.symbols.g_action_map_add_action(this.ptr, action.ptr);
  }

  setAccelsForAction(detailedActionName: string, accels: string[]): void {
    // Keep strings alive during the call
    const accelCStrs = accels.map((a) => cstr(a));
    const accelPtrs = new BigUint64Array(accels.length + 1);

    for (let i = 0; i < accelCStrs.length; i++) {
      const ptr = Deno.UnsafePointer.of(accelCStrs[i]);
      accelPtrs[i] = ptr ? BigInt(Deno.UnsafePointer.value(ptr)) : 0n;
    }
    accelPtrs[accels.length] = 0n; // NULL terminator

    const actionCStr = cstr(detailedActionName);
    gtk4.symbols.gtk_application_set_accels_for_action(
      this.ptr,
      actionCStr,
      Deno.UnsafePointer.of(accelPtrs),
    );
  }

  // High-level signal connection for activate
  onActivate(callback: () => void): number {
    return this.connect("activate", callback);
  }

  // High-level signal connection for shutdown
  onShutdown(callback: () => void): number {
    return this.connect("shutdown", callback);
  }

  // High-level signal connection for startup
  onStartup(callback: () => void): number {
    return this.connect("startup", callback);
  }

  sendNotification(id: string | null, notification: GObject): void {
    const idCStr = id ? cstr(id) : null;
    gio.symbols.g_application_send_notification(
      this.ptr,
      idCStr,
      notification.ptr,
    );
  }

  withdrawNotification(id: string): void {
    const idCStr = cstr(id);
    gio.symbols.g_application_withdraw_notification(this.ptr, idCStr);
  }

  getActiveWindow(): Window | null {
    const ptr = gtk4.symbols.gtk_application_get_active_window(this.ptr);
    return ptr ? new Window(ptr) : null;
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Application extends ApplicationMethods {}
applyGenerated(Application, applicationMethods, "GtkApplication");

// GTK Window base class
export class Window extends Widget {
  constructor(ptr: Deno.PointerValue) {
    super(ptr);
  }

  /** Whether this window currently receives input. */
  isActive(): boolean {
    return gtk4.symbols.gtk_window_is_active(this.ptr);
  }

  setTitle(title: string): void {
    const titleCStr = cstr(title);
    gtk4.symbols.gtk_window_set_title(this.ptr, titleCStr);
  }

  setDefaultSize(width: number, height: number): void {
    gtk4.symbols.gtk_window_set_default_size(this.ptr, width, height);
  }

  setChild(child: Widget): void {
    gtk4.symbols.gtk_window_set_child(this.ptr, child.ptr);
  }

  getChild(): Deno.PointerValue | null {
    return gtk4.symbols.gtk_window_get_child(this.ptr);
  }

  present(): void {
    gtk4.symbols.gtk_window_present(this.ptr);
  }

  maximize(): void {
    gtk4.symbols.gtk_window_maximize(this.ptr);
  }

  close(): void {
    gtk4.symbols.gtk_window_close(this.ptr);
  }

  setTransientFor(parent: Window): void {
    gtk4.symbols.gtk_window_set_transient_for(this.ptr, parent.ptr);
  }

  setModal(modal: boolean): void {
    gtk4.symbols.gtk_window_set_modal(this.ptr, modal);
  }

  setHideOnClose(hideOnClose: boolean): void {
    gtk4.symbols.gtk_window_set_hide_on_close(this.ptr, hideOnClose);
  }

  getHideOnClose(): boolean {
    return gtk4.symbols.gtk_window_get_hide_on_close(this.ptr);
  }

  setDecorated(decorated: boolean): void {
    this.setProperty("decorated", decorated);
  }

  destroy(): void {
    gtk4.symbols.gtk_window_destroy(this.ptr);
  }

  setResizable(resizable: boolean): void {
    gtk4.symbols.gtk_window_set_resizable(this.ptr, resizable);
  }

  // High-level signal connection for close-request
  onCloseRequest(callback: () => boolean): number {
    return this.connectBool("close-request", callback);
  }

  // High-level signal connection for destroy
  override onDestroy(callback: () => void): number {
    return this.connect("destroy", callback);
  }

  addAction(action: SimpleAction): void {
    gio.symbols.g_action_map_add_action(this.ptr, action.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Window extends WindowMethods {}
applyGenerated(Window, windowMethods, "GtkWindow");

// GTK ApplicationWindow extends GtkWindow
export class ApplicationWindow extends Window {
  constructor(app: Application) {
    const ptr = gtk4.symbols.gtk_application_window_new(app.ptr);
    super(ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface ApplicationWindow extends ApplicationWindowMethods {}
applyGenerated(
  ApplicationWindow,
  applicationWindowMethods,
  "GtkApplicationWindow",
);

// GtkShortcutsWindow extends GtkWindow
// Typically loaded from a Builder UI definition, e.g.
// builder.get("shortcutsWin", ShortcutsWindow)
export class ShortcutsWindow extends Window {}

// GtkShortcutsGroup - a titled group inside a GtkShortcutsSection.
// Builder-only widget; retrieve with builder.get(name, ShortcutsGroup).
export class ShortcutsGroup extends Widget {
  setTitle(title: string): void {
    this.setProperty("title", title);
  }
}

// GtkShortcutsShortcut - a single shortcut entry in a GtkShortcutsGroup.
// Builder-only widget; retrieve with builder.get(name, ShortcutsShortcut).
export class ShortcutsShortcut extends Widget {
  setTitle(title: string): void {
    this.setProperty("title", title);
  }
}

// AdwAboutWindow
export class AboutWindow extends Window {
  constructor() {
    const ptr = adw.symbols.adw_about_window_new();
    super(ptr);
  }

  setApplicationName(name: string): void {
    adw.symbols.adw_about_window_set_application_name(this.ptr, cstr(name));
  }

  setVersion(version: string): void {
    adw.symbols.adw_about_window_set_version(this.ptr, cstr(version));
  }

  setDeveloperName(name: string): void {
    adw.symbols.adw_about_window_set_developer_name(this.ptr, cstr(name));
  }

  setWebsite(website: string): void {
    adw.symbols.adw_about_window_set_website(this.ptr, cstr(website));
  }

  setIssueUrl(url: string): void {
    adw.symbols.adw_about_window_set_issue_url(this.ptr, cstr(url));
  }

  setApplicationIcon(icon: string): void {
    adw.symbols.adw_about_window_set_application_icon(this.ptr, cstr(icon));
  }

  setLicenseType(type: number): void {
    adw.symbols.adw_about_window_set_license_type(this.ptr, type);
  }
}

export class AlertDialog extends GObject {
  constructor(heading: string, body: string) {
    const ptr = adw.symbols.adw_alert_dialog_new(cstr(heading), cstr(body));
    super(ptr);
  }

  choose(
    parent: Window | null,
    cancellable: GObject | null,
    callback: (response: string) => void,
  ): void {
    const cb = new Deno.UnsafeCallback(
      {
        parameters: ["pointer", "pointer", "pointer"],
        result: "void",
      } as const,
      (
        _source: Deno.PointerValue,
        result: Deno.PointerValue,
        _userData: Deno.PointerValue,
      ) => {
        const response = this.chooseFinish(result);
        callback(response);
      },
    );

    // Guard against GC
    this.retainCallback(cb);

    adw.symbols.adw_alert_dialog_choose(
      this.ptr,
      parent ? parent.ptr : null,
      cancellable ? cancellable.ptr : null,
      cb.pointer,
      null,
    );
  }

  chooseFinish(result: Deno.PointerValue): string {
    const ptr = adw.symbols.adw_alert_dialog_choose_finish(this.ptr, result);
    return readCStr(ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface AlertDialog extends AlertDialogMethods {}
applyGenerated(AlertDialog, alertDialogMethods, "GtkAlertDialog");

// GTK Box
export class Box extends Widget {
  constructor(orientation: number, spacing: number) {
    const ptr = gtk4.symbols.gtk_box_new(orientation, spacing);
    super(ptr);
  }

  append(child: Widget): void {
    gtk4.symbols.gtk_box_append(this.ptr, child.ptr);
  }

  remove(child: Widget): void {
    gtk4.symbols.gtk_box_remove(this.ptr, child.ptr);
  }

  setSpacing(spacing: number): void {
    gtk4.symbols.gtk_box_set_spacing(this.ptr, spacing);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Box extends BoxMethods {}
applyGenerated(Box, boxMethods, "GtkBox");

// GTK Separator
export class Separator extends Widget {
  constructor(orientation: number = Orientation.HORIZONTAL) {
    const ptr = gtk4.symbols.gtk_separator_new(orientation);
    super(ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Separator extends SeparatorMethods {}
applyGenerated(Separator, separatorMethods, "GtkSeparator");

// GTK Adjustment
export class Adjustment extends GObject {
  constructor(
    valueOrPtr?: number | Deno.PointerValue | null,
    lower?: number,
    upper?: number,
    stepIncrement?: number,
    pageIncrement?: number,
    pageSize?: number,
  ) {
    let ptr: Deno.PointerValue;
    if (typeof valueOrPtr === "number") {
      ptr = gtk4.symbols.gtk_adjustment_new(
        valueOrPtr,
        lower!,
        upper!,
        stepIncrement!,
        pageIncrement!,
        pageSize!,
      );
    } else if (valueOrPtr != null) {
      ptr = valueOrPtr;
    } else {
      ptr = gtk4.symbols.gtk_adjustment_new(0, 0, 100, 1, 10, 0);
    }
    super(ptr);
  }

  getValue(): number {
    return gtk4.symbols.gtk_adjustment_get_value(this.ptr);
  }

  setValue(value: number): void {
    gtk4.symbols.gtk_adjustment_set_value(this.ptr, value);
  }

  getUpper(): number {
    return gtk4.symbols.gtk_adjustment_get_upper(this.ptr);
  }

  getPageSize(): number {
    return gtk4.symbols.gtk_adjustment_get_page_size(this.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Adjustment extends AdjustmentMethods {}
applyGenerated(Adjustment, adjustmentMethods, "GtkAdjustment");

// GTK Scale
export class Scale extends Widget {
  #adjustment: Adjustment;

  constructor(orientation: number, adjustment: Adjustment) {
    const ptr = gtk4.symbols.gtk_scale_new(orientation, null);
    super(ptr);
    this.#adjustment = adjustment;
    gtk4.symbols.gtk_range_set_adjustment(this.ptr, adjustment.ptr);
  }

  setDrawValue(drawValue: boolean): void {
    gtk4.symbols.gtk_scale_set_draw_value(this.ptr, drawValue);
  }

  setDigits(digits: number): void {
    gtk4.symbols.gtk_scale_set_digits(this.ptr, digits);
  }

  onValueChanged(callback: () => void): void {
    this.connect("value-changed", callback);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Scale extends ScaleMethods {}
applyGenerated(Scale, scaleMethods, "GtkScale");

// GTK Label
export class Label extends Widget {
  constructor(text: string = "") {
    const textCStr = cstr(text);
    const ptr = gtk4.symbols.gtk_label_new(textCStr);
    super(ptr);
  }

  setText(text: string): void {
    const textCStr = cstr(text);
    gtk4.symbols.gtk_label_set_text(this.ptr, textCStr);
  }

  getText(): string {
    const ptr = gtk4.symbols.gtk_label_get_text(this.ptr);
    return readCStr(ptr);
  }

  setMarkup(markup: string): void {
    const markupCStr = cstr(markup);
    gtk4.symbols.gtk_label_set_markup(this.ptr, markupCStr);
  }

  setEllipsize(mode: number): void {
    gtk4.symbols.gtk_label_set_ellipsize(this.ptr, mode);
  }

  setUseMarkup(useMarkup: boolean): void {
    gtk4.symbols.gtk_label_set_use_markup(this.ptr, useMarkup);
  }

  setWrap(wrap: boolean): void {
    gtk4.symbols.gtk_label_set_wrap(this.ptr, wrap);
  }

  setXalign(xalign: number): void {
    gtk4.symbols.gtk_label_set_xalign(this.ptr, xalign);
  }

  setSelectable(selectable: boolean): void {
    gtk4.symbols.gtk_label_set_selectable(this.ptr, selectable);
  }

  /** Reserve room for at least this many characters. */
  setWidthChars(nChars: number): void {
    gtk4.symbols.gtk_label_set_width_chars(this.ptr, nChars);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Label extends LabelMethods {}
applyGenerated(Label, labelMethods, "GtkLabel");

// GTK Button
export class Button extends Widget {
  override connect<Name extends WidgetMember<ButtonSignals>>(
    signal: Name,
    callback: SignalHandler<ButtonSignals, NoInfer<Name>>,
  ): number {
    return this.connectDeclared(
      signal,
      callback as (...args: never[]) => unknown,
      buttonSignals,
    );
  }

  override setProperty<Name extends WidgetMember<ButtonProperties>>(
    name: Name,
    value: PropertyValue<ButtonProperties, NoInfer<Name>>,
  ): void {
    super.setProperty(name, value);
  }

  constructor(labelOrPtr?: string | Deno.PointerValue) {
    let ptr: Deno.PointerValue;
    if (typeof labelOrPtr === "string") {
      const labelCStr = cstr(labelOrPtr);
      ptr = gtk4.symbols.gtk_button_new_with_label(labelCStr);
    } else if (labelOrPtr !== undefined) {
      ptr = labelOrPtr;
    } else {
      ptr = gtk4.symbols.gtk_button_new_with_label(null);
    }
    super(ptr);
  }

  setLabel(label: string): void {
    const labelCStr = cstr(label);
    gtk4.symbols.gtk_button_set_label(this.ptr, labelCStr);
  }

  getLabel(): string {
    const ptr = gtk4.symbols.gtk_button_get_label(this.ptr);
    return readCStr(ptr);
  }

  setIconName(iconName: string): void {
    const iconNameCStr = cstr(iconName);
    gtk4.symbols.gtk_button_set_icon_name(this.ptr, iconNameCStr);
  }

  /** Use a custom widget, such as a box of icons and labels, as the content. */
  setChild(child: Widget | null): void {
    gtk4.symbols.gtk_button_set_child(this.ptr, child?.ptr ?? null);
  }

  // High-level signal connection for clicked
  onClick(callback: () => void): number {
    return this.connect("clicked", callback);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Button extends ButtonMethods {}
applyGenerated(Button, buttonMethods, "GtkButton");

export class ToggleButton extends Button {
  constructor(ptr?: Deno.PointerValue) {
    const actualPtr = ptr ?? gtk4.symbols.gtk_toggle_button_new();
    super(actualPtr);
  }

  setActive(active: boolean): void {
    gtk4.symbols.gtk_toggle_button_set_active(this.ptr, active);
  }

  getActive(): boolean {
    return gtk4.symbols.gtk_toggle_button_get_active(this.ptr);
  }

  onToggled(callback: () => void): number {
    return this.connect("toggled", callback);
  }

  /** Join a group of toggle buttons where only one can be active at a time. */
  setGroup(group: ToggleButton | null): void {
    gtk4.symbols.gtk_toggle_button_set_group(this.ptr, group?.ptr ?? null);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface ToggleButton extends ToggleButtonMethods {}
applyGenerated(ToggleButton, toggleButtonMethods, "GtkToggleButton");

// GTK Spinner
export class Spinner extends Widget {
  constructor() {
    const ptr = gtk4.symbols.gtk_spinner_new();
    super(ptr);
  }

  start(): void {
    gtk4.symbols.gtk_spinner_start(this.ptr);
  }

  stop(): void {
    gtk4.symbols.gtk_spinner_stop(this.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Spinner extends SpinnerMethods {}
applyGenerated(Spinner, spinnerMethods, "GtkSpinner");

// GTK Image
export class Image extends Widget {
  constructor(options?: { iconName?: string; file?: string }) {
    let ptr: Deno.PointerValue;
    if (options?.iconName) {
      ptr = gtk4.symbols.gtk_image_new_from_icon_name(cstr(options.iconName));
    } else if (options?.file) {
      ptr = gtk4.symbols.gtk_image_new_from_file(cstr(options.file));
    } else {
      // Default to empty image if no option provided, although usually you'd want one
      ptr = gtk4.symbols.gtk_image_new_from_icon_name(cstr("image-missing"));
    }
    super(ptr);
  }

  setPixelSize(size: number): void {
    gtk4.symbols.gtk_image_set_pixel_size(this.ptr, size);
  }

  setIconName(iconName: string): void {
    this.setProperty("icon-name", iconName);
  }

  setFile(file: string): void {
    const fileCStr = cstr(file);
    gtk4.symbols.gtk_image_set_from_file(this.ptr, fileCStr);
  }

  setFromIconName(iconName: string): void {
    const iconNameCStr = cstr(iconName);
    gtk4.symbols.gtk_image_set_from_icon_name(this.ptr, iconNameCStr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Image extends ImageMethods {}
applyGenerated(Image, imageMethods, "GtkImage");

// GTK Overlay
export class Overlay extends Widget {
  constructor() {
    const ptr = gtk4.symbols.gtk_overlay_new();
    super(ptr);
  }

  setChild(child: Widget): void {
    gtk4.symbols.gtk_overlay_set_child(this.ptr, child.ptr);
  }

  addOverlay(widget: Widget): void {
    gtk4.symbols.gtk_overlay_add_overlay(this.ptr, widget.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Overlay extends OverlayMethods {}
applyGenerated(Overlay, overlayMethods, "GtkOverlay");

// GTK Revealer: shows or hides its child with an animation
export class Revealer extends Widget {
  constructor() {
    super(gtk4.symbols.gtk_revealer_new());
  }

  setChild(child: Widget | null): void {
    gtk4.symbols.gtk_revealer_set_child(this.ptr, child?.ptr ?? null);
  }

  setRevealChild(reveal: boolean): void {
    gtk4.symbols.gtk_revealer_set_reveal_child(this.ptr, reveal);
  }

  getRevealChild(): boolean {
    return gtk4.symbols.gtk_revealer_get_reveal_child(this.ptr);
  }

  /** One of {@link RevealerTransitionType}. */
  setTransitionType(type: number): void {
    gtk4.symbols.gtk_revealer_set_transition_type(this.ptr, type);
  }

  /** Animation length in milliseconds. */
  setTransitionDuration(duration: number): void {
    gtk4.symbols.gtk_revealer_set_transition_duration(this.ptr, duration);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Revealer extends RevealerMethods {}
applyGenerated(Revealer, revealerMethods, "GtkRevealer");

// GtkHeaderBar (GTK4 version)
export class HeaderBar extends Widget {
  constructor() {
    const ptr = gtk4.symbols.gtk_header_bar_new();
    super(ptr);
  }

  packStart(child: Widget): void {
    gtk4.symbols.gtk_header_bar_pack_start(this.ptr, child.ptr);
  }

  packEnd(child: Widget): void {
    gtk4.symbols.gtk_header_bar_pack_end(this.ptr, child.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface HeaderBar extends HeaderBarMethods {}
applyGenerated(HeaderBar, headerBarMethods, "GtkHeaderBar");

// GTK CheckButton
export class CheckButton extends Widget {
  constructor(label?: string) {
    let ptr: Deno.PointerValue;
    if (label) {
      const labelCStr = cstr(label);
      ptr = gtk4.symbols.gtk_check_button_new_with_label(labelCStr);
    } else {
      ptr = gtk4.symbols.gtk_check_button_new();
    }
    super(ptr);
  }

  setActive(active: boolean): void {
    gtk4.symbols.gtk_check_button_set_active(this.ptr, active);
  }

  getActive(): boolean {
    return gtk4.symbols.gtk_check_button_get_active(this.ptr);
  }

  setLabel(label: string): void {
    const labelCStr = cstr(label);
    gtk4.symbols.gtk_check_button_set_label(this.ptr, labelCStr);
  }

  getLabel(): string | null {
    const ptr = gtk4.symbols.gtk_check_button_get_label(this.ptr);
    return ptr ? readCStr(ptr) : null;
  }

  setGroup(group: CheckButton): void {
    gtk4.symbols.gtk_check_button_set_group(this.ptr, group.ptr);
  }

  setInconsistent(inconsistent: boolean): void {
    gtk4.symbols.gtk_check_button_set_inconsistent(this.ptr, inconsistent);
  }

  getInconsistent(): boolean {
    return gtk4.symbols.gtk_check_button_get_inconsistent(this.ptr);
  }

  // High-level signal connection for toggled
  onToggled(callback: () => void): number {
    return this.connect("toggled", callback);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface CheckButton extends CheckButtonMethods {}
applyGenerated(CheckButton, checkButtonMethods, "GtkCheckButton");

// GTK Picture
export class Picture extends Widget {
  constructor(filename?: string) {
    const ptr = gtk4.symbols.gtk_picture_new();
    super(ptr);
    if (filename) {
      this.setFilename(filename);
    }
  }

  setFilename(filename: string): void {
    const filenameCStr = cstr(filename);
    gtk4.symbols.gtk_picture_set_filename(this.ptr, filenameCStr);
  }

  setCanShrink(canShrink: boolean): void {
    gtk4.symbols.gtk_picture_set_can_shrink(this.ptr, canShrink);
  }

  setKeepAspectRatio(keep: boolean): void {
    this.setProperty("keep-aspect-ratio", keep);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Picture extends PictureMethods {}
applyGenerated(Picture, pictureMethods, "GtkPicture");

// GTK DrawingArea
export class DrawingArea extends Widget {
  private drawCallback?: Deno.UnsafeCallback;

  constructor() {
    const ptr = gtk4.symbols.gtk_drawing_area_new();
    super(ptr);
  }

  setDrawFunc(
    callback: (
      area: DrawingArea,
      cr: CairoContext,
      width: number,
      height: number,
    ) => void,
  ): void {
    this.drawCallback = new Deno.UnsafeCallback(
      {
        parameters: ["pointer", "pointer", "i32", "i32", "pointer"],
        result: "void",
      },
      (
        _areaPtr: Deno.PointerValue,
        crPtr: Deno.PointerValue,
        width: number,
        height: number,
        _userData: Deno.PointerValue,
      ) => {
        const cr = new CairoContext(crPtr);
        callback(this, cr, width, height);
      },
    ) as unknown as Deno.UnsafeCallback;

    gtk4.symbols.gtk_drawing_area_set_draw_func(
      this.ptr,
      this.drawCallback.pointer as Deno.PointerValue,
      null,
      null,
    );
  }

  setContentWidth(width: number): void {
    gtk4.symbols.gtk_drawing_area_set_content_width(this.ptr, width);
  }

  setContentHeight(height: number): void {
    gtk4.symbols.gtk_drawing_area_set_content_height(this.ptr, height);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface DrawingArea extends DrawingAreaMethods {}
applyGenerated(DrawingArea, drawingAreaMethods, "GtkDrawingArea");

// GTK Frame
export class Frame extends Widget {
  constructor(label?: string) {
    const labelCStr = label ? cstr(label) : null;
    const ptr = gtk4.symbols.gtk_frame_new(labelCStr);
    super(ptr);
  }

  setChild(child: Widget): void {
    gtk4.symbols.gtk_frame_set_child(this.ptr, child.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Frame extends FrameMethods {}
applyGenerated(Frame, frameMethods, "GtkFrame");

// GTK ScrolledWindow extends GtkWidget
export class ScrolledWindow extends Widget {
  constructor() {
    const ptr = gtk4.symbols.gtk_scrolled_window_new();
    super(ptr);
  }

  setChild(child: Widget): void {
    gtk4.symbols.gtk_scrolled_window_set_child(this.ptr, child.ptr);
  }

  setMinContentHeight(height: number): void {
    gtk4.symbols.gtk_scrolled_window_set_min_content_height(this.ptr, height);
  }

  getVadjustment(): Adjustment {
    const ptr = gtk4.symbols.gtk_scrolled_window_get_vadjustment(this.ptr);
    return new Adjustment(ptr);
  }

  setPolicy(hscrollbarPolicy: number, vscrollbarPolicy: number): void {
    gtk4.symbols.gtk_scrolled_window_set_policy(
      this.ptr,
      hscrollbarPolicy,
      vscrollbarPolicy,
    );
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface ScrolledWindow extends ScrolledWindowMethods {}
applyGenerated(ScrolledWindow, scrolledWindowMethods, "GtkScrolledWindow");

// GTK ListBoxRow extends GtkWidget
export class ListBoxRow extends Widget {
  constructor(ptr?: Deno.PointerValue) {
    const actualPtr = ptr ?? gtk4.symbols.gtk_list_box_row_new();
    super(actualPtr);
  }

  setChild(child: Widget): void {
    gtk4.symbols.gtk_list_box_row_set_child(this.ptr, child.ptr);
  }

  getChild(): Widget | null {
    const ptr = gtk4.symbols.gtk_list_box_row_get_child(this.ptr);
    if (!ptr) return null;
    return GObject.fromPtr(ptr) as Widget;
  }

  getIndex(): number {
    return gtk4.symbols.gtk_list_box_row_get_index(this.ptr);
  }

  /** Tell the list box to re-run its sort and filter functions for this row. */
  changed(): void {
    gtk4.symbols.gtk_list_box_row_changed(this.ptr);
  }

  setActivatable(activatable: boolean): void {
    gtk4.symbols.gtk_list_box_row_set_activatable(this.ptr, activatable);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface ListBoxRow extends ListBoxRowMethods {}
applyGenerated(ListBoxRow, listBoxRowMethods, "GtkListBoxRow");

/** The registered wrapper for a borrowed row pointer, or a plain row wrapper. */
function borrowedRow(ptr: Deno.PointerValue): ListBoxRow {
  const existing = GObject.lookup(ptr);
  if (existing instanceof ListBoxRow) return existing;
  const row = Object.create(ListBoxRow.prototype) as ListBoxRow;
  row.ptr = ptr;
  return row;
}

// GTK ListBox extends GtkWidget
export class ListBox extends Widget {
  constructor() {
    const ptr = gtk4.symbols.gtk_list_box_new();
    super(ptr);
  }

  append(row: Widget): void {
    gtk4.symbols.gtk_list_box_append(this.ptr, row.ptr);
  }

  prepend(row: Widget): void {
    gtk4.symbols.gtk_list_box_prepend(this.ptr, row.ptr);
  }

  remove(row: Widget): void {
    gtk4.symbols.gtk_list_box_remove(this.ptr, row.ptr);
  }

  setSelectionMode(mode: number): void {
    gtk4.symbols.gtk_list_box_set_selection_mode(this.ptr, mode);
  }

  setShowSeparators(show: boolean): void {
    gtk4.symbols.gtk_list_box_set_show_separators(this.ptr, show);
  }

  setFilterFunc(callback: (row: ListBoxRow) => boolean): void {
    const cb = new Deno.UnsafeCallback(
      {
        parameters: ["pointer", "pointer"],
        result: "i32",
      },
      (rowPtr: Deno.PointerValue, _userData: Deno.PointerValue) =>
        Number(callback(borrowedRow(rowPtr))),
    );
    this.retainCallback(cb);
    gtk4.symbols.gtk_list_box_set_filter_func(
      this.ptr,
      cb.pointer,
      null,
      null,
    );
  }

  invalidateFilter(): void {
    gtk4.symbols.gtk_list_box_invalidate_filter(this.ptr);
  }

  /**
   * Order rows with a comparison function. Return a negative number when `a`
   * comes first, a positive number when `b` comes first, or 0 to keep them.
   * Rows receive the wrapper they were appended with when one exists.
   */
  setSortFunc(callback: (a: ListBoxRow, b: ListBoxRow) => number): void {
    const cb = new Deno.UnsafeCallback(
      {
        parameters: ["pointer", "pointer", "pointer"],
        result: "i32",
      },
      (aPtr, bPtr) => {
        const result = callback(borrowedRow(aPtr), borrowedRow(bPtr));
        return Number.isFinite(result) ? Math.sign(result) : 0;
      },
    );
    this.retainCallback(cb);
    gtk4.symbols.gtk_list_box_set_sort_func(this.ptr, cb.pointer, null, null);
  }

  invalidateSort(): void {
    gtk4.symbols.gtk_list_box_invalidate_sort(this.ptr);
  }

  /** Widget shown when the list has no visible rows. */
  setPlaceholder(placeholder: Widget | null): void {
    gtk4.symbols.gtk_list_box_set_placeholder(
      this.ptr,
      placeholder?.ptr ?? null,
    );
  }

  getSelectedRow(): ListBoxRow | null {
    const ptr = gtk4.symbols.gtk_list_box_get_selected_row(this.ptr);
    return ptr ? borrowedRow(ptr) : null;
  }

  selectRow(row: ListBoxRow | null): void {
    gtk4.symbols.gtk_list_box_select_row(this.ptr, row ? row.ptr : null);
  }

  // High-level signal connection for row-activated
  onRowActivated(callback: (row: ListBoxRow, index: number) => void): number {
    return this.connect("row-activated", (rowPtr: Deno.PointerValue) => {
      if (rowPtr) {
        const row = borrowedRow(rowPtr);
        callback(row, row.getIndex());
      }
    });
  }

  removeAll(): void {
    gtk4.symbols.gtk_list_box_remove_all(this.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface ListBox extends ListBoxMethods {}
applyGenerated(ListBox, listBoxMethods, "GtkListBox");

// GtkStringList extends GObject (implements GListModel)
export class StringList extends GObject {
  constructor(strings?: string[]) {
    const ptr = gtk4.symbols.gtk_string_list_new(null);
    super(ptr);
    if (strings) {
      for (const s of strings) {
        this.append(s);
      }
    }
  }

  append(text: string): void {
    const textCStr = cstr(text);
    gtk4.symbols.gtk_string_list_append(this.ptr, textCStr);
  }

  getString(position: number): string {
    const ptr = gtk4.symbols.gtk_string_list_get_string(this.ptr, position);
    return readCStr(ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface StringList extends StringListMethods {}
applyGenerated(StringList, stringListMethods, "GtkStringList");

// GTK DropDown extends GtkWidget
export class DropDown extends Widget {
  constructor(model?: GObject) {
    const ptr = gtk4.symbols.gtk_drop_down_new(model?.ptr ?? null, null);
    super(ptr);
  }

  getSelected(): number {
    return gtk4.symbols.gtk_drop_down_get_selected(this.ptr);
  }

  setSelected(position: number): void {
    gtk4.symbols.gtk_drop_down_set_selected(this.ptr, position);
  }

  // High-level signal connection for selection change
  onSelectedChanged(callback: (selectedIndex: number) => void): number {
    return this.connectNotify(
      "selected",
      (object) => callback(gtk4.symbols.gtk_drop_down_get_selected(object)),
    );
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface DropDown extends DropDownMethods {}
applyGenerated(DropDown, dropDownMethods, "GtkDropDown");

// GTK Entry extends GtkWidget
export class Entry extends Widget {
  override connect<Name extends WidgetMember<EntrySignals>>(
    signal: Name,
    callback: SignalHandler<EntrySignals, NoInfer<Name>>,
  ): number {
    return this.connectDeclared(
      signal,
      callback as (...args: never[]) => unknown,
      entrySignals,
    );
  }

  override setProperty<Name extends WidgetMember<EntryProperties>>(
    name: Name,
    value: PropertyValue<EntryProperties, NoInfer<Name>>,
  ): void {
    super.setProperty(name, value);
  }

  constructor(ptr?: Deno.PointerValue) {
    const actualPtr = ptr ?? gtk4.symbols.gtk_entry_new();
    super(actualPtr);
  }

  getText(): string {
    const ptr = gtk4.symbols.gtk_editable_get_text(this.ptr);
    return readCStr(ptr);
  }

  setText(text: string): void {
    const textCStr = cstr(text);
    gtk4.symbols.gtk_editable_set_text(this.ptr, textCStr);
  }

  setPlaceholderText(text: string): void {
    const textCStr = cstr(text);
    gtk4.symbols.gtk_entry_set_placeholder_text(this.ptr, textCStr);
  }

  selectRegion(start: number, end: number): void {
    gtk4.symbols.gtk_editable_select_region(this.ptr, start, end);
  }

  // High-level signal connection for activate (Enter key pressed)
  onActivate(callback: () => void): number {
    return this.connect("activate", callback);
  }

  // High-level signal connection for changed
  onChanged(callback: () => void): number {
    return this.connect("changed", callback);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Entry extends EntryMethods {}
applyGenerated(Entry, entryMethods, "GtkEntry");

export class SearchBar extends Widget {
  constructor(ptr?: Deno.PointerValue) {
    const actualPtr = ptr ?? gtk4.symbols.gtk_search_bar_new();
    super(actualPtr);
  }

  setChild(child: Widget): void {
    gtk4.symbols.gtk_search_bar_set_child(this.ptr, child.ptr);
  }

  setKeyCaptureWidget(widget: Widget): void {
    gtk4.symbols.gtk_search_bar_set_key_capture_widget(this.ptr, widget.ptr);
  }

  setSearchMode(searchMode: boolean): void {
    gtk4.symbols.gtk_search_bar_set_search_mode(this.ptr, searchMode);
  }

  getSearchMode(): boolean {
    return gtk4.symbols.gtk_search_bar_get_search_mode(this.ptr);
  }

  connectEntry(entry: Entry): void {
    gtk4.symbols.gtk_search_bar_connect_entry(this.ptr, entry.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface SearchBar extends SearchBarMethods {}
applyGenerated(SearchBar, searchBarMethods, "GtkSearchBar");

export class SearchEntry extends Entry {
  constructor(ptr?: Deno.PointerValue) {
    const actualPtr = ptr ?? gtk4.symbols.gtk_search_entry_new();
    super(actualPtr);
  }

  /** GtkSearchEntry is not a GtkEntry, so set the property directly. */
  override setPlaceholderText(text: string): void {
    this.setProperty("placeholder-text", text);
  }

  /** Runs shortly after the user stops typing. */
  onSearchChanged(callback: () => void): number {
    return GObject.prototype.connect.call(
      this,
      "search-changed",
      () => callback(),
    );
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface SearchEntry extends SearchEntryMethods {}
applyGenerated(SearchEntry, searchEntryMethods, "GtkSearchEntry");

// GTK Popover
export class Popover extends Widget {
  constructor() {
    const ptr = gtk4.symbols.gtk_popover_new();
    super(ptr);
  }

  override setParent(parent: Widget): void {
    gtk4.symbols.gtk_widget_set_parent(this.ptr, parent.ptr);
  }

  setChild(child: Widget): void {
    gtk4.symbols.gtk_popover_set_child(this.ptr, child.ptr);
  }

  popup(): void {
    gtk4.symbols.gtk_popover_popup(this.ptr);
  }

  popdown(): void {
    gtk4.symbols.gtk_popover_popdown(this.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Popover extends PopoverMethods {}
applyGenerated(Popover, popoverMethods, "GtkPopover");

export class ListItem<I extends GObject = GObject, C extends Widget = Widget>
  extends GObject {
  constructor(ptr: Deno.PointerValue) {
    super(ptr);
  }

  get item(): I {
    const ptr = gtk4.symbols.gtk_list_item_get_item(this.ptr);
    return GObject.fromPtr<I>(ptr);
  }

  get child(): C | null {
    const ptr = gtk4.symbols.gtk_list_item_get_child(this.ptr);
    return GObject.fromPtr<C>(ptr);
  }

  set child(child: Widget | null) {
    gtk4.symbols.gtk_list_item_set_child(this.ptr, child?.ptr ?? null);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface ListItem<
  I extends GObject = GObject,
  C extends Widget = Widget,
> extends ListItemMethods {}
applyGenerated(ListItem, listItemMethods, "GtkListItem");

export class SignalListItemFactory<
  I extends GObject = GObject,
  C extends Widget = Widget,
> extends GObject {
  constructor() {
    const ptr = gtk4.symbols.gtk_signal_list_item_factory_new();
    super(ptr);
  }

  onSetup(callback: (listItem: ListItem<I, C>) => void) {
    this.connect("setup", (ptr) => callback(new ListItem<I, C>(ptr)));
  }

  onBind(callback: (listItem: ListItem<I, C>) => void) {
    this.connect("bind", (ptr) => callback(new ListItem<I, C>(ptr)));
  }

  onUnbind(callback: (listItem: ListItem<I, C>) => void) {
    this.connect("unbind", (ptr) => callback(new ListItem<I, C>(ptr)));
  }

  onTeardown(callback: (listItem: ListItem<I, C>) => void) {
    this.connect("teardown", (ptr) => callback(new ListItem<I, C>(ptr)));
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface SignalListItemFactory<
  I extends GObject = GObject,
  C extends Widget = Widget,
> extends SignalListItemFactoryMethods {}
applyGenerated(
  SignalListItemFactory,
  signalListItemFactoryMethods,
  "GtkSignalListItemFactory",
);

export class SingleSelection extends GObject {
  constructor(model: GObject) {
    const ptr = gtk4.symbols.gtk_single_selection_new(model.ptr);
    super(ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface SingleSelection extends SingleSelectionMethods {}
applyGenerated(SingleSelection, singleSelectionMethods, "GtkSingleSelection");

export class ColumnViewColumn extends GObject {
  constructor(title: string, factory: GObject | null) {
    const ptr = gtk4.symbols.gtk_column_view_column_new(
      cstr(title),
      factory?.ptr ?? null,
    );
    super(ptr);
  }

  set expand(expand: boolean) {
    gtk4.symbols.gtk_column_view_column_set_expand(this.ptr, expand);
  }

  set title(title: string) {
    gtk4.symbols.gtk_column_view_column_set_title(this.ptr, cstr(title));
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface ColumnViewColumn extends ColumnViewColumnMethods {}
applyGenerated(
  ColumnViewColumn,
  columnViewColumnMethods,
  "GtkColumnViewColumn",
);

export class ColumnView extends Widget {
  constructor() {
    const ptr = gtk4.symbols.gtk_column_view_new(null);
    super(ptr);
  }

  appendColumn(column: ColumnViewColumn): void {
    gtk4.symbols.gtk_column_view_append_column(this.ptr, column.ptr);
  }

  addColumn<I extends GObject, C extends Widget>(params: {
    title: string;
    expand?: boolean;
    setup: () => C;
    bind: (item: I, child: C) => void;
    unbind?: (item: I, child: C) => void;
    teardown?: (child: C) => void;
  }): ColumnViewColumn {
    const factory = new SignalListItemFactory<I, C>();

    factory.onSetup((listItem) => {
      listItem.child = params.setup();
    });

    factory.onBind((listItem) => {
      const item = listItem.item;
      const child = listItem.child;
      if (item && child) params.bind(item, child);
    });

    if (params.unbind) {
      factory.onUnbind((listItem) => {
        const item = listItem.item;
        const child = listItem.child;
        if (item && child) params.unbind!(item, child);
      });
    }

    if (params.teardown) {
      factory.onTeardown((listItem) => {
        const child = listItem.child;
        if (child) params.teardown!(child);
      });
    }

    const column = new ColumnViewColumn(params.title, factory);
    if (params.expand) column.expand = true;
    this.appendColumn(column);
    return column;
  }

  set model(model: GObject | null) {
    gtk4.symbols.gtk_column_view_set_model(this.ptr, model?.ptr ?? null);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface ColumnView extends ColumnViewMethods {}
applyGenerated(ColumnView, columnViewMethods, "GtkColumnView");

// GtkMenuButton extends GtkWidget
export class MenuButton extends Widget {
  constructor() {
    const ptr = gtk4.symbols.gtk_menu_button_new();
    super(ptr);
  }

  setMenuModel(menu: Menu): void {
    this.setProperty("menu-model", menu);
  }

  setPrimary(primary: boolean): void {
    this.setProperty("primary", primary);
  }

  setIconName(iconName: string): void {
    this.setProperty("icon-name", iconName);
  }

  setPopover(popover: Widget): void {
    gtk4.symbols.gtk_menu_button_set_popover(this.ptr, popover.ptr);
  }

  setLabel(label: string): void {
    const labelCStr = cstr(label);
    gtk4.symbols.gtk_menu_button_set_label(this.ptr, labelCStr);
  }

  getLabel(): string {
    const ptr = gtk4.symbols.gtk_menu_button_get_label(this.ptr);
    return readCStr(ptr);
  }

  /** Use a custom widget as the button's content. */
  setChild(child: Widget | null): void {
    gtk4.symbols.gtk_menu_button_set_child(this.ptr, child?.ptr ?? null);
  }

  setAlwaysShowArrow(alwaysShowArrow: boolean): void {
    gtk4.symbols.gtk_menu_button_set_always_show_arrow(
      this.ptr,
      alwaysShowArrow,
    );
  }

  popdown(): void {
    gtk4.symbols.gtk_menu_button_popdown(this.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface MenuButton extends MenuButtonMethods {}
applyGenerated(MenuButton, menuButtonMethods, "GtkMenuButton");

// GtkBuilder extends GObject
export class Builder extends GObject {
  constructor() {
    const ptr = gtk4.symbols.gtk_builder_new();
    super(ptr);
  }

  addFromFile(filename: string): boolean {
    const filenameCStr = cstr(filename);
    return gtk4.symbols.gtk_builder_add_from_file(this.ptr, filenameCStr, null);
  }

  addFromString(uiDefinition: string): boolean {
    const uiCStr = cstr(uiDefinition);
    return gtk4.symbols.gtk_builder_add_from_string(
      this.ptr,
      uiCStr,
      BigInt(uiCStr.length - 1),
      null,
    );
  }

  getObject(name: string): Deno.PointerValue | null {
    const nameCStr = cstr(name);
    return gtk4.symbols.gtk_builder_get_object(this.ptr, nameCStr);
  }

  /**
   * Retrieves an object from the builder and wraps it in the specified high-level class.
   * This uses Object.create to bypass the constructor and wrap the existing pointer.
   */
  get<T extends GObject>(
    name: string,
    cls: { new (...args: any[]): T },
  ): T | null {
    const ptr = this.getObject(name);
    if (!ptr) return null;
    const obj = Object.create(cls.prototype) as T;
    (obj as any).ptr = ptr;
    return obj;
  }

  getWidget(name: string): Widget | null {
    const ptr = this.getObject(name);
    if (!ptr) return null;
    return new Widget(ptr);
  }

  getImage(name: string): Image | null {
    const ptr = this.getObject(name);
    if (!ptr) return null;
    const img = Object.create(Image.prototype) as Image;
    img.ptr = ptr;
    return img;
  }

  getWindow(name: string): Window | null {
    const ptr = this.getObject(name);
    if (!ptr) return null;
    return new Window(ptr);
  }

  getButton(name: string): Button | null {
    const ptr = this.getObject(name);
    if (!ptr) return null;
    const btn = Object.create(Button.prototype) as Button;
    btn.ptr = ptr;
    return btn;
  }

  getLabel(name: string): Label | null {
    const ptr = this.getObject(name);
    if (!ptr) return null;
    const lbl = Object.create(Label.prototype) as Label;
    lbl.ptr = ptr;
    return lbl;
  }

  getBox(name: string): Box | null {
    const ptr = this.getObject(name);
    if (!ptr) return null;
    const box = Object.create(Box.prototype) as Box;
    box.ptr = ptr;
    return box;
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Builder extends BuilderMethods {}
applyGenerated(Builder, builderMethods, "GtkBuilder");

/** Launch context that propagates the originating display's focus notification. */
export class GdkAppLaunchContext extends AppLaunchContext {
  constructor(ptr: NonNullable<Deno.PointerValue>) {
    super(ptr);
  }

  /** Use the GDK event timestamp associated with this launch, if available. */
  setTimestamp(timestamp: number): void {
    gtk4.symbols.gdk_app_launch_context_set_timestamp(this.ptr, timestamp);
  }
}

// GDK Display wrapper
export class Display extends GObject {
  private constructor(ptr: Deno.PointerValue) {
    super(ptr);
  }

  static getDefault(): Display | null {
    const ptr = gtk4.symbols.gdk_display_get_default();
    if (!ptr) return null;
    return new Display(ptr);
  }

  /** Create an owned context to pass to GIO when launching from this display. */
  getAppLaunchContext(): GdkAppLaunchContext {
    const ptr = gtk4.symbols.gdk_display_get_app_launch_context(this.ptr);
    if (!ptr) {
      throw new Error("Could not create a launch context for the display");
    }
    return new GdkAppLaunchContext(ptr);
  }

  getClipboard(): Clipboard {
    const ptr = gtk4.symbols.gdk_display_get_clipboard(this.ptr);
    return new (Clipboard as any)(ptr);
  }
}

// GDK Clipboard wrapper
export class Clipboard extends GObject {
  private constructor(ptr: Deno.PointerValue) {
    super(ptr);
  }

  set(text: string): void {
    const textCStr = cstr(text);
    gtk4.symbols.gdk_clipboard_set_text(this.ptr, textCStr);
  }

  setContent(content: ContentProvider): void {
    gtk4.symbols.gdk_clipboard_set_content(this.ptr, content.ptr);
  }

  readAsync(
    mimeTypes: string[],
    priority: number,
    cancellable: any,
    callback: (source: Clipboard, result: any) => void,
  ) {
    // mimeTypes: const char**
    // priority: int
    // cancellable: GCancellable*
    // callback: GAsyncReadyCallback

    const cb = new Deno.UnsafeCallback(
      {
        parameters: ["pointer", "pointer", "pointer"],
        result: "void",
      } as const,
      (
        _source: Deno.PointerValue,
        result: Deno.PointerValue,
        _userData: Deno.PointerValue,
      ) => {
        this.releaseCallback(cb);
        callback(this, result);
      },
    );
    this.retainCallback(cb);

    // Construct null terminated string array
    const ptrs = new BigUint64Array(mimeTypes.length + 1);
    mimeTypes.forEach((mime, i) => {
      const c = cstr(mime);
      ptrs[i] = BigInt(Deno.UnsafePointer.value(Deno.UnsafePointer.of(c)!));
    });
    ptrs[mimeTypes.length] = 0n;

    gtk4.symbols.gdk_clipboard_read_async(
      this.ptr,
      Deno.UnsafePointer.of(ptrs),
      priority,
      cancellable,
      cb.pointer,
      null,
    );
  }

  readFinish(result: any): [any, string] {
    const outMime = new BigUint64Array(1);
    const streamPtr = gtk4.symbols.gdk_clipboard_read_finish(
      this.ptr,
      result,
      Deno.UnsafePointer.of(outMime),
      null,
    );
    // outMime is char** ? No, char** out_mime_type.
    const mimePtr = Deno.UnsafePointer.create(outMime[0]);
    const mime = mimePtr ? readCStr(mimePtr) : "";
    return [streamPtr, mime];
  }

  readTextAsync(
    cancellable: any,
    callback: (source: Clipboard, result: any) => void,
  ) {
    const cb = new Deno.UnsafeCallback(
      {
        parameters: ["pointer", "pointer", "pointer"],
        result: "void",
      } as const,
      (
        _source: Deno.PointerValue,
        result: Deno.PointerValue,
        _userData: Deno.PointerValue,
      ) => {
        this.releaseCallback(cb);
        callback(this, result);
      },
    );
    this.retainCallback(cb);
    gtk4.symbols.gdk_clipboard_read_text_async(
      this.ptr,
      cancellable,
      cb.pointer,
      null,
    );
  }

  readTextFinish(result: any): string {
    const ptr = gtk4.symbols.gdk_clipboard_read_text_finish(
      this.ptr,
      result,
      null,
    );
    if (!ptr) return "";
    try {
      return readCStr(ptr);
    } finally {
      glib.symbols.g_free(ptr);
    }
  }

  readTextureAsync(
    cancellable: any,
    callback: (source: Clipboard, result: any) => void,
  ) {
    const cb = new Deno.UnsafeCallback(
      {
        parameters: ["pointer", "pointer", "pointer"],
        result: "void",
      } as const,
      (
        _source: Deno.PointerValue,
        result: Deno.PointerValue,
        _userData: Deno.PointerValue,
      ) => {
        this.releaseCallback(cb);
        callback(this, result);
      },
    );
    this.retainCallback(cb);
    gtk4.symbols.gdk_clipboard_read_texture_async(
      this.ptr,
      cancellable,
      cb.pointer,
      null,
    );
  }

  readTextureFinish(result: any): Texture {
    const ptr = gtk4.symbols.gdk_clipboard_read_texture_finish(
      this.ptr,
      result,
      null,
    );
    return new Texture(ptr);
  }
}

// GdkTexture: pixel data, e.g. what a renderer drew (`saveToPng`, sizes)
export class Texture extends GObject {
  constructor(ptr: Deno.PointerValue) {
    super(ptr);
  }

  /**
   * Load an image file (PNG, JPEG, TIFF and what gdk-pixbuf reads). Throws a
   * `GError` when the file can't be read or decoded.
   */
  static newFromFilename(path: string): Texture {
    const error = new ErrorSlot();
    const ptr = gtk4.symbols.gdk_texture_new_from_filename(
      cstr(path),
      error.pointer,
    );
    error.check();
    return owned<Texture>(ptr)!;
  }
}

// Methods generated from GIR, such as saveToPng and getWidth.
export interface Texture extends TextureMethods {}
applyGenerated(Texture, textureMethods, "GdkTexture");

// ============================================================================
// Drawing widgets into images: snapshots, render nodes and renderers
// ============================================================================

/**
 * GtkSnapshot: records drawing operations as render nodes. Paint into it,
 * e.g. with a `WidgetPaintable`, then take the result with `toNode()`.
 */
export class Snapshot extends GObject {
  constructor() {
    super(gtk4.symbols.gtk_snapshot_new());
  }
}

// Methods generated from GIR, such as scale, save, restore and toNode.
export interface Snapshot extends SnapshotMethods {}
applyGenerated(Snapshot, snapshotMethods, "GtkSnapshot");

/** GtkWidgetPaintable: a paintable that draws what a widget shows. */
export class WidgetPaintable extends GObject {
  constructor(widget: Widget | null = null) {
    super(gtk4.symbols.gtk_widget_paintable_new(widget?.ptr ?? null));
  }
}

// Methods generated from GIR, with GdkPaintable's (snapshot, sizes).
export interface WidgetPaintable extends WidgetPaintableMethods {}
applyGenerated(WidgetPaintable, widgetPaintableMethods, "GtkWidgetPaintable");

/**
 * GskRenderNode: one node of a scene graph, such as the one a `Snapshot`
 * records. Not a GObject: the wrapper holds a reference, dropped by
 * `unref()` or when the wrapper is collected.
 */
export class RenderNode extends Refcounted {
  /** @internal */
  static readonly counting: Counting = {
    ref: (ptr) => gtk4.symbols.gsk_render_node_ref(ptr),
    unref: (ptr) => gtk4.symbols.gsk_render_node_unref(ptr),
  };

  /** @internal Wraps `ptr`, taking over one reference. */
  protected constructor(ptr: Deno.PointerValue) {
    super(ptr, RenderNode.counting);
  }
}

// Methods generated from GIR, such as getNodeType and writeToFile.
export interface RenderNode extends RenderNodeMethods {}
applyGenerated(RenderNode, renderNodeMethods, "GskRenderNode");

/** GskTransformNode: draws its child with a transform applied. */
export class TransformNode extends RenderNode {
  constructor(child: RenderNode, transform: Transform | null) {
    super(
      gtk4.symbols.gsk_transform_node_new(child.ptr, transform?.ptr ?? null),
    );
  }
}

// Methods generated from GIR: getChild and getTransform.
export interface TransformNode extends TransformNodeMethods {}
applyGenerated(TransformNode, transformNodeMethods, "GskTransformNode");

/**
 * GskTransform: an immutable 2D or 3D transform. Each step returns a new
 * transform and leaves this one as it was:
 * `new Transform().scale(2, 2).rotate(90)`.
 */
export class Transform extends Refcounted {
  /** @internal */
  static readonly counting: Counting = {
    ref: (ptr) => gtk4.symbols.gsk_transform_ref(ptr),
    unref: (ptr) => gtk4.symbols.gsk_transform_unref(ptr),
  };

  /** The identity transform. */
  constructor() {
    super(gtk4.symbols.gsk_transform_new(), Transform.counting);
  }
}

// Methods generated from GIR, such as scale, rotate and toString.
export interface Transform extends TransformMethods {}
applyGenerated(Transform, transformMethods, "GskTransform");

/** GskRenderer: draws render nodes, e.g. into a `Texture`. */
export class Renderer extends GObject {
  /**
   * Draw `root` into a new texture covering the node's bounds. The renderer
   * must be realized (`realizeForDisplay`).
   */
  renderTexture(root: RenderNode): Texture {
    const ptr = gtk4.symbols.gsk_renderer_render_texture(
      this.ptr,
      root.ptr,
      null,
    );
    return owned<Texture>(ptr)!;
  }
}

// Methods generated from GIR, such as realizeForDisplay and unrealize.
export interface Renderer extends RendererMethods {}
applyGenerated(Renderer, rendererMethods, "GskRenderer");

/** GskCairoRenderer: renders on the CPU with Cairo, on any backend. */
export class CairoRenderer extends Renderer {
  constructor() {
    super(gtk4.symbols.gsk_cairo_renderer_new());
  }
}

// Methods generated from GIR (none of its own beyond Renderer's).
export interface CairoRenderer extends CairoRendererMethods {}
applyGenerated(CairoRenderer, cairoRendererMethods, "GskCairoRenderer");

export class ContentProvider extends GObject {
  constructor(ptr: Deno.PointerValue) {
    super(ptr);
  }

  static newForBytes(mimeType: string, bytes: Uint8Array): ContentProvider {
    const bytesPtr = glib.symbols.g_bytes_new(
      bytes as any,
      BigInt(bytes.length),
    );
    const ptr = gtk4.symbols.gdk_content_provider_new_for_bytes(
      cstr(mimeType),
      bytesPtr,
    );
    // bytesPtr is ref counted by content provider?
    // According to docs, gdk_content_provider_new_for_bytes takes a reference to bytes.
    // So we should unref our local reference if it's not "take".
    // Actually, gdk_content_provider_new_for_bytes takes GBytes*
    // GLib functions usually take ownership or add a ref.
    // GdkContentProvider * gdk_content_provider_new_for_bytes (const char *mime_type, GBytes *bytes);
    // It says: "The GBytes are used by the content provider and must not be modified or freed until the content provider is destroyed."
    // Usually it adds a ref.
    glib.symbols.g_bytes_unref(bytesPtr);
    return new ContentProvider(ptr);
  }

  static newUnion(providers: ContentProvider[]): ContentProvider {
    const ptrs = new BigUint64Array(providers.length);
    providers.forEach((p, i) => {
      ptrs[i] = BigInt(Deno.UnsafePointer.value(p.ptr));
    });
    const ptr = gtk4.symbols.gdk_content_provider_new_union(
      ptrs,
      BigInt(providers.length),
    );
    return new ContentProvider(ptr);
  }
}

// GTK IconTheme wrapper
export class IconTheme extends GObject {
  private constructor(ptr: Deno.PointerValue) {
    super(ptr);
  }

  static getForDisplay(display: Display): IconTheme | null {
    const ptr = gtk4.symbols.gtk_icon_theme_get_for_display(display.ptr);
    if (!ptr) return null;
    return new IconTheme(ptr);
  }

  hasIcon(iconName: string): boolean {
    const iconNameCStr = cstr(iconName);
    return gtk4.symbols.gtk_icon_theme_has_icon(this.ptr, iconNameCStr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface IconTheme extends IconThemeMethods {}
applyGenerated(IconTheme, iconThemeMethods, "GtkIconTheme");

export function addAction(app: Application, action: SimpleAction): void {
  gio.symbols.g_action_map_add_action(app.ptr, action.ptr);
}

// New additions

export class CssProvider extends GObject {
  constructor() {
    const ptr = gtk4.symbols.gtk_css_provider_new();
    super(ptr);
  }

  loadFromData(data: string): void {
    const dataCStr = cstr(data);
    gtk4.symbols.gtk_css_provider_load_from_data(
      this.ptr,
      dataCStr,
      BigInt(-1),
    );
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface CssProvider extends CssProviderMethods {}
applyGenerated(CssProvider, cssProviderMethods, "GtkCssProvider");

export class StyleContext extends GObject {
  constructor(ptr: Deno.PointerValue) {
    super(ptr);
  }

  addClass(className: string): void {
    const classNameCStr = cstr(className);
    gtk4.symbols.gtk_style_context_add_class(this.ptr, classNameCStr);
  }

  removeClass(className: string): void {
    const classNameCStr = cstr(className);
    gtk4.symbols.gtk_style_context_remove_class(this.ptr, classNameCStr);
  }

  static addProviderForDisplay(
    display: Display,
    provider: CssProvider,
    priority: number,
  ): void {
    gtk4.symbols.gtk_style_context_add_provider_for_display(
      display.ptr,
      provider.ptr,
      priority,
    );
  }
}

export class EventController extends GObject {}

export class Cursor extends GObject {
  static newFromName(name: string, fallback: Cursor | null): Cursor | null {
    const nameCStr = cstr(name);
    const ptr = gtk4.symbols.gdk_cursor_new_from_name(
      nameCStr,
      fallback ? fallback.ptr : null,
    );
    if (!ptr) return null;
    return new Cursor(ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface EventController extends EventControllerMethods {}
applyGenerated(EventController, eventControllerMethods, "GtkEventController");

export class EventControllerKey extends EventController {
  constructor() {
    const ptr = gtk4.symbols.gtk_event_controller_key_new();
    super(ptr);
  }

  onKeyPressed(
    callback: (keyval: number, keycode: number, state: number) => boolean,
  ): number {
    const cb = new Deno.UnsafeCallback(
      {
        parameters: ["pointer", "u32", "u32", "i32", "pointer"],
        result: "i32",
      } as const,
      (
        _self: Deno.PointerValue,
        keyval: number,
        keycode: number,
        state: number,
        _userData: Deno.PointerValue,
      ) => {
        return Number(callback(keyval, keycode, state));
      },
    );
    return this.connectNative("key-pressed", cb);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface EventControllerKey extends EventControllerKeyMethods {}
applyGenerated(
  EventControllerKey,
  eventControllerKeyMethods,
  "GtkEventControllerKey",
);

/** Tracks the pointer entering, leaving and moving over a widget. */
export class EventControllerMotion extends EventController {
  constructor() {
    super(gtk4.symbols.gtk_event_controller_motion_new());
  }

  onEnter(callback: (x: number, y: number) => void): number {
    const cb = new Deno.UnsafeCallback(
      { parameters: ["pointer", "f64", "f64", "pointer"], result: "void" },
      (_self, x, y) => callback(x, y),
    );
    return this.connectNative("enter", cb);
  }

  onLeave(callback: () => void): number {
    const cb = new Deno.UnsafeCallback(
      { parameters: ["pointer", "pointer"], result: "void" },
      () => callback(),
    );
    return this.connectNative("leave", cb);
  }

  /** Whether the pointer is over the widget or one of its children. */
  containsPointer(): boolean {
    return gtk4.symbols.gtk_event_controller_motion_contains_pointer(this.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface EventControllerMotion extends EventControllerMotionMethods {}
applyGenerated(
  EventControllerMotion,
  eventControllerMotionMethods,
  "GtkEventControllerMotion",
);

export const GDK_ACTION_COPY = 1 << 0;

export class DropTarget extends EventController {
  constructor(type: number | bigint, actions: number, ptr?: Deno.PointerValue) {
    const actualPtr = ptr ??
      gtk4.symbols.gtk_drop_target_new(BigInt(type), actions);
    super(actualPtr);
  }

  static newForMimeTypes(mimeTypes: string[], actions: number): DropTarget {
    try {
      const formats = buildGdkFormats(mimeTypes);

      const gtypeName = cstr("GtkDropTarget");
      const dropTargetType = gobject.symbols.g_type_from_name(gtypeName);
      if (!dropTargetType) return new DropTarget(G_TYPE_STRING, actions);
      const keyGtype = gtk4.symbols.gdk_content_formats_get_type();

      const fmtName = cstr("formats");
      const nameBuf = new ArrayBuffer(8);
      new BigUint64Array(nameBuf)[0] = BigInt(
        Deno.UnsafePointer.value(Deno.UnsafePointer.of(fmtName)),
      );

      const fmtValue = createGValue();
      gobject.symbols.g_value_init(Deno.UnsafePointer.of(fmtValue), keyGtype);
      gobject.symbols.g_value_take_boxed(
        Deno.UnsafePointer.of(fmtValue),
        formats,
      );

      const fmtValuePtr = Deno.UnsafePointer.of(fmtValue)!;

      const ptr = gobject.symbols.g_object_new_with_properties(
        dropTargetType,
        1,
        Deno.UnsafePointer.of(nameBuf),
        fmtValuePtr,
      );

      gobject.symbols.g_value_unset(fmtValuePtr);

      if (!ptr) return new DropTarget(G_TYPE_STRING, actions);

      return new DropTarget(0, 0, ptr);
    } catch (e) {
      console.warn("newForMimeTypes failed, falling back to G_TYPE_STRING:", e);
      return new DropTarget(G_TYPE_STRING, actions);
    }
  }

  onTextDrop(
    callback: (text: string, x: number, y: number) => boolean,
  ): number {
    const cb = new Deno.UnsafeCallback(
      {
        parameters: ["pointer", "pointer", "f64", "f64", "pointer"],
        result: "i32",
      } as const,
      (
        _self: Deno.PointerValue,
        value: Deno.PointerValue,
        x: number,
        y: number,
        _userData: Deno.PointerValue,
      ) => {
        const strPtr = gobject.symbols.g_value_get_string(value);
        const text = strPtr ? readCStr(strPtr) : "";
        return Number(callback(text, x, y));
      },
    );
    return this.connectNative("drop", cb);
  }

  onDrop(
    callback: (value: Deno.PointerValue, x: number, y: number) => boolean,
  ): number {
    const cb = new Deno.UnsafeCallback(
      {
        parameters: ["pointer", "pointer", "f64", "f64", "pointer"],
        result: "i32",
      } as const,
      (
        _self: Deno.PointerValue,
        value: Deno.PointerValue,
        x: number,
        y: number,
        _userData: Deno.PointerValue,
      ) => {
        const objPtr = gobject.symbols.g_value_get_object(value);
        return Number(callback(objPtr, x, y));
      },
    );
    return this.connectNative("drop", cb);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface DropTarget extends DropTargetMethods {}
applyGenerated(DropTarget, dropTargetMethods, "GtkDropTarget");

function buildGdkFormats(mimeTypes: string[]): Deno.PointerValue {
  const builder = gtk4.symbols.gdk_content_formats_builder_new();
  for (const mime of mimeTypes) {
    gtk4.symbols.gdk_content_formats_builder_add_mime_type(builder, cstr(mime));
  }
  gtk4.symbols.gdk_content_formats_builder_add_gtype(
    builder,
    BigInt(G_TYPE_STRING),
  );
  const formats = gtk4.symbols.gdk_content_formats_builder_to_formats(builder);
  gtk4.symbols.gdk_content_formats_builder_unref(builder);
  return formats;
}

export class FileDialog extends GObject {
  constructor(ptr?: Deno.PointerValue) {
    const actualPtr = ptr ?? gtk4.symbols.gtk_file_dialog_new();
    super(actualPtr);
  }
  setTitle(title: string): void {
    gtk4.symbols.gtk_file_dialog_set_title(this.ptr, cstr(title));
  }
  setFilters(filters: GObject): void {
    gtk4.symbols.gtk_file_dialog_set_filters(this.ptr, filters.ptr);
  }
  setDefaultFilter(filter: FileFilter): void {
    gtk4.symbols.gtk_file_dialog_set_default_filter(this.ptr, filter.ptr);
  }
  open(
    parent: Window,
    cancellable: GObject | null,
    callback: (source: FileDialog, result: Deno.PointerValue) => void,
  ): void {
    const cb = new Deno.UnsafeCallback(
      {
        parameters: ["pointer", "pointer", "pointer"],
        result: "void",
      } as const,
      (
        sourcePtr: Deno.PointerValue,
        result: Deno.PointerValue,
        _userData: Deno.PointerValue,
      ) => {
        this.releaseCallback(cb);
        callback(new FileDialog(sourcePtr), result);
      },
    );
    this.retainCallback(cb);
    gtk4.symbols.gtk_file_dialog_open(
      this.ptr,
      parent.ptr,
      cancellable ? cancellable.ptr : null,
      cb.pointer,
      null,
    );
  }
  openFinish(result: Deno.PointerValue): File | null {
    const ptr = gtk4.symbols.gtk_file_dialog_open_finish(
      this.ptr,
      result,
      null,
    );
    return ptr ? new File(ptr) : null;
  }

  openFile(parent: Window): Promise<File | null> {
    return new Promise((resolve) => {
      this.open(parent, null, (source, result) => {
        resolve(source.openFinish(result));
      });
    });
  }

  selectFolder(
    parent: Window,
    cancellable: GObject | null,
    callback: (source: FileDialog, result: Deno.PointerValue) => void,
  ): void {
    const cb = new Deno.UnsafeCallback(
      {
        parameters: ["pointer", "pointer", "pointer"],
        result: "void",
      } as const,
      (
        sourcePtr: Deno.PointerValue,
        result: Deno.PointerValue,
        _userData: Deno.PointerValue,
      ) => {
        this.releaseCallback(cb);
        callback(new FileDialog(sourcePtr), result);
      },
    );
    this.retainCallback(cb);
    gtk4.symbols.gtk_file_dialog_select_folder(
      this.ptr,
      parent.ptr,
      cancellable ? cancellable.ptr : null,
      cb.pointer,
      null,
    );
  }
  selectFolderFinish(result: Deno.PointerValue): File | null {
    const ptr = gtk4.symbols.gtk_file_dialog_select_folder_finish(
      this.ptr,
      result,
      null,
    );
    return ptr ? new File(ptr) : null;
  }

  selectFolderAsync(parent: Window): Promise<File | null> {
    return new Promise((resolve) => {
      this.selectFolder(parent, null, (source, result) => {
        resolve(source.selectFolderFinish(result));
      });
    });
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface FileDialog extends FileDialogMethods {}
applyGenerated(FileDialog, fileDialogMethods, "GtkFileDialog");

export class FileFilter extends GObject {
  constructor() {
    const ptr = gtk4.symbols.gtk_file_filter_new();
    super(ptr);
  }
  static getType(): bigint {
    return BigInt(gtk4.symbols.gtk_file_filter_get_type());
  }
  setName(name: string): void {
    gtk4.symbols.gtk_file_filter_set_name(this.ptr, cstr(name));
  }
  addPattern(pattern: string): void {
    gtk4.symbols.gtk_file_filter_add_pattern(this.ptr, cstr(pattern));
  }
  addMimeType(mimeType: string): void {
    gtk4.symbols.gtk_file_filter_add_mime_type(this.ptr, cstr(mimeType));
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface FileFilter extends FileFilterMethods {}
applyGenerated(FileFilter, fileFilterMethods, "GtkFileFilter");

export class PopoverMenu extends Widget {
  constructor(model?: Menu) {
    const ptr = gtk4.symbols.gtk_popover_menu_new_from_model(
      model ? model.ptr : null,
    );
    super(ptr);
  }
  setMenuModel(model: Menu): void {
    gtk4.symbols.gtk_popover_menu_set_menu_model(this.ptr, model.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface PopoverMenu extends PopoverMenuMethods {}
applyGenerated(PopoverMenu, popoverMenuMethods, "GtkPopoverMenu");

export class GestureClick extends EventController {
  constructor() {
    const ptr = gtk4.symbols.gtk_gesture_click_new();
    super(ptr);
  }
  onReleased(
    callback: (n_press: number, x: number, y: number) => void,
  ): number {
    const cb = new Deno.UnsafeCallback(
      {
        parameters: ["pointer", "i32", "f64", "f64", "pointer"],
        result: "void",
      } as const,
      (
        _self: Deno.PointerValue,
        n_press: number,
        x: number,
        y: number,
        _userData: Deno.PointerValue,
      ) => {
        callback(n_press, x, y);
      },
    );
    return this.connectNative("released", cb);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface GestureClick extends GestureClickMethods {}
applyGenerated(GestureClick, gestureClickMethods, "GtkGestureClick");

export function unixSignalAdd(signum: number, callback: () => boolean): number {
  return glibUnixSignalAdd(signum, callback);
}

export function typeFromName(name: string): number | bigint {
  return gobject.symbols.g_type_from_name(cstr(name));
}

// GTK ProgressBar
export class ProgressBar extends Widget {
  constructor() {
    const ptr = gtk4.symbols.gtk_progress_bar_new();
    super(ptr);
  }

  setFraction(fraction: number): void {
    gtk4.symbols.gtk_progress_bar_set_fraction(this.ptr, fraction);
  }

  getFraction(): number {
    return gtk4.symbols.gtk_progress_bar_get_fraction(this.ptr);
  }

  setText(text: string): void {
    const textCStr = cstr(text);
    gtk4.symbols.gtk_progress_bar_set_text(this.ptr, textCStr);
  }

  setShowText(showText: boolean): void {
    gtk4.symbols.gtk_progress_bar_set_show_text(this.ptr, showText);
  }

  pulse(): void {
    gtk4.symbols.gtk_progress_bar_pulse(this.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface ProgressBar extends ProgressBarMethods {}
applyGenerated(ProgressBar, progressBarMethods, "GtkProgressBar");

// GTK LevelBar
export class LevelBar extends Widget {
  constructor() {
    const ptr = gtk4.symbols.gtk_level_bar_new();
    super(ptr);
  }

  setValue(value: number): void {
    gtk4.symbols.gtk_level_bar_set_value(this.ptr, value);
  }

  setMinValue(value: number): void {
    gtk4.symbols.gtk_level_bar_set_min_value(this.ptr, value);
  }

  setMaxValue(value: number): void {
    gtk4.symbols.gtk_level_bar_set_max_value(this.ptr, value);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface LevelBar extends LevelBarMethods {}
applyGenerated(LevelBar, levelBarMethods, "GtkLevelBar");

// GTK Grid
export class Grid extends Widget {
  constructor() {
    const ptr = gtk4.symbols.gtk_grid_new();
    super(ptr);
  }

  attach(
    child: Widget,
    column: number,
    row: number,
    width: number,
    height: number,
  ): void {
    gtk4.symbols.gtk_grid_attach(
      this.ptr,
      child.ptr,
      column,
      row,
      width,
      height,
    );
  }

  setColumnSpacing(spacing: number): void {
    gtk4.symbols.gtk_grid_set_column_spacing(this.ptr, spacing);
  }

  setRowSpacing(spacing: number): void {
    gtk4.symbols.gtk_grid_set_row_spacing(this.ptr, spacing);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Grid extends GridMethods {}
applyGenerated(Grid, gridMethods, "GtkGrid");

// GTK SizeGroup
export class SizeGroup extends GObject {
  constructor(mode: number) {
    const ptr = gtk4.symbols.gtk_size_group_new(mode);
    super(ptr);
  }

  addWidget(widget: Widget): void {
    gtk4.symbols.gtk_size_group_add_widget(this.ptr, widget.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface SizeGroup extends SizeGroupMethods {}
applyGenerated(SizeGroup, sizeGroupMethods, "GtkSizeGroup");

// GTK TextView
export class TextView extends Widget {
  constructor(ptr?: Deno.PointerValue) {
    const actualPtr = ptr ?? gtk4.symbols.gtk_text_view_new();
    super(actualPtr);
  }

  getBuffer(): TextBuffer {
    const ptr = gtk4.symbols.gtk_text_view_get_buffer(this.ptr);
    return new TextBuffer(ptr);
  }

  setMonospace(monospace: boolean): void {
    gtk4.symbols.gtk_text_view_set_monospace(this.ptr, monospace);
  }

  setEditable(editable: boolean): void {
    gtk4.symbols.gtk_text_view_set_editable(this.ptr, editable);
  }

  setCursorVisible(visible: boolean): void {
    gtk4.symbols.gtk_text_view_set_cursor_visible(this.ptr, visible);
  }

  scrollToMark(
    mark: Deno.PointerValue,
    withinMargin: number,
    useAlign: boolean,
    xalign: number,
    yalign: number,
  ): void {
    gtk4.symbols.gtk_text_view_scroll_to_mark(
      this.ptr,
      mark,
      withinMargin,
      useAlign,
      xalign,
      yalign,
    );
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface TextView extends TextViewMethods {}
applyGenerated(TextView, textViewMethods, "GtkTextView");

// GTK Switch
export class Switch extends Widget {
  constructor() {
    const ptr = gtk4.symbols.gtk_switch_new();
    super(ptr);
  }

  setActive(active: boolean): void {
    gtk4.symbols.gtk_switch_set_active(this.ptr, active);
  }

  getActive(): boolean {
    return gtk4.symbols.gtk_switch_get_active(this.ptr);
  }

  onActivate(callback: () => void): number {
    return this.connect("notify::active", callback);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface Switch extends SwitchMethods {}
applyGenerated(Switch, switchMethods, "GtkSwitch");

/**
 * A tag that styles ranges of a `TextBuffer`, made by
 * `TextBuffer.createTag()`. Its buffer owns it: use it while the buffer is
 * alive, and don't `unref()` it.
 */
export class TextTag extends GObject {
  private constructor(ptr: Deno.PointerValue) {
    super(ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface TextTag extends TextTagMethods {}
applyGenerated(TextTag, textTagMethods, "GtkTextTag");

export class TextBuffer extends GObject {
  /** Create an empty buffer, or wrap an existing one. */
  constructor(ptr?: Deno.PointerValue) {
    super(ptr === undefined ? gtk4.symbols.gtk_text_buffer_new(null) : ptr);
  }

  setText(text: string, len: number): void {
    gtk4.symbols.gtk_text_buffer_set_text(this.ptr, cstr(text), len);
  }

  insert(iter: Uint8Array, text: string, len: number = -1): void {
    gtk4.symbols.gtk_text_buffer_insert(
      this.ptr,
      Deno.UnsafePointer.of(iter as BufferSource),
      cstr(text),
      len,
    );
  }

  createMark(
    markName: string | null,
    where: Uint8Array,
    leftGravity: boolean,
  ): Deno.PointerValue {
    return gtk4.symbols.gtk_text_buffer_create_mark(
      this.ptr,
      markName ? cstr(markName) : null,
      Deno.UnsafePointer.of(where as BufferSource),
      leftGravity,
    );
  }

  getText(
    start: Uint8Array,
    end: Uint8Array,
    includeHiddenChars: boolean,
  ): string {
    const ptr = gtk4.symbols.gtk_text_buffer_get_text(
      this.ptr,
      Deno.UnsafePointer.of(start as BufferSource),
      Deno.UnsafePointer.of(end as BufferSource),
      includeHiddenChars,
    );
    const text = readCStr(ptr);
    if (ptr) glib.symbols.g_free(ptr);
    return text;
  }

  getBounds(): { start: Uint8Array; end: Uint8Array } {
    const start = new Uint8Array(new ArrayBuffer(256));
    const end = new Uint8Array(new ArrayBuffer(256));
    gtk4.symbols.gtk_text_buffer_get_bounds(
      this.ptr,
      Deno.UnsafePointer.of(start),
      Deno.UnsafePointer.of(end),
    );
    return { start, end };
  }

  getIterAtOffset(offset: number): Uint8Array {
    const iter = new Uint8Array(new ArrayBuffer(256));
    gtk4.symbols.gtk_text_buffer_get_iter_at_offset(
      this.ptr,
      Deno.UnsafePointer.of(iter),
      offset,
    );
    return iter;
  }

  getIterAtLine(line: number): Uint8Array {
    const iter = new Uint8Array(new ArrayBuffer(256));
    gtk4.symbols.gtk_text_buffer_get_iter_at_line(
      this.ptr,
      Deno.UnsafePointer.of(iter as BufferSource),
      line,
    );
    return iter;
  }

  setIterLineOffset(iter: Uint8Array, offset: number): void {
    gtk4.symbols.gtk_text_iter_set_line_offset(
      Deno.UnsafePointer.of(iter as BufferSource),
      offset,
    );
  }

  getStartIter(): Uint8Array {
    const iter = new Uint8Array(new ArrayBuffer(256));
    gtk4.symbols.gtk_text_buffer_get_start_iter(
      this.ptr,
      Deno.UnsafePointer.of(iter),
    );
    return iter;
  }

  getEndIter(): Uint8Array {
    const iter = new Uint8Array(new ArrayBuffer(256));
    gtk4.symbols.gtk_text_buffer_get_end_iter(
      this.ptr,
      Deno.UnsafePointer.of(iter),
    );
    return iter;
  }

  /**
   * Create a tag and add it to the buffer's tag table. `properties` are
   * pairs of a `GtkTextTag` property name and its value:
   * `createTag("error", "foreground", "red", "weight", 700)`. A null name
   * makes an anonymous tag. Throws if the buffer already has a tag with this
   * name.
   */
  createTag(tagName: string | null, ...properties: unknown[]): TextTag {
    if (properties.length % 2) {
      throw new TypeError("createTag takes pairs of property name and value");
    }
    // The properties are set one by one: the C function takes them as
    // variadic arguments, whose types and calling convention FFI can't follow.
    const tag = borrowed<TextTag>(
      gtk4.symbols.gtk_text_buffer_create_tag(
        this.ptr,
        cstrOrNull(tagName),
        null,
        null,
        null,
      ),
    );
    if (!tag) throw new Error(`Could not create the text tag "${tagName}"`);
    for (let i = 0; i < properties.length; i += 2) {
      tag.setProperty(String(properties[i]), properties[i + 1]);
    }
    return tag;
  }

  createTagEmpty(tagName: string): TextTag {
    return this.createTag(tagName);
  }

  applyTagByName(
    tagName: string,
    start: Uint8Array,
    end: Uint8Array,
  ): void {
    gtk4.symbols.gtk_text_buffer_apply_tag_by_name(
      this.ptr,
      cstr(tagName),
      Deno.UnsafePointer.of(start as BufferSource),
      Deno.UnsafePointer.of(end as BufferSource),
    );
  }

  removeTagByName(
    tagName: string,
    start: Uint8Array,
    end: Uint8Array,
  ): void {
    gtk4.symbols.gtk_text_buffer_remove_tag_by_name(
      this.ptr,
      cstr(tagName),
      Deno.UnsafePointer.of(start as BufferSource),
      Deno.UnsafePointer.of(end as BufferSource),
    );
  }

  removeAllTags(start: Uint8Array, end: Uint8Array): void {
    gtk4.symbols.gtk_text_buffer_remove_all_tags(
      this.ptr,
      Deno.UnsafePointer.of(start as BufferSource),
      Deno.UnsafePointer.of(end as BufferSource),
    );
  }

  beginUserAction(): void {
    gtk4.symbols.gtk_text_buffer_begin_user_action(this.ptr);
  }

  endUserAction(): void {
    gtk4.symbols.gtk_text_buffer_end_user_action(this.ptr);
  }
}

// Methods generated from GIR; the ones above take precedence.
export interface TextBuffer extends TextBufferMethods {}
applyGenerated(TextBuffer, textBufferMethods, "GtkTextBuffer");

export class ViewStack extends Widget {
  constructor() {
    const ptr = adw.symbols.adw_view_stack_new();
    super(ptr);
  }

  getVisibleChildName(): string {
    const ptr = adw.symbols.adw_view_stack_get_visible_child_name(this.ptr);
    return readCStr(ptr);
  }

  setVisibleChildName(name: string): void {
    const nameCStr = cstr(name);
    adw.symbols.adw_view_stack_set_visible_child_name(this.ptr, nameCStr);
  }
}

export class ViewSwitcher extends Widget {
  constructor() {
    const ptr = adw.symbols.adw_view_switcher_new();
    super(ptr);
  }

  setStack(stack: ViewStack): void {
    adw.symbols.adw_view_switcher_set_stack(this.ptr, stack.ptr);
  }
}

export {
  GdkMemoryFormat,
  GskBlendMode,
  GskFillRule,
  GskMaskMode,
  GskPorterDuff,
  GskRenderNodeType,
  GskTransformCategory,
  Justification,
  ListTabBehavior,
  MovementStep,
  NaturalWrapMode,
  PangoEllipsizeMode,
  PangoWrapMode,
  PropagationPhase,
} from "./generated/gtk4.ts";
