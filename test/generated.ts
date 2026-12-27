/**
 * Tests for the methods generated from GIR (src/high/generated): enums,
 * nullable strings, borrowed objects, callbacks, interfaces, signals with a
 * result, GError and async methods.
 */

import {
  Box,
  Entry,
  Justification,
  Label,
  ListBox,
  ListBoxRow,
  Orientation,
  Switch,
  TextBuffer,
  TextTag,
  TextView,
} from "../src/high/gtk4.ts";
import { Toast, ToastPriority } from "../src/high/adw.ts";
import { File } from "../src/high/gio.ts";
import {
  G_TYPE_BOOLEAN,
  G_TYPE_DOUBLE,
  G_TYPE_INT,
  G_TYPE_STRING,
} from "../src/high/gobject.ts";
import { EventLoop } from "../src/high/eventloop.ts";
import { GError } from "../src/high/glib.ts";

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(message);
}

function assertEquals(actual: unknown, expected: unknown, message: string) {
  if (actual !== expected) {
    throw new Error(`${message}: expected ${expected}, got ${actual}`);
  }
}

const testOptions = { sanitizeResources: false, sanitizeOps: false };

Deno.test("Generated methods keep hand-written ones", testOptions, () => {
  const label = new Label("Hello");
  label.setJustify(Justification.CENTER);
  assertEquals(label.getJustify(), Justification.CENTER, "Enum round trip");
  assertEquals(label.getLabel(), "Hello", "Generated getter");
  label.setText("Bye");
  assertEquals(label.getText(), "Bye", "Hand-written setter still works");
  assert(
    Object.hasOwn(Label.prototype, "getLines"),
    "Generated methods live on the class prototype",
  );
});

Deno.test("Generated nullable strings and enums", testOptions, () => {
  const toast = new Toast("Saved");
  toast.setPriority(ToastPriority.HIGH);
  assertEquals(toast.getPriority(), ToastPriority.HIGH, "Priority");
  assertEquals(toast.getButtonLabel(), null, "No button label is null");
  toast.setActionName("app.undo");
  assertEquals(toast.getActionName(), "app.undo", "Action name");
  toast.setActionName(null);
  assertEquals(toast.getActionName(), null, "Null clears the action");
});

Deno.test(
  "Generated methods return the wrappers already in use",
  testOptions,
  () => {
    const list = new ListBox();
    const rows = ["b", "a", "c"].map((name) => {
      const row = new ListBoxRow();
      row.setChild(new Label(name));
      list.append(row);
      return row;
    });
    assert(list.getRowAtIndex(1) === rows[1], "Same wrapper for a known row");
    assertEquals(list.getRowAtIndex(9), null, "Out of range is null");
  },
);

Deno.test(
  "Generated callbacks receive nullable and borrowed rows",
  testOptions,
  () => {
    const list = new ListBox();
    for (let i = 0; i < 3; i++) list.append(new ListBoxRow());
    const before: (ListBoxRow | null)[] = [];
    list.setHeaderFunc((_row, previous) => before.push(previous));
    list.invalidateHeaders();
    assert(before.includes(null), "The first row has no row before it");
    assert(
      before.some((row) => row instanceof ListBoxRow),
      "Later rows get the row before them",
    );
    list.setHeaderFunc(null);

    list.setSelectionMode(3);
    list.selectAll();
    let selected = 0;
    list.selectedForeach((box, row) => {
      assert(box === list, "The list itself is passed back");
      assert(row instanceof ListBoxRow, "Rows are wrapped");
      selected++;
    });
    assertEquals(selected, 3, "Every selected row is visited");
  },
);

Deno.test(
  "Interfaces add their methods to implementing classes",
  testOptions,
  () => {
    const entry = new Entry();
    entry.setEditable(false);
    assertEquals(entry.getEditable(), false, "Editable via the interface");
    const box = new Box(Orientation.VERTICAL, 0);
    assertEquals(box.getOrientation(), Orientation.VERTICAL, "Orientable");
  },
);

Deno.test("Signals can return a value to GTK", testOptions, () => {
  const toggle = new Switch();
  let calls = 0;
  toggle.onStateSet(() => {
    calls++;
    return true; // Handled: GTK leaves the state alone.
  });
  toggle.setActive(true);
  assertEquals(calls, 1, "The handler ran");
  assertEquals(toggle.getState(), false, "Returning true kept the old state");
});

