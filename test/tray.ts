/**
 * Tray icon test: this process plays the panel for a `TrayIcon` it shows.
 * It takes the tray's name on the bus, so run it on a private one:
 *
 *     deno task test:tray
 */

import { DBusConnection, Variant } from "../src/high/gio.ts";
import { TrayIcon, type TrayPixmap } from "../src/high/tray.ts";
import { glib } from "../src/low/glib.ts";

const WATCHER = "org.kde.StatusNotifierWatcher";
const ITEM = "org.kde.StatusNotifierItem";
const MENU = "com.canonical.dbusmenu";

if (Deno.env.get("JSGTK_PRIVATE_BUS") !== "1") {
  throw new Error("Run this with `deno task test:tray`");
}

function equal(actual: unknown, expected: unknown, what: string) {
  const [a, e] = [actual, expected].map((v) => JSON.stringify(v));
  if (a !== e) throw new Error(`${what}: expected ${e}, got ${a}`);
  console.log(`ok ${what}`);
}

let running = true;
const loop = (async () => {
  while (running) {
    while (glib.symbols.g_main_context_iteration(null, false));
    await new Promise((resolve) => setTimeout(resolve, 1));
  }
})();
const settle = () => new Promise((resolve) => setTimeout(resolve, 60));

const bus = DBusConnection.session();
/** The icon's name on the bus. */
let self = "";

async function call(
  name: string,
  path: string,
  iface: string,
  method: string,
  args?: string,
  type?: string,
): Promise<string> {
  const reply = await bus.call(
    name,
    path,
    iface,
    method,
    args === undefined ? undefined : Variant.parse(args, type),
  );
  const text = reply.print();
  reply.unref();
  return text;
}
const daemon = (method: string, args: string, type: string) =>
  call(
    "org.freedesktop.DBus",
    "/org/freedesktop/DBus",
    "org.freedesktop.DBus",
    method,
    args,
    type,
  );

// ---- no tray yet
const changes: boolean[] = [];
const log: string[] = [];
const red: TrayPixmap = {
  width: 1,
  height: 2,
  rgba: new Uint8Array([255, 1, 2, 128, 3, 4, 5, 6]),
};
const tray = new TrayIcon({
  id: "com.example.Tray",
  title: 'Exa"mple',
  icon: [red],
  tooltip: "Idle",
  onActivate: (token) => log.push(`click ${token}`),
  onAvailableChanged: (available) => changes.push(available),
  menu: [
    { label: "Show_it", onActivate: () => log.push("show") },
    null,
    {
      label: "Quit",
      onActivate: () => {
        throw new Error("on purpose, expected in this test");
      },
    },
  ],
});
equal(await tray.ready, false, "no tray at first");

// ---- a tray appears
const registered: string[] = [];
let hosted = "true";
const watcher = bus.exportObject(
  "/StatusNotifierWatcher",
  `<node><interface name="${WATCHER}">
    <property name="IsStatusNotifierHostRegistered" type="b" access="read"/>
    <method name="RegisterStatusNotifierItem"><arg type="s" direction="in"/></method>
    <signal name="StatusNotifierHostRegistered"/>
    <signal name="StatusNotifierHostUnregistered"/>
  </interface></node>`,
  WATCHER,
  {
    properties: { IsStatusNotifierHostRegistered: Variant.parse(hosted) },
    methods: {
      RegisterStatusNotifierItem: (args, sender) => {
        self = sender;
        registered.push(args.print());
      },
    },
  },
);
await daemon("RequestName", `("${WATCHER}", 0)`, "(su)");
await settle();
equal(registered, ["('/StatusNotifierItem',)"], "registers with the tray");
equal([tray.available, ...changes], [true, true], "available");

// ---- the icon
const property = (iface: string, path: string, name: string) =>
  call(
    self,
    path,
    "org.freedesktop.DBus.Properties",
    "Get",
    `("${iface}", "${name}")`,
  );
