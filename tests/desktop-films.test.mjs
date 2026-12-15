import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { filmOrder, filmSource } from "../src/lib/desktop-films.ts";
import { profiles } from "../src/lib/desktop-preview.ts";
import { isStaticFile } from "../src/lib/studio-host.ts";

test("the desktop player covers every theme, the Mandarin edit, setup and the original preview", () => {
  assert.deepEqual(filmOrder, [...profiles.map(({ id }) => id), "shuimo-zh", "install", "overview"]);
  assert.equal(filmSource("overview").url, "/desktop/switch.mp4");
  assert.equal(filmSource("overview").time, "0:06");
  for (const { id } of profiles) assert.equal(filmSource(id).url, "/guides/demos/" + id + "-en.mp4");
  assert.equal(filmSource("install").url, "/guides/demos/install-en.mp4");
  assert.equal(filmSource("shuimo-zh").url, "/guides/demos/shuimo-zh.mp4");
});

test("all five one-minute videos have streamable MP4s, cover images and timed captions", () => {
  for (const id of filmOrder.filter((key) => key !== "overview")) {
    const { url, poster, track, lang, time } = filmSource(id);
    assert.equal(time, "1:00");
    assert.equal(lang, id === "shuimo-zh" ? "zh-Hans" : "en");
    for (const file of [url, poster, track]) assert.ok(isStaticFile(file), file);
    const mp4 = readFileSync("public" + url);
    const metadata = mp4.indexOf("moov");
    assert.ok(metadata > 0 && metadata < mp4.indexOf("mdat"), url);
    const cover = readFileSync("public" + poster);
    assert.equal(cover.readUInt16BE(0), 0xffd8, poster);
    const vtt = readFileSync("public" + track, "utf8");
    assert.match(vtt, /^WEBVTT/);
    const cues = Array.from(vtt.matchAll(/00:00:(\d{2}\.\d{3}) --> 00:00:(\d{2}\.\d{3})/g));
    assert.ok(cues.length > 0, track);
    assert.equal(cues.length, vtt.split(" --> ").length - 1, track);
    for (const [, start, end] of cues) assert.ok(+start < +end && +end <= 60, track);
  }
});