Deno.test("GError becomes a thrown GError", testOptions, () => {
  let error: unknown;
  try {
    File.newForPath("/").makeDirectory(null);
  } catch (e) {
    error = e;
  }
  assert(error instanceof GError, "A GError is thrown");
  const gerror = error as GError;
  assertEquals(gerror.domain, "g-io-error-quark", "Error domain");
  // "Exists" on Linux and macOS, "permission denied" on Windows.
  assert(gerror.code > 0, "A G_IO_ERROR code");
  assert(gerror.message.length > 0, "GLib's message");
});

Deno.test("Async methods return promises", testOptions, async () => {
  const loop = new EventLoop();
  const running = loop.start();
  try {
    const root = File.newForPath("/");
    const info = await root.queryInfoAsync("standard::type", 0, 0, null);
    assert(info !== null && info.ptr !== null, "Resolves with a new object");
    info!.unref();
    let error: unknown;
    try {
      await root.makeDirectoryAsync(0, null);
    } catch (e) {
      error = e;
    }
    assert(error instanceof GError, "Rejects with a GError");
  } finally {
    loop.stop();
    await running;
  }
});

Deno.test("A TextBuffer can be created without a view", testOptions, () => {
  const buffer = new TextBuffer();
  buffer.setText("standalone", -1);
  const view = new TextView();
  view.setBuffer(buffer);
  const { start, end } = view.getBuffer().getBounds();
  assertEquals(
    view.getBuffer().getText(start, end, false),
    "standalone",
    "The view shows the buffer",
  );
});

Deno.test("createTag returns a tag that can be applied", testOptions, () => {
  const buffer = new TextBuffer();
  buffer.setText("Hello", -1);
  const tag = buffer.createTag(
    "highlight",
    "foreground",
    "#cc0000",
    "weight",
    700,
    "scale",
    1.5,
    "strikethrough",
    true,
  );
  assert(tag instanceof TextTag, "The tag has its own class");
  assertEquals(tag.getProperty("name", G_TYPE_STRING), "highlight", "Name");
  assertEquals(
    tag.getProperty("foreground-set", G_TYPE_BOOLEAN),
    true,
    "String property",
  );
  assertEquals(tag.getProperty("weight", G_TYPE_INT), 700, "Integer property");
  assertEquals(tag.getProperty("scale", G_TYPE_DOUBLE), 1.5, "Double property");
  assertEquals(
    tag.getProperty("strikethrough", G_TYPE_BOOLEAN),
    true,
    "Boolean property",
  );

  const events: string[] = [];
  buffer.onApplyTag((applied) => {
    events.push(`apply ${applied.equals(tag)}`);
  });
  buffer.onRemoveTag((removed) => {
    events.push(`remove ${removed.equals(tag)}`);
  });
  const { start, end } = buffer.getBounds();
  buffer.applyTag(tag, start, end);
  buffer.removeTag(tag, start, end);
  assertEquals(events.join(), "apply true,remove true", "Tag signals");
});

Deno.test("createTag without a name or properties", testOptions, () => {
  const buffer = new TextBuffer();
  const anonymous = buffer.createTag(null, "weight", 700);
  assertEquals(anonymous.getProperty("weight", G_TYPE_INT), 700, "Weight");
  const empty = buffer.createTagEmpty("empty");
  assertEquals(empty.getProperty("name", G_TYPE_STRING), "empty", "Name");
  let error: unknown;
  try {
    buffer.createTag("odd", "weight");
  } catch (e) {
    error = e;
  }
  assert(error instanceof TypeError, "A property without a value is refused");
});

Deno.test(
  "Generated methods take a TextBuffer's iterators",
  testOptions,
  () => {
    const buffer = new TextBuffer();
    buffer.setText("Hello world", -1);
    buffer.selectRange(buffer.getStartIter(), buffer.getIterAtOffset(5));
    assert(buffer.getHasSelection(), "The range is selected");
    buffer.placeCursor(buffer.getEndIter());
    assert(!buffer.getHasSelection(), "Placing the cursor clears it");
    assertEquals(
      buffer.getSlice(buffer.getStartIter(), buffer.getIterAtOffset(5), false),
      "Hello",
      "Slice",
    );

    // An iterator a signal lends is a pointer, and is taken as well.
    let deleted = "";
    buffer.onDeleteRange((start, end) => {
      deleted = buffer.getSlice(start, end, false);
    });
    buffer.delete(buffer.getIterAtOffset(5), buffer.getEndIter());
    assertEquals(deleted, " world", "Text the signal's iterators span");
    const { start, end } = buffer.getBounds();
    assertEquals(buffer.getText(start, end, false), "Hello", "Text left");
  },
);