const item = (name: string) => property(ITEM, "/StatusNotifierItem", name);
equal(await item("Title"), "(<'Exa\"mple'>,)", "title");
equal(await item("ItemIsMenu"), "(<false>,)", "a click isn't for the menu");
const [width, height] = [1, 2];
equal(
  await item("IconPixmap"),
  `(<[(${width}, ${height}, [byte 0x80, 0xff, 0x01, 0x02, 0x06, 0x03, 0x04, 0x05])]>,)`,
  "pixels as ARGB",
);
const all = await call(
  self,
  "/StatusNotifierItem",
  "org.freedesktop.DBus.Properties",
  "GetAll",
  `("${ITEM}",)`,
);
equal(all.match(/'\w+': </g)?.length, 14, "every property has a value");
const act = (method: string, args: string) =>
  call(self, "/StatusNotifierItem", ITEM, method, args);
await act("Activate", "(0, 0)");
await act("ProvideXdgActivationToken", '("tok",)');
await act("Activate", "(0, 0)");
await act("Activate", "(0, 0)");
equal(
  log.splice(0),
  ["click null", "click tok", "click null"],
  "clicks, with a token used once",
);
let icons = 0;
bus.onSignal(self, "/StatusNotifierItem", ITEM, "NewIcon", () => icons++);
tray.setIcon("some-icon");
tray.setTooltip("Busy");
await settle();
equal([icons, await item("IconName")], [1, "(<'some-icon'>,)"], "new icon");
equal(await item("IconPixmap"), "(<@a(iiay) []>,)", "no pixels with a name");
equal(
  await item("ToolTip"),
  "(<('', @a(iiay) [], 'Exa\"mple', 'Busy')>,)",
  "tooltip",
);

// ---- the menu
const menuPath = (await item("Menu")).match(/'(\/.*)'/)![1];
const menu = (method: string, args: string, type: string) =>
  call(self, menuPath, MENU, method, args, type);
const layout = (id = 0) => menu("GetLayout", `(${id}, -1, [])`, "(iias)");
equal(
  await layout(),
  "(uint32 1, (0, {'children-display': <'submenu'>}, " +
    "[<(1, {'label': <'Show__it'>}, @av [])>, " +
    "<(2, {'type': <'separator'>}, @av [])>, " +
    "<(3, {'label': <'Quit'>}, @av [])>]))",
  "layout",
);
equal(
  await menu("GetGroupProperties", "([3, 9], [])", "(aias)"),
  "([(3, {'label': <'Quit'>})],)",
  "properties of the items asked for",
);
equal(
  await layout(9).catch((e) => e.message.includes("No menu item 9")),
  true,
  "an unknown item is an error",
);
const event = (id: number, kind: string) =>
  menu("Event", `(${id}, "${kind}", <0>, 0)`, "(isvu)");
await event(1, "hovered");
await event(1, "clicked");
await event(2, "clicked");
equal(
  await menu(
    "EventGroup",
    '([(1, "clicked", <0>, 0), (9, "x", <0>, 0)],)',
    "(a(isvu))",
  ),
  "([9],)",
  "events for unknown items are reported",
);
await event(3, "clicked");
equal(log.splice(0), ["show", "show"], "menu clicks, and only those");
let layouts = 0;
bus.onSignal(self, menuPath, MENU, "LayoutUpdated", () => layouts++);
tray.setMenu([{ label: "Hide", onActivate: () => log.push("hide") }]);
await settle();
equal(layouts, 1, "the panel hears of a new menu");
equal((await layout()).startsWith("(uint32 2,"), true, "with a new revision");
await event(1, "clicked");
equal(log.splice(0), ["hide"], "the new item runs");

// ---- the tray comes and goes
changes.length = 0;
for (hosted of ["false", "true"]) {
  watcher.setProperty("IsStatusNotifierHostRegistered", Variant.parse(hosted));
  watcher.emit("StatusNotifierHostRegistered");
  await settle();
}
await daemon("ReleaseName", `("${WATCHER}",)`, "(s)");
await settle();
equal(changes, [false, true, false], "follows the panel");
await daemon("RequestName", `("${WATCHER}", 0)`, "(su)");
await settle();
equal([registered.length, tray.available], [2, true], "registers again");

tray.close();
equal(tray.available, false, "closed");
equal(
  await daemon("NameHasOwner", `("${self}",)`, "(s)"),
  "(false,)",
  "off the bus, which is what panels watch",
);
const closed = self;
const second = new TrayIcon({
  id: "com.example.Tray",
  title: "Second",
  icon: "x",
});
equal(
  [await second.ready, self !== closed],
  [true, true],
  "another icon can follow, as a new one to the panel",
);
second.close();
running = false;
await loop;
