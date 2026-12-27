"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");

// The iOS app is built from the Swift pins, not from node_modules. An npm update
// alone leaves the shipped app on the old Capacitor.
test("the iOS project uses the Capacitor version npm installs", () => {
  const { version } = JSON.parse(read("package-lock.json")).packages["node_modules/@capacitor/ios"];
  const hint = "run `npm run sync`, open the project in Xcode once, and commit both files";
  const pin = read("ios/App/CapApp-SPM/Package.swift").match(/capacitor-swift-pm\.git", exact: "([^"]+)"/);
  assert.equal(pin?.[1], version, hint);
  const resolved = JSON.parse(read("ios/App/App.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved"));
  assert.equal(resolved.pins.find(p => p.identity === "capacitor-swift-pm")?.state.version, version, hint);
});

test("the app and its widgets are for iPhone and iPad", () => {
  const families = [...read("ios/App/App.xcodeproj/project.pbxproj").matchAll(/TARGETED_DEVICE_FAMILY = ([^;]+);/g)].map(m => m[1]);
  assert.ok(families.length);
  assert.deepEqual([...new Set(families)], ['"1,2"']);
});

test("an iPad can be held any way round, an iPhone only upright", () => {
  const directions = key => read("ios/App/App/Info.plist").match(new RegExp(`<key>${key}</key>\\s*<array>([\\s\\S]*?)</array>`))[1].match(/UIInterfaceOrientation\w+/g);
  assert.deepEqual(directions("UISupportedInterfaceOrientations"), ["UIInterfaceOrientationPortrait"]);
  assert.equal(directions("UISupportedInterfaceOrientations~ipad").length, 4);
});
