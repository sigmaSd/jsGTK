/**
 * Tray icons, spoken directly over D-Bus: the StatusNotifierItem protocol for
 * the icon and com.canonical.dbusmenu for its menu. KDE, XFCE, Cinnamon, MATE,
 * LXQt, most Wayland bars and GNOME with the AppIndicator extension show them.
 *
 * Nothing but GIO is needed, so this works in the same process as GTK 4,
 * unlike `@sigmasd/gtk/appindicator`, which needs GTK 3. It works with the
 * `EventLoop` of `@sigmasd/gtk/eventloop`, not with a blocking `app.run()`.
 *
 * @example
 * ```typescript
 * const tray = new TrayIcon({
 *   id: "com.example.App",
 *   title: "Example",
 *   icon: "com.example.App",
 *   onActivate: () => window.present(),
 *   menu: [{ label: "Quit", onActivate: () => app.quit() }],
 * });
 * if (!(await tray.ready)) console.log("This desktop has no tray");
 * ```
 *
 * @module
 */

import { DBusConnection, type DBusService, Variant } from "./gio.ts";

const WATCHER = "org.kde.StatusNotifierWatcher";
const WATCHER_PATH = "/StatusNotifierWatcher";
const ITEM = "org.kde.StatusNotifierItem";
const ITEM_PATH = "/StatusNotifierItem";
const MENU = "com.canonical.dbusmenu";
const MENU_PATH = "/StatusNotifierItem/Menu";

const ITEM_XML = `<node><interface name="${ITEM}">
  <property name="Category" type="s" access="read"/>
  <property name="Id" type="s" access="read"/>
  <property name="Title" type="s" access="read"/>
  <property name="Status" type="s" access="read"/>
  <property name="IconName" type="s" access="read"/>
  <property name="IconPixmap" type="a(iiay)" access="read"/>
  <property name="OverlayIconName" type="s" access="read"/>
  <property name="OverlayIconPixmap" type="a(iiay)" access="read"/>
  <property name="AttentionIconName" type="s" access="read"/>
  <property name="AttentionIconPixmap" type="a(iiay)" access="read"/>
  <property name="AttentionMovieName" type="s" access="read"/>
  <property name="ToolTip" type="(sa(iiay)ss)" access="read"/>
  <property name="ItemIsMenu" type="b" access="read"/>
  <property name="Menu" type="o" access="read"/>
  <method name="ProvideXdgActivationToken"><arg type="s" direction="in"/></method>
  <method name="ContextMenu">
    <arg type="i" direction="in"/><arg type="i" direction="in"/>
  </method>
  <method name="Activate">
    <arg type="i" direction="in"/><arg type="i" direction="in"/>
  </method>
  <method name="SecondaryActivate">
    <arg type="i" direction="in"/><arg type="i" direction="in"/>
  </method>
  <method name="Scroll">
    <arg type="i" direction="in"/><arg type="s" direction="in"/>
  </method>
  <signal name="NewTitle"/>
  <signal name="NewIcon"/>
  <signal name="NewToolTip"/>
  <signal name="NewStatus"><arg type="s"/></signal>
</interface></node>`;

const MENU_XML = `<node><interface name="${MENU}">
  <property name="Version" type="u" access="read"/>
  <property name="TextDirection" type="s" access="read"/>
  <property name="Status" type="s" access="read"/>
  <property name="IconThemePath" type="as" access="read"/>
  <method name="GetLayout">
    <arg type="i" direction="in"/><arg type="i" direction="in"/>
    <arg type="as" direction="in"/>
    <arg type="u" direction="out"/><arg type="(ia{sv}av)" direction="out"/>
  </method>
  <method name="GetGroupProperties">
    <arg type="ai" direction="in"/><arg type="as" direction="in"/>
    <arg type="a(ia{sv})" direction="out"/>
  </method>
  <method name="GetProperty">
    <arg type="i" direction="in"/><arg type="s" direction="in"/>
    <arg type="v" direction="out"/>
  </method>
  <method name="Event">
    <arg type="i" direction="in"/><arg type="s" direction="in"/>
    <arg type="v" direction="in"/><arg type="u" direction="in"/>
  </method>
  <method name="EventGroup">
    <arg type="a(isvu)" direction="in"/><arg type="ai" direction="out"/>
  </method>
  <method name="AboutToShow">
    <arg type="i" direction="in"/><arg type="b" direction="out"/>
  </method>
  <method name="AboutToShowGroup">
    <arg type="ai" direction="in"/>
    <arg type="ai" direction="out"/><arg type="ai" direction="out"/>
  </method>
  <signal name="ItemsPropertiesUpdated">
    <arg type="a(ia{sv})"/><arg type="a(ias)"/>
  </signal>
  <signal name="LayoutUpdated"><arg type="u"/><arg type="i"/></signal>
  <signal name="ItemActivationRequested"><arg type="i"/><arg type="u"/></signal>
</interface></node>`;

