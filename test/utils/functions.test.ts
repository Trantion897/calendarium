import type { Calendar } from "../../src/@types";
import { timeString } from "../../src/utils/functions";
import { PRESET_CALENDARS } from "../../src/utils/presets";
import { vi, test, expect, describe } from "vitest";

const GREGORIAN: Calendar = PRESET_CALENDARS.find(
    (p) => p.name == "Gregorian Calendar"
);

// TODO: Might want to add support for non-standard time systems in future
describe('timeString formatting', () => {
    // TODO: Support 12-hour clock too
    const TIME_FORMAT = "hh:mm:ss";

    test.each([
        [0, "00:00:00"],
        [1, "00:00:01"],
        [2, "00:00:02"],
        [59, "00:00:59"],
        [60, "00:01:00"],
        [61, "00:01:01"],
        [90, "00:01:30"],
        [119, "00:01:59"],
        [120, "00:02:00"],
        [121, "00:02:01"],
        [3599, "00:59:59"],
        [3600, "01:00:00"],
        [3601, "01:00:01"],
        [3659, "01:00:59"],
        [3660, "01:01:00"],
        [3661, "01:01:01"],
        [3719, "01:01:59"],
        [3720, "01:02:00"],
        [3721, "01:02:01"],
    ])('basic time: %i', (ts:number, expected:string) => {
        expect(timeString(ts, GREGORIAN, TIME_FORMAT)).toBe(expected);
    });

    test.each([
        [86399, "23:59:59"],
        [86400, "24:00:00"],
        [86401, "24:00:01"],
        [86459, "24:00:59"],
        [86460, "24:01:00"],
        [86461, "24:01:01"],
        [359999, "99:59:59"],
        [360000, "100:00:00"],
        [360001, "100:00:01"],
        [360059, "100:00:59"],
        [360060, "100:01:00"],
        [360061, "100:01:01"],
    ])('multi-day without carry: %i', (ts:number, expected:string) => {
        expect(timeString(ts, GREGORIAN, TIME_FORMAT)).toBe(expected);
    });

    test('Negative time is not allowed', () => {
        expect(() => timeString(-1, GREGORIAN, TIME_FORMAT)).toThrow();
    });
});