/** Pixels of an icon at one size. */
export interface TrayPixmap {
  width: number;
  height: number;
  /** Red, green, blue and alpha bytes, rows from the top, alpha not premultiplied. */
  rgba: Uint8Array;
}

/**
 * An icon: a name from the icon theme, or pixels at one or more sizes, for
 * an app whose icon may not be installed. The panel picks the best size.
 */
export type TrayImage = string | TrayPixmap[];

export interface TrayMenuItem {
  label: string;
  onActivate: () => void;
}

export interface TrayOptions {
  /** A name for the icon that stays the same between runs, e.g. the app ID. */
  id: string;
  /** What the icon stands for, e.g. the app's name. */
  title: string;
  icon: TrayImage;
  /** More about the app's state, shown by panels that have tooltips. */
  tooltip?: string;
  /**
   * The icon was clicked. `token`, when the panel sends one, lets a window
   * take the focus on Wayland: pass it to `window.setStartupId()` before
   * `window.present()`.
   */
  onActivate?: (token: string | null) => void;
  /** Items of the right-click menu; `null` is a separator. */
  menu?: (TrayMenuItem | null)[];
  /** The desktop's tray appeared or went away, after `ready`. */
  onAvailableChanged?: (available: boolean) => void;
}

const string = (text: string) => Variant.parse(JSON.stringify(text), "s");

/** Pixels as the protocol's a(iiay): big-endian ARGB. */
function pixmaps(image: TrayImage): Variant {
  const sizes = typeof image === "string" ? [] : image;
  const entries = sizes.map(({ width, height, rgba }) => {
    if (rgba.length !== width * height * 4) {
      throw new RangeError(
        `A ${width}×${height} icon needs ${
          width * height * 4
        } bytes, not ${rgba.length}`,
      );
    }
    const argb = new Array<number>(rgba.length);
    for (let i = 0; i < rgba.length; i += 4) {
      argb[i] = rgba[i + 3];
      argb[i + 1] = rgba[i];
      argb[i + 2] = rgba[i + 1];
      argb[i + 3] = rgba[i + 2];
    }
    return `(${width}, ${height}, [${argb.join(",")}])`;
  });
  return Variant.parse(`[${entries.join(", ")}]`, "a(iiay)");
}

/** Read a tuple or array's child, releasing it. */
function child<T>(value: Variant, index: number, read: (v: Variant) => T): T {
  const item = value.getChildValue(index)!;
  try {
    return read(item);
  } finally {
    item.unref();
  }
}

const toInt = (value: Variant) => value.getInt32();
const toText = (value: Variant) => value.getString() ?? "";

function children<T>(value: Variant, read: (v: Variant) => T): T[] {
  return Array.from(
    { length: value.getChildrenCount() },
    (_, index) => child(value, index, read),
  );
}

/**
 * Run an app's handler, once GLib is done with the call that led to it: the
 * panel gets its reply first, and errors are the app's own, not the panel's.
 */
function run(handler: () => void): void {
  setTimeout(() => {
    try {
      handler();
    } catch (e) {
      console.error("Error in a tray icon's handler:", e);
    }
  });
}

/** An icon in the desktop's tray. */
export class TrayIcon {
  /**
   * Whether the desktop has a tray to show the icon in, once known. False as
   * well when there is no session bus.
   */
  readonly ready: Promise<boolean>;
  readonly #options: TrayOptions;
  #connection: DBusConnection | null = null;
  #item: DBusService | null = null;
  #menu: DBusService | null = null;
  #items: (TrayMenuItem | null)[];
  #revision = 1;
  #available: boolean | null = null;
  #settle: (available: boolean) => void = () => {};
  /** Counts answers asked for, so a late one doesn't replace a newer one. */
  #asked = 0;
  #token: string | null = null;
  #stops: (() => void)[] = [];

  constructor(options: TrayOptions) {
    this.#options = options;
    this.#items = options.menu ?? [];
    this.ready = new Promise((resolve) => (this.#settle = resolve));
    let connection: DBusConnection;
    try {
      connection = DBusConnection.session();
    } catch {
      this.#setAvailable(false);
      return;
    }
    this.#connection = connection;
    this.#export(connection);
    this.#stops.push(
      ...["StatusNotifierHostRegistered", "StatusNotifierHostUnregistered"].map(
        (signal) =>
          connection.onSignal(
            WATCHER,
            WATCHER_PATH,
            WATCHER,
            signal,
            () => setTimeout(() => this.#check()),
          ),
      ),
      connection.watchName(WATCHER, (present) => {
        // Not from inside GLib's call: on Node, koffi can't register the
        // callbacks of further calls there.
        if (present) setTimeout(() => this.#register());
        else {
          this.#asked++;
          this.#setAvailable(false);
        }
      }),
    );
  }

  /** Whether a tray shows the icon now. False until `ready`. */
  get available(): boolean {
    return this.#available ?? false;
  }

  setIcon(icon: TrayImage): void {
    if (!this.#item) return;
    this.#item.setProperty("IconPixmap", pixmaps(icon));
    this.#item.setProperty(
      "IconName",
      string(typeof icon === "string" ? icon : ""),
    );
    this.#item.emit("NewIcon");
  }

  setTooltip(text: string): void {
    if (!this.#item) return;
    this.#item.setProperty("ToolTip", this.#tooltip(text));
    this.#item.emit("NewToolTip");
  }

  /** Replace the menu's items; `null` is a separator. */
  setMenu(items: (TrayMenuItem | null)[]): void {
    this.#items = items;
    this.#revision++;
    this.#menu?.emit(
      "LayoutUpdated",
      Variant.parse(`(${this.#revision}, 0)`, "(ui)"),
    );
  }

  /** Remove the icon. It can't be shown again; create another. */
  close(): void {
    if (this.#item) {
      // The connection usually outlives the icon, and panels only notice a
      // connection that closes: tell them to hide it.
      this.#item.setProperty("Status", string("Passive"));
      this.#item.emit("NewStatus", Variant.parse('("Passive",)'));
    }
    this.#asked++;
    for (const stop of this.#stops) stop();
    this.#stops = [];
    this.#item?.unexport();
    this.#menu?.unexport();
    this.#item = null;
    this.#menu = null;
    this.#connection = null;
    if (this.#available === null) this.#settle(false);
    this.#available = false;
  }

  #tooltip(text: string): Variant {
    return Variant.parse(
      `("", [], ${JSON.stringify(this.#options.title)}, ${
        JSON.stringify(text)
      })`,
      "(sa(iiay)ss)",
    );
  }

  #export(connection: DBusConnection): void {
    const { id, title, icon, tooltip = "", onActivate } = this.#options;
    this.#item = connection.exportObject(ITEM_PATH, ITEM_XML, ITEM, {
      properties: {
        Category: string("ApplicationStatus"),
        Id: string(id),
        Title: string(title),
        Status: string("Active"),
        IconName: string(typeof icon === "string" ? icon : ""),
        IconPixmap: pixmaps(icon),
        OverlayIconName: string(""),
        OverlayIconPixmap: pixmaps(""),
        AttentionIconName: string(""),
        AttentionIconPixmap: pixmaps(""),
        AttentionMovieName: string(""),
        ToolTip: this.#tooltip(tooltip),
        // Without a click handler, panels open the menu on a click too.
        ItemIsMenu: Variant.parse(String(!onActivate)),
        Menu: Variant.parse(`objectpath "${MENU_PATH}"`),
      },
      methods: {
        ProvideXdgActivationToken: (args) => {
          this.#token = child(args, 0, toText);
        },
        Activate: () => {
          const token = this.#token;
          this.#token = null;
          run(() => onActivate?.(token));
        },
        SecondaryActivate: () => {},
        ContextMenu: () => {},
        Scroll: () => {},
      },
    });
    try {
      this.#menu = this.#exportMenu(connection);
    } catch (e) {
      this.#item.unexport();
      this.#item = null;
      throw e;
    }
  }

  #exportMenu(connection: DBusConnection): DBusService {
    return connection.exportObject(MENU_PATH, MENU_XML, MENU, {
      properties: {
        Version: Variant.parse("uint32 3"),
        TextDirection: string("ltr"),
        Status: string("normal"),
        IconThemePath: Variant.parse("[]", "as"),
      },
      methods: {
        GetLayout: (args) => {
          const parent = child(args, 0, toInt);
          const depth = child(args, 1, toInt);
          this.#checkId(parent);
          const items = parent === 0 && depth !== 0
            ? this.#items.map((_, i) =>
              `<(${i + 1}, ${this.#describe(i + 1)}, @av [])>`
            )
            : [];
          return Variant.parse(
            `(${this.#revision}, (${parent}, ${this.#describe(parent)}, [${
              items.join(", ")
            }]))`,
            "(u(ia{sv}av))",
          );
        },
        GetGroupProperties: (args) => {
          const asked = child(args, 0, (ids) => children(ids, toInt));
          const ids = asked.length
            ? asked.filter((id) => this.#exists(id))
            : [0, ...this.#items.map((_, i) => i + 1)];
          return Variant.parse(
            `([${
              ids.map((id) => `(${id}, ${this.#describe(id)})`).join(", ")
            }],)`,
            "(a(ia{sv}))",
          );
        },
        GetProperty: (args) => {
          const id = child(args, 0, toInt);
          const name = child(args, 1, toText);
          this.#checkId(id);
          const value = this.#properties(id)[name];
          if (value === undefined) throw new Error(`No property ${name}`);
          return Variant.parse(`(<${value}>,)`);
        },
        Event: (args) => this.#event(args),
        EventGroup: (args) => {
          const missing = child(
            args,
            0,
            (events) =>
              children(events, (event) => {
                const id = child(event, 0, toInt);
                this.#event(event);
                return id;
              }),
          ).filter((id) => !this.#exists(id));
          return Variant.parse(`([${missing.join(", ")}],)`, "(ai)");
        },
        AboutToShow: () => Variant.parse("(false,)"),
        AboutToShowGroup: () => Variant.parse("([], [])", "(aiai)"),
      },
    });
  }

  #exists(id: number): boolean {
    return id >= 0 && id <= this.#items.length;
  }

  #checkId(id: number): void {
    if (!this.#exists(id)) throw new Error(`No menu item ${id}`);
  }

  /** A menu item's properties, as GVariant text. Item 0 is the menu itself. */
  #properties(id: number): Record<string, string> {
    if (id === 0) return { "children-display": "'submenu'" };
    const item = this.#items[id - 1];
    if (!item) return { type: "'separator'" };
    // An underscore marks the next letter as the item's access key.
    return { label: JSON.stringify(item.label.replaceAll("_", "__")) };
  }

  #describe(id: number): string {
    const entries = Object.entries(this.#properties(id)).map(
      ([name, value]) => `'${name}': <${value}>`,
    );
    return `{${entries.join(", ")}}`;
  }

  #event(args: Variant): void {
    const id = child(args, 0, toInt);
    const item = this.#items[id - 1];
    if (item && child(args, 1, toText) === "clicked") run(item.onActivate);
  }

  /** Tell the tray about the icon, then see if anything shows it. */
  async #register(): Promise<void> {
    if (!this.#connection) return;
    const asked = ++this.#asked;
    try {
      const reply = await this.#connection.call(
        WATCHER,
        WATCHER_PATH,
        WATCHER,
        "RegisterStatusNotifierItem",
        Variant.parse(`("${ITEM_PATH}",)`),
      );
      reply.unref();
    } catch (e) {
      if (asked === this.#asked) {
        console.error("The tray refused the icon:", e);
        this.#setAvailable(false);
      }
      return;
    }
    if (asked === this.#asked) await this.#check();
  }

  /** A watcher may run without a host, the part that draws the icons. */
  async #check(): Promise<void> {
    if (!this.#connection) return;
    const asked = ++this.#asked;
    let hosted = true;
    try {
      const reply = await this.#connection.call(
        WATCHER,
        WATCHER_PATH,
        "org.freedesktop.DBus.Properties",
        "Get",
        Variant.parse(`("${WATCHER}", "IsStatusNotifierHostRegistered")`),
      );
      hosted = reply.print() !== "(<false>,)";
      reply.unref();
    } catch {
      // It took the icon, so take its word for it.
    }
    if (asked === this.#asked) this.#setAvailable(hosted);
  }

  #setAvailable(available: boolean): void {
    if (available === this.#available) return;
    const first = this.#available === null;
    this.#available = available;
    if (first) this.#settle(available);
    else run(() => this.#options.onAvailableChanged?.(available));
  }
}